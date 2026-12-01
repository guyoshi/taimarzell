// Build script replaces this marker with the small, versioned app shell.
const ASSETS = __ASSETS__;
const prefix = "data/";
const valid = new Set(["readings", "clients", "sessions", "notes", "categories", "files", "settings"]);
const today = () => new Date().toISOString();
const uid = () => crypto.randomUUID();
const clean = (v, max=5000) => String(v ?? "").trim().slice(0,max);
const required = (v,label,max=200) => { const s=clean(v,max); if(!s)throw Error(`${label} é obrigatório.`); return s; };
const euros = (v) => { const n=Number(v??0); if(!Number.isFinite(n)||n<0||n>1000000)throw Error("Valor inválido."); return Math.round(n*100); };
const arr = (v) => Array.isArray(v)?v:[];
const json = (v,status=200) => Response.json(v,{status,headers:{"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
const key = (type,id) => `${prefix}${type}/${id}.json`;
async function item(bucket,type,id){if(!valid.has(type)||!id)return null;const obj=await bucket.get(key(type,id));return obj?await obj.json():null}
async function put(bucket,type,record){await bucket.put(key(type,record.id),JSON.stringify(record),{httpMetadata:{contentType:"application/json"}});return record}
async function list(bucket,type){
  const keys=[];let cursor;
  do {const batch=await bucket.list({prefix:`${prefix}${type}/`,cursor,limit:1000});keys.push(...batch.objects.map(x=>x.key));cursor=batch.truncated?batch.cursor:undefined}while(cursor);
  const out=[];
  for(let i=0;i<keys.length;i+=25){const chunk=await Promise.all(keys.slice(i,i+25).map(async k=>{const o=await bucket.get(k);return o?await o.json():null}));out.push(...chunk.filter(Boolean))}
  return out;
}
async function seed(bucket){
  if(await item(bucket,"settings","categoriesSeeded"))return;
  for(const [id,name] of [["amor","Amor"],["carreira","Carreira"],["autoconhecimento","Autoconhecimento"],["familia","Família"],["espiritualidade","Espiritualidade"]]){if(!await item(bucket,"categories",id))await put(bucket,"categories",{id,name,createdAt:today()})}
  await put(bucket,"settings",{id:"categoriesSeeded",value:"1"});
}
async function snapshot(bucket){
  await seed(bucket);
  const [readings,clients,sessions,notes,files,categories,settings]=await Promise.all(["readings","clients","sessions","notes","files","categories","settings"].map(t=>list(bucket,t)));
  readings.sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt));clients.sort((a,b)=>a.name.localeCompare(b.name,"pt"));
  sessions.sort((a,b)=>b.createdAt.localeCompare(a.createdAt));notes.sort((a,b)=>b.createdAt.localeCompare(a.createdAt));files.sort((a,b)=>b.createdAt.localeCompare(a.createdAt));
  return {readings,clients,sessions,notes,files,categories:categories.sort((a,b)=>a.name.localeCompare(b.name,"pt")),settings:Object.fromEntries(settings.map(x=>[x.id,x.value]))};
}
async function execute(bucket,action,input){
  const now=today();
  if(action==="save_category"){
    const old=await item(bucket,"categories",input.id);
    return put(bucket,"categories",{id:old?.id||uid(),name:required(input.name,"Nome",80),createdAt:old?.createdAt||now});
  }
  if(action==="save_reading"){
    const old=await item(bucket,"readings",input.id);
    const duration=input.durationMinutes===""||input.durationMinutes==null?null:Number(input.durationMinutes);
    const days=input.deliveryDays===""||input.deliveryDays==null?null:Number(input.deliveryDays);
    if(duration!==null&&(!Number.isInteger(duration)||duration<0||duration>1440))throw Error("Duração inválida.");
    if(days!==null&&(!Number.isInteger(days)||days<0||days>365))throw Error("Prazo inválido.");
    const record={id:old?.id||uid(),name:required(input.name,"Nome",160),description:clean(input.description,8000),priceCents:euros(input.price),durationMinutes:duration,deliveryDays:days,deliveryType:["texto","áudio","vídeo","chamada","presencial"].includes(input.deliveryType)?input.deliveryType:"texto",categoryId:clean(input.categoryId,80)||null,tags:arr(input.tags).map(x=>clean(x,40)).filter(Boolean).slice(0,20),status:["active","paused","archived"].includes(input.status)?input.status:"active",imageFileId:clean(input.imageFileId,80)||null,createdAt:old?.createdAt||now,updatedAt:now};
    return put(bucket,"readings",record);
  }
  if(action==="save_client"){
    const old=await item(bucket,"clients",input.id);
    return put(bucket,"clients",{id:old?.id||uid(),name:required(input.name,"Nome",160),contact:clean(input.contact,500),whatsapp:input.whatsapp===undefined?old?.whatsapp||"":clean(input.whatsapp,40),summary:clean(input.summary,8000),createdAt:old?.createdAt||now,updatedAt:now});
  }
  if(action==="add_session"){
    const old=input.id?await item(bucket,"sessions",input.id):null;
    if(input.id&&!old)throw Error("Tiragem do histórico não encontrada.");
    const clientId=required(input.clientId,"Cliente",80),client=await item(bucket,"clients",clientId);
    if(!client)throw Error("Cliente não encontrado.");
    const readingId=clean(input.readingId,80)||null,reading=readingId?await item(bucket,"readings",readingId):null;
    const courtesy=Boolean(input.courtesy);
    const priceCents=courtesy?0:input.price==null||input.price===""?(reading?.priceCents||0):euros(input.price);
    const questions=arr(input.questions).slice(0,30).map(q=>({question:clean(q.question,1000),cards:arr(q.cards).map(c=>clean(c,100)).filter(Boolean).slice(0,30)}));
    const performedAt=input.performedAt?new Date(input.performedAt):old?new Date(old.createdAt):new Date();
    if(Number.isNaN(performedAt.getTime())||performedAt.getTime()>Date.now()+86_400_000)throw Error("Data da tiragem inválida.");
    return put(bucket,"sessions",{id:old?.id||uid(),clientId,readingId,readingName:required(input.readingName||reading?.name,"Tiragem",160),priceCents,courtesy,questions,taiInterpretation:clean(input.taiInterpretation,30000),aiInterpretation:clean(input.aiInterpretation,30000),notes:clean(input.notes,10000),createdAt:performedAt.toISOString(),updatedAt:now});
  }
  if(action==="add_client_note"){
    const old=input.id?await item(bucket,"notes",input.id):null;
    if(input.id&&!old)throw Error("Nota não encontrada.");
    const clientId=required(input.clientId,"Cliente",80);
    if(!await item(bucket,"clients",clientId))throw Error("Cliente não encontrado.");
    return put(bucket,"notes",{id:old?.id||uid(),clientId,kind:["contexto","preferencia","observacao","acompanhamento"].includes(input.kind)?input.kind:"observacao",title:required(input.title,"Título",160),body:required(input.body,"Nota",12000),source:old?.source|| (input.source==="ai"?"ai":"manual"),createdAt:old?.createdAt||now,updatedAt:now});
  }
  if(action==="save_setting"){
    const id=required(input.key,"Chave",80);
    if(!["durationMinutes","deliveryDays","deliveryType","fileCategories","theme"].includes(id))throw Error("Configuração desconhecida.");
    let value=clean(input.value,2000);
    if(id==="theme"&&!['pink','raspberry','petrol','noir','ivory'].includes(value))throw Error("Tema inválido.");
    return put(bucket,"settings",{id,value,updatedAt:now});
  }
  if(action==="save_file"){
    const old=await item(bucket,"files",required(input.id,"Arquivo",80));
    if(!old)throw Error("Arquivo não encontrado.");
    const externalUrl=old.externalUrl?required(input.url,"Ligação",2000):null;
    if(externalUrl&&!/^https:\/\//i.test(externalUrl))throw Error("A ligação deve começar por https://.");
    return put(bucket,"files",{...old,name:required(input.name,"Nome",200),category:clean(input.category,80)||"Geral",clientId:clean(input.clientId,80)||null,externalUrl,updatedAt:now});
  }
  if(action==="add_file_link"){
    const url=required(input.url,"Ligação",2000);
    if(!/^https:\/\//i.test(url))throw Error("A ligação deve começar por https://.");
    return put(bucket,"files",{id:uid(),name:required(input.name,"Nome",200),mimeType:"text/uri-list",size:0,externalUrl:url,storageKey:null,category:clean(input.category,80)||"Geral",clientId:clean(input.clientId,80)||null,sessionId:clean(input.sessionId,80)||null,createdAt:now});
  }
  throw Error("Ação desconhecida.");
}
async function remove(bucket,type,id){
  if(!["readings","clients","sessions","notes","categories","files"].includes(type))throw Error("Tipo desconhecido.");
  const record=await item(bucket,type,id);
  if(!record)throw Error("Registo não encontrado.");
  if(type==="clients"){
    const sessions=await list(bucket,"sessions");if(sessions.some(s=>s.clientId===id))throw Error("Este cliente tem histórico. Apague primeiro as tiragens do histórico.");
  }
  if(type==="files"&&record.storageKey)await bucket.delete(record.storageKey);
  await bucket.delete(key(type,id));return {ok:true};
}
const schema={type:"object",additionalProperties:false};
const txt=(description)=>({type:"string",description});
const tool=(name,description,properties,required=[])=>({name,description,inputSchema:{...schema,properties,required}});
const tools=[
  tool("list_readings","Ler o catálogo e os preços da Tai.",{}),
  tool("list_clients","Procurar clientes antes de alterar a ficha ou guardar um histórico.",{query:txt("Parte do nome; vazio lista todos.")}),
  tool("get_client_history","Ler a ficha, as leituras, as notas e os arquivos de um cliente por ID.",{clientId:txt("ID exato retornado por list_clients.")},["clientId"]),
  tool("save_reading","Criar ou editar uma tiragem; preço em euros. Use o ID existente para editar.",{id:txt("ID existente opcional."),name:txt("Nome."),description:txt("Descrição."),price:{type:"number"},durationMinutes:{type:"integer"},deliveryDays:{type:"integer"},deliveryType:{type:"string",enum:["texto","áudio","vídeo","chamada","presencial"]},categoryId:txt("ID da categoria."),tags:{type:"array",items:{type:"string"}},status:{type:"string",enum:["active","paused","archived"]},imageFileId:txt("ID de imagem guardada no site.")},["name","price"]),
  tool("save_client","Criar ou editar uma ficha de cliente. Use o ID existente para editar.",{id:txt("ID opcional."),name:txt("Nome."),contact:txt("Contacto."),whatsapp:txt("Telefone WhatsApp com indicativo internacional, como +351 ou +55."),summary:txt("Resumo privado.")},["name"]),
  tool("register_reading_for_client","Registar ou editar uma tiragem já paga, preservando perguntas, cartas, leitura da Tai e interpretação da IA. Use o ID para editar.",{id:txt("ID existente opcional."),clientId:txt("ID exato do cliente."),readingId:txt("ID da tiragem no catálogo."),readingName:txt("Nome para tiragem avulsa."),price:{type:"number",description:"Valor personalizado em euros; omita para usar o catálogo."},courtesy:{type:"boolean"},performedAt:txt("Data e hora da realização em ISO 8601."),questions:{type:"array",items:{type:"object",properties:{question:{type:"string"},cards:{type:"array",items:{type:"string"}}},required:["question","cards"]}},taiInterpretation:txt("Leitura da Tai."),aiInterpretation:txt("Interpretação da IA."),notes:txt("Observações.")},["clientId"]),
  tool("save_client_note","Criar ou editar nota datada do cliente. Use o ID existente para editar sem alterar a origem.",{id:txt("ID existente opcional."),clientId:txt("ID exato do cliente."),kind:{type:"string",enum:["contexto","preferencia","observacao","acompanhamento"]},title:txt("Título."),body:txt("Conteúdo verificado.")},["clientId","kind","title","body"]),
  tool("save_file","Editar nome, categoria, cliente e endereço de um arquivo ou link existente.",{id:txt("ID do arquivo."),name:txt("Nome."),category:txt("Categoria."),clientId:txt("ID do cliente opcional."),url:txt("URL HTTPS para links.")},["id","name"]),
  tool("add_file_link","Guardar uma ligação HTTPS na biblioteca ou ficha de cliente. Arquivos locais são enviados pelo painel.",{name:txt("Nome."),url:txt("URL HTTPS."),category:txt("Categoria."),clientId:txt("ID opcional do cliente.")},["name","url"]),
  tool("list_files","Listar arquivos e ligações guardados.",{clientId:txt("Filtrar pelo cliente."),category:txt("Filtrar categoria.")}),
];
const rpc=(id,result)=>json({jsonrpc:"2.0",id,result});
const toolContent=(value)=>({content:[{type:"text",text:JSON.stringify(value)}]});
async function mcp(request,bucket){
  let body;try{body=await request.json()}catch{return json({jsonrpc:"2.0",id:null,error:{code:-32700,message:"JSON inválido."}})}
  const id=body.id??null,args=body.params?.arguments||{},name=body.params?.name;
  if(body.method==="server/discover")return rpc(id,{supportedVersions:["2026-07-28"],capabilities:{tools:{}}});
  if(body.method==="tools/list")return rpc(id,{tools});
  if(body.method!=="tools/call")return json({jsonrpc:"2.0",id,error:{code:-32601,message:"Método desconhecido."}});
  try{
    const data=await snapshot(bucket);
    if(name==="list_readings")return rpc(id,toolContent({readings:data.readings,categories:data.categories}));
    if(name==="list_clients")return rpc(id,toolContent(data.clients.filter(x=>x.name.toLowerCase().includes(clean(args.query).toLowerCase()))));
    if(name==="get_client_history"){
      const client=data.clients.find(x=>x.id===args.clientId);if(!client)throw Error("Cliente não encontrado.");
      return rpc(id,toolContent({client,sessions:data.sessions.filter(x=>x.clientId===args.clientId),notes:data.notes.filter(x=>x.clientId===args.clientId),files:data.files.filter(x=>x.clientId===args.clientId)}));
    }
    if(name==="list_files")return rpc(id,toolContent(data.files.filter(x=>(!args.clientId||x.clientId===args.clientId)&&(!args.category||x.category===args.category)).map(x=>({...x,viewUrl:`/api/file/${x.id}`}))));
    const action={save_reading:"save_reading",save_client:"save_client",register_reading_for_client:"add_session",save_client_note:"add_client_note",add_file_link:"add_file_link",save_file:"save_file"}[name];
    if(!action)throw Error("Ferramenta desconhecida.");
    return rpc(id,toolContent(await execute(bucket,action,{...args,source:name==="save_client_note"?"ai":"manual"})));
  }catch(e){return rpc(id,{content:[{type:"text",text:e.message||"Erro inesperado."}],isError:true})}
}
const staticResponse=(path)=>{const entry=ASSETS[path];if(!entry)return null;return new Response(entry.base64?Uint8Array.from(atob(entry.content),c=>c.charCodeAt(0)):entry.content,{headers:{"Content-Type":entry.type,"Cache-Control":path==="/"?"private, no-store":"private, max-age=3600","X-Content-Type-Options":"nosniff"}})};
export default {async fetch(request,env){
  const url=new URL(request.url),path=url.pathname;
  if(!request.headers.get("oai-authenticated-user-id"))return new Response("Acesso privado",{status:401});
  if(!env.BUCKET)return new Response("Armazenamento indisponível",{status:503});
  if(path==="/mcp"&&request.method==="POST")return mcp(request,env.BUCKET);
  if(path==="/api/snapshot"&&request.method==="GET")return json(await snapshot(env.BUCKET));
  if(path==="/api/action"&&request.method==="POST"){
    if(request.headers.get("origin")&&request.headers.get("origin")!==url.origin)return json({error:"Origem inválida."},403);
    try{const {action,input}=await request.json();return json({result:await execute(env.BUCKET,action,input||{})})}catch(e){return json({error:e.message||"Erro inesperado."},400)}
  }
  if(path==="/api/delete"&&request.method==="POST"){
    if(request.headers.get("origin")&&request.headers.get("origin")!==url.origin)return json({error:"Origem inválida."},403);
    try{const {type,id}=await request.json();return json(await remove(env.BUCKET,type,id))}catch(e){return json({error:e.message||"Erro inesperado."},400)}
  }
  if(path==="/api/upload"&&request.method==="POST"){
    if(request.headers.get("origin")&&request.headers.get("origin")!==url.origin)return json({error:"Origem inválida."},403);
    try{const form=await request.formData(),file=form.get("file");if(!(file instanceof File)||!file.size||file.size>20_000_000)throw Error("Escolha um arquivo de até 20 MB.");
      if(!["image/","audio/","application/pdf","text/plain","video/mp4"].some(x=>file.type.startsWith(x)))throw Error("Tipo não permitido.");
      const previous=form.get("id")?await item(env.BUCKET,"files",clean(form.get("id"),80)):null;
      if(form.get("id")&&!previous)throw Error("Arquivo não encontrado.");
      const id=previous?.id||uid(),storageKey=previous?.storageKey||`uploads/${id}`,record={...previous,id,name:clean(form.get("name"),200)||clean(file.name,200),mimeType:file.type,size:file.size,storageKey,externalUrl:null,category:clean(form.get("category"),80)||"Geral",clientId:clean(form.get("clientId"),80)||null,sessionId:previous?.sessionId||null,createdAt:previous?.createdAt||today(),updatedAt:today()};
      await env.BUCKET.put(storageKey,file.stream(),{httpMetadata:{contentType:file.type}});try{await put(env.BUCKET,"files",record)}catch(e){if(!previous?.storageKey)await env.BUCKET.delete(storageKey);throw e}return json({result:record});
    }catch(e){return json({error:e.message||"Erro inesperado."},400)}
  }
  if(path.startsWith("/api/file/")&&request.method==="GET"){
    const record=await item(env.BUCKET,"files",path.slice(10));if(!record)return new Response("Não encontrado",{status:404});
    if(record.externalUrl)return Response.redirect(record.externalUrl,302);
    const obj=await env.BUCKET.get(record.storageKey);if(!obj)return new Response("Não encontrado",{status:404});
    const type=/^(image\/|audio\/|video\/|application\/pdf|text\/plain)/.test(record.mimeType)?record.mimeType:"application/octet-stream";
    return new Response(obj.body,{headers:{"Content-Type":type,"Content-Disposition":`inline; filename*=UTF-8''${encodeURIComponent(record.name)}`,"X-Content-Type-Options":"nosniff","Cache-Control":"private, no-store"}});
  }
  if(request.method==="GET")return staticResponse(path==="/"?"/":path)||staticResponse("/");
  return new Response("Não encontrado",{status:404});
}};
