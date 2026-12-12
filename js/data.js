// الاشتراك اللحظي في Firestore حسب صلاحية المستخدم + سجل العمليات
import {db,doc,collection,onSnapshot,query,orderBy,limit,setDoc,addDoc} from "./firebase.js";
import {D,S,DEFCFG,canR,ui} from "./state.js";

let unsubs=[];
const rows=s=>s.docs.map(d=>({id:d.id,...d.data()}));
function sub(ref,fn,tab){
  if(tab&&!canR(tab))return;
  unsubs.push(onSnapshot(ref,s=>{fn(s);ui.render()},e=>console.warn("Firestore:",e.code)));
}
export function start(){
  sub(doc(db,"config","main"),s=>{
    if(s.exists())D.cfg={...DEFCFG,...s.data()};
    else if(S.U.role=="admin")setDoc(doc(db,"config","main"),DEFCFG);
  });
  sub(doc(db,"config","shift"),s=>D.shift=s.exists()?s.data():{open:false});
  sub(collection(db,"orders"),s=>{D.orders={};s.docs.forEach(d=>D.orders[d.id]=d.data())},"hall");
  sub(query(collection(db,"invoices"),orderBy("t","desc"),limit(500)),s=>D.inv=rows(s),"inv");
  sub(query(collection(db,"purchases"),orderBy("t","desc"),limit(300)),s=>D.pur=rows(s),"pur");
  sub(collection(db,"stock"),s=>D.stock=rows(s),"stock");
  sub(query(collection(db,"shifts"),orderBy("to","desc"),limit(100)),s=>D.shifts=rows(s),"daily");
  sub(collection(db,"staff"),s=>D.staff=rows(s),"staff");
  sub(collection(db,"users"),s=>D.users=rows(s),"users");
  sub(query(collection(db,"log"),orderBy("t","desc"),limit(200)),s=>D.log=rows(s),"log");
}
export function stop(){unsubs.forEach(f=>f());unsubs=[]}
export const log=a=>addDoc(collection(db,"log"),{t:Date.now(),by:S.U.name,role:S.U.role,a}).catch(()=>{});
