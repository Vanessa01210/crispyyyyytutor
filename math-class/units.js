/* 完整單元：概念教學（長動畫課）＋例題講解＋單元小測驗
   動畫課沿用黑板播放器；step.ask = {q, o:[選項], a:正確的第幾個, h:提示} 是中間的小問題，答對才能下一步 */
{const {Y,P,G,B,INK,W,MU,RED,DG,L,T,R,ck,ln,X,Gp,bad,good}=window.LZ;
const U='g6-circle',add=o=>window.LESSONS.push(Object.assign({g:'g6',unit:U,u:'圓周長與圓面積（完整單元）'},o));
const BL='#3b78c4',dot=(x,y,r=4,f=RED)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const pt=(cx,cy,r,a)=>[cx+r*Math.cos(a*Math.PI/180),cy+r*Math.sin(a*Math.PI/180)];/* 螢幕角度：0 向右、90 向下 */
const arc=(cx,cy,r,a0,a1,st=INK,w=2.5,f='none')=>{const[x0,y0]=pt(cx,cy,r,a0),[x1,y1]=pt(cx,cy,r,a1);return`<path d="M${x0} ${y0}A${r} ${r} 0 ${a1-a0>180?1:0} 1 ${x1} ${y1}" fill="${f}" stroke="${st}" stroke-width="${w}"/>`};
const wedge=(cx,cy,r,a0,a1,f=P,o=1)=>{if(a1-a0>=359.9)return`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}" stroke="${INK}" stroke-width="2" opacity="${o}"/>`;if(a1<=a0)return'';const[x0,y0]=pt(cx,cy,r,a0),[x1,y1]=pt(cx,cy,r,a1);return`<path d="M${cx} ${cy}L${x0} ${y0}A${r} ${r} 0 ${a1-a0>180?1:0} 1 ${x1} ${y1}Z" fill="${f}" stroke="${INK}" stroke-width="2" opacity="${o}"/>`};
const circ=(cx,cy,r,f=W,o=1)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}" stroke="${INK}" stroke-width="2.5" opacity="${o}"/>`;
const say=(x,y,s,sz=17,c=INK)=>T(x,y,s,sz,c);

/* ===== Part A 概念教學 ===== */

/* A1 認識圓 */
{const cx=130,cy=120,r=80;
 add({id:'cu1',ref:'g6-4-1',title:'① 認識圓：圓心、半徑、直徑',desc:'圓規畫一圈，認識圓的各個部分。',steps:[
 {say:'先來認識圓！用圓規畫圓，針插的地方叫做「圓心」，筆繞一圈就畫出一個圓。',draw:t=>{const a=-90+360*t,[x,y]=pt(cx,cy,r,a);return arc(cx,cy,r,-90,Math.max(-89.9,a))+(t>=.99?circ(cx,cy,r):'')+dot(cx,cy,5)+ln(cx,cy,x,y,DG,3)+T(cx,cy+22,'圓心',14,RED)}},
 {say:'從圓心拉一條直直的線，連到圓上，這條線叫做「半徑」。',draw:t=>circ(cx,cy,r)+dot(cx,cy,5)+ln(cx,cy,cx+r*t,cy,DG,4)+T(cx+r/2,cy-10,'半徑',15,DG,'middle',t)},
 {say:'拉拉看，把半徑轉一圈。不管轉到哪裡，半徑都一樣長喔！',pull:'拉：把半徑轉一圈',draw:t=>{const[x,y]=pt(cx,cy,r,360*t);return circ(cx,cy,r)+dot(cx,cy,5)+ln(cx,cy,x,y,DG,4)+T(320,110,'半徑',16,DG)+T(320,136,'一直都是 5 公分',15)}},
 {say:'穿過圓心、兩頭都碰到圓的線，叫做「直徑」。注意喔，一定要穿過圓心才算！',draw:t=>circ(cx,cy,r)+dot(cx,cy,5)+ln(cx-r,cy,cx-r+2*r*t,cy,BL,4)+T(cx,cy-10,'直徑',15,BL,'middle',t)},
 {say:'仔細看，一條直徑裡面藏了幾條半徑？',ask:{q:'直徑是半徑的幾倍？',o:['1 倍','2 倍','3 倍'],a:1,h:'看看直徑被圓心分成幾段？'},draw:t=>circ(cx,cy,r)+ln(cx-r,cy,cx,cy,DG,5)+ln(cx,cy,cx+r,cy,'#c79a2a',5)+dot(cx,cy,5)+T(cx-r/2,cy-10,'半徑',13,DG)+T(cx+r/2,cy-10,'半徑',13,'#a5801f')},
 {say:'沒錯！直徑 ＝ 半徑 × 2；反過來，半徑 ＝ 直徑 ÷ 2。這兩句等一下會一直用到喔。',draw:t=>circ(cx,cy,r)+ln(cx-r,cy,cx+r,cy,BL,4)+dot(cx,cy,5)+good(310,100,'直徑 ＝ 半徑 × 2',t,16)+good(310,132,'半徑 ＝ 直徑 ÷ 2',t,16)},
 {say:'考考你：直徑 12 公分的圓，半徑是多少？',ask:{q:'直徑 12 公分，半徑是幾公分？',o:['24','12','6'],a:2,h:'半徑 ＝ 直徑 ÷ 2'},draw:t=>circ(cx,cy,r)+ln(cx-r,cy,cx+r,cy,BL,4)+dot(cx,cy,5)+T(cx,cy-10,'直徑 12',15,BL)+T(310,120,'半徑 ＝ ？',18)}]})}

