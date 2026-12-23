/* 錯題本：家教學生和點心會員專用。答錯的題目自動收進來，連續答對 2 次就移到「已學會」 */
(function(){
const MAX=100,GN={g2:'二年級',g3:'三年級',g4:'四年級',g5:'五年級',g6:'六年級'};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pl=h=>String(h).replace(/<span>(\d+)<\/span>/g,'$1 又 ').replace(/<i>(\d+)<\/i><i>(\d+)<\/i>/g,'$1/$2').replace(/<[^>]+>/g,'');
const on=()=>!!(window.SUSU&&SUSU.acct());
const all=()=>(window.SUSU?SUSU.get('wrong',[]):[])||[];
const put=l=>SUSU.set('wrong',l);
/* 這題屬於哪個單元（講義單元優先） */
function unitOf(ref,g){if(!ref)return'其他';const[gg,u]=ref.split('-');g=g||gg;
 if(window.HU&&window.HU[g]&&window.huOf){const s=semOf(ref),n=huOf(null,ref,g);if(n&&(s==='a'||s==='b'))return`${GN[g]}${s==='a'?'上':'下'}・第 ${n} 單元 ${window.HU[g][s][n-1]}`}
 const I=(window.ISLAND||[]).find(x=>x.id===g);return`${GN[g]||''}・${I&&I.units[+u]?I.units[+u].name:'其他'}`}
/* 兩種題目格式都轉成「選擇題／填空題」 */
function norm(q){if(q.o){const a=q.o.findIndex(o=>!o[1]);return{q:q.q,kind:'mc',opts:q.o.map(o=>o[0]),a,steps:[`正確答案：${pl(q.o[a][0])}`]}}
 const{q:t,kind,opts,a,fields,ans,steps}=q;return{q:t,kind,opts,a,fields,ans,steps:steps||[]}}
function myText(q,pick){if(q.kind==='mc')return pl(q.opts[pick]);if(Array.isArray(pick))return pick.filter(x=>x!=='').join('、')||'（空白）';return String(pick)}
function add(q,pick,o){if(!on()||!q)return;try{const n=norm(q),l=all(),key=pl(n.q);
  const ex=l.find(x=>pl(x.q.q)===key);if(ex){ex.at=Date.now();ex.st=0;ex.done=0;ex.n=(ex.n||1)+1;ex.my=myText(n,pick);put(l);return}
  let ref=o.ref||(o.gen&&window.GENREF?window.GENREF[o.gen]:null);if(ref&&String(ref).split('-').length<3)ref=null;
  l.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,5),at:Date.now(),g:o.g||(ref?ref.split('-')[0]:null),gen:o.gen||null,ref,u:o.unit||unitOf(ref,o.g),bk:o.bk!=null?o.bk:null,src:o.src,q:n,my:myText(n,pick),st:0,done:0,n:1});
  while(l.length>MAX){const i=l.findIndex(x=>x.done);l.splice(i>=0?i:0,1)}put(l)}catch(e){console.warn('wrong',e)}}
function counts(){const u={};all().filter(x=>!x.done).forEach(x=>u[x.u]=(u[x.u]||0)+1);return u}

let tab='todo';
function locked(app){app.innerHTML=`<div class="col"><button class="back" type="button" data-go="">← 回教室</button><h2 style="margin-top:6px">📕 錯題本</h2>
 <div class="card" style="margin-top:6px;text-align:center"><p style="font-size:40px;margin:6px 0">🔒</p><h3 style="margin:0">點心會員專屬功能</h3>
 <ul style="text-align:left;max-width:420px;margin:12px auto;line-height:1.9"><li>答錯的題目自動收進錯題本，不用自己抄</li><li>照講義單元分類，一眼看出哪裡最弱</li><li>「再做一次」「做類似題」，連續答對 2 次就學會了</li><li>一鍵印成訂正單，換手機、換平板都看得到</li></ul>
 <div class="btns c"><button class="btn" type="button" id="wlogin">我有代號，登入</button><a class="btn s w" href="../#member">了解點心會員</a><a class="btn w" href="https://www.threads.com/@crispyyyyy0121" target="_blank" rel="noopener">想成為會員，私訊酥酥老師</a></div></div></div>`;
 window.scrollTo(0,0);app.onclick=e=>{if(e.target.id==='wlogin')SUSU.openLogin()}}
