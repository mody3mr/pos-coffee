// تهيئة Firebase وتصدير الدوال المستخدمة في باقي المشروع
import {firebaseConfig as C} from "../firebase-config.js";
import {initializeApp,deleteApp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {getAuth} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {getFirestore} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

export {C,initializeApp,deleteApp,getAuth};
export {signInWithEmailAndPassword,signOut,onAuthStateChanged,createUserWithEmailAndPassword,updatePassword,EmailAuthProvider,reauthenticateWithCredential} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
export {doc,collection,getDoc,setDoc,addDoc,deleteDoc,updateDoc,onSnapshot,query,orderBy,limit,writeBatch} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

export const configured=!!C.apiKey&&!String(C.apiKey).startsWith("YOUR");
export const app=initializeApp(C);
export const auth=getAuth(app);
export const db=getFirestore(app);
