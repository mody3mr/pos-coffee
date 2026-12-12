import {D,A,canW} from "../state.js";
import {db,collection,addDoc} from "../firebase.js";
import {esc,m,num,tm,table} from "../utils.js";
import {form} from "../ui.js";
import {log} from "../data.js";
import {S} from "../state.js";

export default ()=>`<h1>المشتريات</h1>${canW("pur")?`<div class="bar"><button class="p" onclick="A.addP()">+ عملية شراء</button></div>`:""}`+
  table(["الوقت","البيان","المبلغ","بواسطة"],D.pur.map(p=>`<tr><td>${tm(p.t)}</td><td>${esc(p.n)}</td><td>${m(p.a)}</td><td>${esc(p.by)}</td></tr>`).join(""));

A.addP=async()=>{
  const f=await form("عملية شراء",[{k:"n",label:"البيان (مثال: لبن، بن)"},{k:"a",label:"المبلغ (ج.م)",type:"number",min:0.01,step:"0.01"}]);
  if(!f)return;await addDoc(collection(db,"purchases"),{n:f.n.trim(),a:num(f.a),t:Date.now(),by:S.U.name});
  log("مشتريات: "+f.n+" — "+m(num(f.a)));
};