/* A2 圓周長怎麼量 */
{const r=30,C0=2*Math.PI*r,x0=40,gy=200,cy=gy-r;
 const roll=(t,rr=r)=>{const C=2*Math.PI*rr,cx=x0+C*t,[px,py]=pt(cx,gy-rr,rr,90-360*t);return ln(20,gy,390,gy,INK,2)+ln(x0,gy,cx,gy,RED,5)+circ(cx,gy-rr,rr,'#fbe7b0')+ln(cx,gy-rr,px,py,MU,1.5)+dot(px,py,6)};
 const dias=(k,rr=r,y=gy+14)=>Array.from({length:3},(_,i)=>`<rect x="${x0+i*2*rr}" y="${y}" width="${2*rr-2}" height="9" rx="3" fill="${[G,B,P][i]}" opacity="${ck(k,i/3,(i+1)/3)}"/>`).join('')+T(x0+6*rr+6,y+9,'多一點',11,RED,'start',ck(k,.95,1));
 add({id:'cu2',ref:'g6-4-0',title:'② 圓周長怎麼量？圓周率的祕密',desc:'讓圓滾一圈，發現 3.14 是怎麼來的。',steps:[
 {say:'圓繞一圈的長度，叫做「圓周長」。可是尺是直的，圓是彎的，要怎麼量？',draw:t=>circ(200,110,70,'#fbe7b0')+arc(200,110,70,-90,-90+360*t,RED,6)+T(200,215,'這一圈有多長？',17,RED,'middle',t)},
 {say:'有個好方法：在圓的最下面點一個紅點，讓圓在地上滾一圈。拉拉看！',pull:'拉：讓圓滾一圈',dur:3000,draw:t=>roll(t)},
 {say:'紅點又回到最下面了！滾過的這條紅線，就是把圓周拉直的長度，也就是圓周長。',draw:t=>roll(1)+T(x0+C0/2,gy-70,'這段就是圓周長',15,RED,'middle',t)},
 {say:'我們拿這個圓的「直徑」去量這條紅線，看看可以放幾個。拉拉看！',pull:'拉：用直徑去量',draw:t=>roll(1)+dias(t)},
 {say:'放了 3 個直徑，還多一點點！這一點點大約是 0.14 個直徑。',draw:t=>roll(1)+dias(1)+T(240,80,'大約 3.14 個直徑',18,DG,'middle',t)},
 {say:'是不是只有這個圓這樣？換一個大一點的圓試試看。拉拉看！',pull:'拉：換一個大圓',draw:t=>{const rr=L(20,34,t);return roll(1,rr)+dias(1,rr)+T(300,60,'換一個大一點的圓',14,MU)}},
 {say:'不管圓多大多小，圓周長都是直徑的 3.14 倍多一點。這個 3.14…，就叫做「圓周率」。',draw:t=>roll(1)+dias(1)+good(240,70,'圓周長 ÷ 直徑 ＝ 3.14…',t,18)+T(240,100,'這個數叫「圓周率」',15,DG,'middle',t)},
 {say:'來確認一下！',ask:{q:'圓周長大約是直徑的幾倍？',o:['2 倍','3.14 倍','4 倍'],a:1,h:'剛剛用直徑去量，放了 3 個還多一點點。'},draw:t=>roll(1)+dias(1)}]})}

