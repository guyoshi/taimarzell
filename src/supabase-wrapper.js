// The dashboard deploys this file with the private bucket tai-marzell.
const edgeBase="/functions/v1/tai-marzell";
const publicOrigin="https://guyoshi.github.io";
const bucketName="tai-marzell";
const envValue=(name)=>globalThis.Deno?.env?.get(name)||"";
const storageUrl=()=>envValue("SUPABASE_URL")+"/storage/v1/object";
const serviceKey=()=>envValue("SUPABASE_SERVICE_ROLE_KEY");
const objectPath=(key)=>key.split("/").map(encodeURIComponent).join("/");
async function storage(method,path,body,extra={}){
  const key=serviceKey();
  if(!key)throw Error("Chave privada de armazenamento ausente.");
  const response=await fetch(storageUrl()+path,{method,headers:{apikey:key,Authorization:"Bearer "+key,...extra},body});
  if(!response.ok)throw Error("Armazenamento: "+response.status+" "+(await response.text()).slice(0,250));
  return response;
}
const edgeBucket={
  async get(key){
    const response=await fetch(storageUrl()+"/"+bucketName+"/"+objectPath(key),{headers:{apikey:serviceKey(),Authorization:"Bearer "+serviceKey()}});
    if(response.status===404)return null;
    if(!response.ok){
      const detail=(await response.text()).slice(0,400);
      // Supabase Storage can respond with HTTP 400 and a not_found body for an absent object.
      if(response.status===400&&/not.?found|NoSuchKey|does not exist/i.test(detail))return null;
      throw Error("Falha ao ler arquivo: "+response.status+" "+detail);
    }
    const bytes=await response.arrayBuffer();
    return {body:bytes,json:async()=>JSON.parse(new TextDecoder().decode(bytes))};
  },
  async put(key,value,options={}){
    const body=typeof value==="string"?value:value;
    await storage("POST","/"+bucketName+"/"+objectPath(key),body,{"Content-Type":options.httpMetadata?.contentType||"application/octet-stream","x-upsert":"true"});
  },
  async delete(key){await storage("DELETE","/"+bucketName+"/"+objectPath(key))},
  async list({prefix,cursor,limit=1000}){
    const folder=prefix.replace(/\/$/,""),offset=Number(cursor)||0;
    const response=await storage("POST","/list/"+bucketName,JSON.stringify({prefix:folder,limit,offset,sortBy:{column:"name",order:"asc"}}),{"Content-Type":"application/json"});
    const found=await response.json();
    return {objects:found.filter(x=>x.name&&!x.name.endsWith("/")).map(x=>({key:folder+"/"+x.name})),truncated:found.length===limit,cursor:String(offset+found.length)};
  }
};
async function taiUser(req){
  const header=req.headers.get("authorization")||"";
  const cookie=req.headers.get("cookie")||"";
  const token=header.startsWith("Bearer ")?header.slice(7):decodeURIComponent(cookie.match(/(?:^|;\s*)tai_token=([^;]+)/)?.[1]||"");
  if(!token)return null;
  const response=await fetch(envValue("SUPABASE_URL")+"/auth/v1/user",{headers:{apikey:envValue("SUPABASE_ANON_KEY"),Authorization:"Bearer "+token}});
  if(!response.ok)return null;
  const user=await response.json();
  return user.email?.toLowerCase()===envValue("TAI_ALLOWED_EMAIL").toLowerCase()&&user.email_confirmed_at?user:null;
}
async function serveTai(req){
  try{
    const url=new URL(req.url),path=url.pathname;
    const localPath=path.includes(edgeBase)?path.slice(path.indexOf(edgeBase)+edgeBase.length)||"/":path.startsWith("/tai-marzell/")?path.slice("/tai-marzell".length):path;
    const origin=req.headers.get("origin");
    if(origin&&origin!==publicOrigin&&origin!==url.origin)return new Response("Origem inválida.",{status:403});
    const cors={"Access-Control-Allow-Origin":origin||publicOrigin,"Access-Control-Allow-Methods":"GET,POST,OPTIONS","Access-Control-Allow-Headers":"Authorization,Content-Type,apikey","Vary":"Origin"};
    if(req.method==="OPTIONS")return new Response(null,{status:204,headers:cors});
    const isStatic=req.method==="GET"&&!localPath.startsWith("/api/")&&localPath!=="/mcp";
    const user=isStatic?null:await taiUser(req);
    if(!isStatic&&!user)return new Response(JSON.stringify({error:"Entre com a conta autorizada da Tai."}),{status:401,headers:{"Content-Type":"application/json","Cache-Control":"no-store",...cors}});
    const headers=new Headers(req.headers);
    headers.set("oai-authenticated-user-id",user?.id||"static");
    headers.set("origin",url.origin);
    const local=new Request(new URL(localPath+url.search,url.origin),req);
    const response=await taiWorker.fetch(new Request(local,{headers}),{BUCKET:edgeBucket});
    if(localPath==="/"&&response.ok){
      const html=(await response.text()).replace("__TAI_ANON_KEY__",envValue("SUPABASE_ANON_KEY")).replaceAll("__TAI_ALLOWED_EMAIL__",envValue("TAI_ALLOWED_EMAIL"));
      return new Response(html,{status:200,headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff",...cors}});
    }
    const outputHeaders=new Headers(response.headers);
    for(const [key,value] of Object.entries(cors))outputHeaders.set(key,value);
    return new Response(response.body,{status:response.status,headers:outputHeaders});
  }catch(error){console.error("Tai Marzell:",error);return new Response(JSON.stringify({error:"Erro interno do painel."}),{status:500,headers:{"Content-Type":"application/json","Cache-Control":"no-store"}})}
}
if(typeof Deno!=="undefined")Deno.serve(serveTai);
