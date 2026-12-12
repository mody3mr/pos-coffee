// تسجيل الدخول والخروج + حماية الجلسة
import {auth,db,doc,getDoc,configured,signInWithEmailAndPassword,signOut,onAuthStateChanged} from "./firebase.js";
import {S,A,ROLES} from "./state.js";
import {$,mail} from "./utils.js";

let fails=0,lockUntil=0,idle;
const say=t=>{$("#le").textContent=t};
const MSG={
  "auth/invalid-credential":"اسم المستخدم أو كلمة السر غلط",
  "auth/wrong-password":"اسم المستخدم أو كلمة السر غلط",
  "auth/user-not-found":"اسم المستخدم أو كلمة السر غلط",
  "auth/invalid-email":"اسم المستخدم مش مكتوب صح",
  "auth/user-disabled":"الحساب ده متعطّل",
  "auth/too-many-requests":"محاولات كتير، جرّب بعد شوية",
  "auth/network-request-failed":"مشكلة في الاتصال بالإنترنت",
  "auth/operation-not-allowed":"فعّل Email/Password من Firebase ← Authentication ← Sign-in method",
  "auth/api-key-not-valid.-please-pass-a-valid-api-key.":"الـ apiKey في firebase-config.js غلط",
  "auth/invalid-api-key":"الـ apiKey في firebase-config.js غلط",
  "auth/configuration-not-found":"فعّل Authentication في مشروع Firebase الأول"
};

A.login=async()=>{
  if(Date.now()<lockUntil){say("محاولات كتير. استنى "+Math.ceil((lockUntil-Date.now())/1000)+" ثانية");return}
  if(!configured){say("ملف firebase-config.js لسه فيه القيم الافتراضية، الصق إعدادات مشروعك.");return}
  say("");$("#lb").disabled=true;
  try{await signInWithEmailAndPassword(auth,mail($("#lu").value),$("#lp").value);fails=0}
  catch(e){
    say(MSG[e.code]||"خطأ غير متوقع: "+e.code);
    if(e.code=="auth/invalid-credential"&&++fails>=5){lockUntil=Date.now()+60000;fails=0}
  }
  $("#lb").disabled=false;$("#lp").value="";
};
A.out=()=>signOut(auth);

// خروج تلقائي بعد 30 دقيقة بدون نشاط
const bump=()=>{clearTimeout(idle);if(S.U)idle=setTimeout(()=>{alert("تم تسجيل الخروج بسبب عدم النشاط");A.out()},30*60*1000)};
["click","keydown","mousemove","touchstart"].forEach(ev=>document.addEventListener(ev,bump,{passive:true}));

export function initAuth({onLogin,onLogout}){
  if(!configured)say("ملف firebase-config.js لسه فيه القيم الافتراضية، الصق إعدادات مشروعك.");
  const reject=async t=>{await signOut(auth);say(t)};
  onAuthStateChanged(auth,async u=>{
    if(!u){clearTimeout(idle);onLogout();return}
    try{
      const s=await getDoc(doc(db,"users",u.uid));
      if(!s.exists())return reject("مفيش مستند للمستخدم ده في collection اسمه users. لازم الـ Document ID يكون: "+u.uid);
      const d=s.data();
      if(d.active!==true)return reject("الحساب معطّل، أو الحقل active مش من نوع boolean وقيمته true.");
      if(!ROLES[d.role])return reject("قيمة role غلط ("+d.role+"). لازم تكون: "+Object.keys(ROLES).join(" / "));
      S.U={uid:u.uid,...d};onLogin();bump();
    }catch(e){
      reject(e.code=="permission-denied"?"Firestore رافض القراءة. انشر ملف firestore.rules من تبويب Rules.":"خطأ: "+(e.code||e.message));
    }
  });
}