/* A3 圓周長公式 */
{const cx=110,cy=120,r=70;
 add({id:'cu3',ref:'g6-4-0',title:'③ 圓周長公式：正著算、倒著算',desc:'知道直徑、半徑、圓周長，互相換來換去。',steps:[
 {say:'既然圓周長是直徑的 3.14 倍，算法就出來了：圓周長 ＝ 直徑 × 3.14。',draw:t=>circ(cx,cy,r)+ln(cx-r,cy,cx+r,cy,BL,4)+T(cx,cy-10,'直徑',14,BL)+good(300,110,'圓周長',t,18)+good(300,138,'＝ 直徑 × 3.14',t,18)},
 {say:'例如直徑 10 公分：10 × 3.14 ＝ 31.4，圓周長就是 31.4 公分。',draw:t=>circ(cx,cy,r)+ln(cx-r,cy,cx+r,cy,BL,4)+T(cx,cy-10,'10 公分',14,BL)+arc(cx,cy,r,-90,-90+359*t,RED,5)+good(300,124,'10 × 3.14 ＝ 31.4',t,17)},
 {say:'如果題目只給半徑呢？先把半徑 × 2 變成直徑。所以也可以寫成：圓周長 ＝ 半徑 × 2 × 3.14。',draw:t=>circ(cx,cy,r)+ln(cx,cy,cx+r,cy,DG,4)+T(cx+r/2,cy-10,'半徑',14,DG)+good(300,110,'圓周長',t,17)+good(300,138,'＝ 半徑 × 2 × 3.14',t,16)},
 {say:'半徑 5 公分，先翻一倍變成直徑 10，再乘 3.14。拉拉看！',pull:'拉：把半徑變成直徑',draw:t=>circ(cx,cy,r)+ln(cx,cy,cx+r,cy,DG,4)+ln(cx,cy,cx-r*t,cy,BL,4)+T(cx+r/2,cy-10,'5',14,DG)+T(cx-r/2,cy-10,t>.5?'5':'',14,BL)+T(300,110,t>.9?'5 × 2 ＝ 10':'',17,INK)+T(300,140,t>.9?'10 × 3.14 ＝ 31.4':'',17,DG)},
 {say:'換你算算看！',ask:{q:'半徑 3 公分的圓，圓周長是多少公分？',o:['9.42','18.84','28.26'],a:1,h:'半徑要先 × 2 變成直徑：3 × 2 × 3.14'},draw:t=>circ(cx,cy,r)+ln(cx,cy,cx+r,cy,DG,4)+T(cx+r/2,cy-10,'3',14,DG)+T(300,124,'圓周長 ＝ ？',18)},
 {say:'反過來想：已經知道圓周長，要找直徑？乘法倒回去就是除法：直徑 ＝ 圓周長 ÷ 3.14。',draw:t=>circ(cx,cy,r)+arc(cx,cy,r,-90,269,RED,5)+good(290,110,'直徑',t,17)+good(290,138,'＝ 圓周長 ÷ 3.14',t,16)},
 {say:'例如圓周長 25.12 公分：25.12 ÷ 3.14 ＝ 8，直徑是 8 公分，半徑就是 8 ÷ 2 ＝ 4 公分。拉拉看！',pull:'拉：一步一步倒回去',draw:t=>circ(cx,cy,r)+arc(cx,cy,r,-90,269,RED,5)+T(300,90,'25.12 ÷ 3.14',16,INK,'middle',ck(t,0,.3))+T(300,118,'＝ 8（直徑）',16,BL,'middle',ck(t,.3,.6))+T(300,150,'8 ÷ 2 ＝ 4（半徑）',16,DG,'middle',ck(t,.6,1))+ln(cx,cy,cx+r*ck(t,.6,1),cy,DG,4)},
 {say:'最後一題！',ask:{q:'圓周長 62.8 公分，半徑是幾公分？',o:['20','10','31.4'],a:1,h:'先 ÷ 3.14 得到直徑，再 ÷ 2 得到半徑。'},draw:t=>circ(cx,cy,r)+arc(cx,cy,r,-90,269,RED,5)+T(300,124,'圓周長 62.8',17,RED)}]})}

/* A4 圓面積怎麼來：切披薩拼長方形 */
{const r=60,ccx=95,ccy=120,x0=190,yA=92;
 const piece=(n,k,t)=>{const th=360/n,mid=(k+.5)*th,c=2*r*Math.sin(Math.PI/n),j=Math.floor(k/2),up=k%2===0,tx=up?x0+j*c+c/2:x0+(j+1)*c,ty=up?yA:yA+r*Math.cos(Math.PI/n),tr=up?90:270,rot0=mid,rot1=tr+360*Math.round((mid-tr)/360),x=L(ccx,tx,t),y=L(ccy,ty,t),rot=L(rot0,rot1,t);
  const[a1,b1]=[r*Math.cos(-th/2*Math.PI/180),r*Math.sin(-th/2*Math.PI/180)],[a2,b2]=[r*Math.cos(th/2*Math.PI/180),r*Math.sin(th/2*Math.PI/180)];
  return`<path d="M0 0L${a1} ${b1}A${r} ${r} 0 0 1 ${a2} ${b2}Z" transform="translate(${x} ${y}) rotate(${rot})" fill="${k%2?P:Y}" stroke="${INK}" stroke-width="${n>16?.8:1.5}"/>`};
 const pizza=(n,t)=>Array.from({length:n},(_,k)=>piece(n,k,t)).join('');
 const rectLab=o=>Gp(o,`<path d="M${x0} ${yA+r+12}h${Math.PI*r}" stroke="${RED}" stroke-width="2"/>`+T(x0+Math.PI*r/2,yA+r+30,'長 ＝ 圓周長的一半',13,RED)+`<path d="M${x0-10} ${yA}v${r}" stroke="${DG}" stroke-width="2"/>`+T(x0-14,yA+r/2+5,'寬 ＝ 半徑',12,DG,'end'));
 add({id:'cu4',ref:'g6-4-0',title:'④ 圓面積怎麼來？切披薩拼長方形',desc:'切得越細，越像長方形。',steps:[
 {say:'圓面積就是圓裡面塗滿的大小。可是圓是彎的，沒辦法數方格，怎麼辦呢？',draw:t=>circ(200,120,80,'#fbe7b0',t)+T(200,226,'圓裡面有多大？',16)},
 {say:'我們把圓像披薩一樣，切成 8 片。',draw:t=>pizza(8,0)+[...Array(4)].map((_,k)=>{const[a,b]=pt(ccx,ccy,r,k*45),[c,d]=pt(ccx,ccy,r,k*45+180);return ln(a,b,c,d,INK,1.5,t)}).join('')},
 {say:'把披薩一片朝上、一片朝下，排成一排。拉拉看！',pull:'拉：把披薩排成一排',draw:t=>pizza(8,t)},
 {say:'有點像長方形，可是邊邊還是波浪狀。切更多片試試看！拉拉看！',pull:'拉：切更多片（8 → 16 → 32）',draw:t=>{const n=t<.33?8:t<.66?16:32;return pizza(n,1)+T(290,60,`切成 ${n} 片`,16,RED)}},
 {say:'切得越細，就越像一個長方形！而且它的大小，跟原本的圓一模一樣，因為只是把披薩搬了位置。',draw:t=>pizza(32,1)+T(290,60,'越來越像長方形',16,DG,'middle',t)},
 {say:'這個長方形的長是多少？上面一排、下面一排，各用掉一半的圓周，所以長 ＝ 圓周長的一半 ＝ 半徑 × 3.14。',draw:t=>pizza(32,1)+rectLab(t)},
 {say:'寬呢？就是一片披薩的長度，也就是半徑！',draw:t=>pizza(32,1)+rectLab(1)+T(290,46,'寬 ＝ 半徑',16,DG,'middle',t)},
 {say:'長方形面積 ＝ 長 × 寬 ＝ 半徑 × 3.14 × 半徑。所以 圓面積 ＝ 半徑 × 半徑 × 3.14！',draw:t=>pizza(32,1)+rectLab(1)+good(290,40,'圓面積 ＝ 半徑 × 半徑 × 3.14',t,15)},
 {say:'算算看！',ask:{q:'半徑 10 公分的圓，面積是多少平方公分？',o:['62.8','314','31.4'],a:1,h:'半徑 × 半徑 × 3.14 ＝ 10 × 10 × 3.14'},draw:t=>circ(200,115,80,'#fbe7b0')+ln(200,115,280,115,DG,4)+T(240,105,'10',15,DG)}]})}

