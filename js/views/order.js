// نافذة الطلب: إضافة أصناف، دفع، إلغاء
import {D,S,A,ui,isM,canPay} from "../state.js";
import {db,doc,collection,setDoc,deleteDoc,writeBatch} from "../firebase.js";
import {esc,m,num,tot,$} from "../utils.js";
import {form,confirmBox,toast} from "../ui.js";
import {log} from "../data.js";

const ord=()=>D.orders[S.cur]||{t:Date.now(),items:[]};
const save=o=>setDoc(doc(db,"orders",""+S.cur),{t:o.t,items:o.items,by:o.by||S.U.name});

export function draw(){
  if(S.cur==null){$("#ov").innerHTML="";return}
  const o=ord(),cats=[...new Set(D.cfg.menu.map(x=>x.c))];
  $("#ov").innerHTML=`<div class="ov" onclick="if(event.target==this)A.close()"><div class="md">
   <h2>ترابيزة ${S.cur}</h2>
   <div>${cats.map(c=>`<h4 class="mu" style="margin:8px 0">${esc(c)}</h4><div class="items">${D.cfg.menu.map((x,i)=>x.c==c?`<button onclick="A.add(${i})">${esc(x.n)}<small>${m(x.p)}</small></button>`:"").join("")}</div>`).join("")}</div>
   <div><h4>الطلب</h4>${o.items.length?o.items.map((i,k)=>`<div class="ln"><span>${esc(i.n)}</span><span>${isM()?`<button onclick="A.qty(${k},-1)">−</button> `:""}${i.q} <button onclick="A.qty(${k},1)">+</button></span><b>${m(i.p*i.q)}</b></div>`).join(""):"<p class='mu'>لسه مفيش أصناف</p>"}
   <div class="tot">${m(tot(o))}</div>
   <div class="bar">${canPay()?`<button class="p" onclick="A.pay()">دفع وإغلاق</button>`:""}<button onclick="A.close()">إغلاق</button>${isM()&&o.items.length?`<button class="d" onclick="A.cancel()">إلغاء الطلب</button>`:""}</div></div></div></div>`;
}

A.open=n=>{
  if(!D.shift.open&&!D.orders[n]){toast("الوردية مقفولة. لازم الكاشير أو المدير يفتحها الأول",1);return}
  S.cur=n;draw();
};
A.close=()=>{S.cur=null;draw();ui.render()};
A.add=i=>{
  const x=D.cfg.menu[i],o=structuredClone(ord()),f=o.items.find(a=>a.n==x.n);
  f?f.q++:o.items.push({n:x.n,p:x.p,q:1});
  D.orders[S.cur]=o;draw();save(o);
};
A.qty=(k,d)=>{
  if(d<0&&!isM())return; // تقليل الكمية للمدير بس
  const o=structuredClone(ord());
  if(d<0)log("حذف من ترابيزة "+S.cur+": "+o.items[k].n);
  o.items[k].q+=d;if(o.items[k].q<1)o.items.splice(k,1);
  if(o.items.length){D.orders[S.cur]=o;save(o)}
  else{delete D.orders[S.cur];deleteDoc(doc(db,"orders",""+S.cur))}
  draw();
};
A.cancel=async()=>{
  if(!await confirmBox("تلغي الطلب كله؟"))return;
  log("إلغاء طلب ترابيزة "+S.cur+" — "+m(tot(ord())));
  await deleteDoc(doc(db,"orders",""+S.cur));A.close();
};
A.pay=async()=>{
  const o=ord();if(!o.items.length)return;let d=0;
  if(isM()){
    const f=await form("خصم على الفاتورة",[{k:"d",label:"قيمة الخصم (ج.م) — اتركها 0 لو مفيش",type:"number",val:0,min:0,step:"0.01"}]);
    if(!f)return;d=num(f.d)||0;
    if(d<0||d>tot(o)){toast("قيمة الخصم غير صحيحة",1);return}
  }
  const total=tot(o)-d,b=writeBatch(db);
  b.set(doc(collection(db,"invoices")),{table:S.cur,items:o.items,total,disc:d,t:Date.now(),opened:o.t,by:S.U.name,uid:S.U.uid});
  b.delete(doc(db,"orders",""+S.cur));
  try{await b.commit();log("دفع ترابيزة "+S.cur+" — "+m(total)+(d?" (خصم "+m(d)+")":""));toast("تم الدفع: "+m(total));A.close()}
  catch(e){toast("مفيش صلاحية لإتمام العملية",1)}
};
