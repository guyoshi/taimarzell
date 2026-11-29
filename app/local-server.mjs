import http from "node:http";
import { randomBytes, timingSafeEqual } from "node:crypto";
import { readFile, readdir, mkdir, writeFile, rename, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import app from "./dist/server/index.js";

const root=path.dirname(fileURLToPath(import.meta.url));
const dataRoot=process.env.TAI_DATA_DIR||path.join(root,".local-data");
const safeKey=(key)=>{
  if(!/^(data\/(readings|clients|sessions|notes|categories|files|settings)\/[a-zA-Z0-9_-]+\.json|uploads\/[a-zA-Z0-9_-]+)$/.test(key))throw Error("Chave de armazenamento inválida.");
  return path.join(dataRoot,...key.split("/"));
};
const bucket={
  async get(key){const p=safeKey(key);try{const bytes=await readFile(p);return {body:bytes,json:async()=>JSON.parse(bytes.toString("utf8"))}}catch(e){if(e.code==="ENOENT")return null;throw e}},
  async put(key,value){const p=safeKey(key);await mkdir(path.dirname(p),{recursive:true});const bytes=typeof value==="string"?Buffer.from(value):Buffer.from(await new Response(value).arrayBuffer());const temp=p+"."+randomBytes(6).toString("hex")+".tmp";await writeFile(temp,bytes);await rename(temp,p)},
  async delete(key){await rm(safeKey(key),{force:true})},
  async list({prefix,cursor,limit=1000}){const dir=path.join(dataRoot,...prefix.split("/").filter(Boolean));let names=[];try{names=(await readdir(dir)).sort()}catch(e){if(e.code!=="ENOENT")throw e}const start=Number(cursor)||0,items=names.slice(start,start+limit);return {objects:items.map(name=>({key:prefix+name})),truncated:start+limit<names.length,cursor:String(start+limit)}}
};
export async function handleLocal(request){
  const headers=new Headers(request.headers);
  headers.set("oai-authenticated-user-id","tai-local");
  return app.fetch(new Request(request,{headers}),{BUCKET:bucket});
}
const host=process.argv.includes("--lan")?"0.0.0.0":"127.0.0.1";
const port=Number(process.env.TAI_PORT||8000);
async function localPin(){
  if(process.env.TAI_LOCAL_PASSWORD)return process.env.TAI_LOCAL_PASSWORD;
  const pinPath=path.join(dataRoot,"pin.txt");
  try{return (await readFile(pinPath,"utf8")).trim()}catch(e){if(e.code!=="ENOENT")throw e}
  await mkdir(dataRoot,{recursive:true});
  const pin=String(randomBytes(4).readUInt32BE()%1_000_000).padStart(6,"0");
  try{await writeFile(pinPath,pin,{flag:"wx"});return pin}
  catch(e){if(e.code==="EEXIST")return (await readFile(pinPath,"utf8")).trim();throw e}
}
const password=await localPin();
const expected=["tai","tainarasmorais17@gmail.com"].map(user=>Buffer.from(user+":"+password));
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const server=http.createServer(async(req,res)=>{
    try{
      const authorization=req.headers.authorization||"";
      let supplied=Buffer.alloc(0);
      if(authorization.startsWith("Basic "))try{supplied=Buffer.from(authorization.slice(6),"base64")}catch{}
      if(!expected.some(valid=>supplied.length===valid.length&&timingSafeEqual(supplied,valid))){
        console.log("Acesso recusado. Utilize tai e o PIN indicado abaixo.");
        res.writeHead(401,{"WWW-Authenticate":'Basic realm="Tai Marzell local"',"Cache-Control":"no-store"});res.end("Acesso privado");return;
      }
      const chunks=[];let size=0;
      for await(const chunk of req){size+=chunk.length;if(size>22_000_000){res.writeHead(413);res.end("Arquivo grande demais");return}chunks.push(chunk)}
      const headers=new Headers(req.headers);headers.delete("authorization");headers.delete("host");
      const response=await handleLocal(new Request("http://"+(req.headers.host||"localhost")+req.url,{method:req.method,headers,body:chunks.length?Buffer.concat(chunks):undefined}));
      const outHeaders=Object.fromEntries(response.headers);outHeaders["Cache-Control"]="no-store";
      res.writeHead(response.status,outHeaders);res.end(Buffer.from(await response.arrayBuffer()));
    }catch(e){console.error(e);if(!res.headersSent)res.writeHead(500);res.end("Erro interno")}
  });
  server.listen(port,host,()=>{console.log("Tai Marzell funcional em http://"+(host==="0.0.0.0"?"SEU-IP":host)+":"+port);console.log("Usuário: tai");console.log("PIN de 6 dígitos: "+password);console.log("Este PIN permanece igual nas próximas aberturas.");console.log("Dados salvos em "+dataRoot);console.log("Mantenha esta janela aberta. Ctrl+C encerra o servidor.")});
}
