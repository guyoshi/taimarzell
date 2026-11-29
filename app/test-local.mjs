import assert from "node:assert/strict";
import path from "node:path";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
process.env.TAI_DATA_DIR=await mkdtemp(path.join(tmpdir(),"tai-test-"));
const {handleLocal}=await import("./local-server.mjs");
const call=async(route,body)=>{
  const response=await handleLocal(new Request("http://localhost:8000"+route,body?{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)}:{}));
  if(response.status!==200)throw Error(await response.text());return response.json();
};
try{
  const initial=await call("/api/snapshot");assert.equal(initial.categories.length,14);assert.equal(initial.readings.length,44);assert.equal(initial.readings.filter(r=>r.priceCents===2000&&r.priceBrlCents===12000).length,34);assert.equal(initial.readings.find(r=>r.id==="catalogo-tiragem-13").questions.length,5);assert.equal((await call("/api/snapshot")).readings.length,44);
  const reading=(await call("/api/action",{action:"save_reading",input:{name:"Três cartas",price:25}})).result;
  const client=(await call("/api/action",{action:"save_client",input:{name:"Cliente teste"}})).result;
  const session=(await call("/api/action",{action:"add_session",input:{clientId:client.id,readingId:reading.id,questions:[{question:"Como será?",cards:["A Estrela"]}]}})).result;
  assert.equal(session.priceCents,2500);
  await call("/api/action",{action:"save_setting",input:{key:"theme",value:"raspberry"}});
  const saved=await call("/api/snapshot");
  assert.equal(saved.sessions[0].questions[0].cards[0],"A Estrela");
  assert.equal(saved.settings.theme,"raspberry");
  const form=new FormData();
  form.set("file",new File(["arquivo de teste"],"teste.txt",{type:"text/plain"}));
  form.set("category","Leituras");
  const uploaded=await handleLocal(new Request("http://localhost:8000/api/upload",{method:"POST",body:form}));
  assert.equal(uploaded.status,200,await uploaded.clone().text());
  const file=(await uploaded.json()).result;
  const fileResponse=await handleLocal(new Request("http://localhost:8000/api/file/"+file.id));
  assert.equal(await fileResponse.text(),"arquivo de teste");
  const html=await handleLocal(new Request("http://localhost:8000/"));assert.match(await html.text(),/Tai Marzell/);
  const rpc=await call("/mcp",{jsonrpc:"2.0",id:1,method:"tools/list",params:{}});assert.ok(rpc.result.tools.some(x=>x.name==="register_reading_for_client"));
  console.log("OK: persistência local, cadastro, histórico, tema, arquivo, MCP e interface");
}finally{await rm(process.env.TAI_DATA_DIR,{recursive:true,force:true})}
