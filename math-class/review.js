/* 期末考複習計畫：選年級、考試日期、每天時間，排出每天 10／20 分鐘的複習 */
(function(){
const KEY='susu-review',SITE='https://vanessa01210.github.io/crispyyyyytutor/';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const GNM={g2:'二年級',g3:'三年級',g4:'四年級',g5:'五年級',g6:'六年級'},SN={a:'上學期',b:'下學期'};
const ld=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}},sv=o=>{try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}};
const ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const today=()=>{const d=new Date();d.setHours(0,0,0,0);return d};
const WK='日一二三四五六';
/* 一個學期的單元：名稱、動畫課、可以練習的題目單元 */
function units(g,sem){const I=window.ISLAND.find(x=>x.id===g),LS=(window.LESSONS||[]).filter(l=>!l.unit&&l.g===g&&semOf(l.ref,l.id)!=='x');
 if(window.HU&&window.HU[g]){const M=window.HUMAP[g],SM=window.SEM[g];return window.HU[g][sem].map((name,k)=>{
  const cnt={};Object.keys(M).forEach(r=>{if(M[r]!==k+1)return;const s=SM[r]||'ab';if(s!==sem&&s!=='ab')return;const u=+r.split('-')[0];if(I.units[u]&&I.units[u].g&&I.units[u].g.length)cnt[u]=(cnt[u]||0)+1});
  const pu=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0];
  return{name,les:LS.filter(l=>huOf(l,l.ref,g)===k+1&&semIn(semOf(l.ref,l.id),sem)),pu:pu==null?null:+pu}})}
 return I.units.map((u,i)=>({name:u.name,i})).filter(o=>sem==='a'?o.i<10:o.i>=10).map(o=>({name:o.name,les:LS.filter(l=>+l.ref.split('-')[1]===o.i),pu:o.i}))}
function makePlan(st){const us=units(st.g,st.sem).filter((u,k)=>st.sel.includes(k)),t0=today(),ex=new Date(st.date+'T00:00:00'),days=Math.round((ex-t0)/864e5);
 if(!(days>=1)||!us.length)return null;const n=st.min===20?10:5,res=days>=4?2:days>=2?1:0,D=days-res,per=Math.ceil(us.length/D),out=[];
 const uTask=(u,again)=>{const l=u.les[0],items=[];if(!again&&l)items.push({t:`看動畫課：${l.title}`,s:'看動畫課',go:`lesson-${l.id}`});
  if(st.min===20&&!again&&u.les[1])items.push({t:`再看一堂：${u.les[1].title}`,s:'再看一堂',go:`lesson-${u.les[1].id}`});
  if(u.pu!=null)items.push({t:`${again?'再':''}練 ${n} 題`,s:`${again?'再':''}練 ${n} 題`,go:`pu-${st.g}-${u.pu}`});else if(again&&l)items.push({t:`重看動畫課，答對最後的小問題`,s:'重看動畫課',go:`lesson-${l.id}`});return{u:u.name,again,items}};
 for(let d=0;d<D;d++){let blk;if(D>=us.length){const k=d%us.length;blk=[uTask(us[k],d>=us.length)]}else blk=us.slice(d*per,d*per+per).map(u=>uTask(u));if(blk.length)out.push({blk})}
 if(res===2)out.push({blk:[{u:'綜合複習',items:[{t:'月考模擬：當小老師改考卷，找出哪一步錯',s:'月考模擬',go:'exam'},{t:'每日一題',s:'每日一題',go:'daily'}]}]});
 if(res>=1)out.push({blk:[{u:'考前檢查',items:[{t:'做一次卡關診斷，看看還有沒有卡住的觀念',s:'卡關診斷',go:`parent-${st.g}`}]}]});
 out.forEach((o,i)=>{const d=new Date(t0);d.setDate(d.getDate()+i);o.d=d;o.date=`${d.getMonth()+1}月${d.getDate()}日（${WK[d.getDay()]}）`});return{days,list:out}}

