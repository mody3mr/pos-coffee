import {D,S,A} from "../state.js";
import {db,doc,deleteDoc} from "../firebase.js";
import {esc,m,tm,table} from "../utils.js";
import {confirmBox,toast} from "../ui.js";
import {log} from "../data.js";

export default ()=>`<h1>الفواتير</h1>`+table(["الوقت","ترابيزة","الأصناف","الإجمالي","الخصم","بواسطة",""],
  D.inv.map(i=>`<tr><td>${tm(i.t)}</td><td>${i.table}</td><td>${esc(i.items.map(a=>a.n+" x"+a.q).join("، "))}</td><td>${m(i.total)}</td><td>${i.disc?m(i.disc):"-"}</td><td>${esc(i.by)}</td><td>${S.U.role=="admin"?`<button class="d" onclick="A.delInv('${i.id}')">حذف</button>`:""}</td></tr>`).join(""));

A.delInv=async id=>{
  if(!await confirmBox("حذف الفاتورة نهائياً؟"))return;
  const i=D.inv.find(x=>x.id==id);await deleteDoc(doc(db,"invoices",id));
  log("حذف فاتورة بقيمة "+m(i.total));toast("تم الحذف");
};
