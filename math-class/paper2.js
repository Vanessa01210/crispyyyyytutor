/* 會員：練習卷產生器（#mypaper）＋段考模擬卷（#mock）
   題目只從《加點心》講義 v2 各單元已有的題型出：動畫課的小問題題型＋該單元迷思的練習題型。
   選擇題：卡關診斷題（錯誤選項就是常見迷思）＋選擇型練習題；應用題：填答型練習題；
   新題庫 window.BANK（依講義各單元概念設計，選擇／應用／素養）優先出題；找錯題：月考模擬的小明算法。 */
(function(){
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const GN={g3:'三年級',g4:'四年級',g5:'五年級',g6:'六年級'},SN={a:'上學期',b:'下學期'};
const R=n=>Math.floor(Math.random()*n),shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const TY=[['mc','選擇題'],['app','應用題'],['sy','素養題']];
let st=null;

/* 某年級某學期的講義單元，各自能出哪些題型 */
function unitsOf(g,sem){const GR=window.GENREF||{},GEN=window.GEN,SY=window.SUYANG||{};
 return(window.HU[g][sem]||[]).map((name,k)=>{const hu=k+1;
  const LS=(window.LESSONS||[]).filter(l=>!l.unit&&l.g===g&&huOf(l,l.ref,g)===hu&&semIn(semOf(l.ref,l.id),sem));
  const keys=[...new Set([...LS.map(l=>l.qk).filter(Boolean).flat(),...Object.keys(GR).filter(x=>{const r=GR[x];return r&&r.startsWith(g+'-')&&huOf(null,r,g)===hu&&semIn(semOf(r),sem)})])].filter(x=>GEN[x]);
  const dg=(window.DIAG||[]).filter(d=>d.g===g&&(!d.sem||d.sem===sem)&&keys.includes(d.gen));
  const bk=(window.BANK||[]).map((b,i)=>[b,i]).filter(([b])=>b.g===g&&b.sem===sem&&b.hu===hu).map(([,i])=>i);const sy=bk.filter(i=>window.BANK[i].type==='sy');const lab=`${GN[g]}${sem==='a'?'上':'下'}・第 ${hu} 單元 ${name}`;
  const fix=((window.HUB&&HUB.FIX)||[]).filter(f=>f.g===g&&f.ref&&huOf(null,f.ref,g)===hu&&semIn(semOf(f.ref),sem));
  return{name,hu,keys,dg,sy,bk,lab,fix,ok:keys.length>0||bk.length>0}})}
/* 出一題：選擇／應用／素養，統一成練習題格式 {q,kind,opts,a,fields,steps,_k,_ref} */
/* 難度：1 基礎、2 進階、3 困難；綜合 ＝ 基礎 4 成、進階 4 成、困難 2 成 */
const LVN={1:'基礎',2:'進階',3:'困難'};
/* 出題時記住每個題型用了幾次：先出沒用過的題型、不連續出同一個題型，不夠才重複（數字會換） */
let USE={},LAST=null;
function cands(U,type,lv){const BK=window.BANK,GR=window.GENREF||{},L=[];
 if(st&&st.src==='fixed'){U.bk.filter(i=>BK[i].fixed&&BK[i].type===type).forEach(i=>L.push({id:'b'+i,lv:BK[i].lv,i}));return L}
 U.bk.filter(i=>!BK[i].fixed&&BK[i].type===type).forEach(i=>L.push({id:'b'+i,lv:BK[i].lv,i}));
 U.bk.filter(i=>BK[i].fixed&&BK[i].type===type).forEach(i=>L.push({id:'b'+i,lv:BK[i].lv,i,fx:1}));
 if(type==='app')U.keys.forEach(k=>L.push({id:'k'+k,lv:1,k}));
 if(type==='mc'){U.dg.forEach(d=>L.push({id:'d'+d.k,lv:2,d}));U.keys.forEach(k=>L.push({id:'m'+k,lv:1,k,mc:1}))}
 if(lv===3&&!L.some(c=>c.lv===3))U.bk.filter(i=>BK[i].lv===3&&!BK[i].fixed).forEach(i=>L.push({id:'b'+i,lv:3,i}));
 return L}
function make(c,U){const BK=window.BANK,GEN=window.GEN,GR=window.GENREF||{};
 if(c.i!=null)return{...BK[c.i].f(),_bk:c.i,_unit:U.lab,_k:null,_ref:null,_t:BK[c.i].type,_lv:BK[c.i].lv,_fx:BK[c.i].fixed?1:0};
 if(c.d){const x=c.d,z=x.f(),o=shuf(z.o),a=o.findIndex(v=>!v[1]);return{q:z.q,kind:'mc',opts:o.map(v=>v[0]),a,steps:[`正確答案：${o[a][0]}`,...(x.label?[`這題在考：${x.label}`]:[])],_k:x.gen,_ref:GR[x.gen]||null,_t:'mc',_lv:2}}
 for(let t=0;t<8;t++){const q=GEN[c.k]();if(c.mc?q.kind==='mc':q.kind!=='mc')return{...q,_k:c.k,_ref:GR[c.k]||null,_t:c.mc?'mc':'app',_lv:1}}return null}
function oneQ(U,type,lv){lv=lv||'mix';const all=cands(U,type,lv);if(!all.length)return null;
 const want=lv==='mix'?(Math.random()<.4?1:Math.random()<.67?2:3):lv,u=c=>USE[c.id]||0;
 let pool=all.filter(c=>c.lv===want);if(!pool.length)pool=all.filter(c=>Math.abs(c.lv-want)===1);if(!pool.length)pool=all;
 /* 這個難度的題型都用過了：混合難度就換別的難度；指定難度時，用過 2 次以上才借相鄰難度 */
 const mn=Math.min(...pool.map(u));if(mn>=(lv==='mix'?1:2)){const wide=(lv==='mix'?all:all.filter(c=>Math.abs(c.lv-want)<=1));if(Math.min(...wide.map(u))<mn)pool=wide}
 let best=pool.filter(c=>u(c)===Math.min(...pool.map(u)));const nl=best.filter(c=>c.id!==LAST);if(nl.length)best=nl;else{const alt=pool.filter(c=>c.id!==LAST);if(alt.length)best=alt}
 for(const c of shuf(best)){const q=make(c,U);if(q){if(!q._unit)q._unit=U.lab;USE[c.id]=u(c)+1;LAST=c.id;return q}USE[c.id]=99}return null}
function fixQ(f){const n=f.s.length;return{q:`小明算「${f.q}」：<br>${f.s.map((s,i)=>`${'①②③④⑤'[i]} ${s}`).join('<br>')}<br><b style="font-weight:400">小明從第幾步開始錯？</b>`,kind:'mc',opts:f.s.map((s,i)=>`第 ${'①②③④⑤'[i]} 步`),a:f.w,steps:[f.ex,`正確答案：${f.ans}`],_ref:f.ref,_k:null,_t:'fix'}}
/* 講義單元沒有現成的小明算法時，用診斷題做：小明寫了常見的錯誤答案，請孩子判斷並改正 */
function fixFromDiag(us,used){for(const d of shuf(us.flatMap(u=>u.dg))){if(used.has(d.k))continue;const z=d.f(),w=z.o.filter(v=>v[1]);if(!w.length)continue;
  const[wa,wr]=w[R(w.length)],right=z.o.find(v=>!v[1])[0],opts=shuf(z.o.filter(v=>v[0]!==wa).map(v=>v[0]));used.add(d.k);
  return{q:`小明做「${z.q}」，寫的答案是 ${wa}，老師打了 ✗。<br><b style="font-weight:400">請你幫他改正，正確答案是哪一個？</b>`,kind:'mc',opts,a:opts.indexOf(right),steps:[`小明寫 ${wa} 是常見的錯誤`,`正確答案：${right}`],_ref:wr,_k:d.gen,_t:'fix'}}return null}
/* 依題型分配題數，單元輪流出，盡量不重複 */
function build(U,plan,lv){const out=[];USE={};LAST=null;for(const[type,n]of plan){const us=shuf(U.filter(u=>(st&&st.src==='fixed')?u.bk.some(i=>window.BANK[i].fixed&&window.BANK[i].type===type):type==='sy'?u.sy.length:(u.bk.some(i=>window.BANK[i].type===type)||(type==='mc'?(u.dg.length||u.keys.length):u.keys.length))));if(!us.length)continue;
  let got=0,guard=0;const seen=new Set(out.map(q=>q.q));while(got<n&&guard<n*12){guard++;const q=oneQ(us[(got+guard)%us.length],type,lv);if(q&&st&&st.src==='fixed'&&!q._fx)continue;if(!q)continue;if(seen.has(q.q)&&(guard<n*8||(st&&st.src==='fixed')))continue;seen.add(q.q);out.push(q);got++}}
 return out}

function locked(app,what){app.innerHTML=`<div class="col"><button class="back" type="button" data-go="">← 回教室</button><h2 style="margin-top:6px">${what}</h2><div class="card" style="text-align:center"><p style="font-size:40px;margin:6px 0">🔒</p><h3 style="margin:0">點心會員專屬功能</h3><p>選年級、學期和講義單元，馬上出一份新卷子，線上寫完自動改，錯的題目收進錯題本；也可以印成 A4 卷子（附答案）。</p><div class="btns c"><button class="btn" type="button" id="plogin">我有代號，登入</button><a class="btn s w" href="../#member">了解點心會員</a></div></div></div>`;app.onclick=e=>{if(e.target.id==='plogin')SUSU.openLogin()}}

function view(app,mode){const a=window.SUSU&&SUSU.acct();const title=mode==='mock'?'📋 段考模擬卷':'📝 練習卷產生器';if(!a)return locked(app,title);
 if(!st||st.mode!==mode){const g=GN[a.grade]?a.grade:'g5';st={mode,g,sem:window.semNow?semNow():'a',sel:null,n:10,ty:['mc','app'],lv:'mix',src:'all',qs:null,done:false}}
 const U=unitsOf(st.g,st.sem);if(!st.sel)st.sel=U.filter(u=>u.ok).map(u=>u.hu);
 const anySy=U.some(u=>u.sy.length);const fxN=U.filter(u=>st.sel&&st.sel.includes(u.hu)).reduce((a,u)=>a+u.bk.filter(i=>window.BANK[i].fixed).length,0),anyFx=U.some(u=>u.bk.some(i=>window.BANK[i].fixed));
 if(st.qs)return mode==='mock'&&window.MOCK3?MOCK3.sheet(app,st):sheet(app,title);
 const chip=(attr,v,on,txt,dis)=>`<button class="chip" type="button" ${attr}="${v}" aria-pressed="${on}" ${dis?'disabled style="opacity:.45"':''}>${txt}</button>`;
 app.innerHTML=`<div class="col"><button class="back" type="button" data-go="">← 回教室</button><h2 style="margin-top:6px">${title}</h2>
 <div class="card"><p class="small" style="margin-top:0">${mode==='mock'?'勾選段考範圍，出一份和學校段考一樣格式的模擬卷：是非、選擇、填充、計算、應用五大題，滿分 100 分。100 分裡基礎題約 40 分、進階題約 38 分、挑戰題約 22 分，每一大題由簡單排到難。交卷後會有各大題、各難度、各單元的分析報告，也可以印成 B4 雙欄或 A4 考卷。':'選單元、題數和題型，每次出的數字都不一樣。'}</p>
  <div class="step"><span class="num">1</span><b>年級和學期</b></div><div class="chips">${Object.keys(GN).map(g=>chip('data-pg',g,g===st.g,GN[g])).join('')}</div><div class="chips" style="margin-top:6px">${['a','b'].map(s=>chip('data-ps',s,s===st.sem,SN[s])).join('')}</div>
  <div class="step" style="margin-top:16px"><span class="num">2</span><b>${mode==='mock'?'段考範圍（講義單元）':'講義單元'}</b><button class="back" type="button" id="pall" style="padding:0">全選／全不選</button></div>
  <div class="chips">${U.map(u=>chip('data-pu',u.hu,st.sel.includes(u.hu),`${u.hu}. ${esc(u.name)}${u.ok?'':'（題目製作中）'}`,!u.ok)).join('')}</div>
  ${mode==='mock'?'':`<div class="step" style="margin-top:16px"><span class="num">3</span><b>題數</b></div><div class="chips">${[10,20].map(n=>chip('data-pn',n,n===st.n,n+' 題')).join('')}</div>
  <div class="step" style="margin-top:16px"><span class="num">4</span><b>題型（可複選）</b></div><div class="chips">${TY.map(([k,t])=>chip('data-pt',k,st.ty.includes(k),t+(k==='sy'&&!anySy?'（製作中）':''),k==='sy'&&!anySy)).join('')}</div>`}
  ${anyFx&&mode!=='mock'?`<div class="step" style="margin-top:16px"><span class="num">＋</span><b>題目來源</b></div><div class="chips">${[['all','題庫＋講義原題'],['fixed','只出講義原題']].map(([k,t])=>chip('data-psrc',k,st.src===k,t)).join('')}</div><p class="small" style="margin:6px 0 0">${st.src==='fixed'?`講義原題共 ${fxN} 題（數字固定，題目不夠時會少出幾題）。`:'題庫每次換數字，講義原題會隨機混在裡面。'}</p>`:''}
  ${mode==='mock'?'':`<div class="step" style="margin-top:16px"><span class="num">5</span><b>難度</b></div><div class="chips">${[['mix','綜合'],[1,'基礎'],[2,'進階'],[3,'困難']].map(([k,t])=>chip('data-pl',k,String(st.lv)===String(k),t)).join('')}</div><p class="small" style="margin:6px 0 0">${st.lv==='mix'?'基礎、進階、困難都有，困難題約 2 成。':st.lv===3?'困難卷以挑戰型應用題為主。':''}</p>`}
  <div class="btns c" style="margin-top:20px"><button class="btn" type="button" id="pgo">出卷</button></div><p class="fb center" id="pfb"></p></div></div>`;
 window.scrollTo(0,0);
 app.onclick=e=>{const t=e.target.closest('button');if(!t||t.disabled)return;const d=t.dataset;
  if(d.pg){st.g=d.pg;st.sel=null;return view(app,mode)}if(d.ps){st.sem=d.ps;st.sel=null;return view(app,mode)}
  if(d.pu){const h=+d.pu;st.sel=st.sel.includes(h)?st.sel.filter(x=>x!==h):[...st.sel,h];return view(app,mode)}
  if(t.id==='pall'){const ok=U.filter(u=>u.ok).map(u=>u.hu);st.sel=st.sel.length===ok.length?[]:ok;return view(app,mode)}
  if(d.pn){st.n=+d.pn;return view(app,mode)}if(d.pl){st.lv=d.pl==='mix'?'mix':+d.pl;return view(app,mode)}if(d.psrc){st.src=d.psrc;return view(app,mode)}
  if(d.pt){st.ty=st.ty.includes(d.pt)?st.ty.filter(x=>x!==d.pt):[...st.ty,d.pt];return view(app,mode)}
  if(t.id==='pgo'){const fb=document.getElementById('pfb'),us=U.filter(u=>u.ok&&st.sel.includes(u.hu));if(!us.length){fb.textContent='至少選一個單元';return}
   if(mode==='mock'&&window.MOCK3){st.src='all';st.qs=MOCK3.build(us);st.units=us.map(u=>u.name);st.done=false;st.seed=Math.floor(Math.random()*1e9);return MOCK3.sheet(app,st)}
   let plan;if(mode==='mock'){const sy=us.some(u=>u.sy.length)?4:0;plan=[['mc',10],['app',15-sy],['sy',sy]]}
   else{const ty=st.ty.filter(k=>k!=='sy'||anySy);if(!ty.length){fb.textContent='至少選一種題型';return}const per=Math.floor(st.n/ty.length);plan=ty.map((k,i)=>[k,per+(i<st.n-per*ty.length?1:0)])}
   let qs=build(us,plan,st.lv);
   if(st.src!=='fixed'&&qs.length<(mode==='mock'?25:st.n)){const need=(mode==='mock'?25:st.n)-qs.length;qs=qs.concat(build(us,[['app',need],['mc',need]],st.lv).slice(0,need))}
   const order={mc:0,app:1,sy:2};qs.sort((x,y)=>order[x._t]-order[y._t]);
   if(mode==='mock'){const fx=shuf(us.flatMap(u=>u.fix)).slice(0,3).map(fixQ);const used=new Set();for(let i=0;fx.length<3&&i<6;i++){const q=fixFromDiag(us,used);if(q)fx.push(q)}qs=qs.concat(fx)}
   st.qs=qs;st.units=us.map(u=>u.name);st.done=false;st.seed=Math.floor(Math.random()*1e9);sheet(app,title)}}}

function sheet(app,title){const qs=st.qs,secs=[['mc','一、選擇題'],['app','二、應用題'],['sy','三、素養題'],['fix','四、找錯題（當小老師）']];let no=0;
 const body=secs.map(([t,h])=>{const L=qs.map((q,i)=>[q,i]).filter(([q])=>q._t===t);if(!L.length)return'';
  return`<h3 style="margin:18px 0 4px">${h}</h3>${L.map(([q,i])=>`<div class="pq-item" data-i="${i}"><div class="qt"><span class="qn">${++no}</span>${q._lv?`<span class="lvt l${q._lv}">${LVN[q._lv]}</span>`:''}${q._fx?'<span class="lvt" style="background:#eee;color:#666">講義原題</span>':''}${q.q}</div><div class="pa" style="margin-top:8px">${APP.ansInput(q)}</div><div class="res-mark"></div></div>`).join('')}`}).join('');
 app.innerHTML=`<div class="col"><button class="back" type="button" id="pback">← 重新出卷</button><div class="paper"><h2>${title.replace(/^\S+ /,'')}</h2><p class="meta">${GN[st.g]}${SN[st.sem]}・${st.lv==='mix'?'綜合':LVN[st.lv]}・${esc(st.units.join('、'))}・共 ${qs.length} 題</p>
 <div class="btns"><button class="btn s w" type="button" id="ppdf">印成 A4 卷子（附答案）</button></div><p class="msg" id="lmsg"></p>${body}
 <div class="btns c"><button class="btn" type="button" id="psub" ${st.done?'disabled':''}>交卷</button></div><p class="msg center hide" id="smsg"></p></div><div id="after"></div></div>`;window.scrollTo(0,0);
 let warn=false;
 app.onclick=e=>{const t=e.target;if(t.id==='pback'){st.qs=null;return view(app,st.mode)}
  if(t.id==='ppdf'){APP.makePDF({seed:st.seed,g:st.g,n:qs.length,keys:[],qs,units:st.units.join('、')},t,document.getElementById('lmsg'),`${GN[st.g]}${SN[st.sem]}數學${st.mode==='mock'?'段考模擬卷':'練習卷'}`);return}
  const o=t.closest('[data-po]');if(o&&!st.done){const it=o.closest('.pq-item');it.dataset.pick=o.dataset.po;it.querySelectorAll('.popt').forEach(b=>b.classList.toggle('on',b===o));return}
  if(t.id!=='psub'||st.done)return;const items=[...app.querySelectorAll('.pq-item')],ans=items.map(it=>APP.readAns(it,qs[+it.dataset.i])),sm=document.getElementById('smsg');
  const blank=ans.filter((a,k)=>{const q=qs[+items[k].dataset.i];return q.kind==='mc'?a==null:!(a||[]).some((x,j)=>x!==''&&!(q.kind==='frac'&&j===0))}).length;
  if(blank&&!warn){warn=true;sm.textContent=`還有 ${blank} 題沒寫，確定要交卷的話再按一次「交卷」。`;sm.className='msg bad center';return}
  let right=0;const byU={};items.forEach((it,k)=>{const q=qs[+it.dataset.i],r=APP.judge(q,ans[k]);if(r.ok)right++;it.classList.toggle('r',!!r.ok);
   it.querySelector('.res-mark').innerHTML=r.ok?'<span class="ok">✓ 答對</span>':`<span class="bad">✗ 正確答案：${APP.rightAns(q)}</span><details><summary class="small">看詳解</summary><ol class="psteps">${q.steps.map(s=>`<li>${s}</li>`).join('')}</ol></details>`;
   it.querySelectorAll('input,button').forEach(x=>x.disabled=true);
   if(!r.ok&&window.WRONG)WRONG.add(q,ans[k],{gen:q._k,g:st.g,ref:q._ref,unit:q._unit,bk:q._bk,src:st.mode==='mock'?'段考模擬卷':'練習卷'});
   if(window.SUSU&&SUSU.act)SUSU.act('p');if(r.ok&&window.SUSU&&SUSU.act)SUSU.act('pc');const un=q._unit||(q._ref&&window.WRONG?WRONG.unitOf(q._ref,st.g):'其他');if(window.SUSU&&SUSU.actU)SUSU.actU(un,!!r.ok);const uu=byU[un]||(byU[un]=[0,0]);uu[0]++;if(r.ok)uu[1]++});
  st.done=true;t.disabled=true;sm.classList.add('hide');const sc=Math.round(right/qs.length*100);if(st.mode==='mock'&&window.SUSU&&SUSU.mockAdd)SUSU.mockAdd({at:Date.now(),g:st.g,sem:st.sem,sc,right,n:qs.length,u:byU});
  document.getElementById('after').innerHTML=`<div class="card center"><p class="score-big">${st.mode==='mock'?sc+' 分':right+' / '+qs.length}</p><p>${st.mode==='mock'?`答對 ${right} / ${qs.length} 題。`:''}${right===qs.length?'全對，太厲害了！':'錯的題目已經收進錯題本，上面也有正確答案和詳解。'}</p><div class="btns c"><button class="btn s" type="button" data-go="wrong">打開錯題本</button><button class="btn s w" type="button" id="pagain">再出一份</button></div></div>`;
  document.getElementById('pagain').onclick=()=>{st.qs=null;view(app,st.mode)};document.getElementById('after').scrollIntoView({behavior:'smooth'})}}

window.PAPER2={view,unitsOf,build,fixQ,oneQ,resetUse:()=>{USE={};LAST=null}};
})();
