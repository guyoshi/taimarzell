const festivePalettes = {
  newyear: {name:"Ano Novo", symbol:"✦", color:"#21163f"},
  love: {name:"Dia dos Namorados", symbol:"♡", color:"#721b55"},
  women: {name:"Dia da Mulher", symbol:"✿", color:"#4d266b"},
  easter: {name:"Páscoa", symbol:"✧", color:"#3b355e"},
  birthday: {name:"Aniversário da Tai", symbol:"✷", color:"#611147"},
  halloween: {name:"Halloween", symbol:"☾", color:"#261534"},
  christmas: {name:"Natal", symbol:"✶", color:"#182f44"}
};
function easterDate(year) {
  const a=year%19,b=Math.floor(year/100),c=year%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k+7)%7,m=Math.floor((a+11*h+22*l)/451);
  return {month:Math.floor((h+l-7*m+114)/31),day:(h+l-7*m+114)%31+1};
}
function festiveDay(date=new Date()) {
  const month=date.getMonth()+1,day=date.getDate(),easter=easterDate(date.getFullYear());
  if(month===10&&day===27)return "birthday";
  if(month===12&&(day===24||day===25))return "christmas";
  if((month===12&&day===31)||(month===1&&day===1))return "newyear";
  if(month===10&&day===31)return "halloween";
  if(month===2&&day===14)return "love";
  if(month===3&&day===8)return "women";
  if(month===6&&day===12)return "love";
  if(month===easter.month&&day===easter.day)return "easter";
  return null;
}
const festivePreferenceKey="tai-festive-themes";
const festiveEnabled=()=>localStorage.getItem(festivePreferenceKey)!=="off";
const festiveControls=document.createElement("section");
festiveControls.className="festive-controls";
festiveControls.innerHTML='<h3>Datas comemorativas</h3><label><input id="festive-toggle" type="checkbox" checked> Aplicar o tema especial automaticamente no dia</label><p>O tema habitual volta no dia seguinte. Esta preferência vale para este aparelho.</p>';
document.querySelector("#page-settings .settings-grid").append(festiveControls);
const festiveToggle=document.querySelector("#festive-toggle");
festiveToggle.checked=festiveEnabled();
const festiveBanner=document.createElement("div");
festiveBanner.className="festive-banner";
festiveBanner.hidden=true;
document.querySelector(".brand-header").after(festiveBanner);
function applyFestiveDay(date=new Date()) {
  const key=festiveEnabled()?festiveDay(date):null,festival=festivePalettes[key];
  if(key){
    document.documentElement.dataset.occasion=key;
    festiveBanner.textContent=festival.symbol+"  "+festival.name+"  "+festival.symbol;
    festiveBanner.hidden=false;
  } else {
    delete document.documentElement.dataset.occasion;
    festiveBanner.hidden=true;
  }
  document.querySelector('meta[name="theme-color"]').content=festival?.color||themeColours[document.documentElement.dataset.theme]||"#FF007F";
}
const everydayApplyTheme=applyTheme;
applyTheme=function(theme){everydayApplyTheme(theme);applyFestiveDay()};
festiveToggle.addEventListener("change",()=>{
  localStorage.setItem(festivePreferenceKey,festiveToggle.checked?"on":"off");
  applyFestiveDay();
  if(festiveToggle.checked)birthdayGreeting();
});
function birthdayGreeting(){
  const date=new Date();
  if(festiveDay(date)!=="birthday"||!festiveEnabled())return;
  const seen="tai-birthday-greeting-"+date.getFullYear();
  if(localStorage.getItem(seen))return;
  const dialog=document.createElement("dialog");
  dialog.className="birthday-dialog";
  dialog.innerHTML='<span class="birthday-star" aria-hidden="true">✷</span><p class="eyebrow">27 de outubro</p><h2>Feliz aniversário, Tai!</h2><p>Que o seu novo ciclo traga bons encontros, descobertas e muita luz para as suas leituras.</p><button class="submit-button" type="button">Obrigada ✦</button>';
  document.body.append(dialog);
  dialog.addEventListener("close",()=>{localStorage.setItem(seen,"1");dialog.remove()},{once:true});
  dialog.querySelector("button").addEventListener("click",()=>dialog.close());
  dialog.showModal();
}
applyFestiveDay();
if(window.TaiHostedAuth)window.TaiHostedAuth.ready().then(birthdayGreeting).catch(()=>{});
else birthdayGreeting();
setInterval(()=>{applyFestiveDay();if(!document.body.classList.contains("needs-login"))birthdayGreeting()},15*60*1000);

