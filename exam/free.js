/* 免費用戶的每月題數：第一份考卷免登入，之後用 Google 登入，題數記在雲端，換裝置也接著算。
   雲端 zjfree/{uid} 只存月份、用掉幾題、哪些題（代碼），不存 Email 和姓名。
   Firebase 規則還沒發布時，on() 是 false，維持原本「只記在這台裝置」的做法。 */
(function(){
'use strict';
const T=window.__ZQ_TEST,LIM=300,GK='susu-zj-g',RK='susu-zj-rule',COL='artifacts/susu-reward-system/public/data/zjfree/';
const FB={apiKey:'AIzaSyCDb4MX7fuKmENSFJF46mqFF8ub4KHKQ9Y',authDomain:'susu-reward-shop.firebaseapp.com',projectId:'susu-reward-shop',appId:'1:209214547498:web:bf44fde3936d64016a4553'};
const rd=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},wr=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const mon=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Taipei'}).slice(0,7),sum=o=>Object.values(o).reduce((a,n)=>a+n,0);
let G=rd(GK,null),rule=rd(RK,0)===1,K=null,kp=null,ch=()=>{},busy=null,again=false;
const save=()=>wr(GK,G);
function kit(){return kp=kp||(async()=>{if(T)return K=T.kit;
 const V='https://www.gstatic.com/firebasejs/10.8.0/',[A,U,F]=await Promise.all([import(V+'firebase-app.js'),import(V+'firebase-auth.js'),import(V+'firebase-firestore.js')]);
 const app=A.initializeApp(FB,'zjfree');/* 先不帶 popup 工具，避免 iPhone 卡住，按登入時才帶 */
 const au=U.initializeAuth(app,{persistence:[U.browserLocalPersistence,U.inMemoryPersistence]});await au.authStateReady();
 const fs=F.initializeFirestore(app,{experimentalForceLongPolling:true});
 return K={uid:()=>au.currentUser&&!au.currentUser.isAnonymous?au.currentUser.uid:null,
  popup:async()=>{const p=new U.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});return(await U.signInWithPopup(au,p,U.browserPopupRedirectResolver)).user.uid},
  out:()=>U.signOut(au),
  merge:(uid,fn)=>F.runTransaction(fs,async t=>{const r=F.doc(fs,COL+uid),s=await t.get(r),v=fn(s.exists()?s.data():null);if(v.write)t.set(r,v.doc);return v.doc})}
 })().catch(e=>{kp=null;throw e})}
/* 把這台裝置記的和雲端的合在一起；同一題只算一次 */
function mix(d,loc){const m=mon(),c=d&&d.m===m?d:{m,n:0,u:{}},u={...c.u};let n=Math.max(c.n,sum(c.u)),w=false;
 for(const[k,v]of Object.entries(loc||{}))if(!u[k]){u[k]=v;n+=v;w=true}
 return{write:w,doc:{m,n:Math.min(LIM,n),u:Object.fromEntries(Object.entries(u).slice(0,LIM))}}}
function sync(){if(!G)return Promise.resolve();if(busy){again=true;return busy}
 const was=G.m+'|'+G.n;return busy=(async()=>{const k=await kit(),uid=k.uid();if(!uid||uid!==G.uid){G=null;save();return}
  const d=await k.merge(uid,x=>mix(x,G&&G.m===mon()?G.u:{}));if(G&&G.uid===uid){const l=G.m===d.m?G.u:{};G={uid,m:d.m,n:Math.max(d.n,Math.min(LIM,sum({...d.u,...l}))),u:{...d.u,...l}};save()}
 })().catch(e=>console.warn('題數同步失敗，下次再試',e)).then(()=>{busy=null;if(was!==(G&&G.m+'|'+G.n))ch();if(again){again=false;return sync()}})}
async function init(cb){ch=cb;
 if(!rule){try{const r=T?await T.probe():await fetch(`https://firestore.googleapis.com/v1/projects/susu-reward-shop/databases/(default)/documents/${COL}_ready?key=${FB.apiKey}`);rule=r.status===404||r.status===200;if(rule){wr(RK,1);ch()}}catch(e){}}
 if(G)sync()}
window.ZQ={init,on:()=>rule,user:()=>G,prep:()=>kit().catch(()=>{}),ready:()=>!!K,sync,
 used:()=>G&&G.m===mon()?G.u:{},left:()=>Math.max(0,LIM-(G&&G.m===mon()?Math.max(G.n||0,sum(G.u)):0)),
 add:o=>{const m=mon();if(!G)return;const u=G.m===m?{...G.u}:{};let n=G.m===m?Math.max(G.n||0,sum(u)):0;for(const[k,v]of Object.entries(o))if(!u[k]){u[k]=v;n+=v}G={uid:G.uid,m,n,u};save();sync()},
 /* 登入後，把登入前在這台裝置用掉的也算進去 */
 login:async local=>{const k=await kit(),uid=await k.popup(),d=await k.merge(uid,x=>mix(x,local));G={uid,...d};save()},
 logout:async()=>{await sync();const k=await kit();await k.out();G=null;save()}};
})();
