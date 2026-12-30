/* 一、二年級出題共用的畫圖工具（時鐘、錢幣、尺、月曆、天平、形體） */
window.NBD=(function(){
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[R(0,a.length-1)];
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
/* ---- 圖 ---- */
const K='#161616',f1=x=>+x.toFixed(1);
const SV=(w,h,b)=>`<span class="qfig"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="題目附圖" font-family="Noto Sans TC,Microsoft JhengHei,PingFang TC,sans-serif">${b}</svg></span>`;
const T=(x,y,s,z=15,a='middle')=>`<text x="${f1(x)}" y="${f1(y)}" font-size="${z}" text-anchor="${a}" font-weight="500" fill="${K}">${s}</text>`;
const L=(a,b,c,d,w=1.8)=>`<path d="M${f1(a)} ${f1(b)}L${f1(c)} ${f1(d)}" stroke="${K}" stroke-width="${w}" fill="none"/>`;
const P=(d,f='none',w=1.8)=>`<path d="${d}" fill="${f}" stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const RC=(x,y,w,h,f='#fff',r=0,s=1.8)=>`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${r}" fill="${f}" stroke="${K}" stroke-width="${s}"/>`;
const CI=(x,y,r,f='#fff',w=1.8)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${f}" stroke="${K}" stroke-width="${w}"/>`;
const OB={蘋果:(x,y)=>P(`M${x} ${y-6}C${x-16} ${y-14} ${x-14} ${y+12} ${x} ${y+10}C${x+14} ${y+12} ${x+16} ${y-14} ${x} ${y-6}Z`,'#ddd',1.6)+L(x,y-6,x+2,y-13,1.6),
 星星:(x,y)=>P('M'+[...Array(10)].map((_,i)=>{const t=(i*36-90)*Math.PI/180,r=i%2?5:12;return`${f1(x+r*Math.cos(t))} ${f1(y+r*Math.sin(t))}`}).join('L')+'Z','#ddd',1.5),
 魚:(x,y)=>P(`M${x-13} ${y}Q${x-2} ${y-11} ${x+7} ${y}Q${x-2} ${y+11} ${x-13} ${y}ZM${x+7} ${y}l7 -7v14Z`,'#ddd',1.5)+CI(x-7,y-1.5,1.2,K,0),
 花:(x,y)=>[0,1,2,3,4].map(i=>{const t=(i*72-90)*Math.PI/180;return CI(x+7*Math.cos(t),y+7*Math.sin(t),5,'#fff',1.4)}).join('')+CI(x,y,4.4,'#aaa',1.3),
 糖果:(x,y)=>CI(x,y,7,'#ddd',1.5)+P(`M${x-7} ${y}l-7 -5v10ZM${x+7} ${y}l7 -5v10Z`,'#fff',1.4)};
const ON=Object.keys(OB),UN={蘋果:'顆',星星:'顆',魚:'隻',花:'朵',糖果:'顆'};
const grid=(k,n,per=5,x0=18,y0=18,s=34)=>{let o='';for(let i=0;i<n;i++)o+=OB[k](x0+(i%per)*s,y0+Math.floor(i/per)*s);return o};
const pics=(k,n,per=5)=>SV(per*34+2,Math.ceil(n/per)*34+2,grid(k,n,per));
const row=(names,hl)=>SV(names.length*40+66,58,T(16,34,'左邊',13)+names.map((s,i)=>RC(36+i*40,14,32,32,i===hl?'#bbb':'#fff',6)+T(52+i*40,35,s,14)).join('')+T(names.length*40+50,34,'右邊',13));
const CK=(x,y,h,m,r=44)=>{let o=CI(x,y,r,'#fff',2.4);for(let i=1;i<=12;i++){const t=(i*30-90)*Math.PI/180;o+=T(x+(r-10)*Math.cos(t),y+(r-10)*Math.sin(t)+4.5,i,12)}
 for(let i=0;i<60;i++){const t=i*6*Math.PI/180,q=i%5?2:4;o+=L(x+(r-q)*Math.cos(t),y+(r-q)*Math.sin(t),x+r*Math.cos(t),y+r*Math.sin(t),i%5?.7:1.6)}
 const a=(h%12*30+m*.5-90)*Math.PI/180,b=(m*6-90)*Math.PI/180;return o+L(x,y,x+r*.42*Math.cos(a),y+r*.42*Math.sin(a),4.4)+L(x,y,x+r*.7*Math.cos(b),y+r*.7*Math.sin(b),2.2)+CI(x,y,3,K,0)};
const clock=(h,m)=>SV(94,94,CK(47,47,h,m));
const KEY=['甲','乙','丙','丁'];
const bars=(L0,u=16)=>SV(Math.max(...L0)*u+46,L0.length*32+4,L0.map((n,i)=>T(14,22+i*32,KEY[i],15)+[...Array(n)].map((_,j)=>RC(30+j*u,8+i*32,u,18,'#eee',0,1.4)).join('')).join(''));
const coin=(x,y,v)=>v===100?RC(x-24,y-13,48,26,'#eee',3)+T(x,y+5,'100元',13):CI(x,y,v===50?17:v===10?15:v===5?13:11,v===1?'#fff':'#e6e6e6',1.8)+T(x,y+4.5,v,v>9?12:13);
const coins=C=>{let x=4,o='';C.forEach(v=>{const w=v===100?54:v===50?40:v===10?36:v===5?32:28;o+=coin(x+w/2,22,v);x+=w});return SV(Math.max(x,60)+4,44,o)};
const coinRows=C=>{const r=[];for(let i=0;i<C.length;i+=7)r.push(C.slice(i,i+7));let o='',mx=60;r.forEach((L1,k)=>{let x=4;L1.forEach(v=>{const w=v===100?54:v===50?40:v===10?36:v===5?32:28;o+=coin(x+w/2,22+k*40,v);x+=w});mx=Math.max(mx,x)});return SV(mx+4,r.length*40+4,o)};
const SH={三角形:(x,y)=>P(`M${x} ${y-15}L${x+17} ${y+13}H${x-17}Z`,'#fff',2),正方形:(x,y)=>RC(x-14,y-14,28,28,'#fff',0,2),長方形:(x,y)=>RC(x-20,y-11,40,22,'#fff',0,2),圓形:(x,y)=>CI(x,y,15,'#fff',2)};
const ruler=(a,b,n=12)=>{const u=22,x=12;let o=RC(4,34,n*u+16,28,'#f3f3f3',2,1.6);for(let i=0;i<=n;i++)o+=L(x+i*u,34,x+i*u,44,1.6)+T(x+i*u,57,i,12);return SV(n*u+26,66,o+RC(x+a*u,14,(b-a)*u,14,'#aaa',2,1.6))};
const cup=(x,y,w,h,k)=>P(`M${x} ${y}V${y+h}H${x+w}V${y}`,'none',2)+RC(x+1,y+h-h*k,w-2,h*k-1,'#cfcfcf',0,0)+L(x,y+h-h*k,x+w,y+h-h*k,1.3);
const cells=(w,h,S,x0,y0,u)=>{let o='';for(let i=0;i<w;i++)for(let j=0;j<h;j++)o+=`<rect x="${x0+i*u}" y="${y0+j*u}" width="${u}" height="${u}" fill="${S.has(i+','+j)?'#aaa':'#fff'}" stroke="${K}" stroke-width="1"/>`;return o};
const blob=(n,w,h)=>{const S=new Set([R(0,w-1)+','+R(0,h-1)]);let t=0;while(S.size<n&&t++<999){const[a,b]=pick([...S]).split(',').map(Number),[c,d]=pick([[1,0],[-1,0],[0,1],[0,-1]]);if(a+c>=0&&a+c<w&&b+d>=0&&b+d<h)S.add((a+c)+','+(b+d))}return S};

const WK=['日','一','二','三','四','五','六'];
const cal=(m,f,n)=>{const w=30,h=22,rows=Math.ceil((f+n)/7);let o=T(108,18,`${m} 月`,16);WK.forEach((d,i)=>o+=T(3+w*i+w/2,42,d,13));for(let d=1;d<=n;d++){const k=f+d-1;o+=T(3+w*(k%7)+w/2,42+h*(Math.floor(k/7)+1),d,13)}
 o+=RC(3,26,w*7,h*(rows+1),'none',0,1.6);for(let i=1;i<7;i++)o+=L(3+w*i,26,3+w*i,26+h*(rows+1),.8);for(let i=1;i<=rows;i++)o+=L(3,26+h*i,3+w*7,26+h*i,.8);return SV(216,30+h*(rows+1),o)};
const DM=[0,31,28,31,30,31,30,31,31,30,31,30,31];
const table=(H,V,t)=>{const w=58;let o=T(4+w*(H.length+1)/2,16,t,14);[...['種類'],...H].forEach((x,i)=>o+=RC(4+i*w,24,w,26,i?'#f1f1f1':'#e2e2e2',0,1.3)+T(4+i*w+w/2,42,x,14));[...['數量'],...V].forEach((x,i)=>o+=RC(4+i*w,50,w,26,'#fff',0,1.3)+T(4+i*w+w/2,68,x,14));return SV(w*(H.length+1)+8,80,o)};
const dots=(H,V)=>{const w=54,h=20,m=Math.max(...V);let o='';H.forEach((x,i)=>{const X=10+i*w+w/2;for(let j=0;j<V[i];j++)o+=CI(X,m*h-j*h-2,7,'#cfcfcf',1.4);o+=T(X,m*h+26,x,14)});return SV(H.length*w+20,m*h+34,o+L(6,m*h+9,H.length*w+14,m*h+9))};
const bal=(a,b,n,t)=>{const d=t*9;let o=P('M100 78L88 100H112Z','#ddd')+L(30,44+d,170,44-d,3)+L(100,44,100,80,3);const pan=(x,y)=>P(`M${x-26} ${y}Q${x} ${y+16} ${x+26} ${y}Z`,'#eee');o+=pan(34,44+d)+pan(166,44-d)+RC(18,22+d,32,22,'#fff',4)+T(34,38+d,a,13);
 if(n){for(let i=0;i<n;i++)o+=RC(144+(i%4)*11,33-d-Math.floor(i/4)*11,10,10,'#bbb',1,1.2)}else o+=RC(150,22-d,32,22,'#fff',4)+T(166,38-d,b,13);return SV(200,104,o)};
const poly=(n,x,y,r,a0=-90)=>P('M'+[...Array(n)].map((_,i)=>{const t=(a0+i*360/n)*Math.PI/180;return`${(x+r*Math.cos(t)).toFixed(1)} ${(y+r*Math.sin(t)).toFixed(1)}`}).join('L')+'Z','#fff',2);
const cube=(x,y,a,b,c)=>P(`M${x} ${y}l${c} ${-c}h${a}l${-c} ${c}Z`,'#fff',2)+P(`M${x+a} ${y}l${c} ${-c}v${b}l${-c} ${c}Z`,'#fff',2)+P(`M${x} ${y}h${a}v${b}h${-a}Z`,'#fff',2);
const cyl=(x,y,w,h)=>P(`M${x} ${y}v${h}a${w/2} 7 0 0 0 ${w} 0v${-h}`,'#fff',2)+`<ellipse cx="${x+w/2}" cy="${y}" rx="${w/2}" ry="7" fill="#fff" stroke="${K}" stroke-width="2"/>`;
const pie=(n,k,x,y,r)=>{let o=CI(x,y,r,'#fff',2);const pt=i=>{const t=(i*360/n-90)*Math.PI/180;return[x+r*Math.cos(t),y+r*Math.sin(t)]};for(let i=0;i<k;i++){const[a,b]=pt(i),[c,d]=pt(i+1);o+=n===1?'':P(`M${x} ${y}L${a.toFixed(1)} ${b.toFixed(1)}A${r} ${r} 0 0 1 ${c.toFixed(1)} ${d.toFixed(1)}Z`,'#bbb',1.6)}for(let i=0;i<n;i++){const[a,b]=pt(i);o+=L(x,y,a,b,1.6)}return o};
const strip=(n,k,x,y,w,h)=>[...Array(n)].map((_,i)=>RC(x+i*w/n,y,w/n,h,i<k?'#bbb':'#fff',0,1.6)).join('');
const near=(x,k=5)=>shuf([1,-1,2,-2,10,-10].map(d=>x+d).filter(v=>v>=0)).slice(0,k),cmp=(a,b)=>a>b?'＞':a<b?'＜':'＝';
return{SV,T,L,P,RC,CI,OB,ON,UN,grid,pics,row,CK,clock,KEY,bars,coin,coins,coinRows,SH,ruler,cup,cells,blob,WK,cal,DM,table,dots,bal,poly,cube,cyl,pie,strip,near,cmp};
})();
