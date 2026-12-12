import {D,ROLES} from "../state.js";
import {esc,tm,table} from "../utils.js";

export default ()=>`<h1>سجل العمليات</h1>`+table(["الوقت","المستخدم","الصلاحية","العملية"],
  D.log.map(l=>`<tr><td>${tm(l.t)}</td><td>${esc(l.by)}</td><td>${ROLES[l.role]||""}</td><td>${esc(l.a)}</td></tr>`).join(""));