/* A5 扇形 */
{const cx=120,cy=125,r=85;
 const lab=a=>{const f={90:'1/4',180:'1/2',120:'1/3',60:'1/6',360:'1',45:'1/8',270:'3/4'}[a];return f?`＝ 圓的 ${f}`:`＝ 圓的 ${a}/360`};
 add({id:'cu5',ref:'g6-4-3',title:'⑤ 扇形：圓的幾分之幾',desc:'弧長、扇形面積、扇形周長一次搞懂。',steps:[
 {say:'從圓切下一塊，像一片披薩，就叫做「扇形」。兩條半徑夾住的角，叫做「圓心角」。',draw:t=>circ(cx,cy,r)+wedge(cx,cy,r,-90,-90+90*t)+T(cx+18,cy-18,'圓心角',13,RED,'start',t)},
 {say:'拉開圓心角，看看扇形是整個圓的幾分之幾。拉拉看！',pull:'拉：拉開圓心角',draw:t=>{const a=Math.round(360*t/15)*15;return circ(cx,cy,r)+wedge(cx,cy,r,-90,-90+a)+T(310,100,`圓心角 ${a}°`,17)+T(310,130,lab(a),16,RED)}},
 {say:'一整圈是 360°。90° 就是 360° 的 1/4，所以這個扇形是圓的 1/4。',draw:t=>circ(cx,cy,r)+wedge(cx,cy,r,-90,0)+good(310,110,'90 ÷ 360 ＝ 1/4',t,17)},
 {say:'換你！',ask:{q:'圓心角 120° 的扇形，是圓的幾分之幾？',o:['1/4','1/3','1/2'],a:1,h:'120 ÷ 360 ＝ ？'},draw:t=>circ(cx,cy,r)+wedge(cx,cy,r,-90,30)+T(310,120,'120°',18)},
 {say:'扇形是圓的幾分之幾，弧長和面積就是圓的幾分之幾！半徑 10 的圓，圓周長 62.8、面積 314。90° 的扇形：弧長 ＝ 62.8 × 1/4 ＝ 15.7，面積 ＝ 314 × 1/4 ＝ 78.5。',draw:t=>circ(cx,cy,r)+wedge(cx,cy,r,-90,0)+arc(cx,cy,r,-90,0,RED,5)+T(310,90,'弧長 ＝ 62.8 × 1/4',13,RED,'middle',t)+T(310,112,'＝ 15.7',15,RED,'middle',t)+T(310,146,'面積 ＝ 314 × 1/4',13,DG,'middle',t)+T(310,168,'＝ 78.5',15,DG,'middle',t)},
 {say:'那扇形的「周長」呢？用手指沿著扇形的邊走一圈。拉拉看！',pull:'拉：沿著邊走一圈',draw:t=>{const len=2*r+Math.PI*r/2,path=`M${cx} ${cy}L${cx} ${cy-r}A${r} ${r} 0 0 1 ${cx+r} ${cy}Z`;return circ(cx,cy,r)+wedge(cx,cy,r,-90,0)+`<path d="${path}" fill="none" stroke="${RED}" stroke-width="5" stroke-dasharray="${len}" stroke-dashoffset="${len*(1-t)}"/>`}},
 {say:'走一圈經過了：一段弧，再加上兩條半徑！扇形周長 ＝ 15.7 ＋ 10 ＋ 10 ＝ 35.7。很多人只算弧長，忘了加半徑喔！',draw:t=>circ(cx,cy,r)+wedge(cx,cy,r,-90,0)+`<path d="M${cx} ${cy}L${cx} ${cy-r}A${r} ${r} 0 0 1 ${cx+r} ${cy}Z" fill="none" stroke="${RED}" stroke-width="4"/>`+good(310,110,'15.7 ＋ 10 ＋ 10',t,16)+good(310,138,'＝ 35.7',t,18)+bad(310,176,'只算 15.7',t,13)},
 {say:'最後確認！',ask:{q:'半徑 10、圓心角 90° 的扇形，周長是多少？',o:['15.7','25.7','35.7'],a:2,h:'弧長 15.7，還要加兩條半徑。'},draw:t=>circ(cx,cy,r)+wedge(cx,cy,r,-90,0)+T(310,120,'周長 ＝ ？',18)}]})}

