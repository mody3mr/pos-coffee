import {D,A} from "../state.js";
import {db,doc,collection,addDoc,updateDoc,deleteDoc} from "../firebase.js";
import {esc,tm,table} from "../utils.js";
import {form,confirmBox} from "../ui.js";

export default ()=>`<h1>الحضور</h1><div class="bar"><button class="p" onclick="A.addE()">+ موظف</button></div>`+table(["الموظف","الحالة",""],
  D.staff.map(s=>`<tr><td>${esc(s.n)}</td><td class="${s.in?"free":""}">${s.in?"حاضر منذ "+tm(s.in):"غير موجود"}</td><td><button onclick="A.chk('${s.id}')">${s.in?"تسجيل انصراف":"تسجيل حضور"}</button> <button class="d" onclick="A.delE('${s.id}')">حذف</button></td></tr>`).join(""));

A.addE=async()=>{const f=await form("موظف جديد",[{k:"n",label:"اسم الموظف"}]);if(f)await addDoc(collection(db,"staff"),{n:f.n.trim(),in:null})};
A.chk=async id=>{const s=D.staff.find(x=>x.id==id);await updateDoc(doc(db,"staff",id),{in:s.in?null:Date.now()})};
A.delE=async id=>{if(await confirmBox("حذف الموظف؟"))await deleteDoc(doc(db,"staff",id))};
