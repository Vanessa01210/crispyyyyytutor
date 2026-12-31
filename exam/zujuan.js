/* 組卷系統：選範圍 → 自動配題 → 逐題調整 → 列印、線上寫、儲存、派卷
   每一題用「題型代號＋亂數種子」記錄，所以儲存和派卷只要一小段代碼，就能還原出一模一樣的考卷。 */
(function(){
const ZU=window.ZU,app=document.getElementById('app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CN=['一','二','三','四','五','六','七','八'],LV={1:'基礎',2:'進階',3:'挑戰'},rnd=n=>Math.floor(Math.random()*n);
const LVMIX={easy:[.6,.3,.1],std:[.4,.4,.2],hard:[.2,.4,.4]};
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---------- 題庫：用種子出題 ---------- */
function seeded(seed,f){const o=Math.random;let a=seed>>>0;Math.random=()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296};try{return f()}catch(e){return null}finally{Math.random=o}}
const plain=q=>String(q.q).replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<table[\s\S]*?<\/table>/g,'表').replace(/<[^>]+>/g,'');
const cjk=q=>(plain(q).match(/[\u4e00-\u9fff]/g)||[]).length,hasFig=q=>/<svg|<table|<img/.test(q.q);
const isCalc=q=>{if(/^看圖列式/.test(q.q))return true;const t=plain(q).replace(/^[^：:]{0,40}[：:]/,'').replace(/（[^）]{0,12}）$/,'');return!hasFig(q)&&(t.match(/[\u4e00-\u9fff]/g)||[]).length<=3&&/[×÷＋−+\-]/.test(t)};
/* 時間的算式（3 小時 20 分鐘 × 4）算計算題，不放進填充題；舊考卷存過的填充題照樣打得開 */
const isTm=q=>{const t=plain(q).replace(/週|日|小時|分鐘|分|秒/g,'');return!hasFig(q)&&/\d\s*(小時|分鐘|分|秒|日)/.test(plain(q))&&!/[\u4e00-\u9fff]/.test(t)&&/[×÷]/.test(t)};
const nb=q=>q.fields?q.fields.length:1;
const FIT={mc:q=>q.kind==='mc'&&!q._tf,fill:q=>q.kind!=='mc'&&nb(q)<=2&&cjk(q)<60&&!isCalc(q),calc:q=>q.kind!=='mc'&&nb(q)<=2&&(isCalc(q)||isTm(q)),app:q=>q.kind!=='mc'&&!isCalc(q)&&(cjk(q)>=18||hasFig(q)),tf:q=>!!q._tf};
/* 國小數學沿用數學教室的題庫，轉成同一種格式；一種題型可以放進哪些大題，出一次看看就知道 */
const ITEMS={};let qi=0,bi=0;const bc={},jc={},OFF=new Set(window.QBOFF||[]),TT={mc:'MC',app:'AP',sy:'SY',tf:'TF',fill:'FI',calc:'CA'},p3=n=>String(n).padStart(3,'0');
/* 代碼規則和題庫試算表一樣，兩邊可以互相對照 */
const RW=(id,f)=>f&&(()=>window.RWQ(id,f()));
function reg(){const QB=window.QB||[],BANK=window.BANK||[];
 /* 已停用題目的編號起點（bc0.js），讓其他題目的代碼不變 */
 if(window.BC0){Object.entries(window.BC0).forEach(([k,n])=>bc[k]=(bc[k]||0)+n);window.BC0=null}
 for(;qi<QB.length;qi++){const x=QB[qi],k=`JM-7${x.sem.toUpperCase()}-K-${x.u.replace('-','')}-${TT[x.t]}`;jc[k]=(jc[k]||0)+1;const id=`${k}-${p3(jc[k])}`;if(!OFF.has(id))ITEMS[id]={...x,id,secs:[x.t],f:RW(id,x.f)}}
 for(;bi<BANK.length;bi++){const b=BANK[bi],k=`MA-${b.g[1]}${b.sem.toUpperCase()}-0-${String(b.hu).padStart(2,'0')}-${TT[b.type]}${b.nb?'N':b.fixed?'H':''}`;bc[k]=(bc[k]||0)+1;const id=`${k}-${p3(bc[k])}`;if(!OFF.has(id))ITEMS[id]={id,s:'em',g:b.g,sem:b.sem,u:String(b.hu),lv:b.lv||1,fixed:b.fixed,sc:b.sc,part:b.part,f:b.fixed?b.f:RW(id,b.f),raw:b}}}
/* 試算表匯入的固定題目 */
const tx=t=>esc(t).replace(/\n/g,'<br>');
const figOf=n=>{const f=n&&window.FIGS&&window.FIGS[n];return f?`<span class="qfig">${f}</span>`:''};
function mk([id,u,t,lv,q,a,w,why,ln,subs,fig]){const r=mk0(id,u,t,lv,q,a,w,why,ln,subs),g=figOf(fig);if(r&&g){r.fig=fig;if(t==='rd')r.pic=g;else r.q+=g}return r}
function mk0(id,u,t,lv,q,a,w,why,ln,subs){const st=why?[tx(why)]:[],opt=(a,w)=>{const o=shuf([a,...w]);return{opts:o.map(tx),a:o.indexOf(a)}};
 if(t==='mc')return{q:tx(q),kind:'mc',...opt(a,w),steps:st};if(t==='tf')return{q:tx(q),kind:'mc',opts:['○','✗'],a:a==='○'?0:1,steps:st};
 if(t==='zy')return{q:tx(q).replace(/「[ㄅ-ㄩˊˇˋ˙]+」/g,m=>`<span class="nw">${m}</span>`),kind:'text',fields:[{l:'',acc:[a],u:''}],steps:st};if(t==='gz'){const[x,y]=a.split('→');return{q:tx(q),kind:'text',fields:[{l:'錯字',acc:[x],u:''},{l:'改成',acc:[y],u:''}],steps:st}}
 if(t==='cl'){const A=a.split('／'),W=shuf([...A,...w.flatMap(x=>x.split('／'))]);return{q:tx(q),kind:'cloze',words:W.map(tx),ans:A.map(x=>W.indexOf(x)),steps:st}}
 if(t==='sh')return{q:tx(q),kind:'hand',ref:tx(a),lines:ln,steps:st};
 if(t==='rd'){const[ti,...ps]=q.split('\n');return{q:'',kind:'read',title:tx(ti),ps:ps.map(tx),subs:(subs||[]).map(([q,a,w,why])=>({q:tx(q),...opt(a,w),why:tx(why)})),steps:[]}}return null}
/* 同一句話挖不同的空格，不能放在同一份考卷（會互相洩漏答案） */
const sgOf=x=>x[2]==='sh'&&/造一個句子/.test(x[4])?String(x[5]):x[2]==='mc'&&/寫成哪一個字/.test(x[4])?String(x[4]).split('　')[0].replace(/「[ㄅ-ㄩˊˇˋ˙]+」/,x[5]):x[2]==='zy'?String(x[4]).replace(/「([^」]*)」/g,(m,a)=>/[ㄅ-ㄩ]/.test(a)?x[5]:a):x[2]==='gz'?String(x[4]).split(String(x[5]).split('→')[0]).join(String(x[5]).split('→')[1]):'';
/* 國語選擇題的問法（部首、讀音、錯字……）和考的字：同一份考卷不要一直問同一種、考同一個字 */
const akOf=x=>{const q=String(x[4]);if(x[2]==='zy')return q.length<16&&!/[。，！？]/.test(q)?'zp':'zs';if(x[2]==='gz')return q.length<6?'gp':'';if(x[2]==='sh')return/^用「[^…」]{2,4}」造一個句子/.test(q)?'cj':'';if(x[2]!=='mc')return'';if(/哪一組.*讀音/.test(q))return'q';if(/句子.*錯字/.test(q))return's';if(/寫成哪一個字/.test(q))return'h';if(/第.聲/.test(q))return't';if(/注音裡有/.test(q))return'y';return/部首|同一部/.test(q)?'b':/筆畫|幾畫|幾筆/.test(q)?'n':/讀音|注音/.test(q)?'r':/錯字|寫錯|寫對|用字/.test(q)?'w':/意思最(接近|相近|像)|意思相[同反近]/.test(q)?'m':/標點|哪一個符號|符號/.test(q)?'p':/修辭|寫法|用了什麼/.test(q)?'f':''};
const chOf=x=>x[2]==='zy'?((/「([\u4e00-\u9fff])」/.exec(x[4])||[])[1]||x[5]):x[2]==='gz'?String(x[5]).split('→')[1]:'';
/* 同樣內容的題目（不同版本也算）只有一個內容碼，用來記這個月出過沒有 */
const hs=t=>{let h=0x811c9dc5;for(const c of t)h=Math.imul(h^c.codePointAt(0),0x01000193);return(h>>>0).toString(36)};
window.QBLOAD=(k,L)=>{nQ++;const S={CH:'ec',SO:'es',SC:'en'}[k.slice(0,2)],V={K:'康軒',H:'翰林',N:'南一'}[k[4]];L.forEach(x=>ITEMS[x[0]]={id:x[0],s:S,g:'g'+k[2],sem:k[3].toLowerCase(),ver:V,u:x[1],t:x[2],lv:x[3],secs:[x[2]],fig:x[10],sg:sgOf(x),ck:hs([x[2],x[4],x[5],...[...(x[6]||[])].sort()].join('|')),...(S==='ec'?{ak:akOf(x),ch:chOf(x),sgs:akOf(x)==='s'?[x[5],...x[6]].map(String):0}:{}),f:()=>mk(x)})};
/* 共用題：同一題可以給不同版本用，SH[科目年級學期版本][題目代碼]＝那個版本的單元 */
const SH={};window.QBSHARE=(k,M)=>{nQ++;const m=SH[k]={};Object.entries(M).forEach(([u,L])=>L.forEach(id=>m[id]=[u]))};
const keyO=o=>({ec:'CH',es:'SO',en:'SC'}[o.s]||'')+o.g[1]+o.sem.toUpperCase()+({康軒:'K',翰林:'H',南一:'N'}[o.ver]||'');
const EM={},emOf=o=>{const k=o.g+o.sem+o.ver;if(!EM[k]){const m=EM[k]={};((ZU.em.order||{})[k]||[]).forEach(([c,n,src])=>(src||[c]).forEach(r=>{r=String(r);const kk=r.includes(':')?r:o.g[1]+o.sem+':'+r;(m[kk]=m[kk]||[]).push(String(c))}))}return EM[k]};
/* 這一題在目前選的版本裡屬於哪個單元；沒有就是空的 */
const uIn=(x,o)=>x.s!==o.s?[]:x.s==='jm'?(x.g===o.g&&x.sem===o.sem?[x.u]:[]):x.s==='em'?['',...((ZU.em.part||{})[x.id]||x.part||'')].flatMap(p=>emOf(o)[x.g[1]+x.sem+':'+x.u+p]||[]):x.g===o.g&&x.sem===o.sem&&x.ver===o.ver?[x.u]:(SH[keyO(o)]||{})[x.id]||[];
/* 選到哪一科才載入哪一科的題庫 */
const VER=document.documentElement.dataset.v?'?v='+document.documentElement.dataset.v:'';const LOADED={};const low=o=>o.g==='g1'||o.g==='g2';
const oS=o=>({...o,sem:o.sem==='a'?'b':'a'});
const filesOf=o=>{const F=ZU.files[o.s],one=q=>(F&&F[q.g+q.sem+q.ver])||[],L=Array.isArray(F)?F:o.s==='ec'?[...new Set([...one(o),...one(oS(o))])]:one(o);return low(o)?['zy-1',...L]:o.s==='ec'&&o.g==='g3'?['zy-3',...L]:L};
const ready=o=>filesOf(o).every(f=>LOADED[f]);
async function need(o){for(const f of filesOf(o))if(!LOADED[f]){await js(f+'.js'+VER);LOADED[f]=1}reg()}
function secsOf(it){if(it.secs)return it.secs;if(it.raw.type==='tf')return it.secs=['tf'];const q=seeded(7,it.f)||seeded(99,it.f);if(!q)return it.secs=[];if(it.sc)return it.secs=['app'];return it.secs=['mc','fill','calc','app'].filter(s=>FIT[s](q)&&!(s!=='calc'&&isTm(q)))}
/* 注音：一、二年級全部標，三年級國語只標破音字。考讀音的題目，「」裡的字和選項不標，才不會洩漏答案 */
const VS=/[\u{E01E0}-\u{E01EF}]/gu;
function zyq(q,it){const full=low(it),M=full?window.ZY1:it.s==='ec'&&it.g==='g3'?window.ZY3:null;if(!M)return q;
 const hx=q.sec==='zy'&&(/「([\u4e00-\u9fff])」/.exec(q.q)||[])[1],hr=hx&&new RegExp(hx+'[\\u{E01E0}-\\u{E01EF}]?','gu');/* 考讀音的字在同一句又出現，也不標注音 */
 const one=r=>{const t=M[r],h=full?`<span class="zy">${t||r}</span>`:t?t.replace(/\ue000/g,'<span class="zy">').replace(/\ue001/g,'</span>'):r;return!hr||!h.includes(hx)?h:full?h.replace(hr,`</span>${hx}<span class="zy">`):h.replace(new RegExp('<span class="zy">'+hx+'[\\u{E01E0}-\\u{E01EF}]?</span>','gu'),hx)};
 const f=(h,keep)=>String(h).split(/(<svg[\s\S]*?<\/svg>|<[^>]+>)/).map((s,i)=>i%2?s:(keep?s.split(/(「[^」]*」)/):[s]).map((x,j)=>keep&&j%2?x:x.replace(/[\u4e00-\u9fff]+/g,one)).join('').replace(/\p{Extended_Pictographic}\uFE0F?/gu,m=>`<span class="emo">${m}</span>`)).join('');
 const ask=q.sec==='zy'||/注音|讀音|第.聲/.test(q.q),r={...q,q:f(q.q,ask)};
 if(q.opts)r.opts=ask?q.opts.map(x=>f(x,1).replace(/^(<span class="zy">)([^<]*)(<\/span>)$/,(m,a,b)=>b.replace(VS,''))):q.opts.map(x=>f(x));
 if(q.words)r.words=q.words.map(x=>f(x));if(q.steps)r.steps=q.steps.map(x=>f(x));if(q.ref)r.ref=f(q.ref);
 if(q.kind==='read'){r.title=f(q.title);r.ps=q.ps.map(x=>f(x));r.subs=q.subs.map(x=>({...x,q:f(x.q),opts:x.opts.map(y=>f(y)),why:f(x.why)}))}
 if(q.kind==='multi')r.fields=q.fields.map(x=>({...x,l:x.l==='答案'?x.l:f(x.l),u:f(x.u)}));return r}
function gen(id,seed,sec){const it=ITEMS[id];if(!it)return null;for(let i=0;i<60;i++){const sd=(seed+i*7919)>>>0,q=seeded(sd,it.f);if(q&&(it.s!=='em'||it.sc||FIT[sec](q)))return zyq({...q,id,seed:sd,sec,lv:it.lv,u:it.u,fixed:it.fixed},it)}return null}
const keyOf=q=>q.kind==='read'?q.title:plain(q)+(q.kind==='mc'&&!q._tf?[...q.opts].sort().join():'')+((/<svg[\s\S]*?<\/svg>/.exec(q.q)||[''])[0].length);
const cntOf=q=>q.kind==='read'?q.subs.length:1;/* 這一題占幾個題號 */
const numbers=()=>{let n=1;return P.qs.map(q=>{const a=n;n+=cntOf(q);return a})},qTotal=()=>P.qs.reduce((a,q)=>a+cntOf(q),0);
const noText=(q,n)=>q.kind==='read'?`${n}～${n+q.subs.length-1}`:String(n);
const parts=q=>q.kind==='cloze'?q.ans.length:q.kind==='read'?q.subs.length:1;

/* ---------- 狀態 ---------- */
let S={s:'ec',g:'g5',sem:'a',ver:'康軒',us:null,mix:'std',conf:{}},P=null,view='set',showAns=false,undo=null,msg='',work=null;
/* 一年級國語題數少一點、每題分數高一點 */
const ck=()=>S.s+(S.s==='ec'&&S.g==='g1'?'1':''),conf0=k=>k==='ec1'?ZU.ec1.map(([n,p])=>({n,p})):ZU.secs[k].map(x=>({n:x[4],p:x[5]}));
const conf=()=>S.conf[ck()]||(S.conf[ck()]=conf0(ck()));
const unitsOf=o=>{const D=ZU[o.s];if(!D)return[];const L=D.units[o.g+o.sem+(D.vers?o.ver:'')]||[];return o.s==='em'?(D.order[o.g+o.sem+o.ver]||[]).map(([u,n],i)=>[String(u),`${i+1}. ${n}`]):L};
/* 段考範圍：單元（課次）分成前後兩半；一年級上學期的國語是注音首冊和國字課文。只有一種範圍時不顯示 */
/* 國中一學期考三次：上學期各一章，下學期依課程計畫的評量週 */
const JR={a:[/^1/,/^2/,/^3/],b:[/^1|2-1/,/2-2|^3/,/^[456]/]};
const rngOf=o=>{if(o.s==='jm'){const L=unitsOf(o).map(u=>u[0]).filter(Boolean);return L.length?JR[o.sem].map((r,i)=>['第'+'一二三'[i]+'次段考',L.filter(u=>r.test(u))]):[]}const L=unitsOf(o).filter(u=>u[0]).map(u=>u[0]),nu=u=>parseInt(u),mx=Math.max(0,...L.map(nu)),h=o.s==='ec'&&o.g==='g1'&&o.sem==='a'?9:Math.ceil(mx/2),A=L.filter((u,i)=>o.s==='em'?i<Math.ceil(L.length/2):nu(u)<=h),B=L.filter(u=>!A.includes(u));return A.length&&B.length?[['第一次段考',A],['第二次段考',B]]:[]};
/* 預設帶入最近的段考：上學期 11 月起、下學期 5 月起是第二次 */
const defU=o=>{const R=rngOf(o),m=new Date().getMonth()+1;if(!R.length)return unitsOf(o).filter(u=>u[0]).map(u=>u[0]);if(R.length===3)return[...R[(o.sem==='a'?{11:1,12:2,1:2,2:2}:{4:1,5:1,6:2,7:2,8:2})[m]||0][1]];return[...R[(o.sem==='a'?[11,12,1]:[5,6,7]).includes(m)?1:0][1]]};
const same=(a,b)=>a.length===b.length&&b.every(x=>a.includes(x));
const stdV=o=>(ZU.std[o.s]||{})[o.g]||'';
/* 國語的閱讀、填空、句型和語文常識放在每半學期的「綜合練習」；只選幾課時也從同一半學期借來用 */
const usX=o=>{if(o.s!=='ec')return o.us;const U=unitsOf(o).map(u=>u[0]).filter(Boolean),C=U.filter(u=>/-9$/.test(u)),nu=u=>parseInt(u),r=new Set(o.us);let a=0;for(const c of C){if(U.some(u=>!/-9$/.test(u)&&nu(u)>a&&nu(u)<=nu(c)&&o.us.includes(u)&&!(o.g==='g1'&&o.sem==='a'&&nu(u)<10)))r.add(c);a=nu(c)}if(C.length&&o.us.some(u=>nu(u)>a))r.add(C[C.length-1]);return[...r]};
/* 國語的閱讀、填空、句型和語文常識，這個範圍用完了，再借同年級其他「綜合練習」的；bw 是借來的題目要往後排多少 */
let pc={},pn='',nQ=0;const BWS=['cl','rd','sh','mc'],nIt=()=>[nQ,qi,bi].join();
function poolB(o,sec){if(pn!==nIt()){pc={};pn=nIt()}const k=[o.s,o.g,o.sem,o.ver,sec,...o.us].join();if(pc[k])return pc[k];
 const us=new Set(usX(o)),b=o.s==='ec'&&BWS.includes(sec),o2=b?oS(o):null,h1=o.g==='g1'&&o.sem==='a'&&!o.us.some(u=>parseInt(u)>9),L=[],bw=new Map();
 for(const x of Object.values(ITEMS)){if(x.s!==o.s||!secsOf(x).includes(sec))continue;const u=uIn(x,o);if(u.some(v=>us.has(v)))L.push(x);
  else if(b&&u.some(v=>/-9$/.test(v))){L.push(x);bw.set(x,h1?14:8)}else if(b&&uIn(x,o2).some(v=>/-9$/.test(v))){L.push(x);bw.set(x,h1?20:11)}}
 return pc[k]={L,bw}}
const pool=(o,sec)=>poolB(o,sec).L;
/* 這個月已經出過（下載、線上寫、派卷）的題目，配題和換題都不會再出現 */
const usedM=()=>QUOTA[tier()]?usedNow():{},fresh=(o,sec,U=usedM())=>pool(o,sec).filter(x=>!(x.ck&&U[x.ck]));

/* ---------- 配題 ---------- */
/* 最近幾份考卷出過的題目排後面，連續出卷才不會一直重複；記在這台裝置，最多 600 題 */
let recL=null;const RECK='susu-zj-rec',rec=()=>{if(!recL){try{recL=JSON.parse(localStorage.getItem(RECK)||'[]')}catch(e){recL=[]}if(!Array.isArray(recL))recL=[]}return recL};
const recAdd=qs=>{recL=[...rec(),...qs.map(q=>q.id)].slice(-600);try{localStorage.setItem(RECK,JSON.stringify(recL))}catch(e){}};
/* old 是這一大題換掉過的題目：換題時先給沒看過的題型，全部看過才從最早換掉的開始重複 */
function draw(o,sec,lv,qs,not,old=[]){const U=usedM(),L=fresh(o,sec,U),bw=poolB(o,sec).bw;if(!L.length)return null;const used={},un={},fu={},kc={},chs=new Set(),nk=not?(ITEMS[not.id]||{}).ak:'',keys=new Set(qs.map(keyOf));qs.forEach(q=>{used[q.id]=(used[q.id]||0)+1;const I=ITEMS[q.id]||{};if(I.ak)kc[I.ak]=(kc[I.ak]||0)+1;if(I.ch)chs.add(I.ch);if(q.sec===sec){const u=uIn(ITEMS[q.id]||{},o)[0]||q.u;un[u]=(un[u]||0)+1}if(q.fig)fu[q.fig]=1});const nf=Object.keys(fu).length,sg=new Set(qs.flatMap(q=>{const I=ITEMS[q.id]||{};return[I.sg,...(I.sgs||[])]}).filter(Boolean));const gz=sec==='zy'?new Set(pool(o,'gz').map(x=>x.sg)):null;/* 留給改錯字用的句子，國字注音後選 */const past={},nu=not?uIn(ITEMS[not.id]||{},o)[0]:null;if(not)[...old,not].forEach((q,i)=>{past[q.id]=60+i;keys.add(keyOf(q))});
 /* 排序：難度接近 → 沒出過的題型 → 出得少的單元；社會、自然每卷大約放 4 題附圖題，同一張圖不重複 */
 const rc={};rec().forEach(id=>rc[id]=(rc[id]||0)+1);const rank=x=>(past[x.id]||0)+(bw.get(x)||0)+Math.min(rc[x.id]||0,6)*(not?2:6)+(not?(used[x.id]?30:0)-(uIn(x,o)[0]===nu?3:0):0)+Math.abs(x.lv-lv)*4+(used[x.id]||0)*6+(un[uIn(x,o)[0]]||0)*2+(x.fixed?1:0)+(gz&&gz.has(x.sg)?(gz.size<14?15:3):0)+(x.ak==='gp'&&(kc.gp||0)*3+2||0)+Math.random()+(x.ak&&x.ak!=='gp'?(x.ak[0]==='z'?(kc[x.ak]||0)*1.2:(kc[x.ak]||0)>1?14:(kc[x.ak]||0)*3+(x.ak===nk?2:0)):0)+(x.ch&&chs.has(x.ch)?12:0)+(x.fig?(fu[x.fig]?14:nf<4?-9:3):0);
 for(const x of L.map(x=>[rank(x),x]).sort((a,b)=>a[0]-b[0]).map(a=>a[1]))if((!x.sg||!sg.has(x.sg))&&!(x.sgs&&x.sgs.some(t=>sg.has(t))))for(let t=0;t<(x.ck?1:12);t++){const q=gen(x.id,rnd(2**31),sec);if(q&&!keys.has(keyOf(q))&&(x.ck||!U[qKey(q)]))return q}
 return null}
function build(o,cf){const qs=[],short=[],miss=[];let note='',D=0;
 /* 有些範圍（例如比例尺、圓周長）沒有純計算題，把計算題的題數和分數併到應用題，總分不變 */
 const N=ZU.secs[o.s].map(x=>x[0]),ci=N.indexOf('calc'),ai=N.indexOf('app');if(ci>=0&&cf[ci].n&&!pool(o,'calc').length){const n=cf[ci].n+cf[ai].n,t=cf[ci].n*cf[ci].p+cf[ai].n*cf[ai].p;if(t%n===0){cf=cf.map((c,i)=>i===ci?{...c,n:0}:i===ai?{n,p:t/n}:c);note='這個範圍沒有單純的計算題，已經換成應用題。'}}
 /* 注音首冊還沒有改錯字，改成多考幾題注音 */
 if(o.s==='ec'&&cf[1].n&&!pool(o,'gz').length){const t=cf[0].n*cf[0].p+cf[1].n*cf[1].p,n=[cf[0].n+cf[1].n,cf[0].n,20].find(n=>t%n===0);if(n){cf=cf.map((c,i)=>i===1?{...c,n:0}:i===0?{n,p:t/n}:c);note='注音首冊沒有改錯字，已經換成國字注音。'}}
 ZU.secs[o.s].forEach((sc,i)=>{const{n,p}=cf[i],m=LVMIX[o.mix];const lvs=[];for(let k=0;k<n;k++){const r=(k+.5)/n;lvs.push(r<m[0]?1:r<m[0]+m[1]?2:3)}
  let got=0;lvs.forEach(lv=>{const q=draw(o,sc[0],lv,qs);if(q){q.p=p;qs.push(q);got++}});if(got<n){miss.push(sc[1]);D+=(n-got)*p*sc[6];short.push(`${sc[1]}只有 ${got} ${sc[3]}`)}});
 /* 某個題型不夠，用同一份考卷裡其他題型補到一樣的分數 */
 if(D){const F=ZU.secs[o.s].map((x,i)=>({k:x[0],n:x[1],p:cf[i].p,on:cf[i].n>0&&x[6]===1&&x[0]!=='sh'&&!miss.includes(x[1])})).filter(f=>f.on&&f.p>0).sort((a,b)=>(b.k==='mc')-(a.k==='mc')||b.p-a.p),add=new Set();
  const can=(d,L)=>d===0||L.some((f,i)=>f.p<=d&&can(d-f.p,L.slice(i)));let L=F;
  while(D>0){const f=L.find(f=>f.p<=D&&can(D-f.p,L))||L.find(f=>f.p<=D);if(!f)break;const q=draw(o,f.k,2,qs);if(!q){L=L.filter(x=>x!==f);continue}q.p=f.p;qs.push(q);D-=f.p;add.add(f.n)}
  if(!D){short.length=0;note+=`這個範圍${Object.keys(usedM()).length?'還沒出過的':'的'}${miss.join('、')}不夠，不足的分數已經改用${[...add].join('、')}補滿。`}}
 sortQ(o.s,qs);recAdd(qs);return{qs,short,note}}
function sortQ(s,qs){const ord=ZU.secs[s].map(x=>x[0]);qs.forEach((q,i)=>q._i=i);qs.sort((a,b)=>ord.indexOf(a.sec)-ord.indexOf(b.sec)||a.lv-b.lv||a._i-b._i)}
const total=()=>P.qs.reduce((a,q)=>a+q.p*parts(q),0);
const gName=o=>(ZU[o.s].grades.find(g=>g[0]===o.g)||[,''])[1];
const sName=s=>ZU.subs.find(x=>x[0]===s)[1];
const autoTitle=o=>`${gName(o)}${ZU.sem[o.sem]}${ZU.subj[o.s]}練習卷`;
const autoRange=o=>{const L=unitsOf(o).filter(u=>u[0]&&o.us.includes(u[0])).map(u=>u[1]);return(ZU[o.s].vers?o.ver:stdV(o))+'　'+L.join('、')};

/* ---------- 每月題數：免費 300、點心會員 500、家教學生不限 ----------
   配題和換題都不算，第一次下載、線上寫或派卷時才算；同一題在同一個月只算一次。
   會員的紀錄放在帳號裡，跟著 susu.js 同步；沒登入的放在這台裝置。沒有載入 susu.js 的地方（試做版）不限制 */
const QUOTA={free:300,member:500},FREEK='susu-zj-free';
const acct=()=>window.SUSU?window.SUSU.acct():null;
const tier=()=>{if(!window.SUSU)return'none';const a=acct();if(!a)return'free';if(a.type==='member')return a.exp&&a.exp<Date.now()?'free':'member';return'tutor'};
const monthK=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Taipei'}).slice(0,7);
let usedMem={};
const usedAll=t=>{if(t==='member')return window.SUSU.get('zj',{})||{};try{return JSON.parse(localStorage.getItem(FREEK)||'null')||usedMem}catch(e){return usedMem}};
/* 免費用戶：ZQ 開啟後，登入 Google 的題數記在雲端 */
const zq=()=>tier()==='free'&&window.ZQ&&window.ZQ.on()?window.ZQ:null,gUser=()=>{const z=zq();return z&&z.user()?z:null};
const tried=()=>{try{return sumN(Object.assign({},...Object.values(JSON.parse(localStorage.getItem(FREEK)||'null')||usedMem)))>0}catch(e){return false}};
const needIn=()=>!!(zq()&&!gUser()&&tried());
const usedNow=()=>gUser()?gUser().used():usedAll(tier())[monthK()]||{},sumN=o=>Object.values(o).reduce((a,n)=>a+n,0);
const leftN=()=>{const t=tier();if(gUser())return gUser().left();return QUOTA[t]?Math.max(0,QUOTA[t]-sumN(usedNow())):Infinity};
/* 題庫題看內容，出程式的數學題看題目文字（數字不同才算不同題） */
const qKey=q=>(ITEMS[q.id]||{}).ck||hs(q.id+'|'+keyOf(q));
const newQs=()=>{const u=usedNow();return P.qs.filter(q=>!u[qKey(q)])},needN=()=>newQs().reduce((a,q)=>a+cntOf(q),0);
/* 夠用就記下來並回傳 true；不夠就說明還差多少 */
function charge(){const t=tier();if(!QUOTA[t])return true;const L=newQs(),n=needN(),left=leftN();if(!n)return true;
 if(needIn()){msg='第一份考卷不用登入。要繼續出題，請先用 Google 登入（免費），每個月可以出 300 題。';askIn=true;window.ZQ.prep().then(()=>render());return false}
 if(n>left){msg=left?`這份考卷要用 ${n} 題，這個月只剩 ${left} 題。可以刪掉幾題，或下個月 1 號再出。`:`這個月的 ${QUOTA[t]} 題已經用完了，下個月 1 號會重新計算。`;if(t==='free')msg+=`加入點心會員，每個月可以出 ${QUOTA.member} 題。`;window.SUSU_STAT&&window.SUSU_STAT.hit('b',`組卷題數不夠（${t==='free'?'免費':'會員'}）`);return false}
 const o={[monthK()]:{...usedNow()}},u=o[monthK()];L.forEach(q=>u[qKey(q)]=cntOf(q));/* 只留這個月的 */
 if(t==='member')window.SUSU.set('zj',o);else if(gUser())gUser().add(Object.fromEntries(L.map(q=>[qKey(q),cntOf(q)])));else{usedMem=o;try{localStorage.setItem(FREEK,JSON.stringify(o))}catch(e){}}return true}
let askIn=false,inBusy=false;
const IOS=/iPhone|iPad/.test(navigator.userAgent);
const gBox=()=>{const z=zq();if(!z)return'';if(z.user())return`<button type="button" class="tx" data-do="gout">登出 Google</button>`;
 if(INAPP)return`<span class="hint">這個瀏覽器不能用 Google 登入。請按右上角的選單，改用 ${IOS?'Safari':'Chrome'} 打開這一頁。</span>`;
 return`<button type="button" class="btn s" data-do="gin"${z.ready()&&!inBusy?'':' disabled'}>${inBusy?'登入中……':'用 Google 登入'}</button>`};
const gNote='登入只用來計算每月題數，換手機或電腦都會接著算。系統會留下你的 Google 名稱和 Email，不會公開。';
const quotaBox=()=>{const t=tier();if(t==='none')return'';const a=acct();if(t==='tutor')return`<p class="quo"><span><b>${esc(a.name||'家教學生')}</b>，家教學生出題不限題數。</span></p>`;
 if(zq()){const L=needIn(),u=gUser();return`<div class="quo"><span>${u?`已用 Google 登入。免費使用，每個月可以出 ${QUOTA.free} 題，這個月還有 <b class="n">${leftN()}</b> 題。`:L?`免費用戶每個月可以出 ${QUOTA.free} 題，請先用 Google 登入。`:`第一份考卷不用登入，直接試試看。之後用 Google 登入，每個月免費出 ${QUOTA.free} 題。`}</span><span class="qb">${gBox()}<button type="button" class="btn s w" data-do="login">我有會員代號</button><a href="../#member">加入點心會員，每個月 ${QUOTA.member} 題</a></span>${u||INAPP?'':`<span class="hint">${gNote}</span>`}</div>`}
 const left=leftN(),all=QUOTA[t];return`<div class="quo"><span>${t==='member'?`<b>${esc(a.name||'點心會員')}</b>，點心會員每個月可以出 ${all} 題`:`免費使用，每個月可以出 ${all} 題`}，這個月還有 <b class="n">${left}</b> 題。${t==='member'?'當月出過的題目不會再出現。':''}</span>${t==='free'?`<span class="qb"><button type="button" class="btn s" data-do="login">我有代號，登入</button><a href="../#member">加入點心會員，每個月 ${QUOTA.member} 題</a></span>`:''}</div>`};
const quotaLine=()=>{if(!QUOTA[tier()])return'';const n=needN();if(needIn()&&n)return`<div class="quo"><span>${askIn?'登入後就能繼續，這份考卷會留著。':`這份考卷有 ${n} 題，下載、線上寫或派卷前，請先用 Google 登入。`}</span><span class="qb">${gBox()}<button type="button" class="btn s w" data-do="login">我有會員代號</button></span><span class="hint">${gNote}</span></div>`;if(zq()&&!gUser()&&n)return'<p class="hint" data-nofrac>第一份考卷不用登入，可以直接下載、線上寫或派卷。</p>';return`<p class="hint" data-nofrac>${n?`這份考卷會用掉 ${n} 題，這個月還有 ${leftN()} 題。按下載、線上寫或派卷時才會扣，在那之前換題都不扣。`:`這份考卷已經算過了，再下載不會重複扣。這個月還有 ${leftN()} 題。`}</p>`};

/* ---------- 儲存、代碼 ---------- */
const KEY='susu-zujuan-v1';const store=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){return[]}},put=a=>{try{localStorage.setItem(KEY,JSON.stringify(a));return true}catch(e){return false}};
const pack=()=>({v:1,o:[P.o.s,P.o.g,P.o.sem,P.o.ver,P.o.us.join('|'),P.o.mix],t:P.title,r:P.range,m:P.mins,sp:P.space?1:0,vt:P.vert?1:0,q:P.qs.map(q=>[q.sec,q.id,q.seed,q.p])});
const unpack=d=>{const[s,g,sem,ver,us,mix]=d.o;if(!ZU.secs[s])throw 0;const qs=d.q.map(([sec,id,seed,p])=>{const q=gen(id,seed,sec);if(!q)return null;q.p=Math.max(0,+p||0);return q}).filter(Boolean);if(!qs.length)throw 0;return{o:{s,g,sem,ver,us:us.split('|'),mix:LVMIX[mix]?mix:'std'},title:String(d.t),range:String(d.r),mins:+d.m||40,space:!!d.sp,vert:s==='ec'&&d.vt!==0,qs,lost:d.q.length-qs.length}};
const enc=o=>{const b=new TextEncoder().encode(JSON.stringify(o));let s='';b.forEach(x=>s+=String.fromCharCode(x));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const dec=s=>JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.trim().replace(/^.*#p=/,'').replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))));

/* ---------- 題目呈現 ---------- */
const blankN=q=>(String(q.q).match(/＿＿/g)||[]).length;
const inl=q=>q.kind==='num'&&blankN(q)===q.fields.length;
const mark=(s,i)=>`(${(s==='jm'?'ABCD':'1234')[i]})`;
/* 選項排成幾欄：w 是一行放得下幾個字；分數上下排，寬度只算一半 */
const olen=x=>String(x).replace(VS,'').replace(/<span class="sys">[\s\S]*?<i>([\s\S]*?)<\/i><i>([\s\S]*?)<\/i><\/span><\/span>/g,(m,a,b)=>'字'+(a.length>b.length?a:b)).replace(/<span class="fs">[\s\S]*?<\/span>/g,'00').replace(/<[^>]+>/g,'').replace(/[\x20-\x7e]{2}/g,'字').length;
const optCls=(o,w=34)=>{if(o.some(x=>/<table/.test(x)))return'c1';if(o.some(x=>/<svg/.test(x)))return'c2';if(low(P.o))w/=1.5;const n=Math.max(...o.map(olen))+2.9;return n*4<=w?'c4':n*2<=w?'c2':'c1'};
const fmt=x=>{const v=+(+x).toFixed(10);return v<0?'－'+Math.abs(v):String(v)};
const fl=f=>f.l==='答案'?'':f.l;
const fracT=q=>{const A=q.ans,t=A.w*A.d+A.n,F=window.MU.F;if(q.form==='improper'||/化成假分數|用假分數/.test(q.q))return F(t,A.d);const w=Math.floor(t/A.d),r=t%A.d;return r?F(r,A.d,w):String(w)};
const ansText=(q,s,n=1)=>q.kind==='mc'?(q._tf||q.sec==='tf'?q.opts[q.a]:`${mark(s,q.a)} ${q.opts[q.a]}`):q.kind==='frac'?fracT(q)
 :q.kind==='text'?q.fields.map(f=>(f.l?f.l+'：':'')+f.acc[0]).join('　'):q.kind==='cloze'?q.ans.map((a,i)=>`(${i+1}) ${'ABCDEFGH'[a]}　${q.words[a]}`).join('　'):q.kind==='read'?q.subs.map((x,i)=>`${n+i}. ${mark(s,x.a)}`).join('　'):q.kind==='hand'?`參考答案：${q.ref}`
 :q.fields.map(f=>`${fl(f)}${fl(f)&&!/＝$/.test(f.l)?' ':''}${f.h||fmt(f.ans)}${f.u||''}`).join('、');
/* mode：edit 編輯畫面、print 列印、do 線上寫 */
function body(q,s,mode,k,n=1){const doing=mode==='do',pw=mode==='print'?(P.paper==='B4'?31:15.5):34;
 const box=(i,w)=>doing?`<input class="bx" id="f${k}-${i}" data-f="${i}" aria-label="第 ${i+1} 格" autocomplete="off" style="width:${w||6}em">`:`<span class="ln" style="min-width:${w||6}em"></span>`;
 const opts=(o,sub)=>doing?`<div class="op">${o.map((x,i)=>`<button type="button" data-op="${i}"${sub!=null?` data-sub="${sub}"`:''} aria-pressed="false">${mark(s,i)} ${x}</button>`).join('')}</div>`:`<div class="os ${optCls(o,pw)}">${o.map((x,i)=>`<span>${mark(s,i)} ${x}</span>`).join('')}</div>`;
 if(q.kind==='mc'){if(q.opts.length===2)return`<div class="qq">${q.q}</div>${doing?`<div class="op two">${q.opts.map((x,i)=>`<button type="button" data-op="${i}" aria-pressed="false">${x}</button>`).join('')}</div>`:''}`;return`<div class="qq">${q.q}</div>${opts(q.opts)}`}
 if(q.kind==='cloze'){let t=q.q.replace(/（(\d)）/g,(m,n)=>doing?`<select data-f="${n-1}" aria-label="第 ${n} 格"><option value="">（${n}）</option>${q.words.map((w,i)=>`<option value="${i}">${'ABCDEFGH'[i]} ${w}</option>`).join('')}</select>`:`<span class="nw">（ <small>${n}</small>　　 ）</span>`);return`<div class="wb">${q.words.map((w,i)=>`<span>${'ABCDEFGH'[i]} ${w}</span>`).join('')}</div><div class="qq">${t}</div>`}
 if(q.kind==='read')return`<div class="rd"><b>${q.title}</b>${q.ps.map(p=>`<p>${p}</p>`).join('')}${q.pic||''}</div>${q.subs.map((x,i)=>`<div class="sb" data-s="${i}"><div class="qq">${doing?'':'（　　）'}${n+i}. ${x.q}</div>${opts(x.opts,i)}</div>`).join('')}`;
 if(q.kind==='hand')return`<div class="qq">${q.q}</div>${doing?'<p class="hint">這一題寫在紙上，交給老師批改。</p>':mode==='print'?'<div class="wl"></div>'.repeat(q.lines):''}`;
 if(q.kind==='text'){const g=q.fields.length>1;return`<div class="qq">${doing||g||/「　+」/.test(q.q)?'':'（　　　）'}${doing?q.q:q.q.replace(/「　+」/,'「　　　　」')}${mode==='print'&&g?'<span class="nw">（　　）→（　　）</span>':''}</div>${doing?`<div class="an">${q.fields.map((f,i)=>`<label>${f.l}${box(i,5)}</label>`).join('')}</div>`:g&&mode!=='print'?`<div class="an">（　　）→（　　）</div>`:''}`}
 if(inl(q)){let i=0;return`<div class="qq">${q.q.replace(/＿＿/g,()=>box(i++,4))}</div>`}
 const an=q.kind==='frac'?(doing?`<span class="fr-in">${['整數','分子','分母'].map((n,i)=>`<label>${n}${box(i,3)}</label>`).join('')}</span>`:'<span class="ln" style="min-width:7em"></span>'):q.fields.map((f,i)=>`<label class="nw">${fl(f)}${box(i,5)}${f.u||''}</label>`).join('　');
 const work=mode==='print'&&P.space&&(q.sec==='calc'||q.sec==='app')?`<div class="wk" style="height:${q.sec==='calc'?88:nb(q)>2?120:84}px"></div>`:'';
 if(mode==='print'&&!P.space&&(q.sec==='calc'||q.sec==='app'))return`<div class="qq">${q.q}</div>`;
 const tip=doing&&q.fields?q.fields.some(f=>f.acc)?'<p class="hint" data-nofrac>寫成 x&gt;3 這種形式，大於等於可以寫 &gt;=，小於等於可以寫 &lt;=。分數寫成 3/4。</p>':q.fields.some(f=>f.fr)?'<p class="hint" data-nofrac>分數寫成 3/4，負的寫成 -3/4，要約到最簡。</p>':'':'';
 return`<div class="qq">${q.q}</div>${work}<div class="an">${doing?'':'答：'}${an}</div>${tip}`}
const steps=(q,n=1)=>(q.kind==='read'?q.subs.map((x,i)=>`${n+i}. ${x.why}`):q.steps||[]).filter(Boolean);

/* ---------- 畫面一：設定 ---------- */
const chip=(k,v,on,t,off)=>`<button type="button" class="chip" data-${k}="${v}" aria-pressed="${!!on}"${off?' disabled':''}>${t}${off?'<small>準備中</small>':''}</button>`;
function setView(){const D=ZU[S.s],U=unitsOf(S),ok=U.filter(u=>u[0]).map(u=>u[0]);if(!S.us)S.us=defU(S);const RG=rngOf(S);const cf=conf(),SC=ZU.secs[S.s],FX=!['em','jm'].includes(S.s);
 const has=(g,sem,v)=>Object.keys(D.units).some(k=>k.startsWith(g+(sem||''))&&(!v||k.endsWith(v)));
 const tot=SC.reduce((a,x,i)=>a+cf[i].n*cf[i].p*x[6],0),UM=usedM(),usedAny=Object.keys(UM).length>0,cnt=x=>S.us.length?fresh(S,x,UM).length:0;const sv=store();
 app.innerHTML=`<div class="col"><h1>組一份考卷</h1><p class="lead">選好範圍，先自動配一份，再把不喜歡的題目換掉。</p>${quotaBox()}
 <section class="card"><h2><i>1</i>考什麼</h2>
  <h3>科目</h3><div class="chips">${ZU.subs.map(([k,n])=>chip('s',k,S.s===k,n,ZU.soon.includes(k))).join('')}</div>
  <h3>年級</h3><div class="chips">${D.grades.map(([k,n])=>chip('g',k,S.g===k,n,!has(k))).join('')}</div>
  <h3>學期${D.vers?'和版本':''}</h3><div class="chips">${Object.entries(ZU.sem).map(([k,n])=>chip('sem',k,S.sem===k,n,!has(S.g,k))).join('')}${D.vers?'<span class="gap"></span>'+D.vers.map(v=>chip('ver',v,S.ver===v,v,!has(S.g,S.sem,v))).join(''):''}</div>${stdV(S)?`<p class="hint">${D.vers?`現在選的是${S.ver}版，請對照孩子學校用的課本版本。`:`單元依照${stdV(S)}版課本的順序排列。`}</p>`:''}
  <h3>${S.s==='ec'?'課次':'單元'}${ok.length>1?'<button type="button" class="tx" data-do="all">全選／全不選</button>':''}</h3>${RG.length?`<div class="chips rg">${RG.map(([n,u],i)=>chip('rg',i,same(S.us,u),n)).join('')}<span class="hint">也可以在下面自己勾選</span></div>`:''}<div class="chips">${U.map(([k,n])=>chip('u',k||n,k&&S.us.includes(k),n,!k)).join('')}</div>${S.us.length&&usX(S).length>S.us.length?'<p class="hint">閱讀測驗、語詞填空和句型，會從同一次段考範圍的「綜合練習」一起出題。</p>':''}
 </section>
 <section class="card"><h2><i>2</i>怎麼配題</h2>
  <h3>難度</h3><div class="chips">${[['easy','偏簡單'],['std','標準'],['hard','偏難']].map(([k,n])=>chip('mix',k,S.mix===k,n)).join('')}</div><p class="hint" data-nofrac>基礎 ${LVMIX[S.mix][0]*100}%、進階 ${LVMIX[S.mix][1]*100}%、挑戰 ${LVMIX[S.mix][2]*100}%</p>
  <h3>題型、題數和配分</h3><div class="tbl"><div class="tr th"><span>題型</span><span>數量</span><span>每${FX?'題（格）':'題'}幾分</span><span>小計</span></div>${SC.map((x,i)=>`<div class="tr"><span>${x[1]}<small>${S.us.length?`${FX?(usedAny?"沒出過的 ":"題庫 ")+cnt(x[0])+" "+x[3]:cnt(x[0])+" 種題型"}`:''}</small></span>${step('n',i,cf[i].n,x[3],x[1]+'數量')}${step('p',i,cf[i].p,'分',x[1]+'配分')}<b>${cf[i].n*cf[i].p*x[6]}</b></div>`).join('')}<div class="tr tt"><span>總分</span><span></span><span></span><b class="${tot===100?'':'no'}">${tot}</b></div></div>
  ${FX?'<p class="hint">填空每組 5 格，閱讀和探究題組每篇 4 題，配分是每格、每題的分數。</p>':''}${tot===100?'':`<p class="hint warn">現在總分是 ${tot} 分，不是 100 分。可以照樣出卷，之後再逐題改配分。<button type="button" class="tx" data-do="reset">恢復預設配分</button></p>`}
 </section>
 <div class="go"><button type="button" class="btn big" data-do="build">自動配一份考卷</button><p class="hint warn" role="status">${msg}</p></div>
 <section class="card"><h2>存過的考卷</h2>${sv.length?`<ul class="sv">${sv.map((x,i)=>`<li><button type="button" class="tx" data-open="${i}">${esc(x.d.t)}</button><small data-nofrac>${esc(x.at)}，${x.d.q.length} 題</small><button type="button" class="ic" data-del="${i}" aria-label="刪除 ${esc(x.d.t)}">✕</button></li>`).join('')}</ul>`:'<p class="hint">還沒有存過考卷。配好之後按「存起來」，下次可以從這裡打開。</p>'}
  <h3><label for="code">用考卷代碼打開</label></h3><div class="row"><input id="code" placeholder="貼上考卷代碼" autocomplete="off"><button type="button" class="btn s w" data-do="code">線上寫這一份</button></div></section></div>`}
const step=(k,i,v,u,lb)=>`<span class="st"><button type="button" data-st="${k},${i},-1" aria-label="${lb}減少">−</button><b>${v}</b><button type="button" data-st="${k},${i},1" aria-label="${lb}增加">＋</button><small>${u}</small></span>`;

/* ---------- 畫面二：編輯考卷 ---------- */
function paperView(){const SC=ZU.secs[P.o.s],T=total(),NO=numbers();let si=0;
 app.innerHTML=`<div class="bar"><div class="col"><button type="button" class="tx" data-do="back">← 重新設定</button><p class="sum" data-nofrac><b class="${T===100?'':'no'}">${T}</b> 分<span>${qTotal()} 題</span></p><div class="bs"><button type="button" class="btn s" data-pdf="q">下載考卷</button><button type="button" class="btn s g" data-pdf="a">下載答案卷</button><button type="button" class="btn s w" data-do="do">線上寫</button><button type="button" class="btn s w" data-do="save">存起來</button><button type="button" class="btn s w" data-do="send">派卷</button></div><p class="hint" id="say" role="status">${msg}</p></div></div><div class="col">${quotaLine()}</div>
 <div class="col"><div class="opt">${P.o.s==='ec'?`<fieldset><legend>文字</legend>${chip('vert','1',P.vert,'直式')}${chip('vert','',!P.vert,'橫式')}</fieldset>`:''}<fieldset><legend>紙張</legend>${(P.vert?[['A4','A4 橫放'],['B4','B4 橫放']]:[['A4','A4 雙欄'],['B4','B4 雙欄']]).map(([k,n])=>chip('paper',k,P.paper===k,n)).join('')}</fieldset><button type="button" class="chip" data-do="space" aria-pressed="${!!P.space}">留計算空間</button><button type="button" class="chip" data-do="ans" aria-pressed="${showAns}">顯示答案</button></div>${P.vert?'<p class="hint">畫面上用橫的比較好改題目，下載的考卷會是直式，由右往左讀。</p>':''}
 <div class="sheet${low(P.o)?' k12':''}"><div class="hd"><label>考卷抬頭<input id="title" value="${esc(P.title)}" maxlength="40"></label><div class="two"><label>考試範圍<input id="range" value="${esc(P.range)}" maxlength="80"></label><label>作答時間（分鐘）<input id="mins" type="number" min="5" max="120" value="${P.mins}"></label></div></div>
 ${SC.map(x=>{const L=P.qs.map((q,i)=>[q,i]).filter(([q])=>q.sec===x[0]);const canAdd=pool(P.o,x[0]).length;if(!L.length&&!canAdd)return'';const sum=L.reduce((a,[q])=>a+q.p*parts(q),0);const h=L.length?`${CN[si++]}、${x[1]}`:x[1];
  return`<section class="sec"><h2>${h}<small>${L.length?`共 ${sum} 分`:'還沒有題目'}</small></h2>${L.map(([q,i],n)=>`<article class="q" data-i="${i}"><div class="tl"><span class="no">${noText(q,NO[i])}</span><span class="lv l${q.lv}">${LV[q.lv]}</span><span class="cd" data-nofrac>${q.id}</span>${q.fixed?'<span class="lv fx">講義原題</span>':''}${q.fig?'<span class="lv fx">附圖</span>':''}<label class="pt">${parts(q)>1?'每格':''}<input type="number" min="0" max="50" id="p${i}" data-p="${i}" value="${q.p}" aria-label="第 ${NO[i]} 題配分">分</label><span class="tb"><button type="button" class="sw" data-sw="${i}">換一題</button><button type="button" class="ic" data-mv="${i},-1" aria-label="往上移"${n?'':' disabled'}>↑</button><button type="button" class="ic" data-mv="${i},1" aria-label="往下移"${n<L.length-1?'':' disabled'}>↓</button><button type="button" class="ic" data-rm="${i}" aria-label="刪除這一題">✕</button></span></div><div class="bd">${body(q,P.o.s,'edit',i,NO[i])}</div>${showAns?`<div class="key"><b>${ansText(q,P.o.s,NO[i])}</b>${steps(q).length?`<ul>${steps(q,NO[i]).map(t=>`<li>${t}</li>`).join('')}</ul>`:''}</div>`:''}</article>`).join('')}<button type="button" class="add" data-add="${x[0]}">＋ 加一${x[3]}${x[1]}</button></section>`}).join('')}</div></div>
 ${undo?`<div class="toast" role="status">已刪除 1 題<button type="button" data-do="undo">復原</button></div>`:''}`}

/* ---------- 畫面三：線上寫 ---------- */
const norm=t=>String(t).trim().replace(/[\s　]/g,'').replace(/[−－–—]/g,'-').replace(/[０-９．]/g,c=>String.fromCharCode(c.charCodeAt(0)-65248)).replace(/^＋|^\+/,'').replace(/['´]/g,'ˊ').replace(/`/g,'ˋ');
function doView(){const SC=ZU.secs[P.o.s];const NO=numbers();let si=0,k=0;app.innerHTML=`<div class="col do"><button type="button" class="tx" data-do="undo-do">${P.edit?'← 回到編輯':'← 回到首頁'}</button><div class="sheet${low(P.o)?' k12':''}"><h1 class="c">${esc(P.title)}</h1><p class="hint c" data-nofrac>${esc(P.range)}　作答時間 ${P.mins} 分鐘　滿分 ${total()} 分</p>
 ${SC.map(x=>{const L=P.qs.map((q,i)=>[q,i]).filter(([q])=>q.sec===x[0]);if(!L.length)return'';return`<section class="sec"><h2>${CN[si++]}、${x[1]}<small>${x[2]}</small></h2>${L.map(([q,i],n)=>`<article class="q" data-i="${i}"><div class="tl"><span class="no">${noText(q,NO[i])}</span><span class="pt" data-nofrac>${parts(q)>1?`每格 ${q.p} 分`:`${q.p} 分`}</span></div><div class="bd">${body(q,P.o.s,'do',k++,NO[i])}</div><div class="rs"></div></article>`).join('')}</section>`}).join('')}
 <div class="go"><button type="button" class="btn big" data-do="submit">交卷</button><p class="hint warn" id="say" role="status"></p></div><div id="res"></div></div></div>`}
/* 國中數學的答案：不等式（x>3 或 3<x 都可以）、分數（3/4、-3/4、1 1/4，要約到最簡） */
const nrm2=t=>norm(t).replace(/＞/g,'>').replace(/＜/g,'<').replace(/≧|≥|>=/g,'≥').replace(/≦|≤|<=/g,'≤').replace(/／/g,'/').toLowerCase().replace(/ｘ/g,'x');
const frIn=x=>{const s=String(x).trim().replace(/／/g,'/').replace(/[−－–—]/g,'-').replace(/又/,' ');const m=/^(-?)\s*(?:(\d+)\s+)?(\d+)\s*\/\s*(\d+)$/.exec(s);if(!m)return norm(x);const n=+m[3],d=+m[4];if(!d||window.MU.gcd(n,d)!==1)return'x';return String((m[1]?-1:1)*((+m[2]||0)+n/d))};
function judge(q,el){const v=[...el.querySelectorAll('[data-f]')].map(x=>x.value);
 if(q.kind==='hand')return null;
 if(q.kind==='mc'){const b=el.querySelector('[data-op][aria-pressed=true]');return[!!b&&+b.dataset.op===q.a]}
 if(q.kind==='cloze')return q.ans.map((a,i)=>v[i]!==''&&+v[i]===a);
 if(q.kind==='read')return q.subs.map((x,i)=>{const b=el.querySelector(`[data-sub="${i}"][aria-pressed=true]`);return!!b&&+b.dataset.op===x.a});
 if(q.kind==='text')return[q.fields.every((f,i)=>f.acc.map(norm).includes(norm(v[i])))];
 if(q.kind==='frac'){const[w,n,d]=v.map(x=>parseInt(norm(x)||'0',10)),A=q.ans,imp=q.form==='improper'||/化成假分數|用假分數/.test(q.q);if(!d&&!n)return[A.w*A.d+A.n===w*A.d&&!!norm(v[0])];return[d>0&&(w*d+n)*A.d===(A.w*A.d+A.n)*d&&!(q.form==='mixed'&&(n>=d||!w))&&!(imp&&w)&&(q.nosimp||window.MU.gcd(n,d)===1||!n)]}
 return[q.fields.every((f,i)=>{if(f.acc)return f.acc.map(nrm2).includes(nrm2(v[i]));const t=frIn(v[i]);return t!==''&&!isNaN(+t)&&Math.abs(+t-f.ans)<1e-6*Math.max(1,Math.abs(f.ans))})]}
const blankCount=()=>[...app.querySelectorAll('.q')].filter(el=>{const q=P.qs[+el.dataset.i];if(q.kind==='hand')return false;if(q.kind==='mc')return!el.querySelector('[aria-pressed=true]');if(q.kind==='read')return el.querySelectorAll('[aria-pressed=true]').length<q.subs.length;const f=[...el.querySelectorAll('[data-f]')];return q.kind==='frac'?f.every(x=>!x.value.trim()):f.some(x=>!x.value.trim())}).length;
function submit(){const say=document.getElementById('say'),b=blankCount();if(b&&!work.warn){work.warn=true;say.textContent=`還有 ${b} 題沒寫完。確定要交卷，就再按一次「交卷」。`;return}
 const NO=numbers(),R={};let got=0,max=0,hand=0,wrong=[];app.querySelectorAll('.q').forEach(el=>{const q=P.qs[+el.dataset.i],r=judge(q,el),box=el.querySelector('.rs'),no=el.querySelector('.no').textContent;el.querySelectorAll('input,select,.op button').forEach(x=>x.disabled=true);
  if(!r){hand+=q.p;box.innerHTML=`<div class="key"><b>${ansText(q,P.o.s)}</b></div>`;return}
  const c=r.filter(Boolean).length,ok=c===r.length;got+=c*q.p;max+=r.length*q.p;const o=R[q.sec]||(R[q.sec]=[0,0]);o[0]+=c*q.p;o[1]+=r.length*q.p;if(!ok)wrong.push(`第 ${no} 題`);
  el.classList.add(ok?'ok':'ng');box.innerHTML=ok?`<p class="good">答對了，得 ${c*q.p} 分</p>`:`<div class="key"><b>${c?`答對 ${c} 格。`:''}正確答案：${ansText(q,P.o.s,NO[+el.dataset.i])}</b><ul>${steps(q,NO[+el.dataset.i]).map(t=>`<li>${t}</li>`).join('')}</ul></div>`});
 app.querySelector('[data-do=submit]').disabled=true;say.textContent='';work.txt=`${P.title}\n得分：${got} 分（自動批改的部分滿分 ${max} 分${hand?`，另外 ${hand} 分的手寫題要請老師批改`:''}）\n${Object.entries(R).map(([k,v])=>`${ZU.secs[P.o.s].find(x=>x[0]===k)[1]}：${v[0]} 分，滿分 ${v[1]} 分`).join('\n')}${wrong.length?`\n要訂正：${wrong.join('、')}`:'\n全部答對！'}`;
 document.getElementById('res').innerHTML=`<div class="card" data-nofrac><p class="score">${got}<small>分，滿分 ${max} 分</small></p>${hand?`<p class="hint c">另外 ${hand} 分是手寫題，請老師批改。</p>`:''}<div class="bars">${Object.entries(R).map(([k,v])=>`<div><span>${ZU.secs[P.o.s].find(x=>x[0]===k)[1]}</span><i><u style="width:${v[1]?v[0]/v[1]*100:0}%"></u></i><b>${v[0]} 分</b></div>`).join('')}</div><div class="bs c"><button type="button" class="btn s" data-do="copyres">複製成績給老師</button></div><p class="hint c" id="say2" role="status"></p></div>`;document.getElementById('res').scrollIntoView({behavior:'smooth',block:'center'})}

/* ---------- 下載 PDF：A4 直式或 B4 雙欄 ---------- */
/* 同一個檔案同時要兩次時，都等到真的載入完才算好（以前第二次會直接當成好了，網路慢時會顯示題目不夠） */
const JSP={},js=src=>JSP[src]=JSP[src]||new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{s.remove();delete JSP[src];no()};document.head.appendChild(s)});
/* 考卷編號：同一份考卷永遠一樣，換題以後會變 */
const paperNo=()=>{let h=0x811c9dc5,k=0x1b873593;for(const c of JSON.stringify([P.o,P.qs.map(q=>[q.id,q.seed])])){h=Math.imul(h^c.charCodeAt(0),0x01000193);k=Math.imul(k^c.charCodeAt(0),0x5bd1e995)}const A='23456789ABCDEFGHJKLMNPQRSTUVWXYZ';let s='';for(let i=0;i<7;i++){s+=A[(i<4?h>>>(i*5):k>>>((i-4)*5))&31]}return s};
function layout(kind){const vt=!!P.vert,b4=P.paper==='B4',key=kind==='a',root=document.getElementById('print');root.innerHTML='';const W=b4?1376:vt?1123:794,H=b4?971:vt?794:1123,pages=[],s=P.o.s,SC=ZU.secs[s],NO=numbers(),code=paperNo(),D=new Date(),pw=vt?(b4?18:13.5):b4?31:15.5;
 const day=`${D.getFullYear()}/${D.getMonth()+1}/${D.getDate()}`,book=`${D.getFullYear()} 家教　${sName(s)}　補充教材`;
 const A=window.ART;
 const panel=()=>`<div class="pn"><div class="tc"><img src="teacher.png" alt=""></div><div class="ti"><b class="hw">${esc(P.title)}${key?'　解答':''}</b><div class="nf"><span class="nm hw">姓名<u></u></span><span class="mt">共 ${qTotal()} 題，滿分 ${total()} 分，${P.mins} 分鐘<br>${day}</span></div><p>${esc(P.range)}</p></div><div class="sc">${A.cloud}<span class="hw">得分</span></div></div>`;
 const vpanel=()=>`<div class="pn"><div class="vi v"><b class="hw">${esc(P.title)}${key?'　解答':''}</b><div class="nm hw">姓名<u></u></div><div class="mt">共 ${qTotal()} 題，滿分 ${total()} 分，${P.mins} 分鐘</div><p>${esc(P.range)}</p></div><div class="sc">${A.cloud}<span class="hw">得分</span></div><div class="tc"><img src="teacher.png" alt=""></div></div>`;
 let pg,col;const page=()=>{const n=pages.length+1,odd=n%2;pg=document.createElement('div');pg.className='pg'+(vt?' vt':'')+(b4?' b4':'')+(low(P.o)?' k12':P.o.s==='ec'&&P.o.g==='g3'?' kz':'');pg.style.cssText=`width:${W}px;height:${H}px`;
  pg.innerHTML=`<div class="rh"><span>${A.bud(n-1)}<span class="hw">酥酥老師組卷系統</span></span><span>${n===1?'版權所有・翻印必究':book}${A.bud(n)}</span></div>${vt?`<div class="vb">${n===1?vpanel():''}<div class="cs"><div class="cl v"></div><div class="cl v"></div></div></div>`:`${n===1?panel():''}<div class="cs"><div class="cl"></div><div class="cl"></div></div>`}<div class="ft"><span>編號 ${code}</span><span class="lg hw">${A.sprig(0)}酥酥老師家教${A.sprig(1)}</span><span class="pno">${A.flower(n-1,34)}<s>${n}</s></span></div>`;
  root.appendChild(pg);if(vt)vfix(pg,W);const pn=pg.querySelector('.pn');if(pn)pn.insertAdjacentHTML('afterbegin',A.frame(pn.offsetWidth,pn.offsetHeight,key?'#f3f8ec':'#fff8ee'));const cs=pg.querySelector('.cs');if(!vt)cs.style.height=(pg.querySelector('.ft').offsetTop-cs.offsetTop-10)+'px';pages.push(pg);col=0};page();
 const cols=()=>pg.querySelectorAll('.cl'),fits=()=>vt?cols()[col].scrollWidth<=cols()[col].clientWidth+1:cols()[col].scrollHeight<=pg.querySelector('.cs').clientHeight+1;
 const next=()=>{if(col<1)col++;else page()};
 const add=(html,cls)=>{const d=document.createElement('div');d.className='it '+(cls||'');d.innerHTML=html;window.FRACFIX&&window.FRACFIX(d);if(vt)tcy(d);const put=()=>{const c=cols()[col];c.appendChild(d);return fits()||c.children.length===1};
  if(!put()){const pv=d.previousElementSibling,tt=pv&&pv.classList.contains('tt')?pv:null;d.remove();next();if(tt)cols()[col].appendChild(tt);put()}};
 const row=(n,html,paren)=>`<div class="ro${paren?' pr':''}">${paren?`<span class="pa">${vt?'（　　）':'(　　)'}</span>`:''}<span class="qn">${n}${vt?'':'.'}</span><div>${html}</div></div>`;
 let si=0;SC.forEach(x=>{const L=P.qs.map((q,i)=>[q,NO[i]]).filter(([q])=>q.sec===x[0]);if(!L.length)return;const sum=L.reduce((a,[q])=>a+q.p*parts(q),0),same=L.every(([q])=>q.p===L[0][0].p),pt=q=>same?'':`<small class="pp">（${parts(q)>1?'每格 ':''}${q.p} 分）</small>`;
  add(`<div class="tb1" style="background:${['#fbe6e1','#e8f1de','#fdf1d3','#e4eff5'][si%4]}"><i class="hw">${A.flower(si,40)}<s>${CN[si++]}</s></i><b class="hw">${x[1]}</b><small>（${same?`每${{cl:'格',rd:'題'}[x[0]]||'題'} ${L[0][0].p} 分，`:''}共 ${sum} 分）</small></div>${key||!['zy','gz','cl','sh','tf'].includes(x[0])?'':`<em>${A.pencil}<span class="hw">${x[2]}</span></em>`}`,'tt');
  if(key){L.forEach(([q,n])=>add(`<div class="ro"><span class="qn">${noText(q,n)}${q.kind==='read'||vt?'':'.'}</span><div><b>${ansText(q,s,n)}</b>${steps(q).length?`<div class="ex">${steps(q,n).map(t=>String(t).replace(/。$/,'')).join('；')}</div>`:''}</div></div>`,'k'));return}
  L.forEach(([q,n])=>{if(q.kind==='read'){add(`${pt(q)}<div class="rd"><b>${q.title}</b>${q.ps.map(p=>`<p>${p}</p>`).join('')}${q.pic||''}</div>`);q.subs.forEach((y,i)=>add(row(n+i,`<div class="qq">${y.q}</div><div class="os ${optCls(y.opts,pw)}">${y.opts.map((o,j)=>`<span>${mark(s,j)} ${o}</span>`).join('')}</div>`,1)));return}
   add(row(n,pt(q)+body(q,s,'print',0,n),q.kind==='mc'))})});
 /* 最後有空位才放小兔子，不為了它多一頁 */
 const by=document.createElement('div');by.className='bye';by.innerHTML=`<p class="hw">${key?'錯的題目圈起來，<br>再想一次就會了！':'寫完了嗎？<br>從頭檢查一次吧！'}</p>${A.bunny}`;cols()[col].appendChild(by);if(!fits())by.remove();
 return{pages,b4,vt,W,H}}
/* 直式的每一塊都給固定的位置和大小：iPhone 會把直書區塊的寬度算錯，不能讓瀏覽器自己決定 */
function vfix(pg,W){const px=(e,o)=>{for(const k in o)e.style[k]=o[k]+'px'},vb=pg.querySelector('.vb'),w=W-88,h=pg.querySelector('.ft').offsetTop-vb.offsetTop-10,pn=pg.querySelector('.pn'),cs=pg.querySelector('.cs');px(vb,{width:w,height:h});let pw=0;
 if(pn){const vi=pn.querySelector('.vi'),H=h-20-8-84-8-114-7;tcy(vi);px(vi,{width:420,height:H});const R=document.createRange();R.selectNodeContents(vi);const L=[...R.getClientRects()].filter(b=>b.width&&b.height),x=Math.min(...L.map(b=>b.left)),y=vi.getBoundingClientRect().right;const iw=Math.max(132,Math.ceil(y-x)+4);pw=iw+30;
  px(vi,{width:iw,right:15,top:20});px(pn,{width:pw,height:h});const c=pn.querySelector('.sc'),t=pn.querySelector('.tc');px(c,{left:Math.round((pw-98)/2),top:20+H+8});px(t,{left:Math.round((pw-148)/2),top:h-7-114});pw+=18}
 const ch=Math.floor((h-30)/2);px(cs,{width:w-pw,height:h});pg.querySelectorAll('.cl').forEach((c,i)=>px(c,{width:w-pw,height:ch,top:i?h-ch:0}))}
/* ---------- 直式考卷 ----------
   html2canvas 不會畫直書，所以框線和圖交給它，直書的字由 vpaint 依瀏覽器排好的位置一個一個畫 */
const TX=(d,c)=>`<span class="tcy${c?' '+c:''}">${d}</span>`;
function tcy(el){const w=document.createTreeWalker(el,4),L=[];while(w.nextNode()){const n=w.currentNode;if(!n.parentNode.closest('svg,.zy,.tcy,.zb'))L.push(n)}
 L.forEach(n=>{const t=n.nodeValue,h=t.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'})[c]).replace(/&(?:amp|lt|gt);|\(\d\)|[0-9A-Za-z]+(?:[.][0-9]+)?|[˙]?[ㄅ-ㄩ]{1,3}[ˊˇˋ˙]?|[()]/g,m=>{if(m[0]==='&')return m;if(m==='(')return'（';if(m===')')return'）';if(/^\(\d\)$/.test(m))return TX(m,'om');
   if(/[ㄅ-ㄩ]/.test(m)){const a=/^(.*?)([ˊˇˋ])?$/.exec(m);return`<span class="zb"><span class="zi">${a[1]}</span>${a[2]?`<span class="zt">${a[2]}</span>`:''}</span>`}
   return m.length<=3?TX(m):[...m].map(c=>TX(c)).join('')});if(h!==t){const s=document.createElement('template');s.innerHTML=h;n.replaceWith(s.content)}})}
