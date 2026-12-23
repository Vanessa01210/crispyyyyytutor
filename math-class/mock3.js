/* 段考模擬卷（新版）：仿各校段考卷的五大題格式＋難度分層配題＋交卷後的分析報告 */
(function(){
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const GN={g3:'三年級',g4:'四年級',g5:'五年級',g6:'六年級'},SN={a:'上學期',b:'下學期'},GY={g3:'三',g4:'四',g5:'五',g6:'六'};
const R=n=>Math.floor(Math.random()*n),shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const LVN={1:'基礎',2:'進階',3:'挑戰'};
/* 五大題：[代號, 標題, 說明, 題數, 每題（格）分數, 各題難度] */
const SEC=[
 ['tf','一、是非題','對的在（　）裡打 ○，錯的打 ✗',5,2,[1,1,1,2,2]],
 ['mc','二、選擇題','選出正確的答案',10,2,[1,1,1,1,1,2,2,2,3,3]],
 ['fill','三、填充題','把答案填在（　）裡',10,2,[1,1,1,1,1,2,2,2,2,3]],
 ['calc','四、計算題','用直式或遞等式算算看',5,4,[1,1,2,2,3]],
 ['app','五、應用題','把算式和答案記下來（可以部分給分）',5,6,[1,2,2,3,3]]];
const txt=q=>String(q.q).replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<table[\s\S]*?<\/table>/g,'表').replace(/<[^>]+>/g,'');
const cjk=q=>(txt(q).match(/[\u4e00-\u9fff]/g)||[]).length;
const hasFig=q=>/<svg|<table/.test(q.q);
/* 純計算題：把「計算（……）：」這類開頭拿掉後，幾乎只剩數字和算式 */
const isCalc=q=>{const t=txt(q).replace(/^[^：:]{0,40}[：:]/,'').replace(/（[^）]{0,12}）$/,'');return!hasFig(q)&&(t.match(/[\u4e00-\u9fff]/g)||[]).length<=3&&/[×÷＋−+\-]/.test(t)};
const blanks=q=>q.kind==='mc'?1:q.kind==='frac'?1:q.fields.length;
/* 每一大題要什麼樣的題目 */
const FIT={
 tf:q=>q.kind==='mc'&&cjk(q)<70&&q.opts.every(o=>String(o).length<40),
 mc:q=>q.kind==='mc',
 fill:q=>q.kind!=='mc'&&blanks(q)<=2&&cjk(q)<60&&!isCalc(q),
 calc:q=>q.kind!=='mc'&&blanks(q)<=2&&isCalc(q),
 app:q=>q.kind!=='mc'&&!isCalc(q)&&(cjk(q)>=18||hasFig(q))};
const TYPE={tf:'mc',mc:'mc',fill:'app',calc:'app',app:'app'};

function pick(us,sec,lv,seen,need){const P=window.PAPER2;for(let t=0;t<80;t++){const U=us[R(us.length)];
  let type=TYPE[sec];if(sec==='app'&&t%3===2&&U.sy.length)type='sy';if(sec==='fill'&&t%2)type='sy';
  const q=P.oneQ(U,type,t<40?lv:t<60?Math.max(1,lv-1):'mix');if(!q||seen.has(q.q))continue;
  const relax=t>=70;if(!relax&&!FIT[sec](q))continue;if(sec==='fill'&&blanks(q)>need)continue;if(q.kind==='mc'&&sec!=='tf'&&sec!=='mc')continue;if(q.kind!=='mc'&&(sec==='tf'||sec==='mc'))continue;
  seen.add(q.q);q._lv=q._lv||lv;return q}return null}
/* 選擇題改成是非題：題目＋「答案是 X」，一半對、一半錯 */
function toTF(q){const ok=Math.random()<.5,w=q.opts.map((o,i)=>i).filter(i=>i!==q.a),j=ok?q.a:w[R(w.length)];
 return{...q,q:`${q.q}<br>👉 小明說：答案是「${q.opts[j]}」。`,opts:['○','✗'],a:ok?0:1,steps:[ok?'小明說得對。':`小明說錯了，正確答案是「${q.opts[q.a]}」。`,...q.steps],_tf:1}}

function build(us){const P=window.PAPER2,seen=new Set(),out=[];P.resetUse&&P.resetUse();
 for(const[sec,,,n,pt,lvs]of SEC){
  if(sec==='fill'){let got=0;for(const lv of lvs){if(got>=n)break;const q=pick(us,'fill',lv,seen,n-got);if(!q)continue;q._sec='fill';q._pt=pt;got+=blanks(q);out.push(q)}continue}
  lvs.forEach((lv,i)=>{let q;
   if(sec==='mc'&&i>=8){const fx=shuf(us.flatMap(u=>u.fix)).find(f=>!seen.has('fx'+f.q));if(fx){seen.add('fx'+fx.q);q=P.fixQ(fx);q._lv=3;q._unit=(us.find(u=>u.fix.includes(fx))||{}).lab}}
   if(!q)q=pick(us,sec,lv,seen,9);if(!q)return;if(sec==='tf')q=toTF(q);q._sec=sec;q._pt=pt;out.push(q)})}
 return out}

/* ---------- 卷面 ---------- */
const head=(g,sem,units,seed,ans)=>`<div class="mk-head"><b>酥酥數學教室　${GN[g]}${SN[sem]}　數學段考模擬卷${ans?'（答案卷）':''}</b>
 <div class="mk-meta">範圍：${esc(units)}　｜　作答時間：40 分鐘　｜　卷號 ${seed.toString(36)}</div>
 ${ans?'':`<div class="mk-name">${GY[g]}年＿＿班　座號：＿＿　姓名：＿＿＿＿＿＿　得分：＿＿＿＿</div>`}</div>`;
const secHead=(s,L)=>{const tot=s[0]==='fill'?L.reduce((a,q)=>a+blanks(q),0)*s[4]:L.length*s[4];return`<h3 class="mk-sec">${s[1]}：${s[2]}（${s[0]==='fill'?'每格':'每題'} ${s[4]} 分，共 ${tot} 分）</h3>`};
const inlineAns=q=>q.kind==='frac'?'（　　　）':q.fields.map(f=>`${f.l==='答案'?'':f.l}（　　　）${f.u}`).join('　');

function sheet(app,st){const qs=st.qs;let no=0;
 const body=SEC.map(s=>{const L=qs.map((q,i)=>[q,i]).filter(([q])=>q._sec===s[0]);if(!L.length)return'';
  return secHead(s,L.map(x=>x[0]))+L.map(([q,i])=>{no++;const n=L.findIndex(x=>x[1]===i)+1;
   const lead=s[0]==='tf'||s[0]==='mc'?`<span class="mk-paren">（　）</span>${n}.`:`${n}.`;
   return`<div class="pq-item mk-it" data-i="${i}"><div class="qt">${lead} ${q.q}</div>
   ${s[0]==='app'?'<p class="small" style="margin:6px 0 0;color:var(--muted)">算式寫在計算紙上，答案填在下面：</p>':''}<div class="pa" style="margin-top:8px">${APP.ansInput(q)}</div><div class="res-mark"></div></div>`}).join('')}).join('');
 const total=qs.reduce((a,q)=>a+(q._sec==='fill'?blanks(q):1)*q._pt,0);
 app.innerHTML=`<div class="col"><button class="back" type="button" id="pback">← 重新出卷</button><div class="paper mk-paper">${head(st.g,st.sem,st.units.join('、'),st.seed)}
 <p class="small center" style="margin:4px 0 10px">共五大題，滿分 ${total} 分。題目有基礎、進階、挑戰三種難度，像學校段考一樣一次寫完再交卷。</p>
 <div class="btns"><button class="btn s w" type="button" id="ppdf">印成 A4 考卷（附答案卷）</button></div><p class="msg" id="lmsg"></p>${body}
 <div class="btns c"><button class="btn" type="button" id="psub" ${st.done?'disabled':''}>交卷</button></div><p class="msg center hide" id="smsg"></p></div><div id="after"></div></div>`;window.scrollTo(0,0);
 let warn=false;
 app.onclick=e=>{const t=e.target;if(t.id==='pback'){st.qs=null;return window.PAPER2.view(app,'mock')}
  if(t.id==='ppdf'){printPaper(st,t);return}
  const o=t.closest('[data-po]');if(o&&!st.done){const it=o.closest('.pq-item');it.dataset.pick=o.dataset.po;it.querySelectorAll('.popt').forEach(b=>b.classList.toggle('on',b===o));return}
  if(t.id!=='psub'||st.done)return;const items=[...app.querySelectorAll('.pq-item')],ans=items.map(it=>APP.readAns(it,qs[+it.dataset.i])),sm=document.getElementById('smsg');
  const blank=ans.filter((a,k)=>{const q=qs[+items[k].dataset.i];return q.kind==='mc'?a==null:!(a||[]).some((x,j)=>x!==''&&!(q.kind==='frac'&&j===0))}).length;
  if(blank&&!warn){warn=true;sm.textContent=`還有 ${blank} 題沒寫，確定要交卷的話再按一次「交卷」。`;sm.className='msg bad center';return}
  const res=[];items.forEach((it,k)=>{const q=qs[+it.dataset.i],a=ans[k],r=APP.judge(q,a);let got=0,max=(q._sec==='fill'?blanks(q):1)*q._pt;
   if(q.kind==='multi'&&!r.ok){const v=(a||[]).map(x=>parseFloat(x)),c=q.fields.filter((f,j)=>!isNaN(v[j])&&Math.abs(v[j]-f.ans)<1e-6*Math.max(1,Math.abs(f.ans))).length;got=q._sec==='fill'?c*q._pt:Math.round(max*c/q.fields.length)}else got=r.ok?max:0;
   res.push({q,got,max,ok:!!r.ok});it.classList.toggle('r',!!r.ok);
   it.querySelector('.res-mark').innerHTML=(r.ok?`<span class="ok">✓ 答對（＋${got} 分）</span>`:`<span class="bad">✗ ${got?`部分答對（＋${got} 分）`:'0 分'}　正確答案：${APP.rightAns(q)}</span><details><summary class="small">看詳解</summary><ol class="psteps">${q.steps.map(s=>`<li>${s}</li>`).join('')}</ol></details>`)+`<span class="lvt l${q._lv}" style="margin-left:6px">${LVN[q._lv]}</span>`;
   it.querySelectorAll('input,button').forEach(x=>x.disabled=true);
   if(!r.ok&&window.WRONG)WRONG.add(q,a,{gen:q._k,g:st.g,ref:q._ref,unit:q._unit,bk:q._bk,src:'段考模擬卷'});
   const un=q._unit||(q._ref&&window.WRONG?WRONG.unitOf(q._ref,st.g):'其他');q._un=un;if(window.SUSU){SUSU.act&&SUSU.act('p');r.ok&&SUSU.act&&SUSU.act('pc');SUSU.actU&&SUSU.actU(un,!!r.ok)}});
  st.done=true;t.disabled=true;sm.classList.add('hide');report(st,res)}}

/* ---------- 交卷後的分析報告 ---------- */
const grade=s=>s>=90?['優','👑']:s>=80?['甲','🌟']:s>=70?['乙','💪']:s>=60?['丙','📚']:['丁','🔧'];
function report(st,res){const sum=f=>res.filter(f).reduce((a,x)=>[a[0]+x.got,a[1]+x.max],[0,0]),tot=sum(()=>true),sc=Math.round(tot[0]/tot[1]*100),[gd,em]=grade(sc);
 const secs=SEC.map(s=>[s[1].slice(2),...sum(x=>x.q._sec===s[0])]).filter(x=>x[2]);
 const lvs=[1,2,3].map(l=>[LVN[l],...sum(x=>x.q._lv===l)]).filter(x=>x[2]);
 const U={};res.forEach(x=>{const k=x.q._un||'其他',o=U[k]||(U[k]={t:0,c:0,lost:0});o.t++;if(x.ok)o.c++;o.lost+=x.max-x.got});
 const ul=Object.entries(U).map(([k,o])=>({nm:k.replace(/^.*?・/,''),...o})).sort((a,b)=>b.lost-a.lost);
 const rate=x=>x[2]?Math.round(x[1]/x[2]*100):100,L1=lvs.find(x=>x[0]==='基礎'),L2=lvs.find(x=>x[0]==='進階'),L3=lvs.find(x=>x[0]==='挑戰'),S=n=>secs.find(x=>x[0].startsWith(n));
 const tips=[];
 if(L1&&rate(L1)<80)tips.push(`基礎題得分率 ${rate(L1)}%：觀念還不夠穩，這是最該先補的。建議回講義看重點，再出一份「基礎」練習卷。`);
 if(L2&&rate(L2)<70)tips.push(`進階題得分率 ${rate(L2)}%：多步驟的題目容易卡住，練習先把題目拆成「先算什麼、再算什麼」。`);
 if(L1&&rate(L1)>=90&&L3&&rate(L3)<60)tips.push(`基礎很穩（${rate(L1)}%），挑戰題 ${rate(L3)}% 是拉開分數的地方，可以多練「困難」練習卷，衝 95 分以上。`);
 if(S('計算')&&rate(S('計算'))<75)tips.push(`計算題掉分：常見原因是進位、退位或抄錯數字，寫完記得用驗算檢查。`);
 if(S('應用')&&rate(S('應用'))<60)tips.push(`應用題掉分：讀題時圈出關鍵字和單位，先列式再計算。`);
 if((S('是非')&&rate(S('是非'))<70)||(S('選擇')&&rate(S('選擇'))<70))tips.push(`是非、選擇題掉分：觀念題要看清楚題目在問什麼，選項逐一檢查，不要用猜的。`);
 if(ul[0]&&ul[0].lost)tips.push(`最拖分的單元是「${ul[0].nm}」（少了 ${ul[0].lost} 分），錯的題目都在錯題本，可以「做類似題」把它補起來。`);
 if(!tips.length)tips.push('各大題、各難度都表現很好，維持練習的節奏就好 👍');
 const bar=(a,b)=>{const r=b?Math.round(a/b*100):0;return`<div class="mk-bar"><i style="width:${r}%;background:${r<60?'#e57373':r<80?'#f3a95d':'#7cbf7c'}"></i></div>`};
 if(window.SUSU&&SUSU.mockAdd){const u={};res.forEach(x=>{const k=x.q._un||'其他',o=u[k]||(u[k]=[0,0]);o[0]++;if(x.ok)o[1]++});SUSU.mockAdd({at:Date.now(),g:st.g,sem:st.sem,sc,right:res.filter(x=>x.ok).length,n:res.length,u,v:3,sec:secs,lv:lvs})}
 const el=document.getElementById('after');el.innerHTML=`<div class="card"><p class="center" style="margin:0">${em}</p><p class="score-big center" style="margin:0">${sc} 分</p><p class="center" style="margin:4px 0 12px">等第：<b style="font-weight:400;font-size:20px">${gd}</b>　答對 ${res.filter(x=>x.ok).length} / ${res.length} 題</p>
 <h3 style="margin:10px 0 4px">各大題得分</h3><table class="ftab">${secs.map(x=>`<tr><td style="text-align:left">${x[0]}</td><td>${x[1]} / ${x[2]}</td><td style="width:40%">${bar(x[1],x[2])}</td></tr>`).join('')}</table>
 <h3 style="margin:14px 0 4px">難度分析</h3><table class="ftab">${lvs.map(x=>`<tr><td style="text-align:left">${x[0]}題</td><td>${x[1]} / ${x[2]}</td><td style="width:40%">${bar(x[1],x[2])}</td></tr>`).join('')}</table>
 <p class="small" style="margin:4px 0 0">基礎題是一定要拿到的分數；進階題看理解是否完整；挑戰題用來拉開差距。</p>
 <h3 style="margin:14px 0 4px">各單元扣分</h3><table class="ftab"><tr><th>單元</th><th>答對</th><th>少了</th></tr>${ul.map(u=>`<tr><td style="text-align:left">${esc(u.nm)}</td><td>${u.c} / ${u.t}</td><td>${u.lost?'−'+u.lost:'0'}</td></tr>`).join('')}</table>
 <h3 style="margin:14px 0 4px">酥酥老師的建議</h3><ol style="margin:4px 0 0;padding-left:22px;line-height:1.8">${tips.map(t=>`<li>${t}</li>`).join('')}</ol>
 <div class="btns c"><button class="btn s" type="button" data-go="wrong">打開錯題本</button><button class="btn s w" type="button" id="pagain">再出一份</button></div></div>`;
 document.getElementById('pagain').onclick=()=>{st.qs=null;window.PAPER2.view(document.getElementById('app')||el.parentNode.parentNode,'mock')};el.scrollIntoView({behavior:'smooth'})}

/* ---------- 印成 A4：考卷＋答案卷 ---------- */
function printPaper(st,btn){const qs=st.qs,items=[];
 SEC.forEach(s=>{const L=qs.filter(q=>q._sec===s[0]);if(!L.length)return;items.push([0,`<div class="q" style="font-weight:700;margin-top:6px">${secHead(s,L).replace(/<\/?h3[^>]*>/g,'')}</div>`]);
  L.forEach((q,i)=>{const lead=s[0]==='tf'||s[0]==='mc'?'（　）':'';let a='';
   if(s[0]==='tf')a='';else if(q.kind==='mc')a=`<div class="ab">${q.opts.map((o,j)=>`${'①②③④'[j]} ${o}`).join('　')}</div>`;
   else if(s[0]==='fill')a=`<div class="ab">${inlineAns(q)}</div>`;else if(s[0]==='calc')a=`<div class="sp" style="height:70px"></div><div class="ab">答：${inlineAns(q)}</div>`;else a=`<div class="sp" style="height:90px"></div><div class="ab">算式：＿＿＿＿＿＿＿＿＿＿　答：${inlineAns(q)}</div>`;
   items.push([0,`<div class="q">${lead}${i+1}. ${q.q}</div>${a}`])})});
 SEC.forEach(s=>{const L=qs.filter(q=>q._sec===s[0]);if(!L.length)return;items.push([1,`<div class="q" style="font-weight:700;margin-top:6px">${s[1]}</div>`]);
  L.forEach((q,i)=>items.push([1,`<div class="key">${i+1}. ${q.kind==='mc'?(s[0]==='tf'?q.opts[q.a]:'①②③④'[q.a]+' '+q.opts[q.a]):APP.rightAns(q)}　<span style="color:#8f7a68">${q.steps.slice(0,2).join('；')}</span></div>`]))});
 APP.makePDF({seed:st.seed,g:st.g,n:qs.length,keys:[],qs,items,head:k=>head(st.g,st.sem,st.units.join('、'),st.seed,k)},btn,document.getElementById('lmsg'),`${GN[st.g]}${SN[st.sem]}數學段考模擬卷`)}

window.MOCK3={build,sheet,SEC};
})();