/* A6 組合圖形 */
{const sq=(x,y,s,f=W)=>`<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${f}" stroke="${INK}" stroke-width="2"/>`;
 const semi=(cx,cy,r,f=Y)=>`<path d="M${cx-r} ${cy}A${r} ${r} 0 0 1 ${cx+r} ${cy}Z" fill="${f}" stroke="${INK}" stroke-width="2"/>`;
 const track=(x,y,len,d,f=Y,gap=0)=>{const r=d/2;return`<rect x="${x}" y="${y}" width="${len}" height="${d}" fill="${f}" stroke="none"/>`+ln(x,y,x+len,y,INK,2)+ln(x,y+d,x+len,y+d,INK,2)+`<path d="M${x-gap} ${y}A${r} ${r} 0 0 0 ${x-gap} ${y+d}Z" fill="${P}" stroke="${INK}" stroke-width="2"/><path d="M${x+len+gap} ${y}A${r} ${r} 0 0 1 ${x+len+gap} ${y+d}Z" fill="${P}" stroke="${INK}" stroke-width="2"/>`};
 add({id:'cu6',ref:'g6-4-2',title:'⑥ 組合圖形：半圓、跑道、陰影',desc:'把圖形拆開，再用學過的公式算。',steps:[
 {say:'考試最愛考組合圖形：半圓、跑道形、還有陰影面積。別怕，拆開來就是學過的東西！',draw:t=>Gp(t,semi(70,120,45)+track(170,85,70,60)+sq(310,80,70,B)+`<path d="M310 150v-70a70 70 0 0 1 70 70z" fill="${W}" stroke="${INK}" stroke-width="2"/>`)},
 {say:'先看半圓。半圓的周長是什麼？用手指沿著半圓走一圈。拉拉看！',pull:'拉：沿著半圓走一圈',draw:t=>{const r=90,cx=150,cy=180,len=Math.PI*r+2*r;return semi(cx,cy,r)+`<path d="M${cx-r} ${cy}A${r} ${r} 0 0 1 ${cx+r} ${cy}Z" fill="none" stroke="${RED}" stroke-width="5" stroke-dasharray="${len}" stroke-dashoffset="${len*(1-t)}"/>`+T(cx,cy+22,'直徑 10',14)}},
 {say:'走了一段彎彎的弧，再走回直直的直徑！半圓周長 ＝ 圓周長的一半 ＋ 直徑 ＝ 31.4 ÷ 2 ＋ 10 ＝ 25.7。',draw:t=>semi(150,180,90)+T(150,202,'直徑 10',14)+good(320,100,'31.4 ÷ 2 ＋ 10',t,15)+good(320,128,'＝ 25.7',t,18)+bad(320,166,'忘了加直徑：15.7',t,12)},
 {say:'換你！',ask:{q:'直徑 10 的半圓，周長是多少？',o:['15.7','25.7','31.4'],a:1,h:'彎的部分 15.7，還要加上直的直徑 10。'},draw:t=>semi(150,180,90)+T(150,202,'直徑 10',14)},
 {say:'再看跑道形：中間是長方形，兩邊各一個半圓。把兩個半圓合起來看看。拉拉看！',pull:'拉：把兩個半圓合起來',draw:t=>{const x=130,y=70,len=140,d=100,r=50;return`<rect x="${x}" y="${y}" width="${len}" height="${d}" fill="${Y}" stroke="${INK}" stroke-width="2"/>`+`<path d="M${x} ${y}A${r} ${r} 0 0 0 ${x} ${y+d}Z" transform="translate(${L(0,-60,t)} ${L(0,90,t)*0})" fill="${P}" stroke="${INK}" stroke-width="2"/>`+`<path d="M${x+len} ${y}A${r} ${r} 0 0 1 ${x+len} ${y+d}Z" transform="translate(${L(0,-len-60,t)+0} 0)" fill="${P}" stroke="${INK}" stroke-width="2"/>`+T(x+len/2,y+d+22,'直線 20',14)+T(x+len+14,y+d/2,'直徑 10',13,INK,'start')+T(60,40,t>.9?'兩個半圓 ＝ 一個圓！':'',15,RED,'start')}},
 {say:'所以跑道周長 ＝ 兩條直線 ＋ 一個圓的圓周長 ＝ 20 × 2 ＋ 31.4 ＝ 71.4。跑道面積 ＝ 長方形 ＋ 一個圓 ＝ 20 × 10 ＋ 5 × 5 × 3.14 ＝ 278.5。',draw:t=>track(150,70,120,90)+T(210,182,'20',14)+good(200,212,'周長：20 × 2 ＋ 31.4 ＝ 71.4',t,14)+good(200,234,'面積：20 × 10 ＋ 78.5 ＝ 278.5',t,14)},
 {say:'最後是陰影面積：正方形拿走一個四分之一圓，剩下的就是陰影。拉拉看！',pull:'拉：拿走四分之一圓',draw:t=>{const x=110,y=40,s=170;return`<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${B}" stroke="${INK}" stroke-width="2"/>`+`<path d="M${x} ${y+s}v${-s}a${s} ${s} 0 0 1 ${s} ${s}z" fill="${W}" stroke="${INK}" stroke-width="1.5"/>`+`<path d="M${x} ${y+s}v${-s}a${s} ${s} 0 0 1 ${s} ${s}z" transform="translate(${-90*t} ${20*t})" fill="${Y}" stroke="${INK}" stroke-width="2" opacity="${1-.4*t}"/>`+T(x+s/2,y+s+20,'10',14)+T(x+s+14,y+s/2,'10',14)}},
 {say:'陰影面積就是「大的減小的」：正方形 10 × 10 ＝ 100，四分之一圓 10 × 10 × 3.14 ÷ 4 ＝ 78.5，陰影 ＝ 100 － 78.5 ＝ 21.5。',draw:t=>{const x=60,y=40,s=170;return`<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${B}" stroke="${INK}" stroke-width="2"/>`+`<path d="M${x} ${y+s}v${-s}a${s} ${s} 0 0 1 ${s} ${s}z" fill="${W}" stroke="${INK}" stroke-width="2"/>`+good(320,90,'100 － 78.5',t,16)+good(320,118,'＝ 21.5',t,18)}},
 {say:'恭喜完成概念課！最後一題：',ask:{q:'邊長 10 的正方形，拿走半徑 10 的四分之一圓，剩下的面積是多少？',o:['78.5','21.5','68.6'],a:1,h:'正方形 100 － 四分之一圓 78.5'},draw:t=>`<rect x="110" y="40" width="170" height="170" fill="${B}" stroke="${INK}" stroke-width="2"/><path d="M110 210v-170a170 170 0 0 1 170 170z" fill="${W}" stroke="${INK}" stroke-width="2"/>`}]})}

