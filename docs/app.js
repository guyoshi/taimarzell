
const API_SNAPSHOT="https://znmdusgcrmmvedmwjraa.supabase.co/functions/v1/tai-marzell/api/snapshot",API_ACTION="https://znmdusgcrmmvedmwjraa.supabase.co/functions/v1/tai-marzell/api/action",API_UPLOAD="https://znmdusgcrmmvedmwjraa.supabase.co/functions/v1/tai-marzell/api/upload",COVER_FALLBACK="/taimarzell/assets/card-back.svg";

const catalogMarker="\n\n[DADOS DO CATÁLOGO]\n";
const nameKey=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]/g,"");
const rows=v=>Array.isArray(v)?v.map(String).map(s=>s.trim()).filter(Boolean):String(v||"").split("\n").map(s=>s.trim()).filter(Boolean);
const brl=cents=>new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL"}).format(cents/100);
function decodeReading(r){
  const text=String(r.description||""),pos=text.lastIndexOf(catalogMarker);
  if(pos<0)return r;
  const meta=text.slice(pos+catalogMarker.length);
  const section=(title,next)=>{const a=meta.indexOf(title);if(a<0)return "";const start=a+title.length;const b=next?meta.indexOf(next,start):-1;return meta.slice(start,b<0?undefined:b).trim()};
  const price=section("Valor em reais (centavos):","\nO QUE A TIRAGEM RESPONDE:");
  const bullets=s=>rows(s).map(x=>x.replace(/^- /,""));
  return {...r,description:text.slice(0,pos),priceBrlCents:price===""?null:Number(price),questions:bullets(section("O QUE A TIRAGEM RESPONDE:","\nSERVE PRA VOCÊ SE:")),indications:bullets(section("SERVE PRA VOCÊ SE:","\nOrientação:")),questionGuidance:section("Orientação:"),catalogPacked:true};
}
function packReading(r){
  const q=rows(r.questions),i=rows(r.indications),g=String(r.questionGuidance||"").trim();
  const price=r.priceBrl==null||r.priceBrl===""?"":Math.round(Number(r.priceBrl)*100);
  if(price!==""&&(!Number.isFinite(price)||price<0))throw Error("Valor em reais inválido.");
  const description=String(r.description||"").trim()+catalogMarker+"Valor em reais (centavos): "+price+"\nO QUE A TIRAGEM RESPONDE:\n"+q.map(x=>"- "+x).join("\n")+"\nSERVE PRA VOCÊ SE:\n"+i.map(x=>"- "+x).join("\n")+"\nOrientação: "+g;
  return {...r,description,priceBrl:price===""?null:price/100,questions:q,indications:i,questionGuidance:g};
}
function readingInput(r){
  return {id:r.id,name:r.name,description:r.description||"",price:r.priceCents/100,priceBrl:r.priceBrlCents==null?"":r.priceBrlCents/100,questions:r.questions||[],indications:r.indications||[],questionGuidance:r.questionGuidance||"",durationMinutes:r.durationMinutes??null,deliveryDays:r.deliveryDays??null,deliveryType:r.deliveryType||"áudio",categoryId:r.categoryId||"",tags:r.tags||[],status:r.status||"active",imageFileId:r.imageFileId||null};
}
const iconPaths={
 image:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m3 17 5-5 4 4 4-6 5 7"/>',
 upload:'<path d="M12 16V4m-5 5 5-5 5 5M4 16v4h16v-4"/>',
 edit:'<path d="m14 5 5 5M4 20l5-1 12-12-5-5L4 14z"/>',
 trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6m4-6v6"/>',
 remove:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="m8 8 8 8m0-8-8 8"/>',
 download:'<path d="M12 4v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
 import:'<path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/>'
};
function iconButton(attr,id,label,icon){return '<button type="button" class="reading-icon" '+attr+'="'+html(id)+'" title="'+html(label)+'" aria-label="'+html(label)+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+iconPaths[icon]+'</svg></button>'}
let importingCatalog=false;
const importKey="tai-catalog-import-v2";
async function importCatalog(manual=false){
  if(importingCatalog)return;
  importingCatalog=true;
  const button=$("#import-catalog"),status=$("#catalog-import-status");
  if(button)button.disabled=true;
  try{
    if(status)status.textContent="A verificar o catálogo…";
    const response=await fetch(new URL("catalogo-tiragens.json",location.href),{cache:"no-store"});
    if(!response.ok)throw Error("Não foi possível carregar o catálogo.");
    const catalog=await response.json(), templates=catalog.tiragens;
    if(!Array.isArray(templates)||templates.length<44||new Set(templates.map(t=>nameKey(t.nome))).size!==templates.length)throw Error("Catálogo inválido ou com duplicações.");
    const current=await request(API_SNAPSHOT);
    const readings=current.readings.map(decodeReading), categories=[...current.categories];
    const existing=new Map(readings.map(r=>[nameKey(r.name),r]));
    const versionKey=importKey+"-"+catalog.versao;
    if(!manual&&localStorage.getItem(versionKey)==="1"){if(status)status.textContent="";return;}
    const needed=templates.filter(t=>{const r=existing.get(nameKey(t.nome));return !r||(!r.catalogPacked&&(!Array.isArray(r.questions)||r.priceBrlCents==null||!Array.isArray(r.indications)))});
    if(!needed.length){localStorage.setItem(versionKey,"1");if(status)status.textContent="Catálogo atualizado.";return;}
    
    const send=(action,input)=>request(API_ACTION,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action,input})});
    let count=0;
    for(const t of needed){
      const old=existing.get(nameKey(t.nome));
      let category=categories.find(c=>nameKey(c.name)===nameKey(t.categoria));
      if(!category){category=(await send("save_category",{name:t.categoria})).result;categories.push(category)}
      const free=t.id===2, questions=free?[]:t.perguntas;
      const input=old?readingInput(old):{name:t.nome,description:t.descricao,price:t.valor_eur,priceBrl:t.valor_brl,questions,indications:t.indicacoes,questionGuidance:free?t.perguntas.join(" "):(t.total_cartas?"Total: "+t.total_cartas+" cartas. Uma carta por pergunta.":""),durationMinutes:null,deliveryDays:3,deliveryType:"áudio",categoryId:category.id,tags:[],status:"active",imageFileId:null};
      if(old){input.description=old.description||t.descricao;input.priceBrl=old.priceBrlCents==null?t.valor_brl:old.priceBrlCents/100;input.questions=old.questions?.length?old.questions:questions;input.indications=old.indications?.length?old.indications:t.indicacoes;input.questionGuidance=old.questionGuidance||(free?t.perguntas.join(" "):"");input.categoryId=old.categoryId||category.id}
      const saved=(await send("save_reading",packReading(input))).result;
      existing.set(nameKey(t.nome),decodeReading(saved));
      count++;if(status)status.textContent="Importando "+count+" de "+needed.length+"…";
    }
    await refresh();
    const names=new Set(data.readings.map(r=>nameKey(r.name)));
    if(!templates.every(t=>names.has(nameKey(t.nome))))throw Error("Importação incompleta. Use o botão para tentar novamente.");
    localStorage.setItem(versionKey,"1");
    if(status)status.textContent=data.readings.length+" tiragens disponíveis no catálogo.";
    notice("Catálogo importado com sucesso.");
  }catch(e){if(status)status.textContent="Importação não concluída: "+e.message;notice(e.message);try{await refresh()}catch{}}
  finally{importingCatalog=false;if(button)button.disabled=false}
}
async function setReadingImage(id,file){
  const r=byId(data.readings,id);if(!r)return;
  if(file&&(!file.type.startsWith("image/")||file.size>20000000))throw Error("Escolha uma imagem de até 20 MB.");
  let imageFileId=null;
  if(file){const payload=new FormData();payload.set("file",file);payload.set("category","Imagens de tiragens");imageFileId=(await request(API_UPLOAD,{method:"POST",body:payload})).result.id}
  // Keep the previous file in the private library; it may be shared or reused.
  await act("save_reading",packReading({...readingInput(r),imageFileId}));
}
function chooseReadingImage(id){
  const input=document.createElement("input");input.type="file";input.accept="image/*";
  input.addEventListener("change",()=>{const file=input.files[0];if(file)setReadingImage(id,file).catch(e=>notice(e.message))},{once:true});
  input.click();
}