const VROT=/[「」『』（）《》〈〉【】［］｛｝〔〕—─…‥～〜→←↑↓－–―]/;
function vpaint(x,pg,k){const o=pg.getBoundingClientRect(),R=document.createRange();
 const put=(t,cx,cy,rot,sx,al)=>{x.save();x.translate((cx-o.left)*k,(cy-o.top)*k);x.scale(k*(sx||1),k);if(rot)x.rotate(Math.PI/2);x.textAlign=al?'left':'center';x.textBaseline='alphabetic';return t};
 pg.querySelectorAll('.v').forEach(v=>{const w=document.createTreeWalker(v,4);while(w.nextNode()){const n=w.currentNode,p=n.parentElement;if(!n.nodeValue.trim()||p.closest('svg'))continue;const c=getComputedStyle(p),f=parseFloat(c.fontSize);x.font=`${c.fontWeight} ${c.fontSize} ${c.fontFamily}`;x.fillStyle=c.color;
   if(p.classList.contains('tcy')){const b=p.getBoundingClientRect(),m=x.measureText(n.nodeValue).width;put(0,b.left+b.width/2,b.top+b.height/2,0,Math.min(1,f*1.25/m));x.fillText(n.nodeValue,0,f*.35);x.restore();continue}
   const zy=p.classList.contains('zy');let i=0;for(const g of n.nodeValue.match(/[\s\S][\udc00-\udfff]?(?:\udb40[\udd00-\uddef])?/g)||[]){const s=i;i+=g.length;if(/^\s$/.test(g))continue;R.setStart(n,s);R.setEnd(n,i);const L=R.getClientRects();if(!L.length)continue;const b=L[L.length-1],cx=b.left+b.width/2,cy=b.top+b.height/2;
    if(zy){put(0,cx-f/2,cy,0,1,1)}else put(0,cx,cy,VROT.test(g));x.fillText(g,0,f*.38);x.restore()}}})}
