import {D,A,canW} from "../state.js";
import {db,doc,collection,addDoc,updateDoc,deleteDoc} from "../firebase.js";
import {esc,num,table} from "../utils.js";
import {form,confirmBox} from "../ui.js";
import {log} from "../data.js";

export default ()=>`<h1>المخزن</h1>${canW("stock")?`<div class="bar"><button class="p" onclick="A.addS()">+ خامة جديدة</button></div>`:""}`+
  table(["الخامة","الكمية",""],D.stock.map(s=>`<tr><td>${esc(s.n)}</td><td>${s.q}</td><td>${canW("stock")?`<button onclick="A.adjS('${s.id}')">تعديل الكمية</button> <button class="d" onclick="A.delS('${s.id}')">حذف</button>`:""}</td></tr>`).join(""));

A.addS=async()=>{
  const f=await form("خامة جديدة",[{k:"n",label:"اسم الخامة"},{k:"q",label:"الكمية",type:"number",step:"any"}]);
  if(!f)return;await addDoc(collection(db,"stock"),{n:f.n.trim(),q:num(f.q)});log("إضافة خامة: "+f.n);
};
A.adjS=async id=>{
  const s=D.stock.find(x=>x.id==id),f=await form("كمية "+s.n,[{k:"q",label:"الكمية الجديدة",type:"number",val:s.q,step:"any"}]);
  if(!f)return;await updateDoc(doc(db,"stock",id),{q:num(f.q)});log("تعديل كمية "+s.n+": "+s.q+" ← "+f.q);
};
A.delS=async id=>{if(await confirmBox("حذف الخامة؟"))await deleteDoc(doc(db,"stock",id))};