function view(app){if(!on())return locked(app);const l=all(),todo=l.filter(x=>!x.done),ok=l.filter(x=>x.done),show=(tab==='todo'?todo:ok).slice().sort((a,b)=>a.u.localeCompare(b.u,'zh-Hant')||b.at-a.at);
 const grp={};show.forEach(x=>(grp[x.u]=grp[x.u]||[]).push(x));const cu=counts();
 app.innerHTML=`<div class="col"><button class="back" type="button" data-go="">← 回教室</button><h2 style="margin-top:6px">📕 我的錯題本</h2>
 <p class="small" style="margin-top:-4px">練習題、每日一題、動畫課小問題和卡關診斷答錯的題目，都會自動收進來。同一題連續答對 2 次，就會移到「已學會」。</p>
 ${Object.keys(cu).length?`<div class="tally">${Object.entries(cu).sort((a,b)=>b[1]-a[1]).map(([u,n])=>`<span class="n">${esc(u.replace(/^.*?・/,''))} ${n}</span>`).join('')}</div>`:''}
 <div class="tabs" role="tablist" style="margin-top:10px"><button role="tab" type="button" data-wt="todo" aria-selected="${tab==='todo'}">待訂正（${todo.length}）</button><button role="tab" type="button" data-wt="ok" aria-selected="${tab==='ok'}">已學會（${ok.length}）</button></div>
 ${!show.length?`<p class="small center" style="margin:30px 0">${tab==='todo'?(l.length?'全部都訂正完了，太棒了！🎉':'還沒有錯題。去練習題或卡關診斷挑戰看看吧！'):'還沒有學會的題目，連續答對 2 次就會出現在這裡。'}</p>`:
 Object.entries(grp).map(([u,xs])=>`<h3 style="margin:20px 0 6px">${esc(u)}（${xs.length}）</h3>`+xs.map(x=>`<div class="card wq" data-wid="${x.id}" style="margin-top:8px">
  <p class="small" style="margin:0">${new Date(x.at).getMonth()+1} 月 ${new Date(x.at).getDate()} 日・${esc(x.src||'')}${x.n>1?`・錯過 ${x.n} 次`:''}${x.st?`・已答對 ${x.st} 次`:''}</p>
  <p class="pq" style="margin:6px 0">${x.q.q}</p><p style="margin:0;color:var(--berry)">你的答案：${esc(x.my)} ✗</p>
  ${x.done?'':`<div class="btns" style="margin-top:8px"><button class="btn s g" type="button" data-w="redo">再做一次</button>${(x.gen&&window.GEN&&GEN[x.gen])||(x.bk!=null&&window.BANK&&BANK[x.bk])?'<button class="btn s w" type="button" data-w="sim">做類似題</button>':''}<button class="btn s w" type="button" data-w="sol">看詳解</button></div>`}
  <ol class="psteps hide">${(x.q.steps||[]).map(s=>`<li>${s}</li>`).join('')}</ol><div class="panel pbox hide"></div></div>`).join('')).join('')}
 ${todo.length&&tab==='todo'?'<div class="btns c"><button class="btn s w" type="button" id="wprint">列印訂正單</button></div>':''}</div>`;
 window.scrollTo(0,0);
 app.onclick=e=>{const t=e.target,wt=t.closest('[data-wt]');if(wt){tab=wt.dataset.wt;view(app);return}if(t.id==='wprint'){printSheet();return}
  const b=t.closest('[data-w]');if(!b)return;const c=b.closest('.wq'),x=all().find(y=>y.id===c.dataset.wid);if(!x)return;
  if(b.dataset.w==='sol'){c.querySelector('.psteps').classList.toggle('hide');return}
  const box=c.querySelector('.pbox');box.classList.remove('hide');try1(box,b.dataset.w==='sim'?norm(x.bk!=null&&window.BANK&&BANK[x.bk]?BANK[x.bk].f():GEN[x.gen]()):x.q,x.id,app)}}
/* 在錯題卡裡作答一次 */
function try1(box,q,id,app){box.dataset.pick='';box.innerHTML=`${q!==undefined?`<p class="pq">${q.q}</p>`:''}<form class="pa" autocomplete="off">${APP.ansInput(q)}${q.kind==='mc'?'':'<button class="btn s g" type="submit">檢查答案</button>'}</form><p class="fb"></p>`;
 let done=false;const chk=()=>{if(done)return;const r=APP.judge(q,APP.readAns(box,q));if(r.ok===null){box.querySelector('.fb').innerHTML=`<span class="bad">${r.msg}</span>`;return}done=true;
  if(q.kind==='mc')box.querySelectorAll('.popt').forEach((b,i)=>{b.classList.toggle('r',i===q.a);b.classList.toggle('w',i===+box.dataset.pick&&!r.ok);b.disabled=true});
  const l=all(),x=l.find(y=>y.id===id);if(x){if(r.ok){x.st=(x.st||0)+1;if(x.st>=2)x.done=1}else x.st=0;put(l)}
  box.querySelector('.fb').innerHTML=r.ok?`<span class="ok">答對了！${x&&x.done?'連續答對 2 次，這題學會了 🎉':'再答對 1 次就學會了'}</span>`:`<span class="bad">${r.msg}</span><br><small>先看詳解，等一下再試一次</small>`;
  if(r.ok&&x&&x.done)setTimeout(()=>view(app),1400)};
 box.querySelector('form').onsubmit=e=>{e.preventDefault();chk()};box.onclick=e=>{e.stopPropagation();const o=e.target.closest('[data-po]');if(o&&!o.disabled){box.dataset.pick=o.dataset.po;chk()}}}
/* 列印：A4 直式訂正單，每題留空白手寫 */
function printSheet(){const a=SUSU.acct()||{},todo=all().filter(x=>!x.done);let el=document.getElementById('wsheet');if(el)el.remove();
 document.body.insertAdjacentHTML('beforeend',`<div id="wsheet"><div class="wh"><b>📕 錯題訂正單</b><span>${esc(a.name||'')}　${new Date().getMonth()+1} 月 ${new Date().getDate()} 日　共 ${todo.length} 題</span></div>${todo.map((x,i)=>`<div class="wi"><div class="wu">${esc(x.u)}</div><div class="wn">${i+1}.</div><div class="wqq">${x.q.q}${x.q.kind==='mc'?`<div class="wo">${x.q.opts.map((o,k)=>`<span>（${'ABCD'[k]}）${o}</span>`).join('')}</div>`:''}<div class="wm">上次寫：${esc(x.my)} ✗</div><div class="wb">訂正：</div></div></div>`).join('')}<p class="wf">酥酥老師家教・酥酥數學點心教室</p></div>`);
 let ps=document.getElementById('rpage');if(!ps){ps=document.createElement('style');ps.id='rpage';document.head.appendChild(ps)}ps.textContent='@page{size:A4 portrait;margin:12mm}';
 document.body.classList.add('wprint');const done=()=>{document.body.classList.remove('wprint');ps.textContent='';window.removeEventListener('afterprint',done)};window.addEventListener('afterprint',done);window.print()}
window.WRONG={add,view,counts,all,unitOf};
})();