const empty={readings:[],clients:[],sessions:[],notes:[],files:[],categories:[],settings:{}};
let data=empty, page="home", clientId=null, editing=null, toastTimer;
const $=(selector)=>document.querySelector(selector);
const html=(value)=>String(value??"").replace(/[&<>"']/g,(c)=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const money=(cents)=>new Intl.NumberFormat("pt-PT",{style:"currency",currency:"EUR"}).format((Number(cents)||0)/100);
const displayDate=(value)=>value?new Date(value).toLocaleDateString("pt-PT",{day:"2-digit",month:"short",year:"numeric"}):"";
const byId=(items,id)=>items.find(x=>x.id===id);
function notice(value){const toast=$(".toast");toast.textContent=value;toast.classList.add("is-visible");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("is-visible"),4500)}
async function request(path,options={}){const jwt=await window.TaiHostedAuth.token();const response=await fetch(path,{cache:"no-store",...options,headers:{...options.headers,Authorization:"Bearer "+jwt}});let result;try{result=await response.json()}catch{throw Error("Resposta inesperada do servidor.")}if(!response.ok)throw Error(result.error||"Não foi possível concluir a operação.");return result}
async function refresh(){data=await request(API_SNAPSHOT);data.readings=data.readings.map(decodeReading);applyTheme(data.settings.theme||"pink");render()}
async function act(action,input){const result=await request("https://znmdusgcrmmvedmwjraa.supabase.co/functions/v1/tai-marzell/api/action",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action,input})});await refresh();notice("Guardado com sucesso.");return result.result}
async function remove(type,id,label){if(!confirm(`Apagar ${label}? Esta ação não pode ser desfeita.`))return;try{await request("https://znmdusgcrmmvedmwjraa.supabase.co/functions/v1/tai-marzell/api/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type,id})});if(type==="clients")clientId=null;await refresh();notice("Registo apagado.")}catch(e){notice(e.message)}}
function applyTheme(theme){const name=theme==="raspberry"?"raspberry":"pink";document.documentElement.dataset.theme=name;document.body.dataset.accent=name;document.querySelector(`input[name="accent"][value="${name}"]`).checked=true;document.querySelector('meta[name="theme-color"]').content=name==="pink"?"#FF007F":"#E30B5D"}
function show(name){page=name;document.querySelectorAll(".page").forEach(el=>{el.hidden=el.id!==`page-${name}`;el.classList.toggle("is-active",!el.hidden)});document.querySelectorAll(".nav-item").forEach(el=>{const active=el.dataset.page===name;el.classList.toggle("is-active",active);active?el.setAttribute("aria-current","page"):el.removeAttribute("aria-current")});window.scrollTo(0,0);if(name==="clients"&&!clientId)renderClients()}
function render(){
  $("#metric-readings").textContent=data.readings.length;$("#metric-clients").textContent=data.clients.length;$("#metric-files").textContent=data.files.length;
  const revenue=data.sessions.reduce((n,x)=>n+(x.courtesy?0:Number(x.priceCents)||0),0);
  $("#metric-revenue").textContent=money(revenue);
  const recent=$("#home-sessions");recent.innerHTML=data.sessions.length?data.sessions.slice(0,5).map(s=>`<button class="recent-card" data-client="${html(s.clientId)}"><img src="/taimarzell/assets/card-back.svg" width="80" height="120" alt=""><span class="recent-copy"><strong>${html(byId(data.clients,s.clientId)?.name||"Cliente")}</strong><span class="recent-type">${html(s.readingName)}</span><span class="recent-date">${displayDate(s.createdAt)}</span></span><span class="status">${s.courtesy?"Cortesia":money(s.priceCents)}</span></button>`).join(""):`<div class="empty-state"><img src="/taimarzell/assets/card-back.svg" alt=""><strong>O histórico começa aqui</strong><p>Registe a primeira tiragem de um cliente.</p><button data-form="session">Adicionar tiragem</button></div>`;
  renderReadings();renderClients();renderFiles();renderReports();renderSettings();
}
function renderReadings(){
  const search=nameKey($("#search-readings").value),status=$("#filter-readings").value;
  const list=data.readings.filter(r=>(status==="all"||r.status===status)&&nameKey([r.name,r.description,byId(data.categories,r.categoryId)?.name,...(r.questions||[]),...(r.indications||[])].join(" ")).includes(search));
  const groups=new Map();
  for(const r of list){const category=byId(data.categories,r.categoryId)?.name||"Sem categoria";if(!groups.has(category))groups.set(category,[]);groups.get(category).push(r)}
  function tile(r){
    const q=r.questions||[],ind=r.indications||[],hasImage=Boolean(r.imageFileId);
    return '<article class="reading-tile"><div class="reading-cover"><img src="'+COVER_FALLBACK+'" '+(hasImage?'data-cover-file="'+html(r.imageFileId)+'"':'')+' alt="Imagem da tiragem"><div class="cover-actions">'+iconButton("data-set-cover",r.id,hasImage?"Trocar imagem":"Adicionar imagem",hasImage?"edit":"image")+(hasImage?iconButton("data-remove-cover",r.id,"Remover imagem","remove"):"")+'</div></div><div class="reading-content"><span class="status">'+(r.status==="active"?"Ativa":r.status==="paused"?"Pausada":"Arquivada")+'</span><h3>'+html(r.name)+'</h3><p>'+html(r.description||"Sem descrição.")+'</p><strong>'+money(r.priceCents)+(r.priceBrlCents!=null?" / "+brl(r.priceBrlCents):"")+'</strong><small>'+html(r.deliveryType)+'</small>'+(q.length||ind.length||r.questionGuidance?'<details><summary>Perguntas e indicações</summary><p>'+html(r.description||"")+'</p>'+(r.questionGuidance?'<p>'+html(r.questionGuidance)+'</p>':'')+(q.length?'<strong>O que a tiragem responde:</strong><ul>'+q.map(x=>'<li>'+html(x)+'</li>').join("")+'</ul>':'')+(ind.length?'<strong>Serve pra você se:</strong><ul>'+ind.map(x=>'<li>'+html(x)+'</li>').join("")+'</ul>':'')+'</details>':'')+'<div class="item-actions">'+iconButton("data-art",r.id,"Guardar arte","download")+iconButton("data-edit-reading",r.id,"Editar tiragem","edit")+iconButton("data-delete","readings:"+r.id,"Apagar tiragem","trash")+'</div></div></article>';
  }
  $("#readings-list").innerHTML=list.length?[...groups].sort(([a],[b])=>a.localeCompare(b,"pt")).map(([category,items])=>'<h3 class="catalog-section-title">'+html(category)+'</h3>'+items.sort((a,b)=>a.name.localeCompare(b.name,"pt")).map(tile).join("")).join(""):'<div class="empty-state">Nenhuma tiragem encontrada.</div>';
}
function renderClients(){const detail=$("#client-detail"),index=$("#clients-index"),client=byId(data.clients,clientId);index.hidden=Boolean(client);detail.hidden=!client;if(!client){const query=$("#search-clients").value.toLocaleLowerCase();const rows=data.clients.filter(c=>`${c.name} ${c.contact}`.toLocaleLowerCase().includes(query));$("#clients-list").innerHTML=rows.length?rows.map(c=>`<button class="client-tile" data-client="${html(c.id)}"><span>${html(c.name.slice(0,1).toUpperCase())}</span><strong>${html(c.name)}</strong><small>${data.sessions.filter(s=>s.clientId===c.id).length} tiragens</small></button>`).join(""):`<div class="empty-state">Nenhum cliente encontrado.</div>`;return}
  const sessions=data.sessions.filter(s=>s.clientId===client.id),notes=data.notes.filter(n=>n.clientId===client.id),files=data.files.filter(f=>f.clientId===client.id);
  detail.innerHTML=`<button class="text-button" data-back>Todos os clientes</button><div class="client-profile"><div><h3>${html(client.name)}</h3><p>${html(client.contact)}</p><p>${html(client.summary)}</p></div><button data-edit-client="${html(client.id)}">Editar ficha</button></div><div class="profile-actions"><button data-form="session">Adicionar tiragem</button><button data-form="note">Nova nota</button><button data-form="file">Anexar arquivo</button></div><h3>Histórico de tiragens</h3>${sessions.length?sessions.map(s=>`<article class="history-item"><div><strong>${html(s.readingName)}</strong><span>${displayDate(s.createdAt)} · ${s.courtesy?"Cortesia":money(s.priceCents)}</span></div>${(s.questions||[]).map(q=>`<p><b>${html(q.question)}</b> · ${html((q.cards||[]).join(", "))}</p>`).join("")}${s.taiInterpretation?`<p><b>Leitura da Tai:</b> ${html(s.taiInterpretation)}</p>`:""}${s.aiInterpretation?`<p><b>Interpretação da IA:</b> ${html(s.aiInterpretation)}</p>`:""}${s.notes?`<p>${html(s.notes)}</p>`:""}<button data-delete="sessions:${html(s.id)}">Apagar registo</button></article>`).join(""):`<div class="empty-state">Ainda não há tiragens.</div>`}<h3>Notas privadas</h3>${notes.map(n=>`<article class="note-item"><small>${html(n.kind)} · ${displayDate(n.createdAt)} · ${html(n.source)}</small><strong>${html(n.title)}</strong><p>${html(n.body)}</p><button data-delete="notes:${html(n.id)}">Apagar</button></article>`).join("")||`<div class="empty-state">Sem notas.</div>`}<h3>Arquivos</h3>${files.map(fileRow).join("")||`<div class="empty-state">Sem arquivos associados.</div>`}`;
}
function fileRow(f){return `<div class="file-row"><span>▣</span><div><strong>${html(f.name)}</strong><small>${html(f.category)} · ${displayDate(f.createdAt)}</small></div><button data-preview="${html(f.id)}">Abrir</button><button data-delete="files:${html(f.id)}">Apagar</button></div>`}
function renderFiles(){const query=$("#search-files").value.toLocaleLowerCase();const rows=data.files.filter(f=>`${f.name} ${f.category}`.toLocaleLowerCase().includes(query));$("#files-list").innerHTML=rows.map(fileRow).join("")||`<div class="empty-state">A biblioteca ainda está vazia.</div>`}
function renderReports(){const paid=data.sessions.filter(s=>!s.courtesy),total=paid.reduce((n,s)=>n+Number(s.priceCents||0),0);$("#reports-content").innerHTML=`<div><span>Recebido</span><strong>${money(total)}</strong><small>${paid.length} tiragens pagas</small></div><div><span>Tiragens realizadas</span><strong>${data.sessions.length}</strong><small>${data.sessions.length-paid.length} cortesias</small></div><div><span>Clientes</span><strong>${data.clients.length}</strong></div><div><span>Catálogo</span><strong>${data.readings.length}</strong><small>${data.readings.filter(r=>r.status==="active").length} ativas</small></div>`}
function renderSettings(){const s=data.settings;$("#setting-duration").value=s.durationMinutes||"";$("#setting-days").value=s.deliveryDays||"";$("#setting-delivery").value=s.deliveryType||"texto";$("#categories-list").innerHTML=data.categories.map(c=>`<div class="category-row"><span>${html(c.name)}</span><button data-edit-category="${html(c.id)}">Editar</button><button data-delete="categories:${html(c.id)}">Apagar</button></div>`).join("")}

const formTemplates={
  reading:(r)=>`<label>Nome<input name="name" required value="${html(r.name||"")}"></label><label>Descrição<textarea name="description" rows="4">${html(r.description||"")}</textarea></label><label>Preço (R$)<input name="priceBrl" type="number" min="0" step="0.01" value="${html(r.priceBrlCents!=null?r.priceBrlCents/100:"")}"></label><label>Perguntas (uma por linha)<textarea name="questions" rows="5">${html((r.questions||[]).join("\n"))}</textarea></label><label>Serve pra você se (uma indicação por linha)<textarea name="indications" rows="4">${html((r.indications||[]).join("\n"))}</textarea></label><label>Orientação para perguntas livres<textarea name="questionGuidance" rows="2">${html(r.questionGuidance||"")}</textarea></label><div class="form-two"><label>Preço (€)<input name="price" type="number" min="0" step="0.01" required value="${html(r.priceCents!=null?r.priceCents/100:"")}"></label><label>Estado<select name="status"><option value="active">Ativa</option><option value="paused">Pausada</option><option value="archived">Arquivada</option></select></label></div><div class="form-two"><label>Duração (minutos)<input name="durationMinutes" type="number" min="0" value="${html(r.durationMinutes??data.settings.durationMinutes??"")}"></label><label>Prazo (dias)<input name="deliveryDays" type="number" min="0" value="${html(r.deliveryDays??data.settings.deliveryDays??"")}"></label></div><label>Entrega<select name="deliveryType"><option>texto</option><option>áudio</option><option>vídeo</option><option>chamada</option><option>presencial</option></select></label><label>Categoria<select name="categoryId"><option value="">Sem categoria</option>${data.categories.map(c=>`<option value="${html(c.id)}">${html(c.name)}</option>`).join("")}</select></label><label>Etiquetas, separadas por vírgula<input name="tags" value="${html((r.tags||[]).join(", "))}"></label><label>Foto da tiragem<input name="image" type="file" accept="image/*"></label>`,
  client:(r)=>`<label>Nome<input name="name" required value="${html(r.name||"")}"></label><label>Contacto<input name="contact" value="${html(r.contact||"")}"></label><label>Resumo privado<textarea name="summary" rows="4">${html(r.summary||"")}</textarea></label>`,
  session:()=>`<label>Cliente<select name="clientId" required><option value="">Escolha um cliente</option>${data.clients.map(c=>`<option value="${html(c.id)}" ${c.id===clientId?"selected":""}>${html(c.name)}</option>`).join("")}</select></label><label>Tiragem<select name="readingId" id="reading-choice"><option value="">Tiragem avulsa</option>${data.readings.map(r=>`<option value="${html(r.id)}">${html(r.name)}</option>`).join("")}</select></label><label>Nome da tiragem<input name="readingName" required></label><div class="form-two"><label>Valor pago (€)<input name="price" type="number" min="0" step="0.01"></label><label class="check"><input name="courtesy" type="checkbox"> Cortesia / teste grátis</label></div><label>Perguntas e cartas <small>Uma linha por pergunta: Pergunta | Carta 1, Carta 2</small><textarea name="questions" rows="4"></textarea></label><label>Leitura da Tai<textarea name="taiInterpretation" rows="3"></textarea></label><label>Interpretação da IA<textarea name="aiInterpretation" rows="3"></textarea></label><label>Observações<textarea name="notes" rows="2"></textarea></label>`,
  note:()=>`<label>Tipo<select name="kind"><option value="contexto">Contexto</option><option value="preferencia">Preferência</option><option value="observacao">Observação</option><option value="acompanhamento">Acompanhamento</option></select></label><label>Título<input name="title" required></label><label>Nota<textarea name="body" required rows="5"></textarea></label>`,
  category:(r)=>`<label>Nome da categoria<input name="name" required value="${html(r.name||"")}"></label>`,
  file:()=>`<label>Arquivo<input name="file" type="file" required accept="image/*,audio/*,application/pdf,text/plain,video/mp4"></label><label>Categoria<input name="category" placeholder="Ex.: Baralhos"></label><label>Cliente (opcional)<select name="clientId"><option value="">Biblioteca geral</option>${data.clients.map(c=>`<option value="${html(c.id)}" ${c.id===clientId?"selected":""}>${html(c.name)}</option>`).join("")}</select></label>`,
  link:()=>`<label>Nome<input name="name" required></label><label>URL HTTPS<input name="url" type="url" required></label><label>Categoria<input name="category"></label><label>Cliente (opcional)<select name="clientId"><option value="">Biblioteca geral</option>${data.clients.map(c=>`<option value="${html(c.id)}">${html(c.name)}</option>`).join("")}</select></label>`
};
function openForm(type,record={}){editing={type,record};$("#dialog-title").textContent=({reading:"Tiragem",client:"Cliente",session:"Tiragem do cliente",note:"Nota do cliente",category:"Categoria",file:"Enviar arquivo",link:"Guardar link"})[type];$("#editor-form").innerHTML=formTemplates[type](record)+`<button type="submit" class="submit-button">Guardar</button>`;const f=$("#editor-form");if(type==="reading"){f.elements.status.value=record.status||"active";f.elements.deliveryType.value=record.deliveryType||data.settings.deliveryType||"texto";f.elements.categoryId.value=record.categoryId||""}$("#form-dialog").showModal()}
async function submitForm(event){event.preventDefault();const {type,record}=editing,form=event.currentTarget,values=Object.fromEntries(new FormData(form).entries());form.querySelector("button[type=submit]").disabled=true;
  try{
    if(type==="file"){
      const result=await request("https://znmdusgcrmmvedmwjraa.supabase.co/functions/v1/tai-marzell/api/upload",{method:"POST",body:new FormData(form)});await refresh();notice(`Arquivo ${result.result.name} guardado.`);
    }else{
      if(type==="reading"){
        values.tags=String(values.tags||"").split(",").map(x=>x.trim()).filter(Boolean);
        const file=form.elements.image.files[0];if(file){const payload=new FormData();payload.set("file",file);payload.set("category","Imagens de tiragens");const result=await request("https://znmdusgcrmmvedmwjraa.supabase.co/functions/v1/tai-marzell/api/upload",{method:"POST",body:payload});values.imageFileId=result.result.id}else values.imageFileId=record.imageFileId||null;
      }
      if(type==="session"){
        values.clientId=values.clientId||clientId;
        values.courtesy=Boolean(form.elements.courtesy.checked);
        values.questions=String(values.questions||"").split("\n").filter(Boolean).map(line=>{const [question,cards=""]=line.split("|");return{question:question.trim(),cards:cards.split(",").map(x=>x.trim()).filter(Boolean)}});
      }
      if(type==="note")values.clientId=clientId;
      if(type==="reading")Object.assign(values,packReading(values));
      const map={reading:"save_reading",client:"save_client",session:"add_session",note:"add_client_note",category:"save_category",link:"add_file_link"};
      await act(map[type],{...values,id:record.id||undefined});
    }
    $("#form-dialog").close();
  }catch(e){notice(e.message)}finally{form.querySelector("button[type=submit]").disabled=false}
}
async function fileBlobUrl(id){const path=`https://znmdusgcrmmvedmwjraa.supabase.co/functions/v1/tai-marzell/api/file/${encodeURIComponent(id)}`,headers=window.TaiHostedAuth?{Authorization:"Bearer "+await window.TaiHostedAuth.token()}:{};const response=await fetch(path,{headers});if(!response.ok)throw Error("Não foi possível abrir o arquivo.");return URL.createObjectURL(await response.blob())}
async function previewFile(id){const f=byId(data.files,id);if(!f)return;if(f.externalUrl){window.open(f.externalUrl,"_blank","noopener");return}try{const url=await fileBlobUrl(id),dialog=document.createElement("dialog");dialog.className="preview-dialog";dialog.innerHTML=`<div class="dialog-top"><h2>${html(f.name)}</h2><button aria-label="Fechar">×</button></div>${f.mimeType.startsWith("image/")?`<img src="${url}" alt="${html(f.name)}">`:f.mimeType.startsWith("audio/")?`<audio src="${url}" controls></audio>`:f.mimeType==="application/pdf"||f.mimeType.startsWith("text/")?`<iframe src="${url}" title="${html(f.name)}"></iframe>`:`<video src="${url}" controls></video>`}`;document.body.append(dialog);dialog.querySelector("button").onclick=()=>dialog.close();dialog.onclose=()=>{URL.revokeObjectURL(url);dialog.remove()};dialog.showModal()}catch(e){notice(e.message)}}
function wrap(ctx,value,x,y,maxWidth,lineHeight,maxLines){const words=String(value).split(/\s+/);let line="",count=0;for(const word of words){const next=line?`${line} ${word}`:word;if(ctx.measureText(next).width>maxWidth&&line){ctx.fillText(line,x,y+count*lineHeight);if(++count===maxLines)return;line=word}else line=next}if(line)ctx.fillText(line,x,y+count*lineHeight)}
async function exportArt(id){const r=byId(data.readings,id);if(!r)return;const canvas=document.createElement("canvas");canvas.width=1080;canvas.height=1350;const ctx=canvas.getContext("2d"),accent=document.documentElement.dataset.theme==="raspberry"?"#E30B5D":"#FF007F";const gradient=ctx.createLinearGradient(0,0,1080,1350);gradient.addColorStop(0,accent);gradient.addColorStop(1,"#350b2d");ctx.fillStyle=gradient;ctx.fillRect(0,0,1080,1350);ctx.strokeStyle="#E6C98C";ctx.lineWidth=5;ctx.strokeRect(38,38,1004,1274);ctx.strokeRect(57,57,966,1236);ctx.textAlign="center";ctx.fillStyle="#FFF4E4";ctx.font="70px Georgia";ctx.fillText("Tai Marzell",540,160);ctx.font="25px Arial";ctx.fillText("T I R A G E M   D E   T A R O T",540,215);const image=new Image();let blobUrl;try{const src=r.imageFileId?(blobUrl=await fileBlobUrl(r.imageFileId)):COVER_FALLBACK;await new Promise((resolve,reject)=>{image.onload=resolve;image.onerror=reject;image.src=src});ctx.drawImage(image,390,270,300,450)}catch{}finally{if(blobUrl)URL.revokeObjectURL(blobUrl)}ctx.font="bold 64px Georgia";wrap(ctx,r.name,540,805,880,75,2);ctx.font="34px Arial";wrap(ctx,r.description||"Uma leitura para olhar com atenção para a sua pergunta.",540,950,850,48,4);ctx.font="bold 55px Georgia";ctx.fillText(money(r.priceCents),540,1200);canvas.toBlob(blob=>{if(!blob)return;const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=`tiragem-${r.name.toLowerCase().replace(/[^a-z0-9]+/g,"-")}.png`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)},"image/png")}
document.addEventListener("click",async(event)=>{const target=event.target.closest("[data-page],[data-form],[data-client],[data-back],[data-edit-reading],[data-edit-client],[data-edit-category],[data-delete],[data-preview],[data-art],[data-set-cover],[data-remove-cover],[data-import-catalog]");if(!target)return;if(target.hasAttribute("data-import-catalog")){await importCatalog(true);return}if(target.dataset.setCover){chooseReadingImage(target.dataset.setCover);return}if(target.dataset.removeCover){if(confirm("Remover a imagem fixa desta tiragem? O arquivo ficará na biblioteca."))await setReadingImage(target.dataset.removeCover,null).catch(e=>notice(e.message));return}if(target.dataset.page)show(target.dataset.page);else if(target.dataset.form)openForm(target.dataset.form);else if(target.dataset.client){clientId=target.dataset.client;show("clients");renderClients()}else if(target.hasAttribute("data-back")){clientId=null;renderClients()}else if(target.dataset.editReading)openForm("reading",byId(data.readings,target.dataset.editReading));else if(target.dataset.editClient)openForm("client",byId(data.clients,target.dataset.editClient));else if(target.dataset.editCategory)openForm("category",byId(data.categories,target.dataset.editCategory));else if(target.dataset.delete){const [type,id]=target.dataset.delete.split(":");await remove(type,id,"este registo")}else if(target.dataset.preview)previewFile(target.dataset.preview);else if(target.dataset.art)exportArt(target.dataset.art)});
$("#editor-form").addEventListener("submit",submitForm);$("#close-dialog").addEventListener("click",()=>$("#form-dialog").close());
$("#editor-form").addEventListener("change",event=>{if(event.target.id==="reading-choice"){const r=byId(data.readings,event.target.value),form=event.currentTarget;form.elements.readingName.value=r?.name||"";form.elements.price.value=r?r.priceCents/100:"";if(!form.elements.questions.value.trim()||confirm("Substituir as perguntas atuais pelas desta tiragem?"))form.elements.questions.value=(r?.questions||[]).join("\n")}if(event.target.name==="courtesy")event.currentTarget.elements.price.disabled=event.target.checked});
["readings","clients","files"].forEach(kind=>{const field=$(`#search-${kind}`);field.addEventListener("input",()=>({readings:renderReadings,clients:renderClients,files:renderFiles})[kind]())});$("#filter-readings").addEventListener("change",renderReadings);
document.querySelectorAll('input[name="accent"]').forEach(input=>input.addEventListener("change",async()=>{applyTheme(input.value);try{await act("save_setting",{key:"theme",value:input.value})}catch(e){notice(e.message)}}));
[["setting-duration","durationMinutes"],["setting-days","deliveryDays"],["setting-delivery","deliveryType"]].forEach(([id,key])=>$("#"+id).addEventListener("change",e=>act("save_setting",{key,value:e.target.value}).catch(x=>notice(x.message))));
$("#export-backup").addEventListener("click",()=>{const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="tai-marzell-backup.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});
const importToolbar=document.createElement("div");importToolbar.id="catalog-import-actions";importToolbar.innerHTML='<button id="import-catalog" class="small-accent secondary" type="button" data-import-catalog>Importar catálogo (44)</button><span id="catalog-import-status" role="status" aria-live="polite"></span>';$("#page-readings").querySelector(".toolbar").after(importToolbar);
window.TaiHostedAuth.ready().then(async()=>{await refresh();await importCatalog()}).catch(e=>notice(e.message));if("serviceWorker" in navigator)navigator.serviceWorker.register("/taimarzell/sw.js").catch(()=>{});
const privatePreviewUrls=new Map();
const privatePreviewObserver=new MutationObserver(()=>{
  for(const [image,url] of privatePreviewUrls)if(!image.isConnected){URL.revokeObjectURL(url);privatePreviewUrls.delete(image)}
  document.querySelectorAll('img[data-cover-file]:not([data-private-loaded])').forEach(image=>{
    image.dataset.privateLoaded="1";
    fileBlobUrl(image.dataset.coverFile).then(url=>{if(image.isConnected){image.src=url;privatePreviewUrls.set(image,url)}else URL.revokeObjectURL(url)}).catch(()=>{});
  });
});
privatePreviewObserver.observe(document.body,{childList:true,subtree:true});
