/* 黑板動畫課（六）：三、四年級補充 */
{const {Y,P,G,B,INK,W,MU,RED,DG,L,T,R,pie,ck,ln,strip,C,Fr,X,Gp,bad,good,grid}=window.LZ;const add=o=>window.LESSONS.push(o);
const dot=(x,y,f=Y,r=9,o=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${INK}" stroke-width="1.2" opacity="${o}"/>`;
const box=(x,y,w,h,f=W,o=1,rx=10,st=INK)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" stroke="${st}" stroke-width="1.5" opacity="${o}"/>`;
const rr=(x,y,w,h,f,o=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="${INK}" stroke-width="1.2" opacity="${o}"/>`;

/* ===== 三年級 ===== */

/* 連續進位：58 ＋ 67 */
{const col=(ans='',carry='',o=1)=>C('58',330,62)+T(268,100,'＋',26)+C('67',330,100)+ln(260,114,350,114)+(carry?T(300,36,carry[0],15,RED)+(carry[1]?T(270,36,carry[1],15,RED):''):'')+C(ans,330,150,INK,o);
 const ones=(n,o=1,off=0)=>Array.from({length:n},(_,k)=>dot(30+(k%5)*20,60+Math.floor(k/5)*20,k<8?Y:P,7,k<off?o:1)).join('');
 const bars=(n,f=G,o=1)=>Array.from({length:n},(_,k)=>rr(150+(k%6)*12,40+Math.floor(k/6)*64,9,56,f,o)).join('');
add({id:'carryadd',g:'g3',ref:'g3-1-1',title:'連續進位：58 ＋ 67',desc:'滿 10 就要換到前一位。',steps:[
 {say:'58 ＋ 67：先算個位，8 個一加 7 個一，一共 15 個一。',draw:t=>Gp(t,ones(15))+col()+T(70,150,'15 個一',15,RED,'middle',t)},
 {say:'15 個一裡面有 10 個，可以換成 1 條「十」。個位剩下 5，進位的 1 寫在十位上面。',draw:t=>ones(15,1-t,10)+rr(L(40,150,t),L(60,40,t),9,56,G,t)+col('5','1',ck(t,.5,1))},
 {say:'十位：5 條十加 6 條十，再加進位的 1 條，一共 12 條十。',draw:t=>Array.from({length:5},(_,k)=>dot(30+k*20,100,P,7)).join('')+bars(Math.max(1,Math.round(12*t)))+col('5','1')+T(200,200,'5 ＋ 6 ＋ 1 ＝ 12（個十）',16,RED,'middle',ck(t,.5,1))},
 {say:'12 條十又滿 10 條了，再換成 1 片「百」，再進位一次。答案是 125，不是 115。',draw:t=>Array.from({length:5},(_,k)=>dot(30+k*20,100,P,7)).join('')+bars(12,G,1-t*.7)+`<rect x="${L(150,40,t)}" y="${L(40,120,t)}" width="70" height="70" fill="${B}" stroke="${INK}" opacity="${t}"/>`+T(75,215,'1 個百',14,INK,'middle',t)+col('125','11')+bad(300,200,'115',t)}]})}

/* 包含除和等分除：24 ÷ 6 */
{const lp=k=>[24+(k%6)*28,70+Math.floor(k/6)*30],rpile=k=>[222+(k%6)*28,70+Math.floor(k/6)*30],plate=p=>[238+(p%3)*60,88+Math.floor(p/3)*82],rdst=k=>{const p=k%6,s=Math.floor(k/6),[x,y]=plate(p);return[x-8+(s%2)*16,y-8+Math.floor(s/2)*16]};
 const div=ln(200,40,200,225,MU,1.5,1,'4 4');
add({id:'divtypes',g:'g3',ref:'g3-3-2',title:'同一個 24 ÷ 6，兩種分法',desc:'包含除和等分除有什麼不一樣？',steps:[
 {say:'24 顆糖，可以問兩種問題：左邊「每人 6 顆，可以分給幾人？」右邊「平分給 6 人，每人幾顆？」',draw:t=>div+Array.from({length:24},(_,k)=>dot(...lp(k),Y,8,t)+dot(...rpile(k),P,8,t)).join('')+T(100,40,'每人 6 顆，分給幾人？',13)+T(300,40,'分給 6 人，每人幾顆？',13)},
 {say:'左邊：6 顆 6 顆裝一包，一共裝了 4 包，可以分給 4 個人。',draw:t=>div+Array.from({length:24},(_,k)=>dot(...lp(k),Y,8)).join('')+[0,1,2,3].map(r=>`<rect x="12" y="${58+r*30}" width="166" height="24" rx="12" fill="none" stroke="${RED}" stroke-width="2" opacity="${ck(t,r/4,(r+1)/4)}"/>`+T(188,75+r*30,r+1,13,RED,'middle',ck(t,r/4,(r+1)/4))).join('')+Array.from({length:24},(_,k)=>dot(...rpile(k),P,8)).join('')+T(100,40,'每人 6 顆，分給幾人？',13)+T(100,215,'4 人',18,RED,'middle',t)},
 {say:'右邊：一人一顆輪流發，發完 24 顆，每人拿到 4 顆。',draw:t=>div+Array.from({length:24},(_,k)=>dot(...lp(k),Y,8)).join('')+[0,1,2,3].map(r=>`<rect x="12" y="${58+r*30}" width="166" height="24" rx="12" fill="none" stroke="${RED}" stroke-width="2"/>`).join('')+T(100,215,'4 人',18,RED)+[0,1,2,3,4,5].map(p=>`<circle cx="${plate(p)[0]}" cy="${plate(p)[1]}" r="26" fill="${W}" stroke="${MU}" stroke-dasharray="4 3"/>`).join('')+Array.from({length:24},(_,k)=>{const a=rpile(k),b=rdst(k),s=ck(t,k/24*.8,k/24*.8+.2);return dot(L(a[0],b[0],s),L(a[1],b[1],s),P,7)}).join('')+T(300,40,'分給 6 人，每人幾顆？',13)+T(300,215,'每人 4 顆',18,RED,'middle',ck(t,.9,1))},
 {say:'兩種都是 24 ÷ 6 ＝ 4。左邊問的是「可以分成幾份」，右邊問的是「每一份有幾個」。',draw:t=>good(200,80,'24 ÷ 6 ＝ 4',1,28)+T(110,140,'問「幾份」',17,RED,'middle',t)+T(110,166,'→ 4 人',17,RED,'middle',t)+T(290,140,'問「每份幾個」',17,DG,'middle',t)+T(290,166,'→ 每人 4 顆',17,DG,'middle',t)}]})}

/* 一堆東西的幾分之幾 */
{const p0=i=>[34+i*30,90],p1=i=>{const g=Math.floor(i/4),j=i%4;return[78+g*122+(j%2)*26,76+Math.floor(j/2)*28]};
add({id:'setfrac',g:'g3',ref:'g3-5-3',title:'12 顆蘋果的 1/3 是幾顆？',desc:'整體是一堆東西時，一份在哪裡？',steps:[
 {say:'12 顆蘋果的 1/3 是幾顆？先把這 12 顆當成「1 整盒」。',draw:t=>Array.from({length:12},(_,i)=>dot(...p0(i),P,11,ck(t,i/12,(i+1)/12))).join('')+`<rect x="16" y="70" width="366" height="40" rx="14" fill="none" stroke="${MU}" stroke-dasharray="5 4" opacity="${t}"/>`+T(200,150,'這 12 顆是 1 整盒',17,INK,'middle',t)},
 {say:'1/3 就是平分成 3 堆：每堆 4 顆。',draw:t=>Array.from({length:12},(_,i)=>{const a=p0(i),b=p1(i);return dot(L(a[0],b[0],t),L(a[1],b[1],t),P,11)}).join('')+[0,1,2].map(g=>`<rect x="${58+g*122}" y="56" width="66" height="64" rx="14" fill="none" stroke="${MU}" stroke-dasharray="4 3" opacity="${t}"/>`).join('')},
 {say:'拿其中 1 堆，就是 1/3，有 4 顆。答案不是 3 顆，也不是 1/3 顆。',draw:t=>Array.from({length:12},(_,i)=>dot(...p1(i),i<4?Y:P,11,i<4?1:.45)).join('')+[0,1,2].map(g=>`<rect x="${58+g*122}" y="56" width="66" height="64" rx="14" fill="none" stroke="${g?MU:RED}" stroke-width="${g?1:2.5}" stroke-dasharray="${g?'4 3':''}"/>`).join('')+good(200,165,'12 的 1/3 ＝ 4（顆）',t,21)+bad(200,200,'3 顆、1/3 顆',t)}]})}

/* 一位小數：1.5 公分 */
{const x0=50,U=150,x=v=>x0+v*U;
 const ruler=(mm=1)=>`<rect x="${x0-10}" y="120" width="${2*U+20}" height="40" rx="3" fill="${W}" stroke="${INK}" stroke-width="1.5"/>`+[0,1,2].map(i=>ln(x(i),120,x(i),146,INK,2)+T(x(i),178,i,16)).join('')+Array.from({length:19},(_,i)=>i===9?'':ln(x((i+1)/10),120,x((i+1)/10),i===4||i===14?138:132,INK,1,mm)).join('');
add({id:'dec1',g:'g3',ref:'g3-6-0',title:'1 公分 5 公釐 ＝ 1.5 公分',desc:'為什麼不是 1.05？',steps:[
 {say:'把尺放大來看：這是 0 到 2 公分。1 公分 5 公釐要怎麼用小數寫？',draw:t=>ruler(0)+T(200,60,'1 公分 5 公釐 ＝ ？公分',20,INK,'middle',t)},
 {say:'1 公分平分成 10 小格，1 小格是 1 公釐，也就是 0.1 公分。',draw:t=>ruler(t)+T(x(.1)+4,102,'0.1',13,RED,'middle',t)+`<path d="M${x(.1)} 108v10" stroke="${RED}" stroke-width="2" opacity="${t}"/>`+T(200,60,'1 格 ＝ 1 公釐 ＝ 0.1 公分',18,RED,'middle',t)},
 {say:'1 公分再多 5 小格，就是 1 又 5 個 0.1，寫成 1.5 公分。1.05 是 1 公分再加不到半格，差很多喔！',draw:t=>ruler(1)+`<rect x="${x0}" y="96" width="${1.5*U*t}" height="16" rx="4" fill="${Y}" stroke="${INK}"/>`+good(200,60,'1 公分 5 公釐 ＝ 1.5 公分',ck(t,.6,1),19)+bad(200,222,'1.05 公分',ck(t,.6,1))}]})}

/* 角的大小和邊長無關 */
{const ang=(vx,vy,deg,len,c,o=1,w=3)=>{const a=deg*Math.PI/180;return Gp(o,ln(vx,vy,vx+len,vy,c,w)+ln(vx,vy,vx+len*Math.cos(a),vy-len*Math.sin(a),c,w)+`<path d="M${vx+26} ${vy}A26 26 0 0 0 ${vx+26*Math.cos(a)} ${vy-26*Math.sin(a)}" fill="none" stroke="${c}" stroke-width="2"/>`)};
add({id:'anglesize',g:'g3',ref:'g3-6-2',title:'角的大小看張開多少',desc:'邊畫比較長，角就比較大嗎？',steps:[
 {say:'A 角的邊很長，B 角的邊很短。哪一個角比較大？',draw:t=>Gp(t,ang(30,200,30,260,DG)+ang(250,200,60,70,RED))+T(60,225,'A',16,DG)+T(275,225,'B',16,RED)},
 {say:'把 B 的邊拉長，張開的大小一點都沒變。',draw:t=>ang(30,200,30,260,DG)+ang(250,200,60,L(70,130,t),RED)+T(60,225,'A',16,DG)+T(275,225,'B',16,RED)+T(330,60,'張開的大小不變',14,RED,'middle',t)},
 {say:'把兩個角的頂點疊在一起比：B 張得比較開，所以 B 比較大。角的大小只看兩邊張開多少，和邊畫多長沒有關係。',draw:t=>ang(30,200,30,260,DG)+ang(L(250,30,t),200,60,130,RED)+good(140,40,'B 比 A 大',ck(t,.6,1),20)+T(140,66,'看張開，不看邊長',14,MU,'middle',ck(t,.6,1))}]})}

/* 周長和面積 */
{const u=30,x0=60,y0=60,per=2*(4*u+3*u),rect=`<rect x="${x0}" y="${y0}" width="${4*u}" height="${3*u}" fill="${W}" stroke="${INK}" stroke-width="1.5"/>`+[1,2,3].map(i=>ln(x0+i*u,y0,x0+i*u,y0+3*u,MU,.8)).join('')+[1,2].map(j=>ln(x0,y0+j*u,x0+4*u,y0+j*u,MU,.8)).join('');
 const path=`M${x0} ${y0}h${4*u}v${3*u}h${-4*u}Z`;
add({id:'perimarea',g:'g3',ref:'g3-6-3',title:'周長和面積有什麼不一樣',desc:'沿著邊走一圈，還是把裡面塗滿？',steps:[
 {say:'周長：沿著邊走一圈。4 ＋ 3 ＋ 4 ＋ 3 ＝ 14，周長是 14 公分。',draw:t=>rect+`<path d="${path}" fill="none" stroke="${RED}" stroke-width="4" stroke-dasharray="${per}" stroke-dashoffset="${per*(1-t)}"/>`+T(120,175,'每小格邊長 1 公分',12,MU)+good(300,110,'周長 14 公分',ck(t,.8,1),19)},
 {say:'面積：把裡面塗滿，數有幾個 1 平方公分的小方格。一共 12 格，面積是 12 平方公分。',draw:t=>rect.replace(`fill="${W}"`,`fill="${W}"`)+Array.from({length:Math.round(12*t)},(_,k)=>`<rect x="${x0+(k%4)*u+1}" y="${y0+Math.floor(k/4)*u+1}" width="${u-2}" height="${u-2}" fill="${Y}"/>`).join('')+`<path d="${path}" fill="none" stroke="${RED}" stroke-width="3"/>`+T(300,80,'周長 14 公分',16,RED)+good(300,130,'面積 12 平方公分',ck(t,.8,1),17)},
 {say:'周長是「長度」，單位是公分；面積是「塗滿的大小」，單位是平方公分。求面積時把四邊加起來就錯了。',draw:t=>T(110,80,'周長',22,RED)+T(110,110,'沿邊走一圈',15)+T(110,138,'公分',17,RED)+T(290,80,'面積',22,DG)+T(290,110,'塗滿裡面',15)+T(290,138,'平方公分',17,DG)+ln(200,60,200,150,MU,1,1,'4 4')+bad(200,200,'求面積卻 4 ＋ 3 ＋ 4 ＋ 3',t)}]})}

/* 圓規畫圓 */
{const cx=140,cy=125,r=80,pt=a=>[cx+r*Math.sin(a*Math.PI/180),cy-r*Math.cos(a*Math.PI/180)];
 const arc=t=>{if(t<=0)return'';if(t>=1)return`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${INK}" stroke-width="2.5"/>`;const[a,b]=pt(0),[c,d]=pt(360*t);return`<path d="M${a} ${b}A${r} ${r} 0 ${t>.5?1:0} 1 ${c} ${d}" fill="none" stroke="${INK}" stroke-width="2.5"/>`};
 const ctr=`<circle cx="${cx}" cy="${cy}" r="4" fill="${RED}"/>`;
add({id:'compass',g:'g3',ref:'g3-6-1',title:'用圓規畫圓：半徑和直徑',desc:'直徑一定要通過圓心嗎？',steps:[
 {say:'用圓規畫圓：針腳固定在圓心，筆腳轉一圈。圓規張開多大，半徑就多長。',draw:t=>{const[x,y]=pt(360*t);return arc(t)+ctr+ln(cx,cy,x,y,DG,3)+`<circle cx="${x}" cy="${y}" r="5" fill="${DG}"/>`+T(cx,cy+20,'圓心',13,RED)}},
 {say:'從圓心到圓上任何一點，都是半徑，每一條都一樣長。',draw:t=>arc(1)+ctr+[0,60,120,180,240,300].map((a,i)=>{const[x,y]=pt(a);return ln(cx,cy,x,y,DG,2.5,ck(t,i/6,(i+1)/6))}).join('')+T(310,110,'每條半徑',16,DG,'middle',t)+T(310,136,'一樣長',16,DG,'middle',t)},
 {say:'通過圓心、兩端都在圓上的線是直徑，直徑 ＝ 半徑 × 2。沒有通過圓心的線，就不是直徑。',draw:t=>arc(1)+ctr+ln(cx-r,cy,cx+r,cy,DG,3.5)+T(cx,cy-10,'直徑',14,DG)+(()=>{const[a,b]=pt(20),[c,d]=pt(120);return ln(a,b,c,d,RED,2.5,t)+X((a+c)/2,(b+d)/2,8,t)})()+good(310,100,'直徑 ＝ 半徑 × 2',1,15)+bad(310,140,'沒過圓心',t,14)}]})}

/* ===== 四年級 ===== */

/* 部分積：123 × 45 */
{const x0=30,w=180,yA=50,hA=110,hB=40;
 const rectA=f=>`<rect x="${x0}" y="${yA}" width="${w}" height="${hA}" fill="${f}" stroke="${INK}" stroke-width="1.5"/>`,rectB=f=>`<rect x="${x0}" y="${yA+hA}" width="${w}" height="${hB}" fill="${f}" stroke="${INK}" stroke-width="1.5"/>`;
 const lab=T(x0+w/2,yA-10,'123',15)+T(x0-14,yA+hA/2+5,'40',14)+T(x0-12,yA+hA+hB/2+5,'5',14);
add({id:'partprod',g:'g4',ref:'g4-2-0',title:'多位數乘法：123 × 45',desc:'第二排為什麼要往左移一位？',steps:[
 {say:'123 × 45：把 45 拆成 40 和 5，長方形也切成上下兩塊。',draw:t=>rectA(W)+rectB(W)+lab+T(300,90,'45 ＝ 40 ＋ 5',20,INK,'middle',t)},
 {say:'下面那塊：123 × 5 ＝ 615。上面那塊：123 × 40 ＝ 4920。',draw:t=>rectA(ck(t,.5,1)>0?P:W)+rectB(Y)+lab+T(x0+w/2,yA+hA+hB/2+5,'615',15)+T(x0+w/2,yA+hA/2+5,'4920',18,INK,'middle',ck(t,.5,1))+T(300,90,'123 × 5 ＝ 615',17)+T(300,120,'123 × 40 ＝ 4920',17,INK,'middle',ck(t,.5,1))},
 {say:'直式的第二排是 123 × 4，但它其實是 123 × 40，所以 492 要往左一位，個位空著（就是 0）。615 ＋ 4920 ＝ 5535。',draw:t=>rectA(P)+rectB(Y)+lab+C('615',360,70,INK,1,24,22)+C('492',338,104,RED,1,24,22)+T(360,104,'0',22,RED,'middle',t*.5)+ln(270,118,375,118)+C('5535',360,150,INK,t,24,22)+bad(310,200,'492 對齊個位',t)}]})}

/* 無條件進入與捨去 */
{const bus=(x,y,n,o=1,c=Y)=>Gp(o,box(x,y,82,46,c,1,12)+`<circle cx="${x+18}" cy="${y+48}" r="7" fill="${INK}"/><circle cx="${x+64}" cy="${y+48}" r="7" fill="${INK}"/>`+T(x+41,y+29,n,14));
add({id:'roundup',g:'g4',ref:'g4-1-1',title:'坐車和裝箱：進還是捨？',desc:'無條件進入、無條件捨去怎麼選？',steps:[
 {say:'130 人去校外教學，每輛車坐 40 人：130 ÷ 40 ＝ 3 餘 10。3 輛車坐滿了，還剩 10 個人。',draw:t=>[0,1,2].map(i=>bus(20+i*92,60,'40 人',ck(t,i/3,(i+1)/3))).join('')+Array.from({length:10},(_,k)=>dot(300+(k%5)*16,135+Math.floor(k/5)*16,P,6,ck(t,.8,1))).join('')+T(340,180,'還剩 10 人',13,RED,'middle',ck(t,.8,1))},
 {say:'剩下的 10 人也要坐車，不能留在學校，所以要再加 1 輛：無條件進入，要 4 輛。',draw:t=>[0,1,2].map(i=>bus(20+i*92,60,'40 人')).join('')+bus(L(400,296,t),60,'10 人',1,P)+good(200,170,'要 4 輛車',ck(t,.6,1),22)+bad(200,200,'四捨五入 → 3 輛',ck(t,.6,1))},
 {say:'換一題：130 顆蛋，每盒裝 40 顆，可以裝滿幾盒？剩下 10 顆裝不滿一盒，所以是 3 盒：無條件捨去。先問自己：多出來的怎麼辦？',draw:t=>[0,1,2].map(i=>box(30+i*80,60,66,46,Y)+T(63+i*80,89,'40 顆',13)).join('')+box(270,60,66,46,W,1,10,MU).replace('stroke-width="1.5"','stroke-width="1.5" stroke-dasharray="5 4"')+T(303,89,'10 顆',13,MU)+good(200,150,'裝滿 3 盒',t,20)+T(110,200,'要坐車 → 進',15,RED,'middle',t)+T(290,200,'裝不滿 → 捨',15,DG,'middle',t)}]})}

/* 等值分數：摺紙 */
{const paper=(n,k)=>strip(80,70,240,80,n,k,Y);
add({id:'equivfrac',g:'g4',ref:'g4-5-2',title:'等值分數：摺紙看一看',desc:'2/3 ＝ 4/3 嗎？',steps:[
 {say:'一張紙對摺，塗其中 1 份：1/2。',draw:t=>Gp(t,paper(2,1))+T(200,185,'1/2',22)},
 {say:'再對摺一次：全部變成 4 份，塗色的變成 2 份，大小沒變：1/2 ＝ 2/4。',draw:t=>paper(2,1)+[1,3].map(i=>ln(80+60*i,70,80+60*i,150,RED,2,t,'5 4')).join('')+T(200,185,'1/2 ＝ 2/4',22,INK,'middle',t)},
 {say:'再摺一次：全部 8 份，塗色 4 份：1/2 ＝ 2/4 ＝ 4/8。分得越細，全部的份數和塗色的份數一起變多。',draw:t=>paper(4,2)+[1,3,5,7].map(i=>ln(80+30*i,70,80+30*i,150,RED,2,t,'5 4')).join('')+T(200,185,'1/2 ＝ 2/4 ＝ 4/8',22,INK,'middle',t)},
 {say:'所以分子、分母要乘同一個數。2/3 ＝ 4/6，只改分子變成 4/3 就錯了。',draw:t=>paper(8,4)+good(200,185,'分子、分母一起 × 2',1,19)+bad(200,218,'2/3 ＝ 4/3',t)}]})}

/* 立方公分：數積木 */
{const s=26,dx=13,dy=-10,cube=(i,j,k,f=Y,o=1)=>{const x=110+i*s+j*dx,y=190-k*s+j*dy;return Gp(o,`<polygon points="${x},${y-s} ${x+dx},${y-s+dy} ${x+s+dx},${y-s+dy} ${x+s},${y-s}" fill="#fbf0cf" stroke="${INK}" stroke-width="1"/><polygon points="${x+s},${y-s} ${x+s+dx},${y-s+dy} ${x+s+dx},${y+dy} ${x+s},${y}" fill="#ecc36e" stroke="${INK}" stroke-width="1"/>`+rr(x,y-s,s,s,f))};
 const blocks=(n,o=1)=>{let out='',c=0;for(let k=0;k<2;k++)for(let j=2;j>=0;j--)for(let i=0;i<4;i++){if(c<n)out+=cube(i,j,k,k?P:Y,o);c++}return out};
add({id:'cm3',g:'g4',ref:'g4-7-40',u:'體積',nolink:1,title:'體積：數一數小積木',desc:'長 × 寬 × 高是怎麼來的？',steps:[
 {say:'長、寬、高都是 1 公分的小正方體，體積是 1 立方公分。',draw:t=>Gp(t,cube(0,0,0))+T(300,100,'1 立方公分',18,INK,'middle',t)+T(300,128,'長、寬、高都 1 公分',13,MU,'middle',t)},
 {say:'排第一層：一排 4 個，排 3 排，一層是 4 × 3 ＝ 12 個。',draw:t=>blocks(Math.round(12*t))+T(320,90,'一層 4 × 3',17)+T(320,118,'＝ 12 個',17,INK,'middle',ck(t,.8,1))},
 {say:'再疊一層，一共 2 層：12 × 2 ＝ 24 個，體積是 24 立方公分。所以長方體的體積 ＝ 長 × 寬 × 高。',draw:t=>blocks(12+Math.round(12*t))+T(320,80,'4 × 3 × 2',18)+good(320,110,'＝ 24 立方公分',ck(t,.7,1),16)+T(320,150,'長 × 寬 × 高',16,DG,'middle',ck(t,.7,1))}]})}

/* 四邊形包含關係 */
{const sq=(o=1)=>Gp(o,`<rect x="40" y="60" width="90" height="90" fill="${Y}" stroke="${INK}" stroke-width="2"/>`);
 const corners=o=>[[40,60],[130,60],[130,150],[40,150]].map(([x,y],i)=>{const sx=i===1||i===2?-1:1,sy=i>1?-1:1;return`<path d="M${x+12*sx} ${y}v${12*sy}h${-12*sx}" fill="none" stroke="${RED}" stroke-width="2" opacity="${o}"/>`}).join('');
 const ticks=o=>[[85,60,0],[85,150,0],[40,105,1],[130,105,1]].map(([x,y,v])=>v?ln(x-6,y,x+6,y,DG,2.5,o):ln(x,y-6,x,y+6,DG,2.5,o)).join('');
 const venn=o=>Gp(o,`<rect x="160" y="22" width="232" height="200" rx="16" fill="${W}" stroke="${MU}" stroke-dasharray="5 4"/>`+T(200,42,'四邊形',13,MU)+`<ellipse cx="290" cy="130" rx="96" ry="78" fill="#eef3e6" stroke="${DG}" stroke-width="1.5"/>`+T(290,72,'平行四邊形',13,DG)+`<ellipse cx="262" cy="140" rx="52" ry="44" fill="${Y}" fill-opacity=".55" stroke="${INK}"/><ellipse cx="318" cy="140" rx="52" ry="44" fill="${P}" fill-opacity=".55" stroke="${INK}"/>`+T(236,145,'長方形',12)+T(346,145,'菱形',12)+T(290,145,'正方形',12,RED)+`<ellipse cx="180" cy="160" rx="16" ry="34" fill="${B}" fill-opacity=".6" stroke="${INK}"/>`+T(180,206,'梯形',11));
add({id:'quadtree',g:'g4',ref:'g4-4-1',title:'正方形也是長方形嗎？',desc:'四邊形的家族關係圖。',steps:[
 {say:'正方形的四個角都是直角。長方形的條件就是「四個角都是直角」，所以正方形也是長方形。',draw:t=>sq()+corners(t)+T(85,180,'四個角都是直角',13,RED,'middle',t)+T(280,110,'✓ 是長方形',20,RED,'middle',t)},
 {say:'正方形的四條邊也一樣長，所以它也是菱形。',draw:t=>sq()+corners(1)+ticks(t)+T(85,180,'四個角都是直角',13,RED)+T(85,200,'四條邊一樣長',13,DG,'middle',t)+T(280,100,'✓ 是長方形',18,RED)+T(280,135,'✓ 也是菱形',18,DG,'middle',t)},
 {say:'看家族圖：長方形和菱形都是平行四邊形；正方形站在兩個圈圈重疊的地方，兩種都是。梯形只有一組對邊平行，在平行四邊形外面。',draw:t=>sq(.5)+venn(t)}]})}

/* 同周長，不同面積 */
{const u=24,shapes=[[1,5,16,70],[2,4,150,70],[3,3,282,70]];
 const sh=(k,o=1,fill=0)=>{const[h,w,x,y]=shapes[k];let s=`<rect x="${x}" y="${y}" width="${w*u}" height="${h*u}" fill="${W}" stroke="${RED}" stroke-width="3"/>`;for(let i=0;i<w*h&&fill;i++)s+=`<rect x="${x+(i%w)*u+1}" y="${y+Math.floor(i/w)*u+1}" width="${u-2}" height="${u-2}" fill="${Y}"/>`;return Gp(o,s+T(x+w*u/2,175,`${w} × ${h}`,14)+T(x+w*u/2,198,`面積 ${w*h}`,15,DG,'middle',fill?1:0))};
add({id:'sameperim',g:'g4',ref:'g4-7-1',title:'周長一樣，面積一樣嗎？',desc:'12 根火柴圍長方形。',steps:[
 {say:'用 12 根火柴圍長方形，周長都是 12。可以圍成 5 × 1、4 × 2、3 × 3 三種。',draw:t=>[0,1,2].map(k=>sh(k,ck(t,k/3,(k+1)/3))).join('')+T(200,40,'周長都是 12',18,RED,'middle',t)},
 {say:'數一數裡面的小方格：面積分別是 5、8、9。',draw:t=>[0,1,2].map(k=>Gp(1,sh(k,1,0))+Gp(t,sh(k,1,1))).join('')+T(200,40,'周長都是 12',18,RED)},
 {say:'周長一樣，面積不一定一樣。越接近正方形，圍出來的面積越大。',draw:t=>[0,1,2].map(k=>sh(k,1,1)).join('')+good(200,40,'周長相同，面積可以不同',t,18)+`<circle cx="318" cy="106" r="52" fill="none" stroke="${DG}" stroke-width="2.5" stroke-dasharray="5 4" opacity="${t}"/>`}]})}

/* 公里、公尺、公分換算 */
{const track=(t,lap)=>{const a=2*Math.PI*t;return`<ellipse cx="120" cy="125" rx="90" ry="55" fill="#eef3e6" stroke="${DG}" stroke-width="10"/>`+`<circle cx="${120+90*Math.sin(a)}" cy="${125-55*Math.cos(a)}" r="8" fill="${RED}"/>`+T(120,130,'一圈 200 公尺',13,MU)};
 const step=(x,s,o=1)=>Gp(o,box(x,92,92,46,Y,1,12)+T(x+46,121,s,17));
 const pv=(v,o=1)=>['千','百','十','個'].map((h,i)=>R(110+i*48,96,48,56,W)+T(134+i*48,88,h,13,MU)+T(134+i*48,134,v[i],26,v[i]==='0'?RED:INK,'middle',o)).join('');
add({id:'kmconv',g:'g4',ref:'g4-7-50',u:'長度：公里、公尺、公分',nolink:1,title:'公里、公尺、公分怎麼換',desc:'2 公里 30 公尺是幾公尺？',steps:[
 {say:'操場一圈 200 公尺，跑 5 圈是 1000 公尺，就是 1 公里。',draw:t=>{const lap=Math.min(5,Math.floor(t*5)+ (t>=1?0:1));return track((t*5)%1)+T(310,100,`第 ${t>=1?5:Math.floor(t*5)+1} 圈`,20)+T(310,140,`${Math.round(t*1000)} 公尺`,18,RED)+good(310,185,'1 公里 ＝ 1000 公尺',ck(t,.95,1),15)}},
 {say:'換算的階梯：1 公里 ＝ 1000 公尺，1 公尺 ＝ 100 公分。大單位換小單位用乘的，小換大用除的。',draw:t=>step(10,'公里')+step(154,'公尺',ck(t,.3,1))+step(298,'公分',ck(t,.6,1))+T(128,82,'× 1000',14,RED,'middle',ck(t,.2,.5))+T(272,82,'× 100',14,RED,'middle',ck(t,.5,.8))+T(128,165,'÷ 1000',14,DG,'middle',ck(t,.2,.5))+T(272,165,'÷ 100',14,DG,'middle',ck(t,.5,.8))+ln(104,115,152,115,INK,2,ck(t,.2,.5))+ln(248,115,296,115,INK,2,ck(t,.5,.8))},
 {say:'2 公里 30 公尺：2 公里是 2000 公尺，再加 30 公尺，是 2030 公尺。用定位板寫，百位要補 0，不是 230。',draw:t=>pv(['2','0','3','0'],t)+T(200,50,'2 公里 30 公尺 ＝ ？公尺',18)+good(200,190,'2000 ＋ 30 ＝ 2030（公尺）',ck(t,.5,1),18)+bad(200,220,'230 公尺',ck(t,.5,1))},
 {say:'反過來：3500 公尺 ＝ 3000 公尺 ＋ 500 公尺 ＝ 3 公里 500 公尺。公尺換公分也一樣：2 公尺 5 公分 ＝ 205 公分。',draw:t=>good(200,70,'3500 公尺 ＝ 3 公里 500 公尺',t,18)+good(200,125,'2 公尺 5 公分 ＝ 205 公分',ck(t,.4,1),18)+bad(200,175,'2 公尺 5 公分 ＝ 25 公分',ck(t,.4,1))}]})}

/* 跨日時間 */
{const px=h=>40+(h-22)*40,line=ln(40,120,360,120,INK,3)+[[22,'晚上 10 時'],[24,'半夜 12 時'],[30,'早上 6 時']].map(([h,s])=>ln(px(h),110,px(h),130,INK,2)+T(px(h),152,s,12)).join('');
add({id:'overnight',g:'g4',ref:'g4-7-2',title:'跨日時間：晚上 10 時到早上 6 時',desc:'過了半夜 12 時，要分段算。',steps:[
 {say:'晚上 10 時睡覺，隔天早上 6 時起床，睡了多久？過了半夜，就分兩段算。',draw:t=>Gp(t,line)+T(200,60,'晚上 10 時 → 隔天早上 6 時',17)},
 {say:'第一段：晚上 10 時到半夜 12 時，是 2 小時。',draw:t=>line+`<rect x="${px(22)}" y="112" width="${80*t}" height="16" fill="${P}" opacity=".85"/>`+T(px(23),98,'2 小時',15,RED,'middle',t)},
 {say:'第二段：半夜 12 時到早上 6 時，是 6 小時。一共 2 ＋ 6 ＝ 8 小時。用 10 － 6 ＝ 4 就錯了。',draw:t=>line+`<rect x="${px(22)}" y="112" width="80" height="16" fill="${P}" opacity=".85"/>`+T(px(23),98,'2 小時',15,RED)+`<rect x="${px(24)}" y="112" width="${240*t}" height="16" fill="${G}" opacity=".9"/>`+T(px(27),98,'6 小時',15,DG,'middle',t)+good(200,195,'2 ＋ 6 ＝ 8（小時）',ck(t,.6,1),21)+bad(200,225,'10 － 6 ＝ 4',ck(t,.6,1))}]})}
}
