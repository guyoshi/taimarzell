import {readFile,mkdir,writeFile} from "node:fs/promises";
import {resolve,extname} from "node:path";
const root=process.cwd(),base="/functions/v1/tai-marzell";
const files=["index.html","styles.css","pink-theme.css","desktop.css","themes.css","seasonal.css","app.js","enhancements.js","seasonal.js","auth-hosted.js","assets/botanical-corner.svg","assets/card-back.svg","assets/icon-192.png","assets/icon-512.png"];
const types={".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"text/javascript; charset=utf-8",".svg":"image/svg+xml",".png":"image/png"};
const assets={};
for(const name of files){
  const bytes=await readFile(resolve(root,"src",name)),binary=extname(name)===".png";
  let content=binary?bytes.toString("base64"):bytes.toString("utf8");
  if(name==="index.html"){
    content=content.replaceAll('href="/','href="'+base+'/').replaceAll('src="/','src="'+base+'/');
    const login='<div id="hosted-login" class="hosted-login"><div class="hosted-login-card"><span class="eyebrow">ACESSO PRIVADO</span><h1>Tai Marzell</h1><p>Entre com a conta da Tai para organizar tiragens, clientes e arquivos.</p><strong>__TAI_ALLOWED_EMAIL__</strong><form><label>Senha<input type="password" name="password" autocomplete="current-password" required></label><button type="submit">Entrar</button></form><button type="button" class="hosted-signup" data-signup>Primeiro acesso: criar conta</button><p role="status" aria-live="polite"></p></div></div>';
    content=content.replace("<body>","<body class=\"needs-login\">"+login);
    content=content.replace('<script src="'+base+'/app.js" defer></script>','<script>window.TAI_ANON_KEY="__TAI_ANON_KEY__";window.TAI_ALLOWED_EMAIL="__TAI_ALLOWED_EMAIL__";</script><script src="'+base+'/auth-hosted.js" defer></script><script src="'+base+'/app.js" defer></script>');
    content=content.replace("</head>",'<style>.needs-login .site-shell{filter:blur(7px);pointer-events:none}.hosted-login[hidden]{display:none}.hosted-login{position:fixed;inset:0;z-index:1000;display:grid;place-items:center;padding:20px;background:#30071edc}.hosted-login-card{width:min(440px,100%);padding:32px;border:1px solid #e8c98d;border-radius:28px;background:#4b0d2c;color:#fff3e5;box-shadow:0 20px 80px #180010aa}.hosted-login h1{font:400 3rem Georgia,serif;margin:10px 0}.hosted-login p{line-height:1.5}.hosted-login strong{display:block;margin:20px 0}.hosted-login label{display:grid;gap:7px}.hosted-login input{font:inherit;min-height:48px;padding:12px;border-radius:12px;border:1px solid #e8c98d;background:#fff3e5;color:#430b32}.hosted-login button{min-height:48px;padding:12px 18px;margin-top:14px;border-radius:14px;border:1px solid #ffd6e7;background:#ff007f;color:white;font:700 1rem sans-serif;cursor:pointer}.hosted-login button:disabled{opacity:.55}.hosted-login .hosted-signup{background:transparent;border:0;text-decoration:underline;font-size:.9rem}.hosted-login [role=status]{min-height:1.5em;color:#ffd6e7}</style></head>');
  }
  if(name==="app.js"){
    content=content.replaceAll("/api/",base+"/api/").replaceAll("/assets/",base+"/assets/").replaceAll("/sw.js",base+"/sw.js");
    content=content.replace('const response=await fetch(path,{cache:"no-store",...options});','const jwt=await window.TaiHostedAuth.token();const response=await fetch(path,{cache:"no-store",...options,headers:{...options.headers,Authorization:"Bearer "+jwt}});');
    content=content.replace('refresh().catch(e=>notice(e.message));','window.TaiHostedAuth.ready().then(refresh).catch(e=>notice(e.message));');
  }
  if(name==="enhancements.js")content=content.replaceAll("/api/",base+"/api/").replaceAll("/assets/",base+"/assets/");
  if(name.endsWith(".css"))content=content.replaceAll("/assets/",base+"/assets/");
  assets[name==="index.html"?"/":"/"+name]={type:types[extname(name)],content,base64:binary};
}
assets["/manifest.webmanifest"]={type:"application/manifest+json",base64:false,content:JSON.stringify({name:"Tai Marzell",short_name:"Tai",start_url:base+"/",scope:base+"/",display:"standalone",background_color:"#FF007F",theme_color:"#FF007F",icons:[{src:base+"/assets/icon-192.png",sizes:"192x192",type:"image/png"},{src:base+"/assets/icon-512.png",sizes:"512x512",type:"image/png"}]})};
assets["/sw.js"]={type:"text/javascript; charset=utf-8",base64:false,content:"self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));"};
const worker=(await readFile(resolve(root,"src","worker.js"),"utf8")).replace("__ASSETS__",JSON.stringify(assets)).replace("export default {","const taiWorker = {");
const wrapper=await readFile(resolve(root,"src","supabase-wrapper.js"),"utf8");
const output=worker+"\n"+wrapper;
await mkdir(resolve(root,"dist"),{recursive:true});
await writeFile(resolve(root,"dist","supabase-edge.js"),output);
console.log("Supabase Edge bundle: "+(Buffer.byteLength(output)/1024).toFixed(1)+" KB");

