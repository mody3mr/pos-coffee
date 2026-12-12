import {S,A,ROLES} from "../state.js";
import {auth,updatePassword,EmailAuthProvider,reauthenticateWithCredential} from "../firebase.js";
import {esc,mail} from "../utils.js";
import {form,toast} from "../ui.js";
import {log} from "../data.js";

export default ()=>`<h1>حسابي</h1><div class="card" style="max-width:420px">
 <p>الاسم: <b>${esc(S.U.name)}</b></p><p style="margin:8px 0">اسم الدخول: <b dir="ltr">${esc(S.U.username)}</b></p><p>الصلاحية: <b>${ROLES[S.U.role]}</b></p>
 <div class="bar" style="margin:16px 0 0"><button onclick="A.pw()">تغيير كلمة السر</button><button class="d" onclick="A.out()">تسجيل خروج</button></div></div>`;

A.pw=async()=>{
  const f=await form("تغيير كلمة السر",[{k:"o",label:"كلمة السر الحالية",type:"password",dir:"ltr"},{k:"n",label:"كلمة السر الجديدة (8 حروف على الأقل)",type:"password",dir:"ltr",minlength:8}]);
  if(!f)return;
  try{
    await reauthenticateWithCredential(auth.currentUser,EmailAuthProvider.credential(mail(S.U.username),f.o));
    await updatePassword(auth.currentUser,f.n);log("تغيير كلمة السر");toast("تم تغيير كلمة السر");
  }catch(e){toast("كلمة السر الحالية غلط",1)}
};