/* 列印用：A4 橫式月曆，一頁看完整個計畫 */
function sheet(st,P){const t0=P.list[0].d,ex=new Date(st.date+'T00:00:00'),off=t0.getDay(),cells=[];for(let i=0;i<off;i++)cells.push(null);
 P.list.forEach((o,i)=>cells.push({o,i}));cells.push({exam:ex});while(cells.length%7)cells.push(null);const rows=cells.length/7,fs=rows>5?11:rows>4?12.5:14,rh=(158/rows).toFixed(1);
 const cell=c=>{if(!c)return'<td class="e"></td>';if(c.exam)return`<td class="x"><div class="dn">${ex.getMonth()+1}/${ex.getDate()}</div><div class="xt">🎯 考試日</div><div class="xs">加油！</div></td>`;
  const o=c.o;return`<td><div class="dn"><span>第 ${c.i+1} 天</span><span>${o.d.getMonth()+1}/${o.d.getDate()}</span></div>${o.blk.map(b=>`<div class="un">${esc(b.u)}${b.again?'<small>（複習）</small>':''}</div>${b.items.map(x=>`<div class="tk"><i></i>${esc(x.s||x.t)}</div>`).join('')}`).join('')}</td>`};
 let tr='';for(let r=0;r<rows;r++)tr+='<tr>'+cells.slice(r*7,r*7+7).map(cell).join('')+'</tr>';
 return`<div id="rsheet" style="--fs:${fs}px;--rh:${rh}mm"><div class="sh"><div><b>${GNM[st.g]}${SN[st.sem]}・數學期末考複習計畫</b><span>姓名：＿＿＿＿＿＿　考試日：${ex.getMonth()+1} 月 ${ex.getDate()} 日　共 ${P.list.length} 天，每天 ${st.min} 分鐘</span></div><em>酥酥老師家教</em></div>
 <table><thead><tr>${[...WK].map(w=>`<th>${w}</th>`).join('')}</tr></thead><tbody>${tr}</tbody></table>
 <div class="sf">做完一項就在 ○ 打勾。動畫課和題目都在「酥酥數學點心教室」：vanessa01210.github.io/crispyyyyytutor/math-class</div></div>`}
function printSheet(st,P){let el=document.getElementById('rsheet');if(el)el.remove();document.body.insertAdjacentHTML('beforeend',sheet(st,P));
 let ps=document.getElementById('rpage');if(!ps){ps=document.createElement('style');ps.id='rpage';document.head.appendChild(ps)}ps.textContent='@page{size:A4 landscape;margin:8mm}';
 document.body.classList.add('rprint');const done=()=>{document.body.classList.remove('rprint');ps.textContent='';window.removeEventListener('afterprint',done)};window.addEventListener('afterprint',done);window.print()}
window.REVIEW_SHEET=sheet;
function locked(app){app.innerHTML=`<div class="col"><button class="back" type="button" data-go="">← 回教室</button><h2 style="margin-top:6px">📅 期末考複習計畫</h2>
 <div class="card" style="margin-top:6px;text-align:center"><p style="font-size:40px;margin:6px 0">🔒</p><h3 style="margin:0">點心會員專屬功能</h3>
 <ul style="text-align:left;max-width:420px;margin:12px auto;line-height:1.9"><li>選年級和考試日期，自動排好每天 10 或 20 分鐘的複習</li><li>每天看哪堂動畫課、練哪組題目，點了就開始</li><li>最後兩天排綜合複習和卡關診斷</li><li>一鍵印成 A4 橫式月曆，貼在書桌前打勾</li></ul>
 <div class="btns c"><button class="btn" type="button" id="rlogin">我有代號，登入</button><a class="btn s w" href="../#member">了解點心會員</a><a class="btn w" href="https://www.threads.com/@crispyyyyy0121" target="_blank" rel="noopener">想成為會員，私訊酥酥老師</a></div>
 <p class="small" style="margin-top:12px">還沒有代號？先試試免費的 <button class="back" type="button" data-go="parent" style="padding:0">卡關診斷</button>。</p></div></div>`;
 window.scrollTo(0,0);app.onclick=e=>{if(e.target.id==='rlogin')SUSU.openLogin()};app.onchange=null}
