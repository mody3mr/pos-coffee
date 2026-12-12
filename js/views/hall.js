import {D,S,A,ui,canR,canW} from "../state.js";
import {esc,m,day,tot} from "../utils.js";

A.s=(k,v)=>{S[k]=v;ui.render()};

export default function hall(){
  const bz=Object.keys(D.orders),open=bz.reduce((a,k)=>a+tot(D.orders[k]),0),tn=D.cfg.tn;
  const sales=D.inv.filter(i=>day(i.t)==day(Date.now())).reduce((a,i)=>a+i.total,0);
  let list=[];for(let i=1;i<=tn;i++)list.push(i);
  list=list.filter(n=>(S.F=="all"||(S.F=="busy")==!!D.orders[n])&&(!S.Q||("ترابيزة "+n).includes(S.Q)));
  if(S.SB)list.sort((a,b)=>(!!D.orders[b])-(!!D.orders[a])||a-b);
  const fb=(k,t)=>`<button class="f ${S.F==k?"on":""}" onclick="A.s('F','${k}')">${t}</button>`;
  return `<h1>الصالة والترابيزات</h1>
  <div class="top">
   ${canR("inv")?`<div class="chip"><small>مبيعات اليوم</small><b>${m(sales)}</b></div>`:""}
   <div class="chip"><small>ترابيزات مشغولة</small><b>${bz.length} / ${m(open)}</b></div>
   ${canR("staff")?`<div class="chip"><small>حاضرين الآن</small><b>${D.staff.filter(s=>s.in).length}</b></div>`:""}
   <div class="chip"><small>المستخدم</small><b>${esc(S.U.name)}</b></div>
   <div class="chip"><small>الوردية</small><b class="${D.shift.open?"free":"bz"}">${D.shift.open?"مفتوحة":"مقفولة"}</b></div></div>
  <div class="stats">
   <div class="card"><small>إجمالي الترابيزات</small><div>${tn}</div></div>
   <div class="card"><small>مشغولة</small><div class="bz">${bz.length}</div></div>
   <div class="card"><small>فاضية</small><div class="free">${Math.max(0,tn-bz.length)}</div></div>
   <div class="card"><small>طلبات مفتوحة</small><div class="free">${m(open)}</div></div></div>
  <div class="bar">${fb("all","الكل")}${fb("busy","مشغولة")}${fb("free","فاضية")}
   <button class="f ${S.SB?"on":""}" onclick="A.s('SB',${!S.SB})">المشغولة أولاً</button>
   <input id="qs" placeholder="دوّر على ترابيزة..." value="${esc(S.Q)}" oninput="A.s('Q',this.value)">
   <span style="flex:1"></span>
   ${canW("daily")?(D.shift.open?`<button onclick="A.closeShift()">تقفيل الوردية</button>`:`<button class="p" onclick="A.openShift()">فتح وردية</button>`):""}</div>
  <div class="grid">${list.map(n=>{const o=D.orders[n];
   return `<div class="t ${o?"busy":""}" onclick="A.open(${n})">
    <div class="h ${o?"bz":"free"}">${o?"مشغولة ⏱ "+Math.floor((Date.now()-o.t)/60000)+" د":"فاضية"}</div><b>ترابيزة ${n}</b>
    <small>${o?esc(o.items.map(i=>i.n+(i.q>1?" (x"+i.q+")":"")).join("، ")):"جاهزة لاستقبال طلب"}</small>
    <div class="pr" ${o?"":'style="font-size:14px"'}>${o?m(tot(o)):"+ فتح طلب"}</div></div>`}).join("")}</div>`;
}
