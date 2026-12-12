export const $=s=>document.querySelector(s);
export const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export const m=n=>(+n||0).toFixed(2)+" ج.م";
export const num=v=>{v=parseFloat(v);return isNaN(v)?null:v};
export const day=t=>new Date(t).toDateString();
export const tm=t=>new Date(t).toLocaleString("ar-EG",{dateStyle:"short",timeStyle:"short"});
export const tot=o=>o.items.reduce((a,i)=>a+i.p*i.q,0);
export const mail=u=>{u=u.toLowerCase().trim();return u.includes("@")?u:u+"@cafe.local"};
export const table=(head,rows,empty="لا توجد بيانات")=>
  `<table><tr>${head.map(h=>`<th>${h}</th>`).join("")}</tr>${rows||`<tr><td colspan="${head.length}">${empty}</td></tr>`}</table>`;