/* ===== Part B 例題講解：看圖 → 圈已知 → 選公式 → 計算 → 檢查單位 ===== */
const EX=[];
const ring=(x,y,w,t)=>`<rect x="${x-w/2}" y="${y-16}" width="${w}" height="24" rx="12" fill="none" stroke="${RED}" stroke-width="3" stroke-dasharray="${2*(w+24)*t} 400"/>`;
const ex=(o)=>{EX.push(o.id);add({id:o.id,ref:o.ref,title:o.title,desc:o.q,steps:[
 {say:'題目：'+o.q+' 先看圖，想想看題目要問什麼。',draw:t=>Gp(t,o.fig())},
 {say:'第一步，圈出題目給的數字：'+o.given+'。拉拉看！',pull:'拉：圈出已知',draw:t=>o.fig()+o.rings.map(([x,y,w])=>ring(x,y,w,t)).join('')},
 {say:'第二步，要用哪個方法？',ask:{q:o.ask.q,o:o.ask.o,a:o.ask.a,h:o.ask.h},draw:t=>o.fig()+o.rings.map(([x,y,w])=>ring(x,y,w,1)).join('')},
 {say:'第三步，一步一步算：'+o.calc.join('，')+'。',draw:t=>o.fig(.12)+o.calc.map((s,i)=>T(200,56+i*36,s,16,i===o.calc.length-1?DG:INK,'middle',ck(t,i/o.calc.length,(i+1)/o.calc.length))).join('')},
 {say:'第四步，檢查單位：'+o.unit+' 答案是 '+o.ans+'。'+(o.tip||''),draw:t=>o.fig(.55)+good(o.cx||300,110,o.ans,t,o.ans.length>10?17:22)+T(o.cx||300,146,o.unitShort,14,MU,'middle',t)+(o.trap?bad(o.cx||300,190,o.trap,t,13):'')}]})};
{const C=(cx,cy,r,f='#fbe7b0',op=1)=>circ(cx,cy,r,f,op);
 ex({id:'ue1',ref:'g6-4-0',title:'例題 1：已知半徑，求圓周長',q:'一個圓的半徑是 4 公分，圓周長是多少公分？',given:'半徑 4 公分',fig:(o=1)=>Gp(o,C(110,120,70)+ln(110,120,180,120,DG,4)+T(145,110,'4 公分',14,DG)),rings:[[145,110,64]],
  ask:{q:'要求圓周長，要用哪一個算式？',o:['4 × 4 × 3.14','4 × 2 × 3.14','4 × 3.14'],a:1,h:'圓周長 ＝ 直徑 × 3.14，半徑要先 × 2。'},calc:['半徑 4 × 2 ＝ 直徑 8','8 × 3.14 ＝ 25.12'],ans:'25.12 公分',unit:'圓周長是長度，單位是「公分」。',unitShort:'長度 → 公分',trap:'4 × 4 × 3.14 是面積',tip:''});
 ex({id:'ue2',ref:'g6-4-1',title:'例題 2：已知直徑，求圓面積',q:'一個圓的直徑是 12 公分，面積是多少平方公分？',given:'直徑 12 公分',fig:(o=1)=>Gp(o,C(110,120,70)+ln(40,120,180,120,BL,4)+T(110,110,'12 公分',14,BL)),rings:[[110,110,70]],
  ask:{q:'第一件事要做什麼？',o:['直接 12 × 12 × 3.14','先算半徑 12 ÷ 2 ＝ 6','12 × 3.14'],a:1,h:'面積要用半徑 × 半徑，題目給的是直徑。'},calc:['半徑 ＝ 12 ÷ 2 ＝ 6','6 × 6 ＝ 36','36 × 3.14 ＝ 113.04'],ans:'113.04 平方公分',unit:'面積的單位是「平方公分」。',unitShort:'面積 → 平方公分',trap:'12 × 12 × 3.14 多算了 4 倍'});
 ex({id:'ue3',ref:'g6-4-0',title:'例題 3：已知圓周長，求半徑',q:'一個圓的圓周長是 37.68 公分，半徑是多少公分？',given:'圓周長 37.68 公分',fig:(o=1)=>Gp(o,C(110,120,70)+arc(110,120,70,-90,269,RED,5)+T(110,215,'圓周長 37.68',14,RED)),rings:[[110,210,110]],
  ask:{q:'知道圓周長，要怎麼求直徑？',o:['37.68 × 3.14','37.68 ÷ 3.14','37.68 ÷ 2'],a:1,h:'圓周長 ＝ 直徑 × 3.14，倒回去用除法。'},calc:['直徑 ＝ 37.68 ÷ 3.14 ＝ 12','半徑 ＝ 12 ÷ 2 ＝ 6'],ans:'6 公分',unit:'半徑是長度，單位是「公分」。',unitShort:'長度 → 公分',trap:'只算到直徑 12 就停了'});
 ex({id:'ue4',ref:'g6-4-2',title:'例題 4：半圓的周長',q:'一個半圓的直徑是 8 公分，半圓的周長是多少公分？',given:'直徑 8 公分',fig:(o=1)=>Gp(o,`<path d="M30 170A80 80 0 0 1 190 170Z" fill="${Y}" stroke="${INK}" stroke-width="2"/>`+T(110,192,'8 公分',14,BL)),rings:[[110,188,70]],
  ask:{q:'半圓周長包含哪些部分？',o:['只有彎的那段','彎的那段 ＋ 直徑','整個圓的圓周長'],a:1,h:'用手指沿著半圓走一圈，會走過直直的直徑。'},calc:['彎的部分：8 × 3.14 ÷ 2 ＝ 12.56','再加直徑：12.56 ＋ 8 ＝ 20.56'],ans:'20.56 公分',unit:'周長的單位是「公分」。',unitShort:'長度 → 公分',trap:'只算彎的 12.56'});
 ex({id:'ue5',ref:'g6-4-3',title:'例題 5：扇形的周長',q:'半徑 6 公分、圓心角 120° 的扇形，周長是多少公分？',given:'半徑 6 公分、圓心角 120°',fig:(o=1)=>Gp(o,wedge(110,130,85,-90,30,P)+T(140,92,'120°',13,RED)+T(70,140,'6',14,DG)),rings:[[140,88,50],[70,136,30]],
  ask:{q:'120° 是圓的幾分之幾？',o:['1/4','1/3','1/2'],a:1,h:'120 ÷ 360'},calc:['弧長：6 × 2 × 3.14 × 1/3 ＝ 12.56','加兩條半徑：12.56 ＋ 6 ＋ 6 ＝ 24.56'],ans:'24.56 公分',unit:'周長的單位是「公分」。',unitShort:'長度 → 公分',trap:'忘了加兩條半徑：12.56'});
 ex({id:'ue6',ref:'g6-4-2',title:'例題 6：跑道的周長和面積',q:'跑道中間是長 30 公尺、寬 20 公尺的長方形，兩頭是半圓，周長和面積各是多少？',given:'長 30 公尺、寬 20 公尺',fig:(o=1)=>Gp(o,`<rect x="70" y="80" width="90" height="60" fill="${Y}"/>`+ln(70,80,160,80,INK,2)+ln(70,140,160,140,INK,2)+`<path d="M70 80A30 30 0 0 0 70 140Z" fill="${P}" stroke="${INK}" stroke-width="2"/><path d="M160 80A30 30 0 0 1 160 140Z" fill="${P}" stroke="${INK}" stroke-width="2"/>`+T(115,160,'30',14)+T(205,115,'20',14)),rings:[[115,156,40],[205,111,40]],
  ask:{q:'兩頭的兩個半圓合起來是什麼？',o:['一個直徑 20 的圓','一個直徑 30 的圓','兩個圓'],a:0,h:'半圓的直徑就是跑道的寬 20。'},calc:['周長：30 × 2 ＋ 20 × 3.14','＝ 60 ＋ 62.8 ＝ 122.8 公尺','面積：30 × 20 ＋ 10 × 10 × 3.14','＝ 600 ＋ 314 ＝ 914 平方公尺'],cx:290,ans:'周長 122.8、面積 914',unit:'周長是「公尺」，面積是「平方公尺」，兩個單位不一樣喔！',unitShort:'公尺／平方公尺',trap:'半圓用 30 當直徑'});
 ex({id:'ue7',ref:'g6-4-3',title:'例題 7：陰影面積',q:'邊長 8 公分的正方形裡，有一個半徑 8 公分的四分之一圓，陰影面積是多少？',given:'邊長 8 公分、半徑 8 公分',fig:(o=1)=>Gp(o,`<rect x="40" y="40" width="150" height="150" fill="${B}" stroke="${INK}" stroke-width="2"/><path d="M40 190v-150a150 150 0 0 1 150 150z" fill="${W}" stroke="${INK}" stroke-width="2"/>`+T(115,210,'8 公分',14)),rings:[[115,206,64]],
  ask:{q:'陰影面積怎麼算？',o:['正方形 ＋ 四分之一圓','正方形 － 四分之一圓','四分之一圓 × 4'],a:1,h:'陰影是正方形挖掉白色的四分之一圓。'},calc:['正方形：8 × 8 ＝ 64','四分之一圓：8 × 8 × 3.14 ÷ 4 ＝ 50.24','陰影：64 － 50.24 ＝ 13.76'],ans:'13.76 平方公分',unit:'面積的單位是「平方公分」。',unitShort:'面積 → 平方公分',trap:'四分之一圓忘了 ÷ 4'});
 ex({id:'ue8',ref:'g6-4-0',title:'例題 8：輪子滾了多遠',q:'腳踏車輪子的直徑是 50 公分，輪子滾了 10 圈，腳踏車前進了幾公尺？',given:'直徑 50 公分、滾 10 圈',fig:(o=1)=>Gp(o,C(100,120,60,'#e9d8c4')+C(100,120,14,W)+ln(40,120,160,120,BL,3)+T(100,110,'50 公分',13,BL)+ln(20,182,200,182,INK,2)+T(100,206,'滾 10 圈',14)),rings:[[100,106,70],[100,202,64]],
  ask:{q:'輪子滾一圈，前進多遠？',o:['一個直徑','一個圓周長','一個半徑'],a:1,h:'想想剛剛「讓圓滾一圈」的動畫。'},calc:['滾一圈：50 × 3.14 ＝ 157 公分','滾 10 圈：157 × 10 ＝ 1570 公分','1570 公分 ＝ 15.7 公尺'],ans:'15.7 公尺',unit:'題目問「幾公尺」，記得把公分換成公尺！',unitShort:'公分 → 公尺（÷ 100）',trap:'寫成 1570 公尺'});
}

