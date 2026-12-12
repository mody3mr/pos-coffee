import {D,A} from "../state.js";
import {db,doc,setDoc} from "../firebase.js";
import {esc} from "../utils.js";
import {form,toast} from "../ui.js";
import {log} from "../data.js";

export default ()=>`<h1>الإعدادات</h1><div class="card" style="max-width:420px">
 <p>اسم الكافيه: <b>${esc(D.cfg.name)}</b></p><p style="margin:8px 0">عدد الترابيزات: <b>${D.cfg.tn}</b></p>
 <div class="bar" style="margin:14px 0 0"><button class="p" onclick="A.cfg()">تعديل</button></div></div>`;

A.cfg=async()=>{
  const f=await form("إعدادات الكافيه",[{k:"name",label:"اسم الكافيه",val:D.cfg.name},{k:"tn",label:"عدد الترابيزات",type:"number",val:D.cfg.tn,min:1,step:1}]);
  if(!f)return;await setDoc(doc(db,"config","main"),{name:f.name.trim(),tn:Math.min(200,parseInt(f.tn)||1)},{merge:true});
  log("تعديل إعدادات الكافيه");toast("تم الحفظ");
};
