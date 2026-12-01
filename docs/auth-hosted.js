const authBase=window.TAI_API_BASE||"/functions/v1/tai-marzell";
const supabaseOrigin=window.TAI_SUPABASE_URL||location.origin;
let session=JSON.parse(localStorage.getItem("tai-session")||"null");
let resolveReady;
const readyPromise=new Promise(resolve=>resolveReady=resolve);
const gate=document.getElementById("hosted-login");
const authKey=window.TAI_ANON_KEY;
const allowedEmail=window.TAI_ALLOWED_EMAIL||"";
const credentials={"apikey":authKey,"Content-Type":"application/json"};
function saveSession(next){
  session={...next,expires_at:next.expires_at||Math.floor(Date.now()/1000)+(next.expires_in||3600)};
  localStorage.setItem("tai-session",JSON.stringify(session));
  if(!window.TAI_API_BASE)document.cookie="tai_token="+encodeURIComponent(session.access_token)+"; Path="+authBase+"; Secure; SameSite=Strict; Max-Age="+Math.max(1,session.expires_in||3600);
}
function clearSession(){session=null;localStorage.removeItem("tai-session");if(!window.TAI_API_BASE)document.cookie="tai_token=; Path="+authBase+"; Secure; SameSite=Strict; Max-Age=0"}
function googleSignIn(){
  const redirect=location.origin+location.pathname;
  location.assign(supabaseOrigin+"/auth/v1/authorize?provider=google&redirect_to="+encodeURIComponent(redirect));
}
function oauthReturn(){
  const params=new URLSearchParams(location.hash.slice(1));
  if(!params.has("access_token")&&!params.has("error"))return "";
  history.replaceState(null,"",location.pathname+location.search);
  if(params.has("error"))return params.get("error_description")||"Não foi possível entrar com o Google.";
  saveSession({access_token:params.get("access_token"),refresh_token:params.get("refresh_token"),expires_in:Number(params.get("expires_in"))||3600,token_type:params.get("token_type")});
  return "";
}
async function authCall(path,body){
  const response=await fetch(supabaseOrigin+"/auth/v1/"+path,{method:"POST",headers:credentials,body:JSON.stringify(body)});
  const result=await response.json();
  if(!response.ok){const error=Error(result.msg||result.message||result.error_description||"Não foi possível entrar.");error.status=response.status;throw error}
  return result;
}
async function token(){
  if(!session)throw Error("Entre na sua conta.");
  if(session.expires_at&&Date.now()/1000<session.expires_at-60)return session.access_token;
  const next=await authCall("token?grant_type=refresh_token",{refresh_token:session.refresh_token});
  saveSession(next);return next.access_token;
}
function reveal(){gate.hidden=false;document.body.classList.add("needs-login")}
function unlock(){gate.hidden=true;document.body.classList.remove("needs-login");resolveReady()}
async function verifyAccess(jwt){
  const response=await fetch(supabaseOrigin+"/auth/v1/user",{headers:{apikey:authKey,Authorization:"Bearer "+jwt}});
  if(!response.ok){const error=Error([400,401,403].includes(response.status)?"A sessão expirou. Entre novamente.":"Não foi possível verificar a sessão agora.");error.status=response.status;throw error}
  const user=await response.json();
  if(!user.email_confirmed_at||allowedEmail&&user.email?.toLowerCase()!==allowedEmail)throw Error("Esta conta não está autorizada para o painel da Tai.");
}
async function restore(){
  const oauthError=oauthReturn();
  let failure=oauthError;
  if(session)try{
    const jwt=await token();
    await verifyAccess(jwt);unlock();return;
  }catch(error){
    failure=error.message||"Não foi possível verificar a sessão.";
    // A falha de rede não invalida a sessão guardada. Ela pode ser reutilizada ao atualizar.
    if(![400,401,403].includes(error.status)&&!/expirou|não está autorizada/i.test(failure)){reveal();gate.querySelector("[role=status]").textContent=failure;return}
  }
  clearSession();reveal();if(failure)gate.querySelector("[role=status]").textContent=failure;
}
gate.querySelector("[data-google]").addEventListener("click",googleSignIn);
gate.querySelector("form").addEventListener("submit",async e=>{
  e.preventDefault();
  const form=e.currentTarget,button=form.querySelector("button"),message=gate.querySelector("[role=status]");
  button.disabled=true;message.textContent="Aguarde...";
  try{
    const email=(form.elements.email?.value||allowedEmail).trim().toLowerCase(),password=form.elements.password.value;
    const result=await authCall("token?grant_type=password",{email,password});
    saveSession(result);
    await verifyAccess(result.access_token);
    form.reset();unlock();
  }catch(error){clearSession();message.textContent=error.message}
  finally{button.disabled=false}
});
window.TaiHostedAuth={ready:()=>readyPromise,token,base:authBase,logout(){clearSession();location.reload()}};
restore();