function view(app){if(!(window.SUSU&&SUSU.acct()))return locked(app);const st=Object.assign({g:(window.HUB&&window.HUB.AG&&window.HUB.AG())||'g5',sem:window.semNow?semNow():'a',min:10,date:'',sel:null,done:{}},ld());
 if(!st.date){const d=today();d.setDate(d.getDate()+21);st.date=ymd(d)}
 const us=units(st.g,st.sem);if(!st.sel||st.sel.some(k=>k>=us.length))st.sel=us.map((_,k)=>k);
 const P=st.made?makePlan(st):null,pid=`${st.g}${st.sem}${st.date}${st.min}${st.sel.join('')}`,done=st.done[pid]||[];
 const left=Math.round((new Date(st.date+'T00:00:00')-today())/864e5);
 app.innerHTML=`<div class="col"><button class="back" type="button" data-go="">← 回教室</button><h2 style="margin-top:6px">📅 期末考複習計畫</h2>
 <div class="card noprint" style="margin-top:6px">
  <div class="step"><span class="num">1</span><b>孩子的年級</b></div><div class="chips">${Object.keys(GNM).map(g=>`<button class="chip" type="button" data-rg="${g}" aria-pressed="${g===st.g}">${GNM[g]}</button>`).join('')}</div>
  <div class="step" style="margin-top:14px"><span class="num">2</span><b>考哪個學期</b></div><div class="chips">${['a','b'].map(x=>`<button class="chip" type="button" data-rs="${x}" aria-pressed="${x===st.sem}">${SN[x]}</button>`).join('')}</div>
  <div class="step" style="margin-top:14px"><span class="num">3</span><b>考試日期</b></div><input type="date" id="rdate" value="${st.date}" min="${ymd(today())}" style="font:inherit;font-size:18px;padding:6px 10px;border:2px solid var(--line);border-radius:12px;background:#fff">
  <span class="small" style="margin-left:8px">${left>0?`還有 ${left} 天`:'請選今天以後的日期'}</span>
  <div class="step" style="margin-top:14px"><span class="num">4</span><b>每天可以花多少時間</b></div><div class="chips">${[10,20].map(m=>`<button class="chip" type="button" data-rm="${m}" aria-pressed="${m===st.min}">每天 ${m} 分鐘</button>`).join('')}</div>
  <div class="step" style="margin-top:14px"><span class="num">5</span><b>要考的單元</b></div><p class="small" style="margin:-4px 0 8px">還沒教到、不考的單元，點一下取消。</p>
  <div class="chips">${us.map((u,k)=>`<button class="chip" type="button" data-ru="${k}" aria-pressed="${st.sel.includes(k)}">${esc(u.name)}</button>`).join('')}</div>
  <div class="btns"><button class="btn" type="button" id="rmake" ${left>0&&st.sel.length?'':'disabled'}>${st.made?'重新排計畫':'排出複習計畫'}</button></div></div>
 ${P?`<div class="card" style="margin-top:16px"><h2 style="margin:0">${GNM[st.g]}${SN[st.sem]}・${P.list.length} 天複習</h2><p class="small" style="margin:4px 0 10px">每天做完就打勾，進度會存在這台裝置上。${done.length?`已完成 ${done.length} / ${P.list.length} 天。`:''}</p>
  ${P.list.map((d,i)=>`<div class="rday${done.includes(i)?' ok':''}"><label class="rchk"><input type="checkbox" data-rd="${i}" ${done.includes(i)?'checked':''}><span>第 ${i+1} 天<br><small>${d.date}</small></span></label><div class="rbody">${d.blk.map(b=>`<b>${esc(b.u)}</b><ul>${b.items.map(x=>`<li><button class="back" type="button" data-go="${x.go}" style="padding:0;text-align:left">${esc(x.t)}</button></li>`).join('')}</ul>`).join('')}</div></div>`).join('')}
  <div class="btns c noprint"><button class="btn s w" type="button" id="rprint">列印計畫表</button></div></div>
 <div class="cta noprint"><h2>考前一本搞定</h2><p>想要有系統地複習，《加點心》${GNM[st.g]}${SN[st.sem]}數學講義有每個單元的重點圖解和分級練習；國語考前作戰包、社會和自然複習包，也能一次把重點整理好。</p><div class="btns"><a class="btn" href="${SITE}#shop" target="_blank" rel="noopener">看看考前教材</a><a class="btn w" href="${SITE}#resources" target="_blank" rel="noopener">免費資源下載</a></div></div>`:''}
 </div>`;
 window.scrollTo(0,0);
 const save=()=>sv(st),re=()=>{save();view(app)};
 app.onclick=e=>{const t=e.target,q=s=>t.closest(s);let x;
  if(x=q('[data-rg]')){st.g=x.dataset.rg;st.sel=null;st.made=0;return re()}
  if(x=q('[data-rs]')){st.sem=x.dataset.rs;st.sel=null;st.made=0;return re()}
  if(x=q('[data-rm]')){st.min=+x.dataset.rm;return re()}
  if(x=q('[data-ru]')){const k=+x.dataset.ru;st.sel=st.sel.includes(k)?st.sel.filter(y=>y!==k):[...st.sel,k].sort((a,b)=>a-b);return re()}
  if(t.id==='rmake'){st.made=1;re();const c=app.querySelectorAll('.card')[1];if(c)c.scrollIntoView({behavior:'smooth'});return}
  if(t.id==='rprint'){printSheet(st,P);return}};
 app.onchange=e=>{const t=e.target;if(t.id==='rdate'){st.date=t.value;return re()}if(t.dataset.rd!=null){const i=+t.dataset.rd,d=st.done[pid]||[];st.done[pid]=t.checked?[...d,i]:d.filter(y=>y!==i);return re()}};
}
window.REVIEW=view;
})();
