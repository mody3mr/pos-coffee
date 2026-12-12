import {D,A} from "../state.js";
import {db,doc,setDoc} from "../firebase.js";
import {esc,m,num,table} from "../utils.js";
import {form,confirmBox} from "../ui.js";
import {log} from "../data.js";

export default ()=>`<h1>المنيو</h1><div class="bar"><button class="p" onclick="A.addM()">+ صنف جديد</button></div>`+table(["الصنف","التصنيف","السعر",""],
  D.cfg.menu.map((x,i)=>`<tr><td>${esc(x.n)}</td><td>${esc(x.c)}</td><td>${m(x.p)}</td><td><button onclick="A.editM(${i})">تعديل السعر</button> <button class="d" onclick="A.delM(${i})">حذف</button></td></tr>`).join(""));

const saveM=()=>setDoc(doc(db,"config","main"),{menu:D.cfg.menu},{merge:true});
A.addM=async()=>{
  const f=await form("صنف جديد",[{k:"n",label:"اسم الصنف"},{k:"c",label:"التصنيف",val:"مشروبات ساخنة"},{k:"p",label:"السعر (ج.م)",type:"number",min:0,step:"0.01"}]);
  if(!f)return;D.cfg.menu.push({n:f.n.trim(),p:num(f.p),c:f.c.trim()});saveM();log("إضافة صنف: "+f.n);
};
A.editM=async i=>{
  const x=D.cfg.menu[i],f=await form("تعديل سعر "+x.n,[{k:"p",label:"السعر الجديد (ج.م)",type:"number",val:x.p,min:0,step:"0.01"}]);
  if(!f)return;log("تعديل سعر "+x.n+": "+x.p+" ← "+f.p);x.p=num(f.p);saveM();
};
A.delM=async i=>{
  if(!await confirmBox("حذف الصنف؟"))return;
  log("حذف صنف: "+D.cfg.menu[i].n);D.cfg.menu.splice(i,1);saveM();
};
