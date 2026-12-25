/* 小遊戲核心：依「我學過的單元」出題。單元代號：二年級 g2u0…，三～六年級 g5a2 ＝ 五上第 2 個單元（畫面上只顯示名稱） */
window.GC=(()=>{
const{R,pick,shuf}=window.GUT;
const pl=h=>String(h).replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<span class="fr">(?:<span>(\d+)<\/span>)?<span class="fs"[^>]*><i>(\d+)<\/i><i>(\d+)<\/i><\/span><\/span>/g,(m,w,a,b)=>`${w?w+' 又 ':''}${a}/${b}`).replace(/<[^>]+>/g,'');
const ALIAS={g3a7:'除法（二位數）',g3b2:'除法（三位數）',g6a9:'怎樣解題（和差、雞兔、年齡）',g6b5:'怎樣解題（相遇、追趕、流水、年齡）'};
const memo={};
function units(g){if(memo[g])return memo[g];if(g==='g2')return memo[g]=window.ISLAND.find(x=>x.id==='g2').units.map((u,i)=>({id:'g2u'+i,name:u.name,sem:u.sem||'a',i}));
 return memo[g]=['a','b'].flatMap(s=>window.HU[g][s].map((n,i)=>({id:g+s+(i+1),name:ALIAS[g+s+(i+1)]||n,sem:s,hu:i+1})))}
/* 目前的範圍：孩子勾過就用勾的，還沒勾過就用這個學期 */
function sel(S,g){const all=units(g),p=((S.un||{})[g]||[]).filter(id=>all.some(u=>u.id===id));return p.length?p:all.filter(u=>u.sem===semNow()).map(u=>u.id)}
const picked=(S,g)=>units(g).filter(u=>((S.un||{})[g]||[]).includes(u.id)).length;
const nameOf=id=>(units(id.slice(0,2)).find(u=>u.id===id)||{}).name||'';

/* ---- 算得出來的文字就算出大小，用來避免「兩張牌其實一樣大」 ---- */
const UN={'毫米':['L',1],'公分':['L',10],'公尺':['L',1000],'公里':['L',1e6],'秒':['T',1],'分鐘':['T',60],'分':['T',60],'小時':['T',3600],'天':['T',86400],'日':['T',86400],'毫升':['V',1],'立方公分':['V',1],'公升':['V',1000],'立方公尺':['V',1e6],'公克':['W',1],'公斤':['W',1000],'公噸':['W',1e6],'平方公分':['A',1],'平方公尺':['A',1e4],'公畝':['A',1e6],'公頃':['A',1e8],'平方公里':['A',1e10]};
const ex=s=>{s=s.replace(/(\d+) 又 (\d+)\/(\d+)/g,'($1+$2/$3)').replace(/(\d+)\/(\d+)/g,'($1/$2)').replace(/([\d.]+)%/g,'($1/100)').replace(/×/g,'*').replace(/÷/g,'/').replace(/[－−]/g,'-').replace(/＋/g,'+').replace(/ /g,'');if(!/^[\d.+\-*/()]+$/.test(s))return null;try{const v=Function('return '+s)();return Number.isFinite(v)?v:null}catch(e){return null}};
function val(s){s=String(s).trim();const v=ex(s);if(v!=null)return'n'+(+v.toFixed(7));
 let t=0,k=null,r=s,m;const re=/^\s*([\d.]+)\s*([^\d\s＋－×÷…]+)/;while((m=re.exec(r))){const u=UN[m[2]];if(!u||(k&&k!==u[0]))return null;k=u[0];t+=m[1]*u[1];r=r.slice(m[0].length)}return k&&!r.trim()?k+(+t.toFixed(7)):null}

/* ---- 翻翻樂：n 對，文字和大小都不重複 ---- */
const mk=x=>{const p=typeof x==='function'?x():x;return{a:String(p[0]),b:String(p[1]),k:p[2]}};
function pairs(ids,n=6){const out=[],used=new Set(),us=shuf(ids.filter(i=>window.GU[i]));if(!us.length)return out;const bags={};
 for(let t=0;t<600&&out.length<n;t++){const id=us[t%us.length];if(!bags[id]||!bags[id].length)bags[id]=shuf(window.GU[id].m);const p=mk(bags[id].pop());
  const ks=[p.a.trim(),p.b.trim(),val(p.a),val(p.b),p.k&&'k'+p.k].filter(Boolean);if(p.a.trim()===p.b.trim()||ks.some(k=>used.has(k)))continue;ks.forEach(k=>used.add(k));out.push([p.a,p.b])}
 return out}
/* ---- 泡泡：抽一條規則，不連續抽到同一條 ---- */
let lastRule=null;
function rule(ids){let L=ids.flatMap(i=>(window.GU[i]?window.GU[i].b:[]).map((b,j)=>({k:i+'-'+j,u:i,rule:b[0],gen:b[1]})));if(!L.length)return null;const M=L.filter(x=>x.k!==lastRule);if(M.length)L=M;const x=pick(L);lastRule=x.k;
 let prev=null;return{...x,next:()=>{const want=Math.random()<.45;let v;for(let t=0;t<40;t++){v=x.gen();if(!!v[1]===want&&String(v[0])!==prev)break}prev=String(v[0]);return[prev,!!v[1]]}}}

/* ---- 快手、疊疊樂、每日一題：一題四選一（或 ○✗） ---- */
const KEYS={};
function src(id){const g=id.slice(0,2);if(KEYS[id])return KEYS[id];
 if(g==='g2'){const p='g2-'+id.slice(3)+'-';const dg=window.DIAG.filter(d=>d.g==='g2'&&String((window.GENREF||{})[d.gen]).startsWith(p));return KEYS[id]={dg,mc:[],tf:null,key:dg.length?dg[0].gen:null,lab:null}}
 const u=PAPER2.unitsOf(g,id[2]).find(x=>x.hu===+id.slice(3)),B=window.BANK;
 return KEYS[id]={dg:u.dg,mc:u.bk.filter(i=>B[i].type==='mc'&&B[i].lv<3),tf:(window.TFQ||{})[id]||null,key:u.keys[0]||null,lab:u.lab}}
/* 觀念類的單元也用固定的配對出題（確定每題只有一個答案的才放進來） */
const FIXOK=['g3a5','g4b2','g5a3','g5a5','g5b4'],shp=s=>/^(\d|無限)/.test(s);
function fromFixed(id){const M=window.GU[id].m.filter(y=>typeof y!=='function'),p=pick(M),bad=[...new Set(shuf(M.filter(y=>y[1]!==p[1]&&shp(y[1])===shp(p[1])).map(y=>y[1])))].slice(0,3);
 return bad.length<2?null:{q:`「${p[0]}」是下面哪一個？`.replace(/幾(條對稱軸|個直角|個角)」是下面哪一個/,'幾$1」？答案是哪一個'),o:shuf([[p[1],null],...bad.map(b=>[b,'x'])])}}
/* 只用會換數字的配對；錯的選項挑大小最接近的 */
function fromPair(id){const M=window.GU[id].m.filter(y=>typeof y==='function');if(!M.length)return null;const x=pick(M),p=mk(x);let bad=[];const seen=new Set([p.b.trim(),val(p.b)]);
 for(let t=0;t<60&&bad.length<9;t++){const z=mk(x),v=val(z.b);if(seen.has(z.b.trim())||(v&&seen.has(v))||(z.k&&p.k&&z.k===p.k))continue;seen.add(z.b.trim());if(v)seen.add(v);bad.push(z.b)}
 const nv=s=>{const v=val(s);return v?+v.slice(1):NaN},base=nv(p.b);if(!isNaN(base))bad.sort((a,b)=>Math.abs(nv(a)-base)-Math.abs(nv(b)-base));bad=bad.slice(0,3);
 return bad.length<2?null:{q:/^[\d.\s又/％%＋－×÷()]+$/.test(p.a)&&/[＋－×÷]/.test(p.a)?`${p.a.trim()} ＝ ？`:`「${p.a.trim()}」是下面哪一個？`,o:shuf([[p.b,null],...bad.map(b=>[b,'x'])])}}
const short=(q,o)=>pl(q).replace(/\s/g,'').length<=46&&Math.max(...o.map(x=>pl(x[0]).length))<=14;
/* st 記住這一局用過的題型和題目，沒用過的先出 */
const fresh=()=>({use:{},seen:new Set(),last:null,un:{}});
function q(ids,st){st=st||fresh();const us=ids.filter(i=>window.GU[i]);let bk=null;
 for(let t=0;t<60;t++){const mn=Math.min(...us.map(i=>st.un[i]||0)),id=pick(us.filter(i=>(st.un[i]||0)===mn)),s=src(id),C=[];
  s.dg.forEach(d=>C.push({k:'d'+d.k,f:()=>{const z=d.f();return{q:z.q,o:z.o,label:d.label,gen:d.gen}}}));
  s.mc.forEach(i=>C.push({k:'b'+i,f:()=>{const z=window.BANK[i].f();return z&&z.kind==='mc'?{q:z.q,o:z.opts.map((x,j)=>[x,j===z.a?null:'x']),bk:i,steps:z.steps}:null}}));
  if(s.tf)s.tf.forEach((x,j)=>C.push({k:'t'+id+j,f:()=>({q:x.q,o:[['○',x.ok?null:'x'],['✗',x.ok?'x':null]],tf:1,steps:[x.why]})}));
  for(let j=0;j<(s.mc.length+s.dg.length>5?2:4);j++)C.push({k:'p'+id+j,f:()=>fromPair(id)});
  if(FIXOK.includes(id))for(let j=0;j<5;j++)C.push({k:'f'+id+j,f:()=>fromFixed(id)});
  const m=Math.min(...C.map(c=>st.use[c.k]||0)),L=C.filter(c=>(st.use[c.k]||0)===m),c=pick(L);st.use[c.k]=(st.use[c.k]||0)+1;
  const z=c.f();if(!z||!short(z.q,z.o))continue;const key=pl(z.q)+(/<svg/.test(z.q)?Math.random():'');bk=z;z.uid=id;z.unit=nameOf(id);z.lab=s.lab;z.key=z.gen||s.key;z.label=z.label||z.unit;if(st.seen.has(key)&&t<50)continue;
  st.seen.add(key);st.un[id]=(st.un[id]||0)+1;return z}
 return bk}

/* ---- 當小老師：一份 5 題。最近改過的題型排到後面，數字也不重複 ---- */
function paper(ids,S,n=5){const his=S.exh=S.exh||[],qs=S.exq=S.exq||[],T=[];
 ids.filter(i=>window.GU[i]).forEach(id=>{window.GU[id].w.forEach((f,j)=>T.push({t:id+'w'+j,id,f}));if((window.TFQ||{})[id])T.push({t:id+'t',id,tf:1})});
 const out=[],cnt={},here={};let tfn=0,goods=0;const maxGood=R(1,2);
 for(let g=0;g<300&&out.length<n;g++){const L=T.filter(x=>!x.tf||tfn<1);const sc=x=>(here[x.t]||0)*1e6+(cnt[x.id]||0)*1e3+(his.lastIndexOf(x.t)+1);const m=Math.min(...L.map(sc)),x=pick(L.filter(y=>sc(y)===m));
  const left=n-out.length,wantGood=goods<maxGood&&Math.random()<.45;let it=null;
  if(x.tf){const A=shuf(window.TFQ[x.id]),F=A.filter(y=>!y.ok),K=A.filter(y=>y.ok),two=Math.random()<.5;const s=wantGood?K.slice(0,2):shuf([F[0],...K.slice(0,two?1:2)]),w=s.findIndex(y=>!y.ok);
   it={q:`小明寫了 ${s.length} 句「${nameOf(x.id)}」的重點，每一句都對嗎？`,s:s.map(y=>pl(y.q)),bad:w>=0,w,ex:w>=0?pl(s[w].why):'',ans:w>=0?`第 ${w+1} 句不對`:'每一句都對',k:s.map(y=>pl(y.q)).join(),tf:1}}
  else{const z=x.f(),E=z.e.filter(Boolean);if(wantGood||!E.length)it={q:z.q,s:z.s,bad:false,w:-1,ex:'',ans:String(z.ans)};else{const e=pick(E);it={q:z.q,s:[...z.s.slice(0,e[0]),...e[1]],bad:true,w:e[0],ex:e[2],ans:String(z.ans)}}it.k=z.q}
  if((qs.includes(it.k)||out.some(o=>o.k===it.k))&&g<200){if(g%3===2)here[x.t]=(here[x.t]||0)+.01;continue}
  it.unit=nameOf(x.id);it.uid=x.id;out.push(it);cnt[x.id]=(cnt[x.id]||0)+1;here[x.t]=(here[x.t]||0)+1;if(x.tf)tfn++;if(!it.bad)goods++;const i=his.indexOf(x.t);if(i>=0)his.splice(i,1);his.push(x.t);qs.push(it.k)}
 S.exh=his.slice(-200);S.exq=qs.slice(-60);return shuf(out)}
return{units,sel,picked,nameOf,pairs,rule,q,fresh,paper,val,pl,src}})();
