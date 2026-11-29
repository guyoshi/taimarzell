import {readFile} from "node:fs/promises";
import vm from "node:vm";
import assert from "node:assert/strict";
const source=await readFile("dist/supabase-edge.js","utf8");
const context={Request,Response,Headers,URL,TextDecoder,atob,crypto,fetch:async()=>{throw Error("Unexpected network call")},console};
vm.runInNewContext(source+"\n globalThis.testServe=serveTai;",context);
const root=await context.testServe(new Request("https://example.supabase.co/functions/v1/tai-marzell/"));
assert.equal(root.status,200);
const html=await root.text();assert.match(html,/hosted-login/);assert.match(html,/functions\/v1\/tai-marzell\/app.js/);
const css=await context.testServe(new Request("https://example.supabase.co/functions/v1/tai-marzell/desktop.css"));
assert.equal(css.status,200);assert.match(await css.text(),/#ff007f/i);
const privateRoute=await context.testServe(new Request("https://example.supabase.co/functions/v1/tai-marzell/api/snapshot"));
assert.equal(privateRoute.status,401);
for(const path of ["/api/snapshot","/tai-marzell/api/snapshot"]){
  const stripped=await context.testServe(new Request("https://example.supabase.co"+path,{headers:{Origin:"https://guyoshi.github.io"}}));
  assert.equal(stripped.status,401);assert.equal(stripped.headers.get("Access-Control-Allow-Origin"),"https://guyoshi.github.io");
}
const preflight=await context.testServe(new Request("https://example.supabase.co/functions/v1/tai-marzell/api/action",{method:"OPTIONS",headers:{Origin:"https://guyoshi.github.io","Access-Control-Request-Headers":"Authorization,Content-Type"}}));
assert.equal(preflight.status,204);assert.equal(preflight.headers.get("Access-Control-Allow-Origin"),"https://guyoshi.github.io");
const otherOrigin=await context.testServe(new Request("https://example.supabase.co/functions/v1/tai-marzell/api/snapshot",{headers:{Origin:"https://other.example"}}));
assert.equal(otherOrigin.status,403);
const pages=await readFile("dist/pages/index.html","utf8");
assert.match(pages,/type="email"/);assert.doesNotMatch(pages,/tainarasmorais17/);
console.log("OK: página, CSS e bloqueio de dados sem login");
