/* 家長專區：家長密碼、每週學習週報、問老師（每月 2 題） */
(function(){
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const DAY=864e5,WK='日一二三四五六';
const ymd=d=>d.toLocaleDateString('sv-SE',{timeZone:'Asia/Taipei'});
const md=s=>{const[y,m,d]=s.split('-');return`${+m} 月 ${+d} 日`};
async function sha(t){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('susu-parent:'+t));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
const unlocked=()=>{try{return sessionStorage.getItem('susu-parent-ok')==='1'}catch(e){return false}};
/* 某一週（從 start 往後 7 天）的統計 */
function week(start){const act=SUSU.get('act',{})||{},o={days:0,r:0,l:0,v:0,p:0,pc:0,d:0,dc:0,dg:0,ls:[],rs:[]};
 for(let i=0;i<7;i++){const k=ymd(new Date(start.getTime()+i*DAY)),a=act[k];if(!a)continue;let any=false;
  for(const x of['r','l','v','p','pc','d','dc','dg'])if(a[x]){o[x]+=a[x];any=true}(a.ls||[]).forEach(y=>{if(!o.ls.includes(y))o.ls.push(y)});(a.rs||[]).forEach(y=>{if(!o.rs.includes(y))o.rs.push(y)});if(any)o.days++}
 const W=(window.WRONG?WRONG.all():[]).filter(x=>x.at>=start.getTime()&&x.at<start.getTime()+7*DAY),u={};W.forEach(x=>u[x.u]=(u[x.u]||0)+1);
 o.wrong=W.length;o.wu=Object.entries(u).sort((a,b)=>b[1]-a[1]);o.rate=o.p?Math.round(o.pc/o.p*100):null;return o}

/* ---------- 弱點雷達圖：所有練習（練習卷、模擬卷、卡關診斷、練習題、每日一題）的各單元答對率 ---------- */
const GNM={g3:'三年級',g4:'四年級',g5:'五年級',g6:'六年級'};
function unitStats(g,sem){const act=SUSU.get('act',{})||{},T={};Object.values(act).forEach(d=>{const U=d&&d.u;if(U)for(const k in U){const x=T[k]||(T[k]=[0,0]);x[0]+=U[k][0];x[1]+=U[k][1]}});
 const names=(window.HU&&HU[g]&&HU[g][sem])||[],pre=`${GNM[g]}${sem==='a'?'上':'下'}・第 `;
 return names.map((nm,i)=>{const lab=`${pre}${i+1} 單元 ${nm}`,x=T[lab]||[0,0];return{n:i+1,nm,lab,t:x[0],c:x[1],rate:x[0]?Math.round(x[1]/x[0]*100):null}})}
function weakOf(L){return L.filter(u=>u.t>=3).sort((a,b)=>a.rate-b.rate||b.t-a.t).filter(u=>u.rate<85).slice(0,2)}
function radar(L){const N=L.length;if(N<3)return'';const W=300,H=290,cx=W/2,cy=145,R0=112,ang=i=>-Math.PI/2+i*2*Math.PI/N,pt=(i,r)=>[cx+r*Math.cos(ang(i)),cy+r*Math.sin(ang(i))];
 let g='';[25,50,75,100].forEach(v=>{g+=`<polygon points="${L.map((_,i)=>pt(i,R0*v/100).map(x=>x.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="#e3d6c6" stroke-width="1"/>`});
 L.forEach((u,i)=>{const[x,y]=pt(i,R0);g+=`<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#e3d6c6"/>`;const[lx,ly]=pt(i,R0+16);g+=`<circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="10" fill="${u.rate==null?'#f1ebe3':'#fde7c2'}"/><text x="${lx.toFixed(1)}" y="${(ly+4.5).toFixed(1)}" font-size="13" text-anchor="middle" fill="${u.rate==null?'#b8a898':'#5a463a'}">${u.n}</text>`});
 const ok=L.map((u,i)=>pt(i,R0*(u.rate==null?0:u.rate)/100));g+=`<polygon points="${ok.map(p=>p.map(x=>x.toFixed(1)).join(',')).join(' ')}" fill="rgba(243,169,93,.35)" stroke="#e08a3c" stroke-width="2"/>`;
 L.forEach((u,i)=>{if(u.rate==null)return;const[x,y]=ok[i];g+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.5" fill="${u.rate<60?'#d9534f':u.rate<85?'#e08a3c':'#5aa469'}"/>`});
 return`<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:360px;display:block;margin:6px auto" xmlns="http://www.w3.org/2000/svg">${g}<text x="${cx}" y="${cy-R0*0.5+4}" font-size="10" fill="#b8a898" text-anchor="middle">50%</text></svg>`}
/* ---------- 段考模擬卷成績：分數折線圖＋各單元得分 ---------- */
function mockLine(L){if(L.length<2)return'';const W=320,H=160,ox=34,oy=14,w=W-ox-30,h=H-oy-30,x=i=>ox+(L.length===1?w/2:i*w/(L.length-1)),y=v=>oy+h-h*v/100;
 let g='';[0,50,100].forEach(v=>{g+=`<line x1="${ox}" y1="${y(v)}" x2="${ox+w}" y2="${y(v)}" stroke="#eee3d6"/><text x="${ox-6}" y="${y(v)+4}" font-size="11" text-anchor="end" fill="#9a8573">${v}</text>`});
 g+=`<polyline points="${L.map((m,i)=>`${x(i).toFixed(1)},${y(m.sc).toFixed(1)}`).join(' ')}" fill="none" stroke="#e08a3c" stroke-width="2.5"/>`;
 L.forEach((m,i)=>{g+=`<circle cx="${x(i).toFixed(1)}" cy="${y(m.sc).toFixed(1)}" r="4" fill="#e08a3c"/><text x="${x(i).toFixed(1)}" y="${(y(m.sc)-8).toFixed(1)}" font-size="11" text-anchor="middle" fill="#5a463a">${m.sc}</text><text x="${x(i).toFixed(1)}" y="${H-10}" font-size="10" text-anchor="middle" fill="#9a8573">${new Date(m.at).getMonth()+1}月${new Date(m.at).getDate()}日</text>`});
 return`<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:380px;display:block;margin:6px auto" xmlns="http://www.w3.org/2000/svg">${g}</svg>`}
function mockUnits(m){const per=100/m.n;return Object.entries(m.u||{}).map(([k,[t,c]])=>({nm:k.replace(/^.*?・/,''),t,c,lost:Math.round((t-c)*per)})).sort((a,b)=>b.lost-a.lost)}
function monday(d){const x=new Date(d);x.setHours(0,0,0,0);x.setDate(x.getDate()-((x.getDay()+6)%7));return x}
function report(o,prev,name,start){const end=new Date(start.getTime()+6*DAY),diff=(a,b)=>b==null||a==null?'':a>b?`（比上週多 ${a-b}）`:a<b?`（比上週少 ${b-a}）`:'（和上週一樣）';
 const L=(window.LESSONS||[]),titles=o.ls.map(id=>(L.find(l=>l.id===id)||{}).title).filter(Boolean);
 const rec=[];o.wu.slice(0,2).forEach(([u])=>{const x=(window.WRONG.all()).find(y=>y.u===u&&y.ref);if(x&&window.APP&&APP.recLes)APP.recLes(x.ref).slice(0,2).forEach(l=>{if(!rec.find(r=>r.id===l.id))rec.push(l)})});
 const lines=[`【${name} 的學習週報】${md(ymd(start))}～${md(ymd(end))}`,`📅 這週來了 ${o.days} 天${diff(o.days,prev.days)}`,`📰 讀報 ${o.r} 份${diff(o.r,prev.r)}`,`🎬 動畫課 ${o.l} 堂、圖解 ${o.v} 個`,
  `✏️ 數學練習 ${o.p} 題${o.rate!=null?`，答對率 ${o.rate}%${prev.rate!=null?`（上週 ${prev.rate}%）`:''}`:''}`,o.d?`🌟 每日一題答對 ${o.dc} / ${o.d} 天`:'',
  o.wu.length?`📕 這週最常錯：${o.wu.slice(0,3).map(([u,n])=>`${u.replace(/^.*?・/,'')}（${n} 題）`).join('、')}`:'📕 這週沒有新的錯題 👍',
  rec.length?`👉 下週建議先看：${rec.map(l=>l.title).join('、')}`:'',o.weak&&o.weak.length?`📊 目前比較弱的單元：${o.weak.map(u=>`第 ${u.n} 單元 ${u.nm}（答對率 ${u.rate}%）`).join('、')}，建議先加強`:'',o.mk?`📝 最近一次段考模擬卷：${o.mk.sc} 分${o.mkp?`（上次 ${o.mkp.sc} 分）`:''}${o.mkU&&o.mkU[0]&&o.mkU[0].lost?`，最拖分的是 ${o.mkU[0].nm}（少 ${o.mkU[0].lost} 分）`:''}`:''].filter(Boolean);
 return{lines,titles,rec}}
function view(app){const a=window.SUSU&&SUSU.acct();
 if(!a){app.innerHTML=`<div class="col"><button class="back" type="button" data-go="">← 回教室</button><h2 style="margin-top:6px">👨‍👩‍👧 家長專區</h2><div class="card" style="text-align:center"><p style="font-size:40px;margin:6px 0">🔒</p><h3 style="margin:0">點心會員專屬功能</h3><ul style="text-align:left;max-width:420px;margin:12px auto;line-height:1.9"><li>每週學習週報：來了幾天、讀了幾份報、答對率、最常錯的單元</li><li>下週建議看哪幾堂課，一鍵轉成 LINE 訊息</li><li>單元弱點雷達圖：每個單元的答對率一目了然，告訴你先加強哪裡</li><li>段考模擬卷成績紀錄：分數進步曲線、每個單元少了幾分</li><li>每個月 2 次「問老師」，酥酥老師親自回覆</li></ul><div class="btns c"><button class="btn" type="button" id="flogin">我有代號，登入</button><a class="btn s w" href="../#member">了解點心會員</a></div></div></div>`;app.onclick=e=>{if(e.target.id==='flogin')SUSU.openLogin()};return}
 const ph=SUSU.get('ppin',null);
 if(!unlocked()){app.innerHTML=`<div class="col"><button class="back" type="button" data-go="">← 回教室</button><h2 style="margin-top:6px">👨‍👩‍👧 家長專區</h2><div class="card" style="max-width:420px;margin:0 auto;text-align:center">
  <p>${ph?'請輸入家長密碼':'第一次使用，請家長設定 4 位數的家長密碼（和孩子的登入密碼不同，不要讓孩子知道喔）'}</p>
  <input id="pp1" inputmode="numeric" maxlength="4" type="password" placeholder="4 位數字" style="font:inherit;font-size:22px;text-align:center;width:150px;padding:6px;border:2px solid var(--line);border-radius:12px">
  ${ph?'':'<br><input id="pp2" inputmode="numeric" maxlength="4" type="password" placeholder="再輸入一次" style="font:inherit;font-size:22px;text-align:center;width:150px;padding:6px;border:2px solid var(--line);border-radius:12px;margin-top:8px">'}
  <div class="btns c"><button class="btn" type="button" id="ppok">${ph?'進入':'設定並進入'}</button></div><p class="fb" id="ppfb"></p>${ph?'<p class="small">忘記家長密碼？請私訊酥酥老師重設。</p>':''}</div></div>`;
  app.onclick=async e=>{if(e.target.id!=='ppok')return;const v=document.getElementById('pp1').value.trim(),fb=document.getElementById('ppfb');if(!/^\d{4}$/.test(v)){fb.textContent='請輸入 4 位數字';return}
   if(ph){if(await sha(a.code+v)!==ph){fb.textContent='密碼不對，再試一次';return}}else{if(document.getElementById('pp2').value.trim()!==v){fb.textContent='兩次輸入不一樣';return}SUSU.set('ppin',await sha(a.code+v))}
   try{sessionStorage.setItem('susu-parent-ok','1')}catch(e){}view(app)};return}
 const now=new Date(),cur=monday(now),prevS=new Date(cur.getTime()-7*DAY),o=week(cur),pv=week(prevS);
 const gg=a.grade||'g5',sem=window.semNow?semNow():'a',US=unitStats(gg,sem),ML=(SUSU.get('mock',[])||[]).filter(m=>m.g===gg&&m.sem===sem),mk=ML[ML.length-1];o.weak=weakOf(US);if(mk){o.mk=mk;o.mkp=ML[ML.length-2];o.mkU=mockUnits(mk)}
 const R=report(o,pv,a.name,cur),tried=US.filter(u=>u.t).length;
 const hist=[1,2,3,4].map(k=>{const st=new Date(cur.getTime()-7*k*DAY),w=week(st);return{st,w}});
 const stat=(ic,lab,v,sub)=>`<div class="fst"><span>${ic}</span><b>${v}</b><small>${lab}${sub?`<br>${sub}`:''}</small></div>`;
 app.innerHTML=`<div class="col"><button class="back" type="button" data-go="">← 回教室</button><h2 style="margin-top:6px">👨‍👩‍👧 ${esc(a.name)} 的家長專區</h2>
 <div class="card"><h3 style="margin:0">本週週報　<small style="font-size:14px;color:var(--muted)">${md(ymd(cur))} 起</small></h3>
  <div class="fgrid">${stat('📅','來了幾天',o.days+' 天',pv.days!=null?`上週 ${pv.days} 天`:'')}${stat('📰','讀報',o.r+' 份',`上週 ${pv.r} 份`)}${stat('🎬','動畫課',o.l+' 堂',`圖解 ${o.v} 個`)}${stat('✏️','練習答對率',o.rate!=null?o.rate+'%':'—',`練了 ${o.p} 題`)}</div>
  ${R.titles.length?`<p style="margin:10px 0 0"><b style="font-weight:400">這週看的動畫課：</b>${R.titles.map(esc).join('、')}</p>`:''}
  <p style="margin:10px 0 0"><b style="font-weight:400">這週最常錯：</b>${o.wu.length?o.wu.slice(0,3).map(([u,n])=>`${esc(u.replace(/^.*?・/,''))}（${n}）`).join('、'):'沒有新的錯題 👍'}</p>
  ${R.rec.length?`<div class="plan" style="margin-top:12px"><h3 style="margin:0">下週建議先看</h3><div class="btns">${R.rec.map(l=>`<button class="btn s g" type="button" data-go="lesson-${l.id}">▶ ${esc(l.title)}</button>`).join('')}</div></div>`:''}
  <div class="btns"><button class="btn s" type="button" id="fcopy">複製成 LINE 訊息</button><button class="btn s w" type="button" data-go="wrong">看錯題本</button></div>
  <p class="small" style="margin:6px 0 0">週報從 12 月 23 日開始累積，之前的紀錄只有總數。</p></div>
 <div class="card" style="margin-top:14px"><h3 style="margin:0">📊 單元弱點雷達圖　<small style="font-size:14px;color:var(--muted)">${GNM[gg]||''}${sem==='a'?'上':'下'}學期</small></h3>
  ${tried?`${radar(US)}<p class="small center" style="margin:0">圖上的數字是單元編號，越靠外圈答對率越高；🔴 低於 60%、🟠 60～84%、🟢 85% 以上。灰色單元還沒練過。</p>
  <table class="ftab" style="margin-top:8px"><tr><th>單元</th><th>練了</th><th>答對率</th></tr>${US.map(u=>`<tr><td style="text-align:left">${u.n}. ${esc(u.nm)}</td><td>${u.t||'—'}</td><td>${u.rate==null?'—':u.rate+'%'}</td></tr>`).join('')}</table>
  <p style="margin:10px 0 0">${o.weak.length?`👉 建議先加強：${o.weak.map(u=>`<b style="font-weight:400;color:#c0392b">第 ${u.n} 單元 ${esc(u.nm)}</b>（${u.rate}%）`).join('、')}`:'目前練過的單元都表現不錯 👍'}</p>`:'<p class="small">這學期還沒有作答紀錄。做練習卷、段考模擬卷、卡關診斷或每日一題之後，這裡就會畫出各單元的答對率。</p>'}</div>
 <div class="card" style="margin-top:14px"><h3 style="margin:0">📝 段考模擬卷成績</h3>
  ${ML.length?`${mockLine(ML.slice(-10))}<table class="ftab" style="margin-top:8px"><tr><th>日期</th><th>分數</th><th>答對</th></tr>${ML.slice(-6).reverse().map(m=>`<tr><td>${new Date(m.at).getMonth()+1} 月 ${new Date(m.at).getDate()} 日</td><td><b style="font-weight:400">${m.sc}</b></td><td>${m.right} / ${m.n}</td></tr>`).join('')}</table>
  <h3 style="margin:14px 0 4px;font-size:16px">最近一次：各單元得分</h3><table class="ftab"><tr><th>單元</th><th>答對</th><th>少了幾分</th></tr>${o.mkU.map(u=>`<tr><td style="text-align:left">${esc(u.nm)}</td><td>${u.c} / ${u.t}</td><td>${u.lost?'−'+u.lost:'0'}</td></tr>`).join('')}</table>`:'<p class="small">還沒有做過這學期的段考模擬卷。做完一份之後，分數和各單元得分會記在這裡。</p>'}</div>
 <div class="card" style="margin-top:14px"><h3 style="margin:0">前幾週</h3><table class="ftab"><tr><th>週</th><th>天數</th><th>讀報</th><th>動畫課</th><th>答對率</th><th>錯題</th></tr>${hist.map(({st,w})=>`<tr><td>${md(ymd(st))}</td><td>${w.days}</td><td>${w.r}</td><td>${w.l}</td><td>${w.rate!=null?w.rate+'%':'—'}</td><td>${w.wrong}</td></tr>`).join('')}</table></div>
 <div class="card" style="margin-top:14px" id="fask"><h3 style="margin:0">✉️ 問老師 <small style="font-size:14px;color:var(--muted)">每個月 ${SUSU.ASK_MAX} 題</small></h3><p class="small">讀取中…</p></div>
 <p class="small center" style="margin-top:14px"><button class="back" type="button" id="flock" style="padding:0">🔒 離開家長專區</button></p></div>`;
 window.scrollTo(0,0);
 app.onclick=async e=>{const t=e.target;
  if(t.id==='fcopy'){const txt=R.lines.join('\n');try{await navigator.clipboard.writeText(txt);SUSU.toast('已複製，可以貼到 LINE 了')}catch(x){prompt('複製這段文字',txt)}return}
  if(t.id==='flock'){try{sessionStorage.removeItem('susu-parent-ok')}catch(x){}location.hash='';return}
  if(t.id==='fsend'){const ta=document.getElementById('fq'),fb=document.getElementById('ffb');t.disabled=true;fb.textContent='送出中…';try{await SUSU.askSend(ta.value);SUSU.toast('已送出，老師回覆後會出現在這裡');askBox()}catch(x){fb.textContent=x.message||'送出失敗，請稍後再試';t.disabled=false}}};
 askBox()}
let askSeq=0;
async function askBox(){const my=++askSeq,box=()=>document.getElementById('fask');if(!box())return;let L;
 const fail=(msg,info)=>{const el=box();if(!el||my!==askSeq)return;el.innerHTML=`<h3 style="margin:0">✉️ 問老師</h3><p class="small">${msg}</p>${info?`<p class="small" style="color:var(--muted)">錯誤代碼：${esc(info)}</p>`:''}<div class="btns"><button class="btn s" type="button" id="faskre">再試一次</button></div>`;document.getElementById('faskre').onclick=()=>{box().innerHTML='<h3 style="margin:0">✉️ 問老師</h3><p class="small">讀取中…</p>';askBox()}};
 try{L=await Promise.race([SUSU.askList(),new Promise((_,no)=>setTimeout(()=>no(new Error('timeout')),45000))])}
 catch(e){console.warn('askList',e);fail(e&&e.message==='timeout'?'讀取太久了，可能網路不穩。':'連不上網路，請稍後再試。',e&&e.info);return}
 const el=box();if(!el||my!==askSeq)return;
 const m=new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Taipei'}).slice(0,7),left=Math.max(0,SUSU.ASK_MAX-L.filter(x=>x.m===m).length);
 el.innerHTML=`<h3 style="margin:0">✉️ 問老師 <small style="font-size:14px;color:var(--muted)">這個月還能問 ${left} 題${left?'':'，下個月 1 號恢復'}</small></h3>
 ${left?`<p class="small" style="margin:6px 0">寫下題目和孩子卡住的地方，例如「五上通分：孩子不知道要用哪個數當公分母」。酥酥老師會在一週內回覆。</p><textarea id="fq" rows="4" maxlength="600" style="width:100%;font:inherit;font-size:16px;border:2px solid var(--line);border-radius:12px;padding:8px;box-sizing:border-box"></textarea><div class="btns"><button class="btn s" type="button" id="fsend">送出問題</button></div><p class="fb" id="ffb"></p>`:''}
 ${L.slice().reverse().map(x=>`<div class="fqa"><p class="small" style="margin:0">${new Date(x.at).getMonth()+1} 月 ${new Date(x.at).getDate()} 日</p><p style="margin:4px 0"><b style="font-weight:400">問：</b>${esc(x.q)}</p>${x.a?`<p style="margin:4px 0;color:var(--sage-d)"><b style="font-weight:400">酥酥老師：</b>${esc(x.a).replace(/\n/g,'<br>')}</p>`:'<p class="small" style="margin:4px 0">⏳ 老師還沒回覆</p>'}</div>`).join('')}`}
window.FAMILY=view;
})();
