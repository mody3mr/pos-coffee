// نقطة البداية: الراوتر والرسم
import {S,A,ui,canR,NAV,ROLES,D,resetData} from "./state.js";
import {$} from "./utils.js";
import {start,stop} from "./data.js";
import {initAuth} from "./auth.js";
import hall from "./views/hall.js";
import {draw} from "./views/order.js";
import inv from "./views/invoices.js";
import menu from "./views/menu.js";
import pur from "./views/purchases.js";
import stock from "./views/stock.js";
import daily from "./views/daily.js";
import staff from "./views/staff.js";
import rep from "./views/reports.js";
import users from "./views/users.js";
import log from "./views/logs.js";
import set from "./views/settings.js";
import me from "./views/account.js";

const VIEWS={hall,inv,menu,pur,stock,daily,staff,rep,users,log,set,me};

function render(){
  if(!S.U)return;
  const a=document.activeElement,id=a&&a.id,p=a&&a.selectionStart; // نحافظ على مكان المؤشر في البحث
  if(!canR(S.V))S.V="me";
  $("#nm").textContent=D.cfg.name;$("#who").textContent=S.U.name+" · "+ROLES[S.U.role];
  $("#nav").innerHTML=Object.entries(NAV).filter(([k])=>canR(k)).map(([k,v])=>`<button class="${k==S.V?"on":""}" onclick="A.go('${k}')">${v}</button>`).join("");
  $("#main").innerHTML=VIEWS[S.V]();
  if(S.cur!=null)draw();
  if(id){const e=$("#"+id);if(e){e.focus();try{e.setSelectionRange(p,p)}catch(x){}}}
}
ui.render=render;ui.draw=draw;
A.go=k=>{S.V=k;render()};

initAuth({
  onLogin(){
    S.V=Object.keys(NAV).find(canR)||"me";
    $("#login").hidden=true;$("#app").hidden=false;start();render();
  },
  onLogout(){
    stop();resetData();S.U=null;S.cur=null;$("#ov").innerHTML="";
    $("#app").hidden=true;$("#login").hidden=false;
  }
});

setInterval(()=>{const d=new Date();$("#clk").textContent=d.toLocaleTimeString("en-GB");
  $("#dt").textContent=d.toLocaleDateString("ar-EG",{weekday:"long",day:"numeric",month:"long"})},1000);
