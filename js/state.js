// الحالة المشتركة + الصلاحيات (لازم تتطابق مع firestore.rules)
export const ROLES={admin:"مدير النظام",manager:"مدير",cashier:"كاشير",waiter:"ويتر",store:"أمين مخزن",accountant:"محاسب"};
export const NAV={hall:"الصالة",inv:"الفواتير",menu:"المنيو",pur:"المشتريات",stock:"المخزن",daily:"اليوميات",staff:"الحضور",rep:"التقارير",users:"المستخدمين",log:"سجل العمليات",set:"الإعدادات",me:"حسابي"};
// مين يقدر يفتح كل شاشة
export const R={hall:["admin","manager","cashier","waiter"],inv:["admin","manager","cashier","accountant"],menu:["admin","manager"],pur:["admin","manager","store","accountant"],stock:["admin","manager","store","accountant"],daily:["admin","manager","cashier","accountant"],staff:["admin","manager"],rep:["admin","manager","accountant"],users:["admin"],log:["admin"],set:["admin"]};
// مين يقدر يعدّل
export const W={menu:["admin","manager"],pur:["admin","manager","store"],stock:["admin","manager","store"],daily:["admin","manager","cashier"],staff:["admin","manager"]};

export const DEFCFG={name:"الكافيه",tn:20,menu:[
 {n:"قهوة تركي",p:35,c:"مشروبات ساخنة"},{n:"كابتشينو",p:55,c:"مشروبات ساخنة"},{n:"لاتيه",p:60,c:"مشروبات ساخنة"},{n:"شاي",p:25,c:"مشروبات ساخنة"},
 {n:"آيس لاتيه",p:65,c:"مشروبات باردة"},{n:"موهيتو",p:55,c:"مشروبات باردة"},{n:"عصير مانجو",p:60,c:"عصائر"},{n:"وافل نوتيلا",p:90,c:"حلويات"}]};

const fresh=()=>({cfg:DEFCFG,shift:{open:false},orders:{},inv:[],pur:[],stock:[],shifts:[],staff:[],users:[],log:[]});
export const D=fresh();                       // بيانات Firestore (لحظية)
export const resetData=()=>Object.assign(D,fresh());
export const S={U:null,V:"hall",F:"all",Q:"",SB:true,cur:null}; // المستخدم + حالة الواجهة
export const A={};window.A=A;                 // دوال الأزرار (onclick)
export const ui={render(){},draw(){}};        // بيتربطوا في app.js

export const canR=k=>!R[k]||R[k].includes(S.U.role);
export const canW=k=>W[k].includes(S.U.role);
export const isM=()=>["admin","manager"].includes(S.U.role);
export const canPay=()=>["admin","manager","cashier"].includes(S.U.role);
