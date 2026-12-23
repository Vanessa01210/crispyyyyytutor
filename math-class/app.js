/* 數學卡關診斷 主程式 */
{
const SITE='https://vanessa01210.github.io/crispyyyyytutor/',THREADS='https://www.threads.com/@crispyyyyy0121';
/* ===== 可自行修改的設定 ===== */
const LINE_OA='';   // 有 LINE 官方帳號的話，把加好友連結貼在這裡（例如 https://lin.ee/xxxx），結果頁會多一顆「加 LINE」按鈕
const TRIAL={g3a:'1_5Ku41pqjLFLK5-t9FHDOC-LG50G9Z5_',g3b:'1R05LTmw8IJ3V_QwXdU_8JJCerwCFK3sX',g4a:'1ku6F8mZiKa6l1L6R2uScJVYG0RZNzU6i',g4b:'1k8yyzGPRId8HkCpJLi7FaW02IqjLwwUd',g5a:'1Cmw13a9vnlQdxuEIk1LqrwT6nL4v6pob',g5b:'1kr7XxwsIUo1oB0qfXMdflkthy7WR2GDA',g6a:'1YNhvYY3MqsZGampuMHGww-XiGtbEB6A8',g6b:'11ejop4rqEDuTh--BJ-vy0GNKkXVezfu6'};   // 《加點心》各冊試閱檔（Google 雲端檔案 ID）
const trialURL=(g,sem)=>TRIAL[g+sem]?`https://drive.google.com/file/d/${TRIAL[g+sem]}/view`:SITE;
const SEMN={a:'上學期',b:'下學期'};
const D=window.ISLAND,DG=window.DIAG,GD=window.GUIDE,GR=window.GENREF,GEN=window.GEN,MU=window.MU;
const app=document.getElementById('app');
const esc=s=>String(s).replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'})[c]);
const item=ref=>{const[g,u,i]=ref.split('-');const G=D.find(x=>x.id===g);if(!G||!G.units[+u]||!G.units[+u].items[+i])throw'noref';return{G,U:G.units[+u],it:G.units[+u].items[+i],ref}};
const GN={g2:'二年級',g3:'三年級',g4:'四年級',g5:'五年級',g6:'六年級',all:'二～六年級'};
const showM=m=>m.n===0?`${m.w}`:MU.F(m.n,m.d,m.w||'');
const star=f=>`<svg viewBox="0 0 40 40"><path d="M20 3l5 11 12 1.5-9 8.5 2.5 12L20 30l-10.5 6 2.5-12-9-8.5L15 14z" fill="${f==='y'?'#f2d58a':f==='c'?'#f6dcd8':'#fffdf8'}" stroke="#8a6a55" stroke-width="2" stroke-linejoin="round"/></svg>`;
const top0=()=>window.scrollTo(0,0);
const plain=h=>String(h).replace(/<span>(\d+)<\/span>/g,'$1 又 ').replace(/<i>(\d+)<\/i><i>(\d+)<\/i>/g,'$1/$2').replace(/<[^>]+>/g,'');

/* ---------- 首頁 ---------- */
function home(){window.HUB.scene(app)}

/* ---------- 家長：選年級、學期、單元 ---------- */
const nowSem=()=>{const m=new Date().getMonth()+1;return m>=2&&m<=7?'b':'a'};
let ps={g:'g5',sem:nowSem(),sel:null};
function parent(pre){if(pre&&pre!==ps.g){ps.g=pre;ps.sel=null}if(!pre&&!ps.touched&&window.HUB.AG()){ps.g=window.HUB.AG();ps.touched=1}window.HUB.setG(ps.g);
 const cur=DG.filter(t=>t.g===ps.g&&t.sem===ps.sem),prev=ps.sem==='b'?DG.filter(t=>t.g===ps.g&&t.sem==='a'):[];
 if(!ps.sel)ps.sel=cur.map(t=>t.k);
 const chip=t=>`<button class="chip" type="button" data-k="${t.k}" aria-pressed="${ps.sel.includes(t.k)}">${t.label}</button>`;
 const n=nQ(ps.sel.length);
 app.innerHTML=`<div class="col"><button class="back" type="button" data-go="">← 回教室</button><h2 style="margin-top:6px">幫孩子做卡關診斷</h2>
 <div class="card" style="margin-top:6px">
  <div class="step"><span class="num">1</span><b>孩子的年級</b></div><div class="chips">${['g2','g3','g4','g5','g6'].map(g=>`<button class="chip" type="button" data-pg="${g}" aria-pressed="${g===ps.g}">${GN[g]}</button>`).join('')}</div>${window.HUB.offNote(ps.g)}
  <div class="step" style="margin-top:16px"><span class="num">2</span><b>現在是</b></div><div class="chips">${['a','b'].map(x=>`<button class="chip" type="button" data-sem="${x}" aria-pressed="${x===ps.sem}">${SEMN[x]}</button>`).join('')}</div>
  <div class="step" style="margin-top:16px"><span class="num">3</span><b>孩子已經學過的單元</b></div>
  <p class="small" style="margin:-4px 0 8px">還沒教到的請點一下取消，只考學過的內容才準。</p>
  <div class="chips">${cur.map(chip).join('')||`<p class="small" style="margin:0">${GN[ps.g]}${SEMN[ps.sem]}的題目還在製作中，請先選「${SEMN.a}」。</p>`}</div>
  ${prev.length?`<p class="small" style="margin:12px 0 6px">上學期的單元（想一起複習可以加選）</p><div class="chips">${prev.map(chip).join('')}</div>`:''}
  <div class="btns"><button class="btn" type="button" id="startD" ${n?'':'disabled'}>開始診斷（${n} 題起，約 ${Math.max(5,n)} 分鐘）</button></div>
  <p class="small">請讓孩子自己作答，家長先不要提示。每題選完答案，還會問孩子「你是怎麼想的」和「有多確定」；答錯的地方會再追問一題找錯題，確認是觀念還是粗心。每次診斷都會換新的數字。</p></div></div>`;top0();
 app.onclick=e=>{const t=e.target;const g=t.closest('[data-pg]');if(g){ps.g=g.dataset.pg;ps.sel=null;parent();return}
  const m=t.closest('[data-sem]');if(m){ps.sem=m.dataset.sem;ps.sel=null;parent();return}
  const k=t.closest('[data-k]');if(k){const v=k.dataset.k;ps.sel=ps.sel.includes(v)?ps.sel.filter(x=>x!==v):[...ps.sel,v];parent();return}
  if(t.id==='startD'&&ps.sel.length){app.onclick=null;quiz(ps.sel)}}}
const nQ=c=>Math.min(8,Math.max(c,Math.min(8,c*2)));
const shufA=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* 每個題型會考到哪些迷思（抽樣幾次找出來） */
const TREFS={};DG.forEach(t=>{const s=new Set();for(let k=0;k<12;k++)t.f().o.forEach(o=>o[1]&&s.add(o[1]));TREFS[t.k]=[...s]});
const D2=window.DIAG2||{};
function buildDiag(keys){const pool=shufA(DG.filter(t=>keys.includes(t.k))),n=nQ(pool.length),order=[];
 for(let i=0;i<n;i++)order.push(pool[i%pool.length]);return shufA(order).map(t=>({type:'calc',...t.f(),t}))}
/* 找錯題：小明的算法對不對？ */
function fixQ(ref){const d=D2[ref];if(!d)return null;
 const o=shufA([['對，他算得沒錯','accept'],['不對，'+d[3],'ok']]);o.push(['不對，但我說不出哪裡錯','half'],['我不確定','unsure']);return{type:'fix',ref,work:d[2],o}}
function recheckQ(ref,usedT){const c=DG.filter(t=>TREFS[t.k].includes(ref));if(!c.length)return null;const t=c.find(x=>x.k!==usedT)||c[0];for(let k=0;k<12;k++){const r=t.f();if(r.o.some(o=>o[1]===ref))return{type:'calc',...r,t,re:ref}}return null}

/* ---------- 診斷作答 ---------- */
let st={};
const MAXQ=18,CONF=[['sure','很確定'],['so','有點確定'],['guess','不確定／用猜的']];
function quiz(keys){st={keys,q:buildDiag(keys),i:0,log:[],fixed:new Set(),rech:new Set()};
 const total=()=>Math.min(MAXQ,st.q.length);
 const head=()=>`<div class="qtop"><button class="back" type="button" id="qback">← 重新選單元</button><div class="qprog" aria-label="第 ${st.i+1} 題"><span style="width:${Math.round(st.i/total()*100)}%"></span></div></div>`;
 const reasons=q=>{const refs=[...new Set(q.o.map(o=>o[1]).filter(Boolean))].filter(r=>D2[r]);const ok=refs.length?D2[refs[0]][1]:null;const list=[...(ok?[[ok,'ok']]:[]),...refs.slice(0,2).map(r=>[D2[r][0],r])];return shufA(list).concat([['我說不出來，是用猜的','guess']])};
 const draw=(tier=1)=>{const q=st.q[st.i];let body;
  if(q.type==='fix')body=`<p class="qs">第 ${st.i+1} 題・找錯題</p><p class="qq" style="font-size:19px">小明這樣算：</p><div class="mingwork">${q.work}</div><p class="qq" style="font-size:19px;margin-top:10px">小明算對了嗎？</p><div class="opts">${q.o.map((o,k)=>`<button class="opt" type="button" data-f="${k}">${o[0]}</button>`).join('')}</div>`;
  else if(tier===1)body=`<p class="qs">第 ${st.i+1} 題・${q.t.label}${q.re?'（再確認一次）':''}</p><p class="qq">${q.q}</p><div class="opts">${q.o.map((o,k)=>`<button class="opt" type="button" data-o="${k}">${o[0]}</button>`).join('')}</div>`;
  else{q.rs=q.rs||reasons(q);body=`<p class="qs">第 ${st.i+1} 題・${q.t.label}</p><p class="qq" style="font-size:17px;color:var(--mute)">${q.q}</p><p class="picked2">你選了：${q.o[q.pick][0]}</p><p class="qq" style="font-size:19px;margin-top:12px">你是怎麼想的？</p><div class="opts">${q.rs.map((r,k)=>`<button class="opt r2${q.rsn===k?' on':''}" type="button" data-r="${k}">${r[0]}</button>`).join('')}</div>
   <p class="qq" style="font-size:19px;margin-top:14px">你有多確定？</p><div class="chips">${CONF.map(([v,s])=>`<button class="chip" type="button" data-cf="${v}" aria-pressed="${q.cf===v}">${s}</button>`).join('')}</div>
   <div class="btns"><button class="btn" type="button" id="qnext" ${q.rsn!=null&&q.cf?'':'disabled'}>下一題 →</button></div>`}
  app.innerHTML=`<div class="col quiz">${head()}<div class="qcard">${body}</div><p class="small center">${q.type==='fix'?'找找看，小明哪裡算錯了？':tier===1?'選了就會到下一步，不會當場對答案。':'選一個最像你心裡想法的，沒有對錯，照實選就好。'}</p></div>`;top0()};
 const after=()=>{st.i++;if(st.i>=total()){app.onclick=null;diagResult();return}draw()};
 const queue=(x)=>{if(x&&st.q.length<MAXQ)st.q.splice(st.i+1,0,x)};
 app.onclick=e=>{const t=e.target,q=st.q[st.i];
  if(t.closest('#qback')){app.onclick=null;parent();return}
  const o=t.closest('[data-o]');if(o){q.pick=+o.dataset.o;draw(2);return}
  const r=t.closest('[data-r]');if(r){q.rsn=+r.dataset.r;draw(2);return}
  const c=t.closest('[data-cf]');if(c){q.cf=c.dataset.cf;draw(2);return}
  if(t.closest('#qnext')&&q.rsn!=null&&q.cf){const wrong=q.o[q.pick][1],rs=q.rs[q.rsn][1];if(window.SUSU&&SUSU.actU&&window.WRONG&&GR[q.t.gen])SUSU.actU(WRONG.unitOf(GR[q.t.gen],q.t.g),!wrong);st.log.push({type:'calc',q,wrong,rs,cf:q.cf,refs:TREFS[q.t.k]});if(wrong&&window.WRONG)WRONG.add(q,q.pick,{gen:q.t.gen,g:q.t.g,ref:wrong,src:'卡關診斷'});
   const sus=[...new Set([wrong,D2[rs]?rs:null].filter(Boolean))];
   if(q.re){/* 再確認題不再追問 */}else sus.forEach(ref=>{if(!st.fixed.has(ref)){st.fixed.add(ref);queue(fixQ(ref))}});
   after();return}
  const f=t.closest('[data-f]');if(f&&q.type==='fix'){const res=q.o[+f.dataset.f][1];st.log.push({type:'fix',ref:q.ref,res,pick:q.o[+f.dataset.f][0]});
   const calcBad=st.log.some(l=>l.type==='calc'&&l.wrong===q.ref);
   if(res==='ok'&&calcBad&&!st.rech.has(q.ref)){st.rech.add(q.ref);const used=st.log.find(l=>l.type==='calc'&&l.wrong===q.ref).q.t.k;queue(recheckQ(q.ref,used))}
   after()}};
 draw()}

/* ---------- 家長結果頁：依據多題判斷 ---------- */
const STN={stuck:'確定卡住',sus:'待觀察',care:'可能是粗心',unsure:'還不穩（用猜的）',ok:'已掌握'};
function judgeAll(){const E={},ev=r=>E[r]=E[r]||{ref:r,pos:[],neg:[],mid:[],guess:0,tested:0,t:null,pick:'',q:''};let k=0;
 st.log.forEach(l=>{k++;if(l.type==='calc'){const q=l.q,pick=plain(q.o[q.pick][0]),cft=CONF.find(c=>c[0]===l.cf)[1];
   l.refs.forEach(r=>{const e=ev(r);e.tested++;e.t=e.t||q.t;if(l.cf==='guess'&&!l.wrong)e.guess++});
   if(l.wrong){const e=ev(l.wrong);e.t=q.t;e.pick=pick;e.q=plain(q.q);e.pos.push(`第 ${k} 題選了「${pick}」（${cft}）`);
    if(l.rs===l.wrong)e.pos.push(`第 ${k} 題說明想法時選了「${D2[l.wrong][0]}」`);else if(l.rs==='ok')e.neg.push(`第 ${k} 題的想法是對的，答案卻選錯`)}
   if(D2[l.rs]&&l.rs!==l.wrong){const e=ev(l.rs);e.t=e.t||q.t;e.pos.push(`第 ${k} 題${l.wrong?'':'答對了，但'}想法選了「${D2[l.rs][0]}」`)}}
  else{const e=ev(l.ref);e.tested++;if(l.res==='accept')e.pos.push(`第 ${k} 題找錯題，認為小明「${D2[l.ref][2]}」是對的`);else if(l.res==='ok')e.neg.push(`第 ${k} 題找錯題，找出了小明的錯誤`);else if(l.res==='unsure')e.guess++;else if(l.res==='half')e.mid.push(`第 ${k} 題找錯題，知道小明算錯，但說不出原因`)}});
 Object.values(E).forEach(e=>{const p=e.pos.length;e.s=p>=2?'stuck':p===1?(e.neg.length?'care':'sus'):e.guess?'unsure':'ok'});return Object.values(E).filter(e=>e.tested||e.pos.length)}
function diagResult(){window.HUB.setG(ps.g);window.HUB.track('diag');const all=judgeAll(),by=s=>all.filter(e=>e.s===s).sort((a,b)=>b.pos.length-a.pos.length),stuck=by('stuck'),sus=by('sus'),care=by('care'),uns=by('unsure'),ok=by('ok');window.HUB.weakRefs(stuck.map(e=>e.ref),3);window.HUB.weakRefs(sus.map(e=>e.ref),1);
 const main=stuck[0]||sus[0],g0=st.log[0].q.t.g,nq=st.log.length;
 const why=e=>`<ul class="why">${[...e.pos,...e.mid,...e.neg].map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
 let h=`<div class="col"><div class="talk"><img src="avatar.jpg?v=1224" alt=""><div class="bubble">${main?`<b>做了 ${nq} 題</b>${stuck.length?`有 ${stuck.length} 個觀念確定卡住`:'沒有確定卡住的觀念'}${sus.length?`、${sus.length} 個待觀察`:''}。最需要先補的是「${esc(item(main.ref).it.t)}」。`:`<b>做了 ${nq} 題，表現很穩！</b>這些單元最常卡的觀念，都沒有看到卡住的跡象。`}</div></div>
 <div class="tally">${[['stuck',stuck],['sus',sus],['care',care],['unsure',uns],['ok',ok]].filter(x=>x[1].length).map(([s,l])=>`<span class="${s==='ok'?'y':'n'}">${STN[s]} ${l.length}</span>`).join('')}</div>`;
 if(main){const{it}=item(main.ref),g=GD[main.ref],tt=main.t||st.log[0].q.t;
  h+=`<div class="acc focus" data-ref="${main.ref}" data-open data-gen="${tt.gen}" data-g="${tt.g}" data-label="${esc(tt.label)}"><span class="flag">${main.s==='stuck'?'最需要先補':'先觀察這個'}</span><div class="ab">
  <h2 style="margin:4px 0 8px">${esc(it.t)}</h2><div class="gsec"><h4>判斷依據</h4>${why(main)}</div>
  <div class="gsec"><h4>孩子心裡可能這樣想</h4><p>${esc(g?g.think:it.w)}</p></div>
  <div class="gsec"><h4>今天 10 分鐘，陪孩子這樣做</h4>${g?`<ol class="gsteps">${g.steps.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`:`<p>${esc(it.p)}</p>`}</div>
  ${g?`<div class="gsec"><h4>接下來一週</h4><p>${esc(g.prac)}</p><p class="done" style="margin-top:6px">學會的標準：${esc(g.done)}</p></div>`:''}
  <div class="btns">${it.v?'<button class="btn s g" type="button" data-act="viz" aria-expanded="false">看圖解</button>':''}<button class="btn s w" type="button" data-act="prac" aria-expanded="false">練 5 題</button><button class="btn s" type="button" data-sheet>免費下載補強練習卷</button></div>
  <p class="msg hide" data-smsg></p><div class="panel vbox hide"></div><div class="panel pbox hide"></div></div></div>`;
  const sem=(DG.find(x=>x.k===tt.k)||{}).sem||'a',rl=recLes(main.ref);
  if(rl.length)h+=`<div class="plan" style="margin-top:14px"><h3 style="margin:0">先看這幾堂動畫課</h3><p class="small" style="margin:4px 0 0">每堂 2～3 分鐘，看完再回來練 5 題。</p><div class="btns">${rl.map(l=>`<button class="btn s g" type="button" data-go="lesson-${l.id}">▶ ${esc(l.title)}</button>`).join('')}</div></div>`;
  h+=trialCTA(tt.g,sem,it.t,huName(main.ref,tt.g,sem))}
 let num=2;const sec=(title,note,list)=>{if(!list.length)return;h+=`<h2 style="margin-top:28px">${title}（${list.length}）</h2><p class="small" style="margin-top:-6px">${note}</p>`;list.forEach(e=>{h+=accHTML(e.ref,num++,(e.t?e.t.label+'・':'')+[...e.pos,...e.mid,...e.neg].join('；'),false)})};
 sec('確定卡住',`錯了 2 次以上，或答案和想法都指向同一個迷思。`,stuck.filter(e=>e!==main));
 sec('待觀察','只有 1 題看到這個迷思，可能是一時看錯，過幾天再測一次。',sus.filter(e=>e!==main));
 sec('可能是粗心','選錯了一題，但想法或找錯題是對的，觀念應該懂，提醒孩子細心檢查。',care);
 sec('還不穩（用猜的）','答對了，但孩子說是用猜的，觀念還不夠穩。',uns);
 if(ok.length)h+=`<h2 style="margin-top:28px">已掌握（${ok.length}）</h2><div class="tally">${ok.map(e=>`<span class="y">✓ ${esc(item(e.ref).it.t)}</span>`).join('')}</div>`;
 if(!main)h+=`<div class="plan"><h2>接下來可以</h2><p>勾選更多單元再測一次，或試試更高年級的單元。想往下學，講義有每個單元的重點和分級練習。</p></div>`+trialCTA(g0,(DG.find(x=>x.k===st.log[0].q.t.k)||{}).sem||'a');
 h+=`<p class="small" style="margin-top:22px;padding:12px 16px;background:var(--card);border:2px dashed var(--line);border-radius:16px">這份結果是「快篩」：同一個迷思會從答案、想法、找錯題多方面判斷，但題數仍有限，不能取代老師平常的觀察。建議一週後再測一次，看看結果是否一樣。</p>
 <div class="btns c"><button class="btn s w" type="button" id="again">一週後再測一次（會換新題目）</button><button class="btn s w" type="button" id="share">複製結果傳給老師</button><button class="btn s w" type="button" id="back2">換年級或單元</button></div><p class="msg center hide" id="copied"></p></div>`;
 app.innerHTML=h;top0();
 app.onclick=e=>{const t=e.target;if(t.closest('[data-sheet]')){const c=t.closest('.acc');sheet(c.dataset.gen,c.dataset.g,c.dataset.label,t,c.querySelector('[data-smsg]'));return}
  if(accClick(e))return;if(t.id==='again'){quiz(st.keys);return}if(t.id==='back2'){parent();return}
  if(t.id==='share'){const nm=l=>l.map(x=>item(x.ref).it.t).join('、');copy(`【酥酥老師數學診斷】${GN[g0]}，做了 ${nq} 題。${stuck.length?'確定卡住：'+nm(stuck)+'。':''}${sus.length?'待觀察：'+nm(sus)+'。':''}${care.length?'可能是粗心：'+nm(care)+'。':''}${!stuck.length&&!sus.length?'沒有看到卡住的觀念！':''}`,document.getElementById('copied'),'已複製，可以貼到 LINE 傳給老師')}}}

/* 診斷結果：推薦對應的動畫課、講義單元名稱（只到單元，不寫小節和題號） */
function recLes(ref){const g=ref.split('-')[0],L=(window.LESSONS||[]).filter(l=>!l.unit&&l.g===g&&semOf(l.ref,l.id)!=='x');let r=L.filter(l=>l.ref===ref);
 if(r.length<3&&window.huOf){const s0=semOf(ref),hu=huOf(null,ref,g);if(hu)r=r.concat(L.filter(l=>!r.includes(l)&&huOf(l,l.ref,g)===hu&&(s0==='ab'||semIn(semOf(l.ref,l.id),s0))))}
 if(!r.length){const u=ref.split('-')[1];r=L.filter(l=>l.ref.split('-')[1]===u)}return r.slice(0,3)}
function huName(ref,g,sem){if(!window.HU||!window.HU[g]||!window.huOf)return'';const s0=semOf(ref),s=s0==='a'||s0==='b'?s0:sem,n=huOf(null,ref,g);return n&&window.HU[g][s]?`第 ${n} 單元〈${window.HU[g][s][n-1]}〉`:''}
function trialCTA(g,sem,topic,un){if(!TRIAL[g+sem])return`<div class="cta"><h2>想有系統地補起來？</h2><p>${topic?`「${esc(topic)}」可以先照上面的方法陪孩子練，再用「練 5 題」多練幾次。`:''}${GN[g]}的《加點心》講義還在準備中，可以先到免費資源下載練習卷，或直接問酥酥老師。</p><div class="btns"><a class="btn" href="${SITE}#resources" target="_blank" rel="noopener">免費資源下載</a>${LINE_OA?`<a class="btn g" href="${LINE_OA}" target="_blank" rel="noopener">加 LINE 問老師</a>`:`<a class="btn g" href="${THREADS}" target="_blank" rel="noopener">私訊酥酥老師</a>`}</div></div>`;return`<div class="cta"><h2>《加點心》${GN[g]}${SEMN[sem]}講義</h2><p>${topic?`「${esc(topic)}」這個觀念，${un?`在《加點心》${GN[g]}${SEMN[sem]}講義${un}，`:'講義裡'}有完整的重點圖解和分級練習。`:'每個單元都有重點圖解、小心陷阱和分級練習。'}先免費看試閱，適合再帶回家。</p>
 <div class="btns"><a class="btn" href="${trialURL(g,sem)}" target="_blank" rel="noopener">免費看試閱</a><a class="btn w" href="${SITE}#shop" target="_blank" rel="noopener">購買講義</a>${LINE_OA?`<a class="btn g" href="${LINE_OA}" target="_blank" rel="noopener">加 LINE 問老師</a>`:`<a class="btn g" href="${THREADS}" target="_blank" rel="noopener">私訊酥酥老師</a>`}</div></div>`}
function sheet(gen,g,label,btn,msgEl){const p={seed:Math.floor(Math.random()*1e9),g,n:10,keys:[gen]};makePDF(p,btn,msgEl,`${label}補強練習卷`)}

/* ---------- 迷思指南 ---------- */
function guideHTML(ref){const{it}=item(ref),g=GD[ref];
 if(!g)return`<div class="gsec"><h4>為什麼會錯</h4><p>${esc(it.w)}</p></div><div class="gsec"><h4>怎麼改</h4><p>${esc(it.p)}</p></div>`;
 return`<div class="gsec"><h4>孩子心裡可能這樣想</h4><p>${esc(g.think)}</p></div>
 <div class="gsec"><h4>先確認是不是這個問題</h4><p>${esc(g.check)}</p></div>
 <div class="gsec"><h4>陪孩子這樣改</h4><ol class="gsteps">${g.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol></div>
 <div class="gsec"><h4>練習怎麼安排</h4><p>${esc(g.prac)}</p></div>
 <div class="gsec"><h4>怎樣算學會了</h4><p class="done">${esc(g.done)}</p></div>`}
function accHTML(ref,k,sub,open){const{it,U}=item(ref);return`<div class="acc" data-ref="${ref}"${open?' data-open':''}><button class="ah" type="button" data-acc><span class="num">${k}</span><span><h3>${esc(it.t)}</h3><small>${esc(sub)}</small></span><span class="arr">›</span></button>
 <div class="ab"><p class="picked">常見錯法：${esc(it.e)}</p>${guideHTML(ref)}
 <div class="btns">${it.v?'<button class="btn s g" type="button" data-act="viz" aria-expanded="false">看圖解</button>':''}<button class="btn s w" type="button" data-act="prac" aria-expanded="false">練 5 題</button></div>
 <div class="panel vbox hide"></div><div class="panel pbox hide"></div></div></div>`}
function openViz(c){const b=c.querySelector('[data-act=viz]');if(!b)return;const box=c.querySelector('.vbox'),{it,U}=item(c.dataset.ref);
 if(!box.dataset.on){box.dataset.on=1;try{window.VZ[it.v](box,it.a||{})}catch(e){box.innerHTML='<p class="vwarn">圖解載入失敗</p>'}vizGate(box,c.dataset.ref,U.g)}box.classList.remove('hide');b.setAttribute('aria-expanded','true');b.textContent='收起圖解'}
function accClick(e){const h=e.target.closest('[data-acc]');if(h){const a=h.closest('.acc');if(a.hasAttribute('data-open'))a.removeAttribute('data-open');else a.setAttribute('data-open','');return true}
 const a=e.target.closest('[data-act]');if(!a)return false;const c=a.closest('.acc');
 if(a.dataset.act==='viz'){if(a.getAttribute('aria-expanded')==='true'){c.querySelector('.vbox').classList.add('hide');a.setAttribute('aria-expanded','false');a.textContent='看圖解'}else openViz(c);return true}
 const box=c.querySelector('.pbox'),{U}=item(c.dataset.ref);if(a.getAttribute('aria-expanded')==='true'){box.classList.add('hide');a.setAttribute('aria-expanded','false');a.textContent='練 5 題';return true}
 if(!box.dataset.on){box.dataset.on=1;practice(box,U.g)}box.classList.remove('hide');a.setAttribute('aria-expanded','true');a.textContent='收起練習';return true}
const ctaHTML=(g,msg)=>`<div class="cta"><h2>想有系統地補起來？</h2><p>${msg||`《加點心》${GN[g]||''}數學自編講義，把這些常卡的觀念整理成重點和分級練習。先看試閱，適合再帶回家。`}</p><div class="btns"><a class="btn" href="${SITE}#shop" target="_blank" rel="noopener">看講義試閱</a><a class="btn g" href="${THREADS}" target="_blank" rel="noopener">私訊酥酥老師</a></div></div>`;

/* ---------- 單一迷思頁（Threads 連結用） ---------- */
function single(ref){try{item(ref)}catch(e){home();return}const x=item(ref),pg=x.G.id==='all'?'parent':'parent-'+x.G.id;
 app.innerHTML=`<div class="col"><div class="hero" style="padding-bottom:0"><span class="tag">${x.G.name}・${esc(x.U.name)}</span></div>${accHTML(ref,'!',`${x.G.name}常見迷思`,true)}
 <div class="cta" style="background:var(--pink-l);border-color:var(--pink)"><h2>孩子還有哪裡卡住？</h2><p>選孩子學過的單元，做 10 題卡關診斷，一次找出其他卡關點。</p><div class="btns"><button class="btn" type="button" data-go="${pg}">開始診斷</button></div></div>${ctaHTML(x.G.id)}</div>`;
 top0();openViz(app.querySelector('.acc'));app.onclick=accClick}

/* ---------- 練習（單題輪播） ---------- */
const IMP=q=>/化成假分數|用假分數/.test(q.q);
function judge(q,a){if(q.kind==='mc'){if(a==null)return{ok:null,msg:'還沒選'};return{ok:a===q.a,msg:a===q.a?'答對了！':'再看看詳解'}}
 if(q.kind==='frac'){const[ws,ns,ds]=a||['','',''];const w=parseInt(ws||'0',10),n=parseInt(ns,10),d=parseInt(ds,10),A=q.ans;
  if(isNaN(n)||isNaN(d)||d<=0||isNaN(w))return{ok:null,msg:'分子和分母都要填喔'};
  if((w*d+n)*A.d!==(A.w*A.d+A.n)*d)return{ok:false,msg:'再想想看，詳解在下面'};
  if(q.form==='mixed'&&(n>=d||!w))return{ok:false,msg:'數值對了，但題目要寫成帶分數'};
  if((q.form==='improper'||IMP(q))&&w)return{ok:false,msg:'數值對了，但題目要寫成假分數'};
  if(!q.nosimp&&n&&MU.gcd(n,d)!==1)return{ok:false,msg:'數值對了，但還可以再約分'};
  return{ok:true,msg:'答對了！'}}
 const v=(a||[]).map(x=>parseFloat(x));if(v.length<q.fields.length||v.some(isNaN))return{ok:null,msg:'先填入答案喔'};
 const ok=v.every((x,i)=>Math.abs(x-q.fields[i].ans)<1e-6*Math.max(1,Math.abs(q.fields[i].ans)));return{ok,msg:ok?'答對了！':'再想想看，詳解在下面'}}
const ansInput=(q,pre)=>{if(q.kind==='mc')return`<div class="popts">${q.opts.map((o,i)=>`<button class="popt" type="button" data-po="${i}">${o}</button>`).join('')}</div>`;
 if(q.kind==='frac')return`<input data-f="0" inputmode="numeric" placeholder="整數" aria-label="整數（沒有就空白）"><span class="stk"><input data-f="1" inputmode="numeric" aria-label="分子"><hr><input data-f="2" inputmode="numeric" aria-label="分母"></span>`;
 return q.fields.map((f,i)=>`<label class="vl">${f.l==='答案'?'':f.l}<input data-f="${i}" inputmode="decimal">${f.u}</label>`).join('')};
const readAns=(box,q)=>q.kind==='mc'?(box.dataset.pick!=null&&box.dataset.pick!==''?+box.dataset.pick:null):[...box.querySelectorAll('[data-f]')].map(x=>x.value.trim());
/* 題目要求化成假分數：答案一定要寫假分數 */
const rightAns=q=>q.kind==='mc'?q.opts[q.a]:q.kind==='frac'?(IMP(q)&&q.ans.w?MU.F(q.ans.w*q.ans.d+q.ans.n,q.ans.d):showM(q.ans)):q.fields.map(f=>`${f.l==='答案'?'':f.l+' '}${MU.fmt(f.ans)}${f.u}`).join('、');
function practice(box,keys){let right=0,tries=0,cur,done,cnt=0,peek=false;window.HUB.pk(keys);
 const nq=()=>{const kk=keys[Math.floor(Math.random()*keys.length)];cur=GEN[kk]();cur._k=kk;done=false;peek=false;cnt++;
  box.innerHTML=`<p class="score">第 ${cnt} 題・答對 ${right} / ${tries} 題${tries>=5?'（今天的 5 題完成了！）':''}</p><p class="pq">${cur.q}</p><form class="pa" autocomplete="off">${ansInput(cur)}${cur.kind==='mc'?'':'<button class="btn s g" type="submit">檢查答案</button>'}</form><div class="pacts">${window.SUSU&&SUSU.itemN('hint')?`<button class="vb" type="button" data-p="hint">💡 提示卡（${SUSU.itemN('hint')}）</button>`:''}<button class="vb" type="button" data-p="steps">看詳解</button><button class="vb pri" type="button" data-p="next">下一題</button></div><p class="fb" aria-live="polite"></p><ol class="psteps hide">${cur.steps.map(s=>`<li>${s}</li>`).join('')}</ol>`;
  box.querySelector('form').onsubmit=e=>{e.preventDefault();chk()}};
 const chk=()=>{const r=judge(cur,readAns(box,cur));if(cur.kind==='mc')box.querySelectorAll('.popt').forEach((b,i)=>{b.classList.toggle('r',i===cur.a&&r.ok!==null);b.classList.toggle('w',i===+box.dataset.pick&&!r.ok)});
  box.querySelector('.fb').innerHTML=`<span class="${r.ok?'ok':'bad'}">${r.msg}</span>`;if(!done&&r.ok!==null){tries++;if(window.SUSU&&SUSU.act)SUSU.act('p');if(window.SUSU&&SUSU.actU&&window.WRONG&&GR[cur._k])SUSU.actU(WRONG.unitOf(GR[cur._k]),!!r.ok);window.HUB.pk(keys);if(r.ok){right++;if(peek)box.querySelector('.fb').insertAdjacentHTML('beforeend','<br><small>先看了詳解，這題不給酥酥幣，下一題自己挑戰看看！</small>');else window.HUB.track('prac')}else{window.HUB.miss(keys);if(window.WRONG)WRONG.add(cur,readAns(box,cur),{gen:cur._k,src:'練習題'})}done=true;box.querySelector('.score').textContent=`第 ${cnt} 題・答對 ${right} / ${tries} 題${tries>=5?'（今天的 5 題完成了！）':''}`}if(r.ok===false)box.querySelector('.psteps').classList.remove('hide')};
 box.addEventListener('click',e=>{e.stopPropagation();const o=e.target.closest('[data-po]');if(o){box.dataset.pick=o.dataset.po;chk();return}const p=e.target.closest('[data-p]');if(!p)return;if(p.dataset.p==='next'){box.dataset.pick='';nq()}else if(p.dataset.p==='hint'){if(done||!SUSU.useItem('hint'))return;p.remove();box.querySelector('.fb').innerHTML=`<span class="ok">💡 提示：${cur.steps[0]}</span>`}else{if(!done)peek=true;box.querySelector('.psteps').classList.toggle('hide')}});
 nq()}


/* 看完動畫課／圖解後的 1 題小問題：答對才給幣，答錯看詳解再換一題 */
function quiz1(box,keys,onOk,label){let cur;
 const nq=(msg)=>{const kk=keys[Math.floor(Math.random()*keys.length)];cur=GEN[kk]();cur._k=kk;box.dataset.pick='';
  box.innerHTML=`<p class="score">${label||'🎯 小問題：答對就能領 10 枚酥酥幣'}</p>${msg?`<p class="fb"><span class="bad">${msg}</span></p>`:''}<p class="pq">${cur.q}</p><form class="pa" autocomplete="off">${ansInput(cur)}${cur.kind==='mc'?'':'<button class="btn s g" type="submit">檢查答案</button>'}</form><p class="fb q1fb" aria-live="polite"></p><ol class="psteps hide">${cur.steps.map(s=>`<li>${s}</li>`).join('')}</ol>`;
  box.querySelector('form').onsubmit=e=>{e.preventDefault();chk()}};
 const chk=()=>{const r=judge(cur,readAns(box,cur));if(r.ok===null){box.querySelector('.q1fb').innerHTML=`<span class="bad">${r.msg}</span>`;return}
  if(cur.kind==='mc')box.querySelectorAll('.popt').forEach((b,i)=>{b.classList.toggle('r',i===cur.a);b.classList.toggle('w',i===+box.dataset.pick&&!r.ok);b.disabled=true});
  if(r.ok){box.querySelector('.q1fb').innerHTML=`<span class="ok">${r.msg}</span>`;box.querySelector('form').querySelectorAll('input,button').forEach(x=>x.disabled=true);onOk();return}
  window.HUB.miss(keys);if(window.WRONG)WRONG.add(cur,readAns(box,cur),{gen:cur._k,src:'動畫課小問題'});box.querySelector('.psteps').classList.remove('hide');
  box.querySelector('.q1fb').innerHTML=`<span class="bad">${r.msg}</span><br><button class="btn s w" type="button" data-q1="again" style="margin-top:6px">看完詳解了，換一題再試</button>`};
 box.addEventListener('click',e=>{e.stopPropagation();const o=e.target.closest('[data-po]');if(o&&!o.disabled){box.dataset.pick=o.dataset.po;chk();return}if(e.target.closest('[data-q1]'))nq()});
 nq()}

/* 圖解：動手操作過、停留 20 秒，再答對 1 題才給幣（看過的圖解直接算） */
function vizGate(box,ref,keys){const H=window.HUB;if(H.seen('viz',ref)){H.track('viz',ref);return}
 let touched=false,t=0;const q=document.createElement('div');q.className='panel pbox vq';box.after(q);
 ['pointerdown','input','keydown'].forEach(ev=>box.addEventListener(ev,()=>{touched=true},true));
 const paint=()=>{if(!q.isConnected){clearInterval(iv);return}if(!box.classList.contains('hide')&&document.visibilityState==='visible')t++;
  if(touched&&t>=20){clearInterval(iv);quiz1(q,keys,()=>{H.track('viz',ref);q.insertAdjacentHTML('beforeend','<p class="fb"><span class="ok">🎉 圖解完成！+10 🪙</span></p>')});return}
  const msg=`🎯 ${touched?'':'先動手玩一玩上面的圖解，'}${t<20?`再看 ${20-t} 秒，`:''}就會出現小問題，答對領 10 枚酥酥幣`;let pe=q.querySelector('.vqmsg');if(!pe){q.innerHTML='<p class="score vqmsg" style="margin:0"></p>';pe=q.querySelector('.vqmsg')}if(pe.textContent!==msg)pe.textContent=msg};
 const iv=setInterval(paint,1000);paint()}
/* ---------- 派卷：卷號編碼 ---------- */
const KEYS=['pv3','addsub','mul1','div1','time3','unit3','frac3','dec3','pv4','round','mul2','div2','order4','angle4','improper','fracw','deccmp','decadd','decmulw','area4','time4','prime','gl5','reduce','add','sub','borrow','mul','fracof','decmul','decdivw','area5','vol','pct','order5','sd','fracdiv','decdiv','ratio','speed','circle','scale','solvex','trees','word','order6','n200','as2','cm2','rel2','cap2','step2','tt1','clk2','tt2','cmp2','n1000','wt2','as3b','shape2','tt0','m2','mix2','cal2','div2b','frac2'];
const AL='0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
const encPaper=p=>`p-1${p.seed.toString(36)}-${p.g}-${p.n}-${p.keys.map(k=>AL[KEYS.indexOf(k)]).join('')}`;
function decPaper(s){const m=/^p-1([0-9a-z]+)-(g2|g3|g4|g5|g6)-(\d{1,2})-([0-9a-zA-Z]+)$/.exec(s);if(!m)return null;const keys=[...m[4]].map(c=>KEYS[AL.indexOf(c)]);if(keys.some(k=>!k||!GEN[k]))return null;const n=+m[3];if(n<1||n>30)return null;return{seed:parseInt(m[1],36),g:m[2],n,keys}}
function seeded(seed,fn){const o=Math.random;let s=seed>>>0;Math.random=()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};try{return fn()}finally{Math.random=o}}
const buildQs=p=>seeded(p.seed,()=>{const out=[];for(let i=0;i<p.n;i++){const k=p.keys[i%p.keys.length];out.push({...GEN[k](),key:k})}return out});
const unitsOf=p=>{const G=D.find(x=>x.id===p.g);return G.units.filter(u=>u.g.some(k=>p.keys.includes(k))).map(u=>u.name)};
const b64e=s=>btoa(unescape(encodeURIComponent(s))),b64d=s=>decodeURIComponent(escape(atob(s)));

/* ---------- 老師：派卷工作台 ---------- */
let tb={g:'g5',sel:null,n:10,seed:0,tab:'make'};
function teacher(){if(!tb.seed)tb.seed=Math.floor(Math.random()*1e9);const G=D.find(x=>x.id===tb.g),U=G.units.filter(u=>u.g&&u.g.length);if(!tb.sel)tb.sel=U.map(u=>u.name);
 const tabs=`<div class="tabs" role="tablist"><button role="tab" type="button" data-tab="make" aria-selected="${tb.tab==='make'}">① 出一張卷</button><button role="tab" type="button" data-tab="read" aria-selected="${tb.tab==='read'}">② 看學生結果</button></div>`;
 let body='';
 if(tb.tab==='make'){const sel=U.filter(u=>tb.sel.includes(u.name));const keys=[...new Set(sel.flatMap(u=>u.g))];const p={seed:tb.seed,g:tb.g,n:tb.n,keys};const ok=keys.length>0;
  body=`<div class="card" style="margin-top:0;border-radius:0 30px 30px 30px">
  <div class="step"><span class="num">1</span><b>年級</b></div><div class="chips">${['g2','g3','g4','g5','g6'].map(g=>`<button class="chip" type="button" data-g="${g}" aria-pressed="${g===tb.g}">${GN[g]}</button>`).join('')}</div>
  <div class="step" style="margin-top:16px"><span class="num">2</span><b>單元</b><button class="back" type="button" id="all" style="padding:0">全選／全不選</button></div><div class="chips">${U.map(u=>`<button class="chip" type="button" data-u="${esc(u.name)}" aria-pressed="${tb.sel.includes(u.name)}">${esc(u.name)}</button>`).join('')}</div>
  <div class="step" style="margin-top:16px"><span class="num">3</span><b>題數</b></div><div class="chips">${[5,10,15,20].map(n=>`<button class="chip" type="button" data-n="${n}" aria-pressed="${n===tb.n}">${n} 題</button>`).join('')}</div>
  ${ok?`<div class="step" style="margin-top:20px"><span class="num">4</span><b>派出去</b></div>
  <div class="btns" style="margin-top:4px"><button class="btn s" type="button" id="link">複製線上卷連結</button><button class="btn s g" type="button" id="pdf">下載列印卷 PDF</button><button class="btn s w" type="button" id="new">換一批題目</button></div>
  <p class="msg hide" id="lmsg"></p>
  <p class="small">線上卷：學生打開連結作答，交卷後會拿到一段「結果碼」，請他用 LINE 傳給你，再貼到「② 看學生結果」。<br>列印卷：PDF 有題目頁和答案頁（附詳解），可以直接印。</p>`:'<p class="msg bad">至少選一個單元</p>'}</div>
  ${ok?`<div class="card"><h2>題目預覽（老師版，有答案）</h2><p class="small">${GN[tb.g]}・${unitsOf(p).join('、')}・${tb.n} 題　<button class="back" type="button" data-go="${encPaper(p)}" style="padding:0">預覽學生作答畫面 →</button></p><ol class="pv-list">${buildQs(p).map(q=>`<li>${q.q}${q.kind==='mc'?`<br><span class="small">${q.opts.map((o,i)=>`(${'ABCD'[i]}) ${o}`).join('　')}</span>`:''}<br><span class="ans">答案：${rightAns(q)}</span></li>`).join('')}</ol></div>`:''}`}
 else body=`<div class="card" style="margin-top:0;border-radius:0 30px 30px 30px"><h2>貼上學生傳來的結果碼</h2><p class="small">整段 LINE 訊息直接貼上就可以，裡面要有「SUSU:」開頭的那串。</p><textarea id="code" placeholder="例如：【酥酥老師練習卷】王小明 8/10　結果碼 SUSU:eyJ2Ij..."></textarea><div class="btns"><button class="btn s g" type="button" id="read">看分析</button></div><p class="msg bad hide" id="rmsg"></p></div><div id="analysis"></div>`;
 app.innerHTML=`<div class="col"><button class="back" type="button" data-go="">← 回教室</button><h2 style="margin-top:6px">老師派卷</h2>${tabs}${body}</div>`;
 app.onclick=e=>{const t=e.target;const tab=t.closest('[data-tab]');if(tab){tb.tab=tab.dataset.tab;teacher();return}
  const g=t.closest('[data-g]');if(g){tb.g=g.dataset.g;tb.sel=null;tb.seed=Math.floor(Math.random()*1e9);teacher();return}
  const u=t.closest('[data-u]');if(u){const n=u.dataset.u;tb.sel=tb.sel.includes(n)?tb.sel.filter(x=>x!==n):[...tb.sel,n];teacher();return}
  const n=t.closest('[data-n]');if(n){tb.n=+n.dataset.n;teacher();return}
  if(t.id==='all'){tb.sel=tb.sel.length===U.length?[]:U.map(x=>x.name);teacher();return}
  if(t.id==='new'){tb.seed=Math.floor(Math.random()*1e9);teacher();return}
  const sel=U.filter(x=>tb.sel.includes(x.name)),p={seed:tb.seed,g:tb.g,n:tb.n,keys:[...new Set(sel.flatMap(x=>x.g))]};
  if(t.id==='link'){const url=location.href.split('#')[0]+'#'+encPaper(p);const onPages=/github\.io$/.test(location.hostname);
   copy(`酥酥老師派了一張${GN[p.g]}練習卷（${p.n} 題）給你：\n${url}\n寫完後，把畫面上的結果碼複製傳給老師喔！`,document.getElementById('lmsg'),onPages?'已複製，貼到 LINE 傳給學生就可以了。':'已複製。提醒：這個網頁放到你的 GitHub Pages 之後，連結才能給學生打開；現在可以先按上面的「預覽學生作答畫面」試寫。');return}
  if(t.id==='pdf'){makePDF(p,t,document.getElementById('lmsg'));return}
  if(t.id==='read'){readCode();return}
  if(accClick(e))return;
  const rp=t.closest('[data-repaper]');if(rp){const d=JSON.parse(rp.dataset.repaper);tb={g:d.g,sel:d.units,n:Math.max(5,d.units.length*3),seed:Math.floor(Math.random()*1e9),tab:'make'};teacher();top0()}};
 if(tb.tab==='read'&&tb.last){document.getElementById('code').value=tb.last;readCode()}}

function readCode(){const v=document.getElementById('code').value,m=/SUSU:([A-Za-z0-9+/=]+)/.exec(v),err=document.getElementById('rmsg');
 let d;try{d=JSON.parse(b64d(m[1]))}catch(e){err.textContent='讀不到結果碼，請確認有完整貼上「SUSU:」後面那一串。';err.classList.remove('hide');return}
 const p=decPaper(d.p);if(!p){err.textContent='這個結果碼對應的卷子讀不到。';err.classList.remove('hide');return}err.classList.add('hide');tb.last=v;
 const qs=buildQs(p),res=qs.map((q,i)=>judge(q,d.a[i])),right=res.filter(r=>r.ok).length;
 const wrongRefs=[];qs.forEach((q,i)=>{if(!res[i].ok){const r=GR[q.key];if(r&&!wrongRefs.includes(r))wrongRefs.push(r)}});
 const G=D.find(x=>x.id===p.g),wrongUnits=[...new Set(qs.filter((q,i)=>!res[i].ok).map(q=>G.units.find(u=>u.g.includes(q.key))).filter(Boolean).map(u=>u.name))];
 const showA=(q,a)=>{if(q.kind==='mc')return a==null?'（沒寫）':q.opts[a];if(q.kind==='frac'){if(!a||!a[1])return'（沒寫）';return a[0]&&a[0]!=='0'?MU.F(a[1],a[2],a[0]):MU.F(a[1],a[2])}return(a||[]).filter(x=>x!=='').join('、')||'（沒寫）'};
 document.getElementById('analysis').innerHTML=`<div class="card"><h2>${esc(d.nm||'學生')} 的結果</h2><p class="score-big">${right} / ${p.n}</p><p class="small center">${GN[p.g]}・${unitsOf(p).join('、')}${d.t?'・交卷時間 '+new Date(d.t).toLocaleString('zh-TW',{hour12:false}):''}</p>
 <ol class="pv-list">${qs.map((q,i)=>`<li><span class="${res[i].ok?'ok':'bad'}">${res[i].ok?'✓':'✗'}</span> ${q.q}<br><span class="small">學生答：${showA(q,d.a[i])}${res[i].ok?'':`　正確：${rightAns(q)}`}</span></li>`).join('')}</ol></div>
 ${wrongRefs.length?`<h2 style="margin-top:26px">要補強的觀念</h2><p class="small" style="margin-top:-6px">依錯題整理，點開有改正步驟、圖解和練習。</p>${wrongRefs.map((r,k)=>{try{const x=item(r);return accHTML(r,k+1,`${x.U.name}・錯 ${qs.filter((q,i)=>!res[i].ok&&GR[q.key]===r).length} 題`,k===0)}catch(e){return''}}).join('')}
 <div class="btns"><button class="btn s" type="button" data-repaper='${esc(JSON.stringify({g:p.g,units:wrongUnits}))}'>針對錯的單元再出一張卷</button></div>`:'<div class="plan"><h2>全對！</h2><p>這幾個單元都很穩，可以往下一個單元前進。</p></div>'}`;
 const f=document.querySelector('#analysis .acc[data-open]');if(f)openViz(f)}

/* ---------- 學生：線上卷 ---------- */
function paper(code){const p=decPaper(code);if(!p){app.innerHTML=`<div class="col"><div class="card"><h2>找不到這張卷子</h2><p>連結可能沒有複製完整，請跟老師確認。</p></div></div>`;return}
 const qs=buildQs(p);let warn=false;
 app.innerHTML=`<div class="col"><div class="paper"><h2>酥酥老師的練習卷</h2><p class="meta">${GN[p.g]}・${unitsOf(p).join('、')}・共 ${p.n} 題</p>
 <div class="nm"><label>姓名 <input id="nm" autocomplete="off"></label><span class="small">寫完按最下面的「交卷」</span></div>
 ${qs.map((q,i)=>`<div class="pq-item" data-i="${i}"><div class="qt"><span class="qn">${i+1}</span>${q.q}</div><div class="pa" style="margin-top:8px">${ansInput(q)}</div><div class="res-mark"></div></div>`).join('')}
 <div class="btns c"><button class="btn" type="button" id="submit">交卷</button></div><p class="msg center hide" id="smsg"></p></div><div id="after"></div></div>`;top0();
 app.onclick=e=>{const o=e.target.closest('[data-po]');if(o){const it=o.closest('.pq-item');it.dataset.pick=o.dataset.po;it.querySelectorAll('.popt').forEach(b=>b.classList.toggle('on',b===o));return}
  if(e.target.id!=='submit')return;const items=[...app.querySelectorAll('.pq-item')];const ans=items.map((it,i)=>readAns(it,qs[i]));
  const blank=ans.filter((a,i)=>qs[i].kind==='mc'?a==null:!(a||[]).some((x,j)=>x!==''&&!(qs[i].kind==='frac'&&j===0))).length;const nm=document.getElementById('nm').value.trim(),sm=document.getElementById('smsg');
  if(!nm){sm.textContent='請先寫上姓名';sm.className='msg bad center';document.getElementById('nm').focus();return}
  if(blank&&!warn){warn=true;sm.textContent=`還有 ${blank} 題沒寫，確定要交卷的話再按一次「交卷」。`;sm.className='msg bad center';return}
  const res=qs.map((q,i)=>judge(q,ans[i])),right=res.filter(r=>r.ok).length;
  items.forEach((it,i)=>{it.classList.toggle('r',!!res[i].ok);it.querySelector('.res-mark').innerHTML=res[i].ok?'<span class="ok">✓ 答對</span>':`<span class="bad">✗ 正確答案：${rightAns(qs[i])}</span><details><summary class="small">看詳解</summary><ol class="psteps">${qs[i].steps.map(s=>`<li>${s}</li>`).join('')}</ol></details>`;it.querySelectorAll('input,button').forEach(x=>x.disabled=true)});
  e.target.disabled=true;sm.classList.add('hide');
  const payload=b64e(JSON.stringify({v:1,p:code,nm,a:ans,t:Date.now()})),msg=`【酥酥老師練習卷】${nm} ${right}/${p.n}　結果碼 SUSU:${payload}`;
  document.getElementById('after').innerHTML=`<div class="card center"><p class="score-big">${right} / ${p.n}</p><p>${right===p.n?'全對，太厲害了！':'錯的題目上面有正確答案和詳解，記得看一看喔。'}</p><h3 style="margin-top:12px">最後一步：把結果傳給老師</h3><p class="small">按下面的按鈕複製，貼到 LINE 傳給酥酥老師。</p><div class="linkbox">${esc(msg)}</div><div class="btns c"><button class="btn g" type="button" id="cp">複製結果傳給老師</button></div><p class="msg ok hide" id="cmsg"></p></div>`;
  document.getElementById('cp').onclick=()=>copy(msg,document.getElementById('cmsg'),'已複製！打開 LINE 貼給老師就完成了。');document.getElementById('after').scrollIntoView({behavior:'smooth'})}}

/* ---------- 列印卷 PDF ---------- */
const loadJS=src=>new Promise((ok,no)=>{if(document.querySelector(`script[src="${src}"]`))return ok();const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.appendChild(s)});
async function makePDF(p,btn,msgEl,ttl){const m=msgEl||document.getElementById('lmsg');const say=(t,c='')=>{m.textContent=t;m.className='msg '+c};btn.disabled=true;say('正在產生 PDF，請稍等幾秒……');
 try{await loadJS('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js');await loadJS('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js')}catch(e){btn.disabled=false;say('PDF 工具載入失敗，請確認網路後再試一次。','bad');return}
 const qs=p.qs||buildQs(p),root=document.getElementById('printroot'),title=ttl||`${GN[p.g]}數學練習卷`,units=p.units||unitsOf(p).join('、');root.innerHTML='';const pages=[];
 const head=p.head||(k=>`<div class="ph"><img src="avatar.jpg?v=1224" alt=""><div><b>酥酥老師家教・${title}${k?'（答案）':''}</b><small>${units}・共 ${p.n} 題・卷號 ${p.seed.toString(36)}</small></div></div>${k?'':'<div class="fields">姓名 <span></span> 日期 <span></span> 得分 <span></span></div>'}`);
 const W=p.b4?1376:794,PH=p.b4?971:1123,cnt={};
 /* 一頁一欄（A4）或兩欄（B4 橫式）；放不下就換欄、換頁。大題標題不會單獨留在最下面 */
 const newPage=k=>{const d=document.createElement('div');d.className='a4'+(p.b4?' b4':'');d.style.width=W+'px';const first=!cnt[k];cnt[k]=1;d.innerHTML=head(k,first)+`<div class="cols">${'<div class="body"></div>'.repeat(p.b4?2:1)}</div><div class="foot">酥酥老師家教・更多重點與分級練習：《加點心　酥學點心鋪》數學講義・Threads @crispyyyyy0121</div>`;const CL=d.querySelector('.cols');root.appendChild(d);if(p.b4)CL.style.height=(PH-46-CL.offsetTop)+'px';d.dataset.k=k;d._c=0;pages.push(d);return d};
 const add=(k,html,ttl)=>{let d=pages[pages.length-1];if(!d||d.dataset.k!==String(k))d=newPage(k);const it=document.createElement('div');it.className='it'+(ttl?' ttl':'');it.innerHTML=p.items?html.replace(/[①②③④⑤]/g,m=>`<span class="cn">${m}</span>`):html;if(p.items){window.FRACFIX&&FRACFIX(it);it.querySelectorAll('.qfig svg').forEach(v=>{if(+v.getAttribute('height')>200)v.style.maxHeight=p.b4?'215px':'240px'})}
  const put=()=>{const b=d.querySelectorAll('.body')[d._c];b.appendChild(it);return b.getBoundingClientRect().bottom-d.getBoundingClientRect().top<=PH-(p.b4?48:70)||b.children.length===1};
  if(!put()){const b=it.parentNode,pv=it.previousElementSibling;it.remove();const mv=pv&&pv.classList.contains('ttl')?pv:null;if(d._c<d.querySelectorAll('.body').length-1)d._c++;else d=newPage(k);if(mv)d.querySelectorAll('.body')[d._c].appendChild(mv);put();if(b&&!b.children.length)b.remove()}};
 if(p.items)p.items.forEach(([k,h,t])=>add(k,h,t));else{qs.forEach((q,i)=>add(0,`<div class="q">${i+1}. ${q.q}</div>${q.kind==='mc'?`<div class="ab">${q.opts.map((o,j)=>`(${'ABCD'[j]}) ${o}`).join('')}</div>`:`<div class="sp"></div><div class="ab">答：${q.kind==='frac'?'＿＿＿＿':q.fields.map(f=>`${f.l==='答案'?'':f.l}＿＿＿${f.u}`).join('　')}</div>`}`));
 qs.forEach((q,i)=>add(1,`<div class="q">${i+1}. ${q.q}</div><div class="key">答案：${q.kind==='mc'?`(${'ABCD'[q.a]}) `:''}${rightAns(q)}</div><div class="key" style="color:#8f7a68">${q.steps.slice(0,3).join('；')}</div>`));}
 try{await (document.fonts?document.fonts.ready:Promise.resolve());const{jsPDF}=window.jspdf;const PW=p.b4?1031.81:595.28,PT=p.b4?728.5:841.89,pdf=new jsPDF(p.b4?{unit:'pt',format:[728.5,1031.81],orientation:'landscape'}:{unit:'pt',format:'a4'});
  for(let i=0;i<pages.length;i++){const c=await window.html2canvas(pages[i],{scale:2,backgroundColor:'#ffffff',useCORS:true});if(i)p.b4?pdf.addPage([728.5,1031.81],'landscape'):pdf.addPage();pdf.addImage(c.toDataURL('image/jpeg',.9),'JPEG',0,0,PW,PT)}
  const blob=pdf.output('blob'),fn=`${title}_${units.slice(0,12)}_${p.seed.toString(36)}.pdf`;root.innerHTML='';
  const dl=window.claude&&window.claude.use?await window.claude.use('downloads'):null;
  if(dl){try{await dl.save({filename:fn,data:blob});say('PDF 已下載。','ok')}catch(e){say(e&&e.code==='declined'?'已取消下載。':'這裡無法下載，請稍後再試。','bad')}}
  else{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=fn;document.body.appendChild(a);a.click();a.remove();say('PDF 已下載。','ok')}}
 catch(e){root.innerHTML='';say('產生 PDF 時出了問題，請再試一次。','bad')}btn.disabled=false}

/* ---------- 共用 ---------- */
function copy(txt,el,msg){const show=t=>{if(el){el.textContent=t;el.classList.remove('hide')}};
 try{navigator.clipboard.writeText(txt).then(()=>show(msg),()=>show('無法自動複製，請長按下面的文字手動複製：\n'+txt))}catch(e){show('無法自動複製，請長按下面的文字手動複製：\n'+txt)}}
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g){e.stopPropagation();go(g.dataset.go)}},true);
document.getElementById('home').onclick=()=>go('');
function go(h){if(location.hash.slice(1)===h)route();else location.hash=h}
function route(){app.onclick=null;const h=location.hash.slice(1);
 if(h==='kid'){window.HUB.kid();history.replaceState(null,'',location.pathname+location.search);return home()}if(!h)return home();if(h==='parent')return parent();{const H=window.HUB;if(h==='lesson'||h==='concept')return H.lessons(app);if(h.startsWith('lesson-'))return H.lessons(app,h.slice(7));if(h.startsWith('unit-'))return H.unit(app,h.slice(5));if(h.startsWith('uquiz-'))return H.uquiz(app,h.slice(6));if(h==='reading')return H.reading(app);if(h==='exam'||h==='fix')return H.exam(app);if(h==='play')return H.play(app);if(h==='prac')return H.prac(app);if(h==='prac-go')return H.pracGo(app);if(h==='test')return H.test(app);{const m=/^pu-(g[2-6])-(\d+)$/.exec(h);if(m)return H.prac(app,m[1],+m[2])}if(h==='daily')return H.daily(app);if(h==='cards'||h==='me')return H.cards(app)}{const m=/^parent-(g2|g3|g4|g5|g6)$/.exec(h);if(m)return parent(m[1])}if(h==='review'&&window.REVIEW)return window.REVIEW(app);if(h==='wrong'&&window.WRONG)return window.WRONG.view(app);if(h==='family'&&window.FAMILY)return window.FAMILY(app);if((h==='mypaper'||h==='mock')&&window.PAPER2)return window.PAPER2.view(app,h);if(h==='teacher')return teacher();if(h.startsWith('m-'))return single(h.slice(2));if(h.startsWith('p-'))return paper(h);home()}
window.APP={accHTML,accClick,openViz,practice,item,quiz1,ansInput,readAns,judge,recLes,rightAns,makePDF};
window.addEventListener('hashchange',route);route();
window.__app={encPaper,decPaper,buildQs,judge,b64e,b64d,KEYS};
}
