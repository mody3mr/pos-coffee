// نوافذ الإدخال والتأكيد والإشعارات (بديل prompt/confirm)
import {esc,$} from "./utils.js";

export function form(title,fields){
  return new Promise(res=>{
    const el=$("#modal");
    el.innerHTML=`<div class="ov"><form class="fm"><h3>${esc(title)}</h3>${fields.map(f=>`<label>${esc(f.label)}${
      f.type=="select"
        ?`<select name="${f.k}">${f.opts.map(([v,t])=>`<option value="${v}" ${v==f.val?"selected":""}>${esc(t)}</option>`).join("")}</select>`
        :`<input name="${f.k}" type="${f.type||"text"}" value="${esc(f.val??"")}" ${f.dir?`dir="${f.dir}"`:""} ${f.step?`step="${f.step}"`:""} ${f.min!=null?`min="${f.min}"`:""} ${f.minlength?`minlength="${f.minlength}"`:""} ${f.pattern?`pattern="${f.pattern}"`:""} autocomplete="off" required>`
    }</label>`).join("")}<div class="bar"><button class="p">حفظ</button><button type="button" id="fc">إلغاء</button></div></form></div>`;
    const fm=el.querySelector("form"),done=v=>{el.innerHTML="";res(v)};
    fm.querySelector("input,select").focus();
    fm.onsubmit=e=>{e.preventDefault();done(Object.fromEntries(new FormData(fm)))};
    el.querySelector("#fc").onclick=()=>done(null);
  });
}
export function confirmBox(msg){
  return new Promise(res=>{
    const el=$("#modal"),done=v=>{el.innerHTML="";res(v)};
    el.innerHTML=`<div class="ov"><div class="fm"><p>${esc(msg)}</p><div class="bar"><button class="p" id="y">تأكيد</button><button id="n">إلغاء</button></div></div></div>`;
    el.querySelector("#y").onclick=()=>done(true);el.querySelector("#n").onclick=()=>done(false);
  });
}
export function toast(msg,bad){
  const t=document.createElement("div");t.className="toast"+(bad?" bad":"");t.textContent=msg;
  document.body.append(t);setTimeout(()=>t.remove(),3200);
}