/* ===== 單元資料 ===== */
window.UNITS=window.UNITS||[];
window.UNITS.push({id:U,g:'g6',sem:'a',title:'圓周長與圓面積',desc:'從認識圓開始，學會圓周長、圓面積、扇形和組合圖形。',concept:['cu1','cu2','cu3','cu4','cu5','cu6'],examples:EX,
 quiz:()=>{const R_=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pk=a=>a[Math.floor(Math.random()*a.length)],f2=x=>String(Math.round(x*100)/100);
  const Q=[
  ()=>{const r=R_(2,9);return{q:`半徑 ${r} 公分的圓，圓周長是多少公分？`,o:[[f2(r*2*3.14),null],[f2(r*r*3.14),'cu3'],[f2(r*3.14),'cu1']],rv:'cu3'}},
  ()=>{const r=pk([2,4,6,8,10]);return{q:`直徑 ${2*r} 公分的圓，面積是多少平方公分？`,o:[[f2(r*r*3.14),null],[f2(4*r*r*3.14),'cu1'],[f2(2*r*3.14),'cu4']],rv:'cu4'}},
  ()=>{const d=R_(3,12);return{q:`一個圓的圓周長是 ${f2(d*3.14)} 公分，直徑是多少公分？`,o:[[String(d),null],[f2(d*3.14*3.14),'cu3'],[f2(d/2),'cu1']],rv:'cu3'}},
  ()=>{const r=pk([2,4,6]);return{q:`直徑 ${2*r} 公分的半圓，周長是多少公分？`,o:[[f2(r*3.14+2*r),null],[f2(r*3.14),'cu6'],[f2(2*r*3.14+2*r),'cu6']],rv:'cu6'}},
  ()=>{const r=pk([2,4,6,10]);return{q:`半徑 ${r} 公分、圓心角 90° 的扇形，面積是多少平方公分？`,o:[[f2(r*r*3.14/4),null],[f2(r*r*3.14),'cu5'],[f2(r*2*3.14/4),'cu5']],rv:'cu5'}},
  ()=>{const r=pk([3,6]);return{q:`半徑 ${r} 公分、圓心角 120° 的扇形，周長是多少公分？`,o:[[f2(r*2*3.14/3+2*r),null],[f2(r*2*3.14/3),'cu5'],[f2(r*2*3.14+2*r),'cu5']],rv:'ue5'}},
  ()=>{const l=pk([10,20,30]),d=pk([10,20]);return{q:`跑道中間的長方形長 ${l} 公尺、寬 ${d} 公尺，兩頭是半圓。跑道周長是多少公尺？`,o:[[f2(2*l+d*3.14),null],[f2(2*l+2*d*3.14),'ue6'],[f2(2*l+2*d+d*3.14),'cu6']],rv:'ue6'}},
  ()=>{const s=pk([4,8,10]);return{q:`邊長 ${s} 公分的正方形，挖掉一個半徑 ${s} 公分的四分之一圓，剩下的面積是多少平方公分？`,o:[[f2(s*s-s*s*3.14/4),null],[f2(s*s-s*s*3.14),'ue7'],[f2(s*s*3.14/4),'ue7']],rv:'ue7'}},
  ()=>{const d=pk([40,50,60]),n=pk([10,20,100]);return{q:`輪子的直徑是 ${d} 公分，滾了 ${n} 圈，一共前進幾公分？`,o:[[f2(d*3.14*n),null],[f2(d*n),'ue8'],[f2(d/2*3.14*n),'cu1']],rv:'ue8'}},
  ()=>({q:'下面哪一句話是對的？',o:[['不管圓多大，圓周長都是直徑的 3.14 倍多一點',null],['圓越大，圓周長是直徑的倍數就越大','cu2'],['圓周長是半徑的 3.14 倍','cu2']],rv:'cu2'})];
  return Q.map(f=>{const q=f();q.o.sort(()=>Math.random()-.5);return q})}});
}
