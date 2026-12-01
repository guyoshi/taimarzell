import {readFile,writeFile,mkdir,copyFile} from "node:fs/promises";
import {resolve} from "node:path";

const root=process.cwd(),base="/taimarzell",out=resolve(root,"dist","pages");
const api="https://znmdusgcrmmvedmwjraa.supabase.co/functions/v1/tai-marzell";
const supabase="https://znmdusgcrmmvedmwjraa.supabase.co";
const publishable="sb_publishable_P76q97S97AyuPZR1bxswlQ_kT2Ce-rh";
await mkdir(resolve(out,"assets"),{recursive:true});
let html=await readFile(resolve(root,"src","index.html"),"utf8");
html=html.replaceAll('href="/','href="'+base+'/').replaceAll('src="/','src="'+base+'/');
html=html.replace("<body>",'<body class="needs-login"><div id="hosted-login" class="hosted-login"><div class="hosted-login-card"><span class="eyebrow">ACESSO PRIVADO</span><h1>Tai Marzell</h1><p>Entre com a conta Google da Tai para organizar tiragens, clientes e arquivos.</p><button type="button" class="hosted-google" data-google>Entrar com Google</button><details class="hosted-alternate"><summary>Entrar com senha</summary><form><label>E-mail<input type="email" name="email" autocomplete="username" required></label><label>Senha<input type="password" name="password" autocomplete="current-password" required></label><button type="submit">Entrar</button></form></details><p role="status" aria-live="polite"></p></div></div>');
html=html.replace('<script src="'+base+'/app.js" defer></script>','<script>window.TAI_ANON_KEY="'+publishable+'";window.TAI_API_BASE="'+api+'";window.TAI_SUPABASE_URL="'+supabase+'";</script><script src="'+base+'/auth-hosted.js" defer></script><script src="'+base+'/app.js" defer></script>');
html=html.replace("</head>",'<style>.needs-login .site-shell{filter:blur(7px);pointer-events:none}.hosted-login[hidden]{display:none}.hosted-login{position:fixed;inset:0;z-index:1000;display:grid;place-items:center;padding:20px;background:#30071edc}.hosted-login-card{width:min(440px,100%);padding:32px;border:1px solid #e8c98d;border-radius:28px;background:#4b0d2c;color:#fff3e5;box-shadow:0 20px 80px #180010aa}.hosted-login h1{font:400 3rem Georgia,serif;margin:10px 0}.hosted-login p{line-height:1.5}.hosted-login label{display:grid;gap:7px;margin:10px 0}.hosted-login input{font:inherit;min-height:48px;padding:12px;border-radius:12px;border:1px solid #e8c98d;background:#fff3e5;color:#430b32}.hosted-login button{min-height:48px;padding:12px 18px;margin-top:14px;border-radius:14px;border:1px solid #ffd6e7;background:#ff007f;color:white;font:700 1rem sans-serif;cursor:pointer}.hosted-login button:disabled{opacity:.55}.hosted-google{width:100%}.hosted-alternate{margin-top:22px}.hosted-alternate summary{cursor:pointer;text-decoration:underline}.hosted-login [role=status]{min-height:1.5em;color:#ffd6e7}</style></head>');
await writeFile(resolve(out,"index.html"),html);
let app=await readFile(resolve(root,"src","app.js"),"utf8");
app=app.replaceAll("/api/",api+"/api/").replaceAll("/assets/",base+"/assets/").replaceAll("/sw.js",base+"/sw.js");
app=app.replace('const response=await fetch(path,{cache:"no-store",...options});','const jwt=await window.TaiHostedAuth.token();const response=await fetch(path,{cache:"no-store",...options,headers:{...options.headers,Authorization:"Bearer "+jwt}});');
app=app.replace('refresh().catch(e=>notice(e.message));','window.TaiHostedAuth.ready().then(refresh).catch(e=>notice(e.message));');
app=app.replace('if("serviceWorker" in navigator)navigator.serviceWorker.register("'+base+'/sw.js").catch(()=>{});','if("serviceWorker" in navigator)navigator.serviceWorker.register("'+base+'/sw.js").catch(()=>{});');
await writeFile(resolve(out,"app.js"),app);
let enhancements=await readFile(resolve(root,"src","enhancements.js"),"utf8");
enhancements=enhancements.replaceAll("/api/",api+"/api/").replaceAll("/assets/",base+"/assets/");
await writeFile(resolve(out,"enhancements.js"),enhancements);
await copyFile(resolve(root,"src","seasonal.js"),resolve(out,"seasonal.js"));
await copyFile(resolve(root,"src","auth-hosted.js"),resolve(out,"auth-hosted.js"));
for(const name of ["styles.css","pink-theme.css","desktop.css","themes.css","seasonal.css"]){
  let css=await readFile(resolve(root,"src",name),"utf8");
  css=css.replaceAll("/assets/",base+"/assets/");
  await writeFile(resolve(out,name),css);
}
for(const name of ["botanical-corner.svg","card-back.svg","icon-192.png","icon-512.png"])
  await copyFile(resolve(root,"src","assets",name),resolve(out,"assets",name));
await writeFile(resolve(out,"manifest.webmanifest"),JSON.stringify({name:"Tai Marzell",short_name:"Tai",start_url:base+"/",scope:base+"/",display:"standalone",background_color:"#FF007F",theme_color:"#FF007F",icons:[{src:base+"/assets/icon-192.png",sizes:"192x192",type:"image/png"},{src:base+"/assets/icon-512.png",sizes:"512x512",type:"image/png"}]}));
await writeFile(resolve(out,"sw.js"),"self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));");
console.log("GitHub Pages bundle ready: "+out);