async function pdf(kind,btn){const say=t=>{const e=document.getElementById('say');if(e)e.textContent=t};btn.disabled=true;say('正在製作 PDF，請等幾秒……');
 try{await js('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js');await js('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');
  if(document.fonts){layout(kind);const all=document.getElementById('print');await Promise.all(['ToneOZ Tsuipita','LXGW WenKai TC','SusuNum','Noto Sans TC'].map(f=>document.fonts.load(`17px "${f}"`,all.textContent).catch(()=>{})));await document.fonts.ready;if(low(P.o)||P.o.g==='g3')await document.fonts.load('17px "SusuZhuyin"',all.textContent).catch(()=>{})}
  const{pages,b4,vt}=layout(kind),{jsPDF}=window.jspdf,sz=b4?[1031.81,728.5]:vt?[841.89,595.28]:[595.28,841.89],o=b4||vt?'landscape':'portrait',d=new jsPDF({unit:'pt',format:b4?[728.5,1031.81]:'a4',orientation:o});
  await Promise.all([...document.querySelectorAll('#print img')].map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r})));
  for(let i=0;i<pages.length;i++){const c=await window.html2canvas(pages[i],{scale:2,backgroundColor:'#ffffff',onclone:vt?D=>{const e=D.createElement('style');e.textContent='.v,.v *{color:transparent!important}';D.head.appendChild(e)}:undefined});if(vt){const x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);vpaint(x,pages[i],2)}if(i)d.addPage(b4?[728.5,1031.81]:'a4',o);d.addImage(c.toDataURL('image/jpeg',.9),'JPEG',0,0,sz[0],sz[1])}
  document.getElementById('print').innerHTML='';const blob=d.output('blob'),fn=`${P.title.replace(/[^\p{L}\p{N} _.-]/gu,'')||'考卷'}${kind==='a'?'_答案卷':''}${vt?'_直式':''}_${P.paper}.pdf`;
  const dl=window.claude&&window.claude.use?await window.claude.use('downloads'):null;if(dl){try{await dl.save({filename:fn,data:blob});say(`已下載${kind==='a'?'答案卷':'考卷'}，共 ${pages.length} 頁。`)}catch(e){say(e&&e.code==='declined'?'已取消下載。':'這裡沒辦法下載，請再試一次。')}}
  else{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=fn;document.body.appendChild(a);a.click();a.remove();say(`已下載${kind==='a'?'答案卷':'考卷'}，共 ${pages.length} 頁。`)}}
 catch(e){document.getElementById('print').innerHTML='';say('製作 PDF 時出了問題，請確認網路後再試一次。')}btn.disabled=false}

