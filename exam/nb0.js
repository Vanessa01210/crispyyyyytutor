/* 新題庫共用工具：依中小學題庫各校考卷的常見考法重新出題，不取用講義和數學教室的題目 */
window.NB=(function(){
const{F,fmt}=window.MU;
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[R(0,a.length-1)];
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const n=x=>fmt(+(+x).toFixed(6)),gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
const MC=(q,right,wrongs,...steps)=>{const o=[String(right)],seen=new Set(o);for(const w of wrongs){if(o.length>=4)break;const s=String(w);if(w==null||/NaN|undefined|Infinity/.test(s)||/^-\d/.test(s)||seen.has(s))continue;seen.add(s);o.push(s)}if(o.length<3)return null;const opts=shuf(o);return{q,kind:'mc',opts,a:opts.indexOf(String(right)),steps}};
/* 比大小：固定三個選項 */
const CMP=(l,r,a,b,...steps)=>{const s=a>b?'＞':a<b?'＜':'＝';return{q:`${l}　□　${r}，□ 裡要填什麼符號？`,kind:'mc',opts:['＞','＜','＝'],a:['＞','＜','＝'].indexOf(s),steps}};
const AP=(q,fields,...steps)=>({q,kind:'multi',fields:fields.map(([l,ans,u])=>({l:l||'答案',ans:+fmt(+(+ans).toFixed(6)),u:u||''})),steps});
const A1=(q,ans,u,...steps)=>AP(q,[['',ans,u]],...steps);
const FR=(q,N,d,...steps)=>N<=0||N%d===0?null:({q,kind:'frac',ans:{w:Math.floor(N/d),n:N%d,d},steps});
/* 假分數寫成帶分數；約到最簡 */
const MX=(N,d)=>N%d===0?String(N/d):N<d?F(N,d):F(N%d,d,Math.floor(N/d)),S=(N,d)=>{const g=gcd(N,d);return MX(N/g,d/g)},FS=(q,N,d,...st)=>{const g=gcd(N,d);return FR(q,N/g,d/g,...st)};
const TB=(head,rows)=>`<table style="border-collapse:collapse;margin:8px 0;font-size:15px">${[head,...rows].map((r,i)=>`<tr>${r.map(c=>`<${i?'td':'th'} style="border:1px solid #c9b8a6;padding:4px 10px;${i?'':'background:#fbeedd'}">${c}</${i?'td':'th'}>`).join('')}</tr>`).join('')}</table>`;
const who=()=>pick(['小晴','阿樂','以恩','品睿','子芸','柏宇','語彤','家豪','可欣','宥廷','詠琪','承恩']),two=()=>shuf(['小晴','阿樂','以恩','品睿','子芸','柏宇','語彤','家豪','可欣','宥廷']).slice(0,2);
const hm=m=>`${Math.floor(m/60)} 時${m%60?` ${m%60} 分`:''}`,ap=m=>{const h=Math.floor(m/60)%24;return`${h<12?'上午':'下午'} ${h%12||12} 時${m%60?` ${m%60} 分`:''}`};
/* ---- 圖形 ---- */
const K='#161616',V=(w,h,b)=>`<span class="qfig"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="題目附圖" font-family="Noto Sans TC,Microsoft JhengHei,PingFang TC,sans-serif">${b}</svg></span>`;
const T=(x,y,s,a='middle')=>`<text x="${x}" y="${y}" font-size="14" text-anchor="${a}" font-weight="500" fill="${K}">${s}</text>`,P=(d,f='none',x='')=>`<path d="${d}" fill="${f}" stroke="${K}" stroke-width="1.8" stroke-linejoin="round" ${x}/>`,DS='stroke-dasharray="5 4"',C='#fbe3d0';
const G={
 rect:(a,b,u)=>V(190,118,P('M20 12H140V84H20Z',C)+T(80,104,`${a} ${u}`)+T(148,53,`${b} ${u}`,'start')),
 para:(b,h,u,s)=>V(220,122,P('M50 14H180L150 84H20Z',C)+P('M50 14V84',"none",DS)+T(85,106,`${b} ${u}`)+T(56,56,`${h} ${u}`,'start')+(s?T(174,58,`${s} ${u}`,'start'):'')),
 tri:(b,h,u,s)=>V(210,122,P('M70 12L160 84H20Z',C)+P('M70 12V84','none',DS)+T(90,106,`${b} ${u}`)+T(76,66,`${h} ${u}`,'start')+(s?T(124,40,`${s} ${u}`,'start'):'')),
 trap:(a,b,h,u)=>V(220,134,P('M55 24H125L165 94H20Z',C)+P('M55 24V94','none',DS)+T(90,17,`${a} ${u}`)+T(92,116,`${b} ${u}`)+T(61,64,`${h} ${u}`,'start')),
 /* L 形：外框 a×b，右上角缺 c×d */
 ell:(a,b,c,d,u)=>V(230,144,P('M30 24H110V60H170V114H30Z',C)+T(100,134,`${a} ${u}`)+T(24,74,`${b}`,'end')+T(142,54,`${c} ${u}`)+T(116,46,`${d} ${u}`,'start')),
 circ:(s,d)=>V(130,122,`<circle cx="62" cy="60" r="50" fill="${C}" stroke="${K}" stroke-width="1.8"/><circle cx="62" cy="60" r="2.5" fill="${K}"/>`+(d?P('M12 60H112'):P('M62 60H112'))+T(d?62:88,52,s)),
 sec:(deg,s)=>{const r=74,t=deg*Math.PI/180,x=r*Math.cos(t),y=r*Math.sin(t),pts=[[0,0],[r,0],[x,y]];if(deg>90)pts.push([0,r]);if(deg>180)pts.push([-r,0]);if(deg>270)pts.push([0,-r]);const X=pts.map(p=>p[0]),Y=pts.map(p=>p[1]),ox=18-Math.min(...X),oy=16+Math.max(...Y),w=Math.max(...X)+ox+18,h=oy-Math.min(...Y)+26,e=v=>+v.toFixed(1);return V(e(w),e(h),P(`M${e(ox)} ${e(oy)}H${e(ox+r)}A${r} ${r} 0 ${deg>180?1:0} 0 ${e(ox+x)} ${e(oy-y)}Z`,C)+T(e(ox+r/2),e(oy+18),s)+T(e(ox+24*Math.cos(t/2)+6),e(oy-24*Math.sin(t/2)+4),deg+'°'))},
 box:(l,w,h,u)=>V(220,150,P('M24 50H134V122H24Z',C)+P('M24 50L62 18H172L134 50',C)+P('M172 18V90L134 122V50',C)+T(79,142,`${l} ${u}`)+T(160,120,`${w} ${u}`,'start')+T(180,58,`${h} ${u}`,'start'))
};
const B=window.BANK=window.BANK||[];let U=['3','a',1,''];
const W=f=>()=>{let q=null;for(let i=0;i<200&&!q;i++)q=f();return q};
const u=(g,sem,hu,part='')=>{U=[String(g),sem,hu,part]};
const add=(type,lv,f)=>B.push({g:'g'+U[0],sem:U[1],hu:U[2],part:U[3],type,lv,nb:1,src:'參考各校段考考法重新編寫',f:W(f)});
const t=(...L)=>L.forEach(([lv,ok,q,why])=>add('tf',lv,()=>({q,kind:'mc',_tf:1,opts:['○','✗'],a:ok?0:1,steps:[why]})));
return{F,fmt,R,pick,shuf,n,gcd,lcm,MC,CMP,AP,A1,FR,FS,MX,S,TB,who,two,hm,ap,G,V,T,P,u,add,t,m:(l,f)=>add('mc',l,f),p:(l,f)=>add('app',l,f),c:(l,f)=>add('calc',l,f)};
})();
