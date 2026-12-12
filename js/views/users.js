// إدارة المستخدمين والصلاحيات (للأدمن فقط)
import {D,S,A,ROLES} from "../state.js";
import {C,db,doc,setDoc,updateDoc,initializeApp,deleteApp,getAuth,createUserWithEmailAndPassword,signOut} from "../firebase.js";
import {esc,mail,table} from "../utils.js";
import {form,toast} from "../ui.js";
import {log} from "../data.js";

const roleOpts=Object.entries(ROLES);
export default ()=>`<h1>المستخدمين والصلاحيات</h1><div class="bar"><button class="p" onclick="A.addU()">+ مستخدم جديد</button></div>`+table(["الاسم","اسم الدخول","الصلاحية","الحالة",""],
  D.users.map(u=>`<tr><td>${esc(u.name)}</td><td dir="ltr">${esc(u.username)}</td><td>${ROLES[u.role]||esc(u.role)}</td><td class="${u.active?"free":"bz"}">${u.active?"مفعّل":"معطّل"}</td><td>${u.id==S.U.uid?"(أنت)":`<button onclick="A.roleU('${u.id}')">تغيير الصلاحية</button> <button class="${u.active?"d":""}" onclick="A.togU('${u.id}')">${u.active?"تعطيل":"تفعيل"}</button>`}</td></tr>`).join(""));

A.addU=async()=>{
  const f=await form("مستخدم جديد",[
    {k:"name",label:"اسم الموظف"},
    {k:"u",label:"اسم الدخول (إنجليزي بدون مسافات)",dir:"ltr",pattern:"[A-Za-z0-9._\\-]{3,}"},
    {k:"p",label:"كلمة السر (8 حروف على الأقل)",type:"password",dir:"ltr",minlength:8},
    {k:"r",label:"الصلاحية",type:"select",opts:roleOpts,val:"cashier"}]);
  if(!f)return;
  const sec=initializeApp(C,"sec"+Date.now()); // تطبيق مؤقت عشان الأدمن ميتسجلش خروج
  try{
    const cr=await createUserWithEmailAndPassword(getAuth(sec),mail(f.u),f.p);
    await setDoc(doc(db,"users",cr.user.uid),{name:f.name.trim(),username:f.u.toLowerCase(),role:f.r,active:true,created:Date.now()});
    log("إنشاء مستخدم: "+f.u+" ("+ROLES[f.r]+")");toast("تم إنشاء المستخدم");
  }catch(e){toast(e.code=="auth/email-already-in-use"?"اسم الدخول مستخدم قبل كده":"حصل خطأ: "+e.code,1)}
  finally{await signOut(getAuth(sec));deleteApp(sec)}
};
A.roleU=async id=>{
  const u=D.users.find(x=>x.id==id),f=await form("صلاحية "+u.name,[{k:"r",label:"الصلاحية",type:"select",opts:roleOpts,val:u.role}]);
  if(!f)return;await updateDoc(doc(db,"users",id),{role:f.r});log("تغيير صلاحية "+u.username+" إلى "+ROLES[f.r]);
};
A.togU=async id=>{const u=D.users.find(x=>x.id==id);await updateDoc(doc(db,"users",id),{active:!u.active});log((u.active?"تعطيل ":"تفعيل ")+u.username)};