/* LINE、IG、FB、Threads 內建的瀏覽器不能存檔案 */
const INAPP=/ Line\/|FBAN|FBAV|Instagram|Barcelona/.test(navigator.userAgent);
/* ---------- 操作 ---------- */
async function open(d,ex,v,bad){try{const[s,g,sem,ver]=d.o;await need({s,g,sem,ver});P={...unpack(d),...ex};view=v;undo=null;work={};msg=P.lost?`有 ${P.lost} 題已經停用，沒有放進來。`:''}catch(e){view='set';msg=bad}render(1)}
const render=top=>{if(view==='set'&&!ready(S)){app.innerHTML='<div class="col"><p class="wait" role="status">題庫載入中……</p></div>';need(S).then(()=>render(top),()=>{app.innerHTML='<div class="col"><p class="wait" role="status">題庫沒有載入成功，請確認網路後重新整理。</p></div>'});return}
 const y=window.scrollY;(view==='set'?setView:view==='paper'?paperView:doView)();window.scrollTo(0,top?0:y);keep()};
/* 重新整理或更新版本時，編輯到一半的考卷還在 */
const DRAFT='susu-zujuan-draft';const keep=()=>{try{if(view==='paper')sessionStorage.setItem(DRAFT,JSON.stringify({...pack(),pp:P.paper}));else if(view==='set')sessionStorage.removeItem(DRAFT)}catch(e){}};
const copy=(t,el,ok)=>{const bad=()=>{el.innerHTML='沒辦法自動複製，請長按下面的文字複製。';const a=document.createElement('textarea');a.readOnly=true;a.value=t;a.rows=4;el.appendChild(a);a.select()};try{navigator.clipboard.writeText(t).then(()=>{el.textContent=ok},bad)}catch(e){bad()}};
/* 換科目或年級時，先帶入學校用書的版本，沒有題目才換別的 */
const pickU=(s,g)=>{const K=Object.keys(ZU[s].units),v=stdV({s,g});return K.find(x=>x.startsWith(g)&&x.endsWith(v))||K.find(x=>x.startsWith(g))||K[0]};
app.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;let say=document.getElementById('say');if(d.do==='login')return window.SUSU.openLogin();
 if(d.do==='gin'){inBusy=true;const lo=usedAll('free')[monthK()]||{},p=window.ZQ.login(lo);render();p.then(()=>{msg='登入好了，可以繼續出題。';askIn=false},e=>{const c=e&&e.code||'';console.warn(e);msg=/popup-closed|cancelled-popup/.test(c)?'還沒登入完成，可以再按一次。':/popup-blocked/.test(c)?'登入視窗被擋住了，請允許這個網站開新視窗，再按一次。':'登入沒有成功，請檢查網路後再試一次。'}).then(()=>{inBusy=false;render()});return}
 if(d.do==='gout'){b.disabled=true;window.ZQ.logout().catch(()=>{}).then(()=>{msg='已經登出 Google。';render()});return}
 if(view==='set'){msg='';const re=()=>{S.us=null;render()};
  if(d.s){S.s=d.s;const D=ZU[S.s],k=pickU(S.s,S.g);S.g=k.slice(0,2);S.sem=k[2];if(D.vers)S.ver=k.slice(3);return re()}
  if(d.g){S.g=d.g;const k=pickU(S.s,S.g);S.sem=k[2];if(k.length>3)S.ver=k.slice(3);return re()}if(d.sem){S.sem=d.sem;return re()}if(d.ver){S.ver=d.ver;return re()}
  if(d.rg){S.us=[...rngOf(S)[+d.rg][1]];return render()}
  if(d.u){S.us=S.us.includes(d.u)?S.us.filter(x=>x!==d.u):[...S.us,d.u];return render()}if(d.mix){S.mix=d.mix;return render()}
  if(d.st){const[k,i,v]=d.st.split(',');const c=conf()[+i];c[k]=Math.max(0,Math.min(k==='n'?30:20,c[k]+ +v));render();const n=app.querySelector(`[data-st="${d.st}"]`);n&&n.focus({preventScroll:true});return}
  if(d.open!=null){const x=store()[+d.open];return void open(x.d,{paper:x.pp||'A4',edit:true},'paper','這份考卷打不開，可能是題目已經停用。')}
  if(d.del!=null){const a=store();a.splice(+d.del,1);put(a);return render()}
  if(d.do==='all'){const ok=unitsOf(S).filter(u=>u[0]).map(u=>u[0]);S.us=S.us.length===ok.length?[]:ok;return render()}
  if(d.do==='reset'){delete S.conf[ck()];return render()}
  if(d.do==='build'){if(!S.us.length){msg=`請至少選一個${S.s==='ec'?'課次':'單元'}。`;return render()}const o={s:S.s,g:S.g,sem:S.sem,ver:S.ver,us:[...S.us],mix:S.mix},{qs,short,note}=build(o,conf());if(!qs.length){msg=short.length?'這個範圍的題目，這個月都出過了。請多選幾課（單元），或換別的範圍。':'請至少設定一種題型的數量。';return render()}P={o,qs,title:autoTitle(o),range:autoRange(o),mins:ZU.mins[o.s],paper:'A4',space:low(o)&&o.s==='em',vert:o.s==='ec',edit:true};view='paper';undo=null;showAns=false;msg=note+(short.length?`${Object.keys(usedM()).length?'這個月還沒出過的題目不夠了':'這個範圍的題目不夠'}：${short.join('、')}。可以多選幾課（單元），或換別的範圍。`:'');return render(1)}
  if(d.do==='code'){let x;try{x=dec(document.getElementById('code').value)}catch(_){msg='這個代碼讀不出來，請確認有整段複製。';return render()}return void open(x,{paper:'A4',edit:false},'do','這個代碼讀不出來，請確認有整段複製。')}
  return}
 if(view==='paper'){const old=undo;undo=null;msg='';
  if(d.pdf){undo=old;if(!P.qs.length)return;if(INAPP){msg='這個瀏覽器不能下載檔案。請按右上角的選單，改用 Safari 或 Chrome 打開，再下載一次。';return render()}if(!charge())return render();render();return pdf(d.pdf,app.querySelector(`[data-pdf=${d.pdf}]`))}if(d.paper){P.paper=d.paper;return render()}if(d.vert!=null){P.vert=!!d.vert;return render()}
  if(d.sw!=null){const i=+d.sw,q=P.qs[i],H=P.old||(P.old={}),h=H[q.sec]||(H[q.sec]=[]),n=draw(P.o,q.sec,q.want||(q.want=q.lv),P.qs.filter((_,j)=>j!==i),q,h);if(n){n.want=q.want;h.push({...q})}if(!n)msg='這個範圍沒有其他題目可以換了。';else{n.p=q.p;P.qs[i]=n}return render()}
  if(d.mv){const[i,v]=d.mv.split(',').map(Number);if(P.qs[i+v]&&P.qs[i+v].sec===P.qs[i].sec)[P.qs[i],P.qs[i+v]]=[P.qs[i+v],P.qs[i]];return render()}
  if(d.rm!=null){const i=+d.rm;undo={i,q:P.qs[i]};P.qs.splice(i,1);return render()}
  if(d.add){const L=P.qs.filter(q=>q.sec===d.add),n=draw(P.o,d.add,2,P.qs);if(!n){msg='這個範圍的題目都用完了。';return render()}n.p=L.length?L[L.length-1].p:ZU.secs[P.o.s].find(x=>x[0]===d.add)[5];const ord=ZU.secs[P.o.s].map(x=>x[0]);let at=P.qs.length;for(let i=0;i<P.qs.length;i++)if(ord.indexOf(P.qs[i].sec)>ord.indexOf(d.add)){at=i;break}P.qs.splice(at,0,n);return render()}
  if(d.do==='undo'){if(old)P.qs.splice(old.i,0,old.q);return render()}
  if(d.do==='space'){P.space=!P.space;return render()}if(d.do==='ans'){showAns=!showAns;return render()}if(d.do==='back'){view='set';return render(1)}
  if(d.do==='do'){if(!P.qs.length)return;if(!charge())return render();view='do';work={};return render(1)}
  if(d.do==='save'){const a=store(),t=new Date(),at=`${t.getMonth()+1} 月 ${t.getDate()} 日`,k=a.findIndex(x=>x.d.t===P.title);const x={at,pp:P.paper,d:pack()};if(k>=0)a[k]=x;else a.unshift(x);say.textContent=put(a.slice(0,40))?'存好了。在「重新設定」頁面最下面可以打開。抬頭相同的考卷會更新成這一份。':'這個瀏覽器不能儲存，請改用「派卷」複製代碼留存。';return}
  if(d.do==='send'){if(!P.qs.length)return;if(!charge())return render();render();say=document.getElementById('say');const c=enc(pack()),web=/github\.io$/.test(location.hostname);copy(web?`${P.title}\n${location.href.split('#')[0]}#p=${c}`:c,say,web?'已複製考卷連結，貼到 LINE 就能派給學生。':'已複製考卷代碼。學生在首頁最下面「用考卷代碼打開」貼上，就能寫這一份。');return}
  return}
 if(view==='do'){if(d.op!=null){b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));return}
  if(d.do==='submit')return submit();if(d.do==='copyres')return copy(work.txt,document.getElementById('say2'),'已複製，貼到 LINE 給老師就完成了。');
  if(d.do==='undo-do'){view=P.edit?'paper':'set';return render(1)}}});
