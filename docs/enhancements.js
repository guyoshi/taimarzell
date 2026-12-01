/* Editing and theme controls for the private workspace. */
const themeColours={pink:"#FF007F",raspberry:"#E30B5D",petrol:"#082a33",noir:"#0b0c10",ivory:"#f7f3ed"};
applyTheme=function(theme){
  const name=Object.hasOwn(themeColours,theme)?theme:"pink";
  document.documentElement.dataset.theme=name;
  document.body.dataset.accent=name;
  const radio=document.querySelector(`input[name="accent"][value="${name}"]`);
  if(radio)radio.checked=true;
  document.querySelector('meta[name="theme-color"]').content=themeColours[name];
  localStorage.setItem("tai-theme",name);
};
applyTheme(localStorage.getItem("tai-theme")||"pink");

const iconAction=(action,id,label,icon)=>`<button type="button" class="icon-action" data-${action}="${html(id)}" aria-label="${html(label)}" title="${html(label)}"><svg aria-hidden="true"><use href="#i-${icon}"></use></svg></button>`;
const deleteAction=(type,id)=>iconAction("delete",`${type}:${id}`,"Apagar","trash");
const clientOptions=(selected)=>data.clients.map(c=>`<option value="${html(c.id)}" ${c.id===selected?"selected":""}>${html(c.name)}</option>`).join("");
const whenInput=(value)=>{if(!value)return"";const date=new Date(value);if(!Number.isFinite(date.getTime()))return"";return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}T${String(date.getHours()).padStart(2,"0")}:${String(date.getMinutes()).padStart(2,"0")}`};

renderReadings=function(){
  const query=$("#search-readings").value.toLocaleLowerCase(),status=$("#filter-readings").value;
  const list=data.readings.filter(r=>(status==="all"||r.status===status)&&`${r.name} ${r.description}`.toLocaleLowerCase().includes(query));
  $("#readings-list").innerHTML=list.map(r=>`<article class="reading-tile"><img src="${r.imageFileId?`https://znmdusgcrmmvedmwjraa.supabase.co/functions/v1/tai-marzell/api/file/${html(r.imageFileId)}`:"/taimarzell/assets/card-back.svg"}" alt="Carta da tiragem"><div><span class="status">${r.status==="active"?"Ativa":r.status==="paused"?"Pausada":"Arquivada"}</span><h3>${html(r.name)}</h3><p>${html(r.description||"Sem descrição.")}</p><strong>${money(r.priceCents)}</strong><small>${html(byId(data.categories,r.categoryId)?.name||"Sem categoria")} · ${html(r.deliveryType)}</small><div class="item-actions">${iconAction("art",r.id,"Guardar arte","art")}${iconAction("edit-reading",r.id,"Editar tiragem","edit")}${deleteAction("readings",r.id)}</div></div></article>`).join("")||`<div class="empty-state">Nenhuma tiragem encontrada.</div>`;
};
fileRow=function(f){return `<div class="file-row"><span aria-hidden="true">${f.externalUrl?"↗":"✧"}</span><div><strong>${html(f.name)}</strong><small>${html(f.category||"Sem categoria")} · ${displayDate(f.createdAt)}</small></div><div class="row-actions">${iconAction("preview",f.id,"Abrir arquivo","eye")}${iconAction("edit-file",f.id,"Editar arquivo","edit")}${deleteAction("files",f.id)}</div></div>`};
renderClients=function(){
  const detail=$("#client-detail"),index=$("#clients-index"),client=byId(data.clients,clientId);
  index.hidden=Boolean(client);detail.hidden=!client;
  if(!client){const query=$("#search-clients").value.toLocaleLowerCase();const rows=data.clients.filter(c=>`${c.name} ${c.contact}`.toLocaleLowerCase().includes(query));$("#clients-list").innerHTML=rows.map(c=>`<button class="client-tile" data-client="${html(c.id)}"><span>${html(c.name.slice(0,1).toUpperCase())}</span><strong>${html(c.name)}</strong><small>${data.sessions.filter(s=>s.clientId===c.id).length} tiragens</small></button>`).join("")||`<div class="empty-state">Nenhum cliente encontrado.</div>`;return}
  const sessions=data.sessions.filter(s=>s.clientId===client.id),notes=data.notes.filter(n=>n.clientId===client.id),files=data.files.filter(f=>f.clientId===client.id);
  detail.innerHTML=`<button class="text-button" data-back>Todos os clientes</button><div class="client-profile"><div><h3>${html(client.name)}</h3><p>${html(client.contact)}</p><p>${html(client.summary)}</p></div>${iconAction("edit-client",client.id,"Editar ficha","edit")}</div><div class="profile-actions"><button data-form="session">Adicionar tiragem</button><button data-form="note">Nova nota</button><button data-form="file">Anexar arquivo</button></div><h3>Histórico de tiragens</h3>${sessions.map(s=>`<article class="history-item"><div><strong>${html(s.readingName)}</strong><span>${displayDate(s.createdAt)} · ${s.courtesy?"Cortesia":money(s.priceCents)}</span></div>${(s.questions||[]).map(q=>`<p><b>${html(q.question)}</b> · ${html((q.cards||[]).join(", "))}</p>`).join("")}${s.taiInterpretation?`<p><b>Leitura da Tai:</b> ${html(s.taiInterpretation)}</p>`:""}${s.aiInterpretation?`<p><b>Interpretação da IA:</b> ${html(s.aiInterpretation)}</p>`:""}${s.notes?`<p>${html(s.notes)}</p>`:""}<div class="row-actions">${iconAction("edit-session",s.id,"Editar tiragem realizada","edit")}${deleteAction("sessions",s.id)}</div></article>`).join("")||`<div class="empty-state">Ainda não há tiragens.</div>`}<h3>Notas privadas</h3>${notes.map(n=>`<article class="note-item"><small>${html(n.kind)} · ${displayDate(n.createdAt)} · ${html(n.source)}</small><strong>${html(n.title)}</strong><p>${html(n.body)}</p><div class="row-actions">${iconAction("edit-note",n.id,"Editar nota","edit")}${deleteAction("notes",n.id)}</div></article>`).join("")||`<div class="empty-state">Sem notas.</div>`}<h3>Arquivos</h3>${files.map(fileRow).join("")||`<div class="empty-state">Sem arquivos associados.</div>`}`;
};

formTemplates.session=(r)=>`<label>Cliente<select name="clientId" required><option value="">Escolha um cliente</option>${clientOptions(r.clientId||clientId)}</select></label><label>Tiragem<select name="readingId" id="reading-choice"><option value="">Tiragem avulsa</option>${data.readings.map(x=>`<option value="${html(x.id)}" ${x.id===r.readingId?"selected":""}>${html(x.name)}</option>`).join("")}</select></label><label>Nome da tiragem<input name="readingName" required value="${html(r.readingName||"")}"></label><label>Data da tiragem<input name="performedAt" type="datetime-local" required value="${whenInput(r.createdAt||new Date())}"></label><div class="form-two"><label>Valor pago (€)<input name="price" type="number" min="0" step="0.01" value="${html(r.priceCents!=null?r.priceCents/100:"")}"></label><label class="check"><input name="courtesy" type="checkbox" ${r.courtesy?"checked":""}> Cortesia / teste grátis</label></div><label>Perguntas e cartas <small>Uma linha por pergunta: Pergunta | Carta 1, Carta 2</small><textarea name="questions" rows="4">${html((r.questions||[]).map(q=>`${q.question} | ${(q.cards||[]).join(", ")}`).join("\n"))}</textarea></label><label>Leitura da Tai<textarea name="taiInterpretation" rows="3">${html(r.taiInterpretation||"")}</textarea></label><label>Interpretação da IA<textarea name="aiInterpretation" rows="3">${html(r.aiInterpretation||"")}</textarea></label><label>Observações<textarea name="notes" rows="2">${html(r.notes||"")}</textarea></label>`;
formTemplates.note=(r)=>`<label>Tipo<select name="kind"><option value="contexto">Contexto</option><option value="preferencia">Preferência</option><option value="observacao">Observação</option><option value="acompanhamento">Acompanhamento</option></select></label><label>Título<input name="title" required value="${html(r.title||"")}"></label><label>Nota<textarea name="body" required rows="5">${html(r.body||"")}</textarea></label>`;
formTemplates.file=(r)=>`<label>Nome<input name="name" value="${html(r.name||"")}" ${r.id?"required":""}></label><label>${r.id?"Substituir arquivo (opcional)":"Arquivo"}<input name="file" type="file" ${r.id?"":"required"} accept="image/*,audio/*,application/pdf,text/plain,video/mp4"></label><label>Categoria<input name="category" value="${html(r.category||"")}" placeholder="Ex.: Baralhos"></label><label>Cliente (opcional)<select name="clientId"><option value="">Biblioteca geral</option>${clientOptions(r.clientId||clientId)}</select></label>`;
formTemplates.link=(r)=>`<label>Nome<input name="name" required value="${html(r.name||"")}"></label><label>URL HTTPS<input name="url" type="url" required value="${html(r.externalUrl||"")}"></label><label>Categoria<input name="category" value="${html(r.category||"")}"></label><label>Cliente (opcional)<select name="clientId"><option value="">Biblioteca geral</option>${clientOptions(r.clientId||clientId)}</select></label>`;
openForm=function(type,record={}){if(!record)record={};editing={type,record};$("#dialog-title").textContent=(record.id?"Editar ":"Nova ")+({reading:"tiragem",client:"ficha",session:"tiragem do cliente",note:"nota do cliente",category:"categoria",file:"arquivo",link:"link"})[type];$("#editor-form").innerHTML=formTemplates[type](record)+`<button type="submit" class="submit-button">Guardar</button>`;const form=$("#editor-form");if(type==="reading"){form.elements.status.value=record.status||"active";form.elements.deliveryType.value=record.deliveryType||data.settings.deliveryType||"texto";form.elements.categoryId.value=record.categoryId||""}if(type==="note")form.elements.kind.value=record.kind||"contexto";if(type==="session"&&record.courtesy)form.elements.price.disabled=true;$("#form-dialog").showModal()};

$("#editor-form").removeEventListener("submit",submitForm);
$("#editor-form").addEventListener("submit",async event=>{
  event.preventDefault();const {type,record}=editing,form=event.currentTarget,values=Object.fromEntries(new FormData(form).entries()),button=form.querySelector('button[type="submit"]');button.disabled=true;
  try{
    if(type==="file"){
      const replacement=form.elements.file.files[0];
      if(record.id&&!replacement)await act("save_file",{id:record.id,name:values.name,category:values.category,clientId:values.clientId||null});
      else{const payload=new FormData(form);if(record.id)payload.set("id",record.id);const result=await request("https://znmdusgcrmmvedmwjraa.supabase.co/functions/v1/tai-marzell/api/upload",{method:"POST",body:payload});await refresh();notice(`Arquivo ${result.result.name} guardado.`)}
    }else{
      if(type==="reading"){
        values.tags=String(values.tags||"").split(",").map(x=>x.trim()).filter(Boolean);
        const image=form.elements.image.files[0];if(image){const payload=new FormData();payload.set("file",image);payload.set("category","Imagens de tiragens");const result=await request("https://znmdusgcrmmvedmwjraa.supabase.co/functions/v1/tai-marzell/api/upload",{method:"POST",body:payload});values.imageFileId=result.result.id}else values.imageFileId=record.imageFileId||null;
      }
      if(type==="session"){
        values.clientId=values.clientId||clientId;
        values.courtesy=form.elements.courtesy.checked;
        values.performedAt=new Date(values.performedAt).toISOString();
        values.questions=String(values.questions||"").split("\n").filter(Boolean).map(line=>{const [question,cards=""]=line.split("|");return{question:question.trim(),cards:cards.split(",").map(x=>x.trim()).filter(Boolean)}});
      }
      if(type==="note")values.clientId=record.clientId||clientId;
      const action={reading:"save_reading",client:"save_client",session:"add_session",note:"add_client_note",category:"save_category",link:record.id?"save_file":"add_file_link"}[type];
      await act(action,{...values,id:record.id||undefined});
    }
    $("#form-dialog").close();
  }catch(error){notice(error.message)}finally{button.disabled=false}
});
document.addEventListener("click",event=>{
  const target=event.target.closest("[data-edit-session],[data-edit-note],[data-edit-file]");if(!target)return;
  if(target.dataset.editSession){const record=byId(data.sessions,target.dataset.editSession);if(record){clientId=record.clientId;openForm("session",record)}}
  if(target.dataset.editNote){const record=byId(data.notes,target.dataset.editNote);if(record){clientId=record.clientId;openForm("note",record)}}
  if(target.dataset.editFile){const record=byId(data.files,target.dataset.editFile);if(record)openForm(record.externalUrl?"link":"file",record)}
});
$("#filter-readings").addEventListener("change",renderReadings);


// WhatsApp and two-way access to the client's reading history.
formTemplates.client=(r)=>`<label>Nome<input name="name" required value="${html(r.name||"")}"></label><label>Contacto<input name="contact" value="${html(r.contact||"")}"></label><label>WhatsApp com indicativo internacional<input name="whatsapp" type="tel" inputmode="tel" placeholder="+351 912 345 678" value="${html(r.whatsapp||"")}"></label><label>Resumo privado<textarea name="summary" rows="4">${html(r.summary||"")}</textarea></label>`;
function whatsappNumber(client){
  for(const entry of [client?.whatsapp,client?.contact]){
    const raw=String(entry||"").trim();
    if(!/^\+?[\d\s().-]+$/.test(raw))continue;
    const digits=raw.replace(/\D/g,"").replace(/^00/,"");
    if(/^[1-9]\d{10,14}$/.test(digits))return digits;
  }
  return null;
}
function whatsappClient(client,message=""){
  const phone=whatsappNumber(client);
  if(!phone){notice("Adicione à ficha do cliente o WhatsApp com indicativo, como +351 ou +55.");return}
  const url=`https://wa.me/${phone}${message?`?text=${encodeURIComponent(message)}`:""}`;
  window.open(url,"_blank","noopener,noreferrer");
}
const readingTileRender=renderReadings;
renderReadings=function(){
  readingTileRender();
  for(const tile of $("#readings-list").querySelectorAll(".reading-tile")){
    const id=tile.querySelector("[data-edit-reading]")?.dataset.editReading;
    if(!id)continue;
    tile.querySelector(".item-actions").insertAdjacentHTML("beforeend",iconAction("assign-reading",id,"Registrar para cliente","assign")+iconAction("share-reading",id,"Enviar pelo WhatsApp","whatsapp"));
  }
};
const clientDetailRender=renderClients;
renderClients=function(){
  clientDetailRender();
  const client=byId(data.clients,clientId);
  if(!client)return;
  $("#client-detail .profile-actions").insertAdjacentHTML("beforeend",iconAction("whatsapp-client",client.id,"Conversar pelo WhatsApp","whatsapp"));
  const sessions=data.sessions.filter(s=>s.clientId===client.id);
  $("#client-detail").querySelectorAll(".history-item").forEach((item,index)=>item.querySelector(".row-actions")?.insertAdjacentHTML("beforeend",iconAction("share-session",sessions[index].id,"Enviar leitura pelo WhatsApp","whatsapp")));
};
function shareText(record,client){
  if(record.kind==="history"){
    const session=record.session;
    const questions=(session.questions||[]).map(q=>`${q.question}\nCartas: ${(q.cards||[]).join(", ")}`).join("\n\n");
    return `Olá, ${client.name}! Segue a leitura da sua tiragem “${session.readingName}”.${questions?`\n\n${questions}`:""}${session.taiInterpretation?`\n\nLeitura da Tai:\n${session.taiInterpretation}`:""}\n\nTai Marzell`;
  }
  const reading=record.reading;
  return `Olá, ${client.name}! Veja esta tiragem da Tai Marzell: *${reading.name}*.${reading.description?`\n\n${reading.description}`:""}\n\nValor: ${money(reading.priceCents)}.\nEntrega: ${reading.deliveryType||"a combinar"}.`;
}
const originalOpenForm=openForm;
openForm=function(type,record={}){
  if(type!=="share"){originalOpenForm(type,record);return}
  editing={type,record};
  const selected=record.kind==="history"?record.session.clientId:"";
  $("#dialog-title").textContent=record.kind==="history"?"Enviar leitura":"Enviar tiragem";
  $("#editor-form").innerHTML=`<label>Cliente<select name="clientId" required><option value="">Escolha um cliente</option>${clientOptions(selected)}</select></label><label>Mensagem para revisar<textarea name="message" required rows="9"></textarea></label><p class="share-hint">O WhatsApp abrirá com a mensagem pronta. Confira o destinatário e toque em enviar por lá.${record.kind==="catalog"?" Para enviar a imagem, guarde a arte da tiragem e anexe no WhatsApp.":""}</p><button type="submit" class="submit-button">Abrir WhatsApp</button>`;
  const select=$("#editor-form").elements.clientId;
  if(record.kind==="history")select.disabled=true;
  const update=()=>{$("#editor-form").elements.message.value=shareText(record,byId(data.clients,select.value)||{name:"cliente"})};
  select.addEventListener("change",update);update();
  $("#form-dialog").showModal();
};
$("#editor-form").addEventListener("submit",event=>{
  if(editing?.type!=="share")return;
  event.preventDefault();event.stopImmediatePropagation();
  const form=event.currentTarget,selected=editing.record.kind==="history"?editing.record.session.clientId:form.elements.clientId.value;
  const client=byId(data.clients,selected);
  if(!client){notice("Escolha um cliente.");return}
  if(!whatsappNumber(client)){notice("Este cliente ainda não tem WhatsApp com indicativo. Edite a ficha antes de enviar.");return}
  whatsappClient(client,form.elements.message.value.trim());
  $("#form-dialog").close();
},true);
document.addEventListener("click",event=>{
  const target=event.target.closest("[data-whatsapp-client],[data-assign-reading],[data-share-reading],[data-share-session]");
  if(!target)return;
  if(target.dataset.whatsappClient){whatsappClient(byId(data.clients,target.dataset.whatsappClient));return}
  if(target.dataset.assignReading){const reading=byId(data.readings,target.dataset.assignReading);if(reading){clientId=null;openForm("session",{readingId:reading.id,readingName:reading.name,priceCents:reading.priceCents})}return}
  if(target.dataset.shareReading){const reading=byId(data.readings,target.dataset.shareReading);if(reading)openForm("share",{kind:"catalog",reading});return}
  if(target.dataset.shareSession){const session=byId(data.sessions,target.dataset.shareSession);if(session)openForm("share",{kind:"history",session})}
});
$("#filter-readings").addEventListener("change",renderReadings);


