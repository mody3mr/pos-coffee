import {D} from "../state.js";
import {esc,m,day,table} from "../utils.js";

export default function rep(){
  const days={},top={};
  D.inv.forEach(i=>{const d=day(i.t);days[d]=(days[d]||0)+i.total;i.items.forEach(a=>top[a.n]=(top[a.n]||0)+a.q)});
  const tp=Object.entries(top).sort((a,b)=>b[1]-a[1]).slice(0,10);
  return `<h1>التقارير</h1><div class="stats">
   <div class="card"><small>إجمالي المبيعات</small><div>${m(D.inv.reduce((a,i)=>a+i.total,0))}</div></div>
   <div class="card"><small>عدد الفواتير</small><div>${D.inv.length}</div></div>
   <div class="card"><small>إجمالي المشتريات</small><div>${m(D.pur.reduce((a,p)=>a+p.a,0))}</div></div></div>
  <h3 style="margin:10px 0">المبيعات اليومية</h3>`+table(["اليوم","المبيعات"],Object.entries(days).map(([d,v])=>`<tr><td>${new Date(d).toLocaleDateString("ar-EG")}</td><td>${m(v)}</td></tr>`).join(""))+
  `<h3 style="margin:16px 0 10px">الأكثر مبيعاً</h3>`+table(["الصنف","الكمية"],tp.map(([n,q])=>`<tr><td>${esc(n)}</td><td>${q}</td></tr>`).join(""));
}