app.addEventListener('change',e=>{const t=e.target;if(view!=='paper')return;if(t.dataset.p!=null){P.qs[+t.dataset.p].p=Math.max(0,Math.min(50,Math.round(+t.value)||0));render()}else if(t.id==='mins'){P.mins=Math.max(5,Math.min(120,+t.value||40));keep()}});
app.addEventListener('input',e=>{const t=e.target;if(view!=='paper')return;if(t.id==='title')P.title=t.value;else if(t.id==='range')P.range=t.value;else return;keep()});
window.ZJ={qKey,MK:()=>monthK(),rngOf,conf0,need,numbers,build,gen,ITEMS,pool,draw,layout,vpaint,judge,setP:p=>P=p,getP:()=>P,enc,dec,pack,unpack,ansText,secsOf};
if(window.ZQ)window.ZQ.init(()=>{if(view==='set'||view==='paper'){if(!document.activeElement||!/INPUT|TEXTAREA/.test(document.activeElement.tagName))render()}}).then(()=>{if(zq()&&!gUser()&&!INAPP)window.ZQ.prep().then(()=>{if((view==='set'||view==='paper')&&!/INPUT|TEXTAREA/.test((document.activeElement||{}).tagName||''))render()})});
(async()=>{const m=/^#p=(.+)$/.exec(location.hash);let x=null;if(m)try{x=dec(m[1])}catch(e){msg='這個考卷連結讀不出來。'}
 if(x)return open(x,{paper:'A4',edit:false},'do','這個考卷連結讀不出來。');
 try{const d=JSON.parse(sessionStorage.getItem(DRAFT)||'null');if(d)return open(d,{paper:d.pp||'A4',edit:true},'paper','')}catch(e){}
 render(1)})();
})();
