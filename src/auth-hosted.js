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
async function authCall(path,body){
  const response=await fetch(supabaseOrigin+"/auth/v1/"+path,{method:"POST",headers:credentials,body:JSON.stringify(body)});
  const result=await response.json();
  if(!response.ok)throw Error(result.msg||result.message||result.error_description||"Não foi possível entrar.");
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
  const user=await response.json();
  if(!response.ok||!user.email_confirmed_at||allowedEmail&&user.email?.toLowerCase()!==allowedEmail)throw Error("Confirme o e-mail da Tai antes de entrar.");
  const check=await fetch(authBase+"/api/snapshot",{headers:{Authorization:"Bearer "+jwt}});
  if(!check.ok)throw Error("Esta conta não tem acesso ao painel da Tai.");
}
async function restore(){
  if(session)try{
    const jwt=await token();
    await verifyAccess(jwt);unlock();return;
  }catch{}
  clearSession();reveal();
}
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
gate.querySelector("[data-signup]").addEventListener("click",async()=>{
  const message=gate.querySelector("[role=status]"),password=gate.querySelector('input[name=password]').value;
  if(password.length<8){message.textContent="Escolha uma senha com pelo menos 8 caracteres.";return}
  try{await authCall("signup",{email:(gate.querySelector('input[name=email]')?.value||allowedEmail).trim().toLowerCase(),password});message.textContent="Confira o e-mail da Tai, confirme o cadastro e depois entre."}
  catch(error){message.textContent=error.message}
});
window.TaiHostedAuth={ready:()=>readyPromise,token,base:authBase,logout(){clearSession();location.reload()}};
restore();
