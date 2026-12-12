// اليوميات: فتح وتقفيل الوردية
import {D,S,A,canW} from "../state.js";
import {db,doc,collection,setDoc,addDoc} from "../firebase.js";
import {esc,m,num,tm,table} from "../utils.js";
import {form,confirmBox} from "../ui.js";
import {log} from "../data.js";

export default ()=>`<h1>اليوميات</h1>${canW("daily")?`<div class="bar">${D.shift.open?`<button onclick="A.closeShift()">تقفيل الوردية</button>`:`<button class="p" onclick="A.openShift()">فتح وردية</button>`}</div>`:""}`+
  table(["من","إلى","افتتاحي","المبيعات","المشتريات","اتقفلت بواسطة"],D.shifts.map(s=>`<tr><td>${tm(s.from)}</td><td>${tm(s.to)}</td><td>${m(s.cash)}</td><td>${m(s.sales)}</td><td>${m(s.pu)}</td><td>${esc(s.closedBy)}</td></tr>`).join(""));

A.openShift=async()=>{
  const f=await form("فتح وردية",[{k:"c",label:"رصيد افتتاح الدرج (ج.م)",type:"number",val:0,min:0,step:"0.01"}]);
  if(!f)return;await setDoc(doc(db,"config","shift"),{open:true,t:Date.now(),cash:num(f.c),by:S.U.name});
  log("فتح وردية — افتتاحي "+m(num(f.c)));
};
A.closeShift=async()=>{
  if(Object.keys(D.orders).length&&!await confirmBox("في ترابيزات مفتوحة. تقفل الوردية برضه؟"))return;
  const s=D.shift,sales=D.inv.filter(i=>i.t>=s.t).reduce((a,i)=>a+i.total,0),pu=D.pur.filter(p=>p.t>=s.t).reduce((a,p)=>a+p.a,0);
  await addDoc(collection(db,"shifts"),{from:s.t,to:Date.now(),cash:s.cash,sales,pu,by:s.by,closedBy:S.U.name});
  await setDoc(doc(db,"config","shift"),{open:false});
  log("تقفيل وردية — مبيعات "+m(sales));
  alert("تم تقفيل الوردية\nالمبيعات: "+m(sales)+"\nالمشتريات: "+m(pu)+"\nالمفروض في الدرج: "+m(s.cash+sales-pu));
};
