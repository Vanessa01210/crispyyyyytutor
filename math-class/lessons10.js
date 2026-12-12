/* 黑板動畫課（十）：二年級上學期，每個單元一堂 */
{const {Y,P,G,B,INK,W,MU,RED,DG,L,T,R,ck,ln,Gp,bad,good}=window.LZ;const add=o=>window.LESSONS.push(o);
const TS=(x,y,s,sz=18,f=INK,o=1)=>T(x,y,s,sz,f,'start',o);
const dot=(x,y,f=Y,r=7,o=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${INK}" stroke-width="1.2" opacity="${o}"/>`;
const box=(x,y,w,h,f=W,o=1,rx=8,st=INK)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" rx="${rx}" fill="${f}" stroke="${st}" stroke-width="1.5" opacity="${o}"/>`;

/* 1. 200 以內的數：一百零五 */
{const board=(v,o=[])=>['百','十','個'].map((h,i)=>{const c=v[i]==null?null:(typeof v[i]==='string'?[v[i]]:v[i]);return R(110+i*60,70,60,70,W)+T(140+i*60,60,h,16,MU)+(c?T(140+i*60,118,c[0],36,c[1]||INK,'middle',o[i]??1):'')}).join('');
add({id:'g2place',g:'g2',ref:'g2-0-0',title:'寫數字：一百零五',desc:'空著的位為什麼要補 0？',steps:[
 {say:'寫數字前，先畫定位板：百、十、個。每一^2格最後都要放一^1個^1數字。',draw:t=>Gp(t,board([]))+T(200,190,'「一百零五」怎麼寫？',20,INK,'middle',t)},
 {say:'「一^2百」是 1 個百，百位放 1。',draw:t=>board(['1'],[t])+T(200,190,'一百 → 百位放 1',18,INK,'middle',t)},
 {say:'「零五」是 5 個一，個位放 5。十位沒有東西，先空^1著。',draw:t=>board(['1',null,'5'],[1,0,t])+T(200,190,'零五 → 個位放 5',18,INK,'middle',t)},
 {say:'空^1著的十位一^1定要補 0，所以一^2百零五是 105。寫成 1005 多了一^1位，寫成 15 少了一^1位。',draw:t=>board(['1',['0',RED],'5'],[1,t,1])+good(200,185,'一百零五 ＝ 105',1,22)+bad(200,220,'1005、15',t)}]})}

/* 2. 退位減法：52 － 27 */
{const rod=(x,y,o=1,st=INK)=>`<g opacity="${o}"><rect x="${x}" y="${y}" width="14" height="100" fill="${B}" stroke="${st}" stroke-width="1.5"/>${Array.from({length:9},(_,k)=>ln(x,y+10*(k+1),x+14,y+10*(k+1),INK,.8)).join('')}</g>`;
 const cube=(k,o=1,f=Y)=>{const x=140+(k%6)*19,y=70+Math.floor(k/6)*19;return`<rect x="${x}" y="${y}" width="15" height="15" fill="${f}" stroke="${INK}" stroke-width="1.2" opacity="${o}"/>`};
 const rods=(n,o=k=>1)=>Array.from({length:n},(_,i)=>rod(30+i*20,50,o(i))).join('');
 const eq=T(320,60,'52 － 27',24);
add({id:'g2borrow',g:'g2',ref:'g2-1-1',title:'不夠減怎麼辦：52 － 27',desc:'個位不夠減，可以倒過來減嗎？',steps:[
 {say:'52 是 5 條十、2 個一。要拿走 27，先算個位：要拿走 7 個一。',draw:t=>Gp(t,rods(5)+cube(0)+cube(1))+eq+T(320,100,'個位：2 － 7',18,MU,'middle',t)},
 {say:'2 個一不^1夠拿走 7 個。不能改成 7 － 2！要向十位借 1 條十。',draw:t=>rods(4)+rod(110,50,1,RED)+cube(0)+cube(1)+eq+bad(320,110,'7 － 2 ＝ 5',t,17)+T(320,150,'向十位借 1 條',17,RED,'middle',ck(t,.4,1))},
 {say:'把借來的 1 條十拆成 10 個一：個位變成 12 個，十位剩 4 條。',draw:t=>rods(4)+rod(L(110,140,t),L(50,40,t),1-ck(t,.5,1))+cube(0)+cube(1)+Array.from({length:10},(_,k)=>cube(k+2,ck(t,.4,1),P)).join('')+eq+T(320,110,'個位：12 － 7',18,INK,'middle',ck(t,.5,1))+T(320,140,'十位剩 4',18,INK,'middle',ck(t,.5,1))},
 {say:'12 個一拿走 7 個，剩 5 個；4 條十拿走 2 條，剩 2 條。',draw:t=>rods(4,i=>i>=2?1-.8*t:1)+Array.from({length:12},(_,k)=>cube(k,k>=5?1-.8*t:1,k<2?Y:P)).join('')+eq+T(320,110,'12 － 7 ＝ 5',18,INK,'middle',t)+T(320,140,'4 － 2 ＝ 2',18,INK,'middle',ck(t,.3,1))},
 {say:'答案是 25。驗算：25 ＋ 27 ＝ 52，對了！倒過來^2減的 35 是錯的。',draw:t=>rods(2)+Array.from({length:5},(_,k)=>cube(k,1,k<2?Y:P)).join('')+eq+good(320,120,'52 － 27 ＝ 25',t,22)+T(320,155,'驗算：25 ＋ 27 ＝ 52',15,DG,'middle',t)+bad(320,190,'35',t)}]})}

/* 3. 量長度：從 0 開始數格子 */
{const X0=40,U=32,x=i=>X0+i*U;
 const ruler=`<rect x="28" y="120" width="344" height="56" rx="6" fill="${Y}" stroke="${INK}" stroke-width="1.5"/>`+Array.from({length:11},(_,i)=>ln(x(i),120,x(i),140,INK,1.5)+T(x(i),162,i,14)).join('')+Array.from({length:10},(_,i)=>ln(x(i)+U/2,120,x(i)+U/2,131,INK,.8)).join('');
 const pencil=(s,e,o=1)=>`<g opacity="${o}"><rect x="${s}" y="84" width="${e-s-16}" height="26" fill="${B}" stroke="${INK}" stroke-width="1.5"/><path d="M${e-16} 84L${e} 97L${e-16} 110Z" fill="#f2d5b0" stroke="${INK}" stroke-width="1.5"/>${ln(s,80,s,118,RED,1.5,1,'3 3')}${ln(e,80,e,118,RED,1.5,1,'3 3')}</g>`;
add({id:'g2ruler',g:'g2',ref:'g2-2-0',title:'量長度：數有幾格',desc:'鉛筆沒從 0 開始放，怎麼讀？',steps:[
 {say:'鉛筆的一^2端對準 2，另一^2端對準 7。它是 7 公分長嗎？',draw:t=>ruler+pencil(x(2),x(7),t)+T(200,40,'鉛筆長幾公分？',20)+T(300,70,'7 公分？',17,RED,'middle',ck(t,.5,1))},
 {say:'長度要數^1「中間有幾格 1 公分」。從 2 開始數^1：1、2、3、4、5。',draw:t=>{const n=Math.min(5,Math.floor(t*5.99));return ruler+pencil(x(2),x(7))+Array.from({length:n},(_,k)=>`<rect x="${x(2+k)+2}" y="141" width="${U-4}" height="8" fill="${P}"/>`+T(x(2+k)+U/2,200,k+1,18,RED)).join('')+T(200,40,'數格子，不是數刻度線',18)}},
 {say:'一^1共 5 格，所以鉛筆長 5 公分。也可以用終點減起點：7 － 2 ＝ 5。',draw:t=>ruler+pencil(x(2),x(7))+Array.from({length:5},(_,k)=>`<rect x="${x(2+k)+2}" y="141" width="${U-4}" height="8" fill="${P}"/>`).join('')+good(200,40,'7 － 2 ＝ 5 公分',t,22)+bad(200,215,'7 公分',t)},
 {say:'把鉛筆移到 0 對齊再量^1一^1次：一^1樣是 5 公分！',draw:t=>ruler+pencil(L(x(2),x(0),t),L(x(7),x(5),t))+good(200,40,'鉛筆長 5 公分',ck(t,.7,1),22)}]})}

/* 4. 比多比少：先畫線段圖 */
{const s=6.4,x0=80,b1=35*s,b2=27*s;
 const top=(o=1)=>TS(20,70,'哥哥',17,INK,o)+box(x0,52,b1,26,Y,o,4)+T(x0+b1+22,71,'35',16,INK,'middle',o);
add({id:'g2bar',g:'g2',ref:'g2-3-0',title:'比多、比少：先畫線段圖',desc:'哥哥比弟弟多 8 元，弟弟有幾元？',steps:[
 {say:'哥哥^1有 35 元，比弟弟^1多 8 元。先想一^3想：誰的錢比較多？',draw:t=>T(200,30,'哥哥 35 元，比弟弟多 8 元',18)+top(t)},
 {say:'哥哥^1比較多，哥哥^1的線比較長；弟弟^1比較少，弟弟^1的線比較短。多出來的那一^1段是 8 元。',draw:t=>T(200,30,'誰比較長？',18)+top()+TS(20,130,'弟弟',17)+box(x0,112,b2*t,26,B,1,4)+`<rect x="${x0+b2}" y="112" width="${b1-b2}" height="26" fill="none" stroke="${RED}" stroke-dasharray="4 3" opacity="${ck(t,.6,1)}"/>`+T(x0+b2+(b1-b2)/2,160,'多 8',15,RED,'middle',ck(t,.6,1))+T(x0+b2/2,131,'？',18,INK,'middle',ck(t,.8,1))},
 {say:'弟弟^1就是哥哥^1拿掉多的 8 元：35 － 8 ＝ 27 元。看到「多」，不一^1定要加。',draw:t=>top()+TS(20,130,'弟弟',17)+box(x0,112,b2,26,B,1,4)+T(x0+b2/2,131,'27',16)+`<rect x="${x0+b2}" y="112" width="${b1-b2}" height="26" fill="none" stroke="${RED}" stroke-dasharray="4 3"/>`+T(x0+b2+(b1-b2)/2,160,'多 8',15,RED)+good(200,200,'35 － 8 ＝ 27 元',t,22)+bad(200,230,'35 ＋ 8 ＝ 43',t)},
 {say:'驗算：弟弟^1 27 元，再多 8 元就是哥哥^1，27 ＋ 8 ＝ 35，對了！加法和減法是一^2家人。',draw:t=>top()+TS(20,130,'弟弟',17)+box(x0,112,b2,26,B,1,4)+T(x0+b2/2,131,'27',16)+box(x0+b2,112,(b1-b2)*t,26,P,1,4)+good(200,200,'27 ＋ 8 ＝ 35 ✓',t,22)}]})}

/* 5. 容量：高的瓶子裝比較多嗎？ */
{const bottle=(lv,o=1)=>`<g opacity="${o}"><rect x="63" y="${62+88*(1-lv)}" width="42" height="${88*lv}" fill="${B}" opacity=".85"/><path d="M62 150V60q0-20 22-20q22 0 22 20V150Z" fill="none" stroke="${INK}" stroke-width="2"/></g>`+T(84,168,'花瓶',15,INK,'middle',o);
 const bowl=(lv,o=1)=>`<g opacity="${o}"><rect x="190" y="${110+40*(1-lv)}" width="150" height="${40*lv}" fill="${B}" opacity=".85"/><path d="M190 110V150H340V110" fill="none" stroke="${INK}" stroke-width="2"/></g>`+T(265,168,'大碗',15,INK,'middle',o);
 const cup=(x,f,o=1)=>`<g opacity="${o}"><rect x="${x}" y="${182+30*(1-f)}" width="22" height="${30*f}" fill="${B}"/><path d="M${x} 182v30h22v-30" fill="none" stroke="${INK}" stroke-width="1.5"/></g>`;
 const cups=(x0,n,t,o=1)=>Array.from({length:n},(_,k)=>cup(x0+k*28,ck(t,k/n,(k+1)/n),o)).join('');
add({id:'g2cap',g:'g2',ref:'g2-4-0',title:'高的瓶子裝比較多嗎？',desc:'用一樣的杯子量，再比杯數。',steps:[
 {say:'花瓶比較高，大碗比較矮。兩個都裝滿水，哪一^1個^1裝的水比較多？',draw:t=>bottle(1,t)+bowl(1,t)+T(240,40,'哪一個裝得多？',20)},
 {say:'把花瓶的水倒進一^1樣大的小杯子^1：可以倒滿 3 杯。',draw:t=>bottle(1-t)+bowl(1,.35)+cups(42,3,t)+T(84,232,'3 杯',16,INK,'middle',ck(t,.8,1))},
 {say:'再把大碗的水倒進一^1樣大的小杯子^1：可以倒滿 5 杯。',draw:t=>bottle(0,.4)+cups(42,3,1,.4)+bowl(1-t)+cups(196,5,t)+T(265,232,'5 杯',16,INK,'middle',ck(t,.8,1))},
 {say:'5 杯比 3 杯多，大碗裝的水比較多！比容量要用一^1樣的杯子^1量^1，不能只看高度。',draw:t=>bottle(0,.4)+bowl(0,.4)+cups(42,3,1)+cups(196,5,1)+T(84,232,'花瓶 3 杯',15)+T(265,232,'大碗 5 杯',15)+good(265,45,'大碗裝得比較多',t,21)+bad(265,82,'高的就裝比較多',t)}]})}

/* 6. 加減兩步驟：公車下車又上車 */
{const bus=n=>`<rect x="60" y="70" width="230" height="80" rx="16" fill="${Y}" stroke="${INK}" stroke-width="2"/>${[0,1,2,3].map(k=>`<rect x="${78+k*44}" y="82" width="32" height="28" rx="4" fill="${W}" stroke="${INK}"/>`).join('')}<rect x="250" y="88" width="28" height="56" fill="${W}" stroke="${INK}"/><circle cx="100" cy="155" r="13" fill="${INK}"/><circle cx="250" cy="155" r="13" fill="${INK}"/>`+T(160,136,`車上 ${n} 人`,18);
 const ppl=(n,x0,y0,dx,dy,t,f)=>Array.from({length:n},(_,k)=>dot(x0+(k%4)*16+dx*t,y0+Math.floor(k/4)*16+dy*t,f,6,1)).join('');
add({id:'g2bus',g:'g2',ref:'g2-5-0',title:'下車又上車：兩步驟',desc:'算完第一步，就是答案了嗎？',steps:[
 {say:'公車上有 25 人。到站後，先下車 8 人，又上車 6 人。',draw:t=>Gp(t,bus(25))+T(200,30,'下車 8 人，又上車 6 人',18)},
 {say:'第一步：下車 8 人，人變少，用減法：25 － 8 ＝ 17。',draw:t=>bus(t>.6?17:25)+ppl(8,256,96,70,90,t,P)+T(200,30,'25 － 8 ＝ 17',20,INK,'middle',ck(t,.5,1))},
 {say:'還沒結束！第二步：又上車 6 人，人變多，用加法：17 ＋ 6 ＝ 23。',draw:t=>bus(t>.6?23:17)+ppl(6,330,180,-74,-84,t,B)+T(200,30,'17 ＋ 6 ＝ 23',20,INK,'middle',ck(t,.5,1))+bad(200,200,'只算一步，答 17 人',1-ck(t,.5,1))},
 {say:'有幾個^1動作就算幾步：25 － 8 ＋ 6 ＝ 23 人。',draw:t=>bus(23)+good(200,30,'25 － 8 ＋ 6 ＝ 23 人',t,22)+T(200,205,'① 下車：變少，減　② 上車：變多，加',15,DG,'middle',t)}]})}

/* 7. 乘法的意思：每盤 5 顆，有 3 盤 */
{const plate=(k,o=1,n=5)=>{const cx=80+k*120,cy=100;return`<g opacity="${o}"><ellipse cx="${cx}" cy="${cy}" rx="48" ry="34" fill="${W}" stroke="${INK}" stroke-width="1.5"/>${Array.from({length:n},(_,j)=>dot(cx-24+(j%3)*24,cy-10+Math.floor(j/3)*22,P,9)).join('')}</g>`};
add({id:'g2times',g:'g2',ref:'g2-6-0',title:'3 盤草莓：5 × 3',desc:'乘號前面寫什麼、後面寫什麼？',steps:[
 {say:'每盤有 5 顆草莓，一^1共有 3 盤。',draw:t=>[0,1,2].map(k=>plate(k,ck(t,k/3,(k+1)/3))).join('')+T(200,30,'每盤 5 顆，有 3 盤',20)},
 {say:'一^2盤一^2盤數^1：5、10、15。',draw:t=>[0,1,2].map(k=>plate(k)+T(80+k*120,160,(k+1)*5,24,RED,'middle',ck(t,k/3,(k+1)/3))).join('')+T(200,30,'5、10、15',20)},
 {say:'5 ＋ 5 ＋ 5，就是 3 個 5，也可以說成「5 的 3 倍」，寫成 5 × 3 ＝ 15。',draw:t=>[0,1,2].map(k=>plate(k)).join('')+T(200,175,'5 ＋ 5 ＋ 5 ＝ 15',20,INK,'middle',t)+good(200,215,'3 個 5 → 5 × 3 ＝ 15',ck(t,.4,1),22)},
 {say:'乘號前面寫「一^1份有幾個^1」：每盤 5 顆；後面寫「有幾份」：3 盤。',draw:t=>[0,1,2].map(k=>plate(k)).join('')+T(160,190,'5',34,RED)+T(200,190,'×',30)+T(240,190,'3',34,DG)+T(110,226,'一份有幾個',15,RED,'middle',t)+T(290,226,'有幾份',15,DG,'middle',t)+ln(160,196,120,212,RED,1.5,t)+ln(240,196,285,212,DG,1.5,t)}]})}

/* 8. 看時鐘：短針看點、長針看分 */
{const cx=110,cy=122,r=100;
 const face=()=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${W}" stroke="${INK}" stroke-width="3"/>`+Array.from({length:60},(_,i)=>{const a=i*6*Math.PI/180,l=i%5?5:10;return ln(cx+(r-3)*Math.sin(a),cy-(r-3)*Math.cos(a),cx+(r-3-l)*Math.sin(a),cy-(r-3-l)*Math.cos(a),INK,i%5?1:2)}).join('')+Array.from({length:12},(_,i)=>{const a=(i+1)*30*Math.PI/180;return T(cx+(r-24)*Math.sin(a),cy-(r-24)*Math.cos(a)+6,i+1,17)}).join('');
 const hands=(ho=1,mo=1,hc=INK,mc=INK)=>{const ha=(9.25)*30*Math.PI/180,ma=15*6*Math.PI/180;return ln(cx,cy,cx+r*.5*Math.sin(ha),cy-r*.5*Math.cos(ha),hc,8,ho)+ln(cx,cy,cx+r*.8*Math.sin(ma),cy-r*.8*Math.cos(ma),mc,4,mo)+`<circle cx="${cx}" cy="${cy}" r="6" fill="${INK}"/>`};
 const sweep=t=>{const a=90*t*Math.PI/180,R2=r-38;return`<path d="M${cx} ${cy-R2}A${R2} ${R2} 0 0 1 ${cx+R2*Math.sin(a)} ${cy-R2*Math.cos(a)}" fill="none" stroke="${DG}" stroke-width="5" opacity=".7"/>`+[1,2,3].map(k=>{const b=k*30*Math.PI/180;return T(cx+(r+14)*Math.sin(b)+4,cy-(r+14)*Math.cos(b)+4,k*5,15,DG,'middle',ck(t,(k-1)/3,k/3))}).join('')};
add({id:'g2clock',g:'g2',ref:'g2-7-0',title:'看時鐘：短針看點、長針看分',desc:'長針指著 3，是 3 點嗎？',steps:[
 {say:'時鐘有兩根針：短短的是時針，看「幾點」；長長的是分針，看「幾分」。',draw:t=>face()+hands(t,t)+TS(235,90,'短針 → 幾點',17,RED,t)+TS(235,130,'長針 → 幾分',17,INK,t)},
 {say:'先看短針：它指在 9 和 10 中間，還沒到 10，所以是 9 點。',draw:t=>face()+hands(1,.25,RED)+TS(235,100,'短針過了 9',17,RED,t)+TS(235,135,'還沒到 10',17,RED,t)+TS(235,175,'→ 9 點',22,RED,ck(t,.5,1))},
 {say:'再看長針：從 12 開始，走一^1大格是 5 分。5、10、15，指著 3 就是 15 分。',draw:t=>face()+hands(.25,1)+sweep(t)+TS(240,110,'一大格 5 分',17,DG,t)+TS(240,150,'指 3 → 15 分',20,DG,ck(t,.7,1))},
 {say:'答案是 9 點 15 分。讀成 3 點 45 分，就是長短針看反了。',draw:t=>face()+hands(1,1,RED)+good(305,110,'9 點 15 分',t,24)+bad(305,160,'3 點 45 分',t,16)}]})}

/* 9. 九九乘法：7 × 8 忘了怎麼辦 */
{const row=(k,o=1,f=Y)=>`<g opacity="${o}">${Array.from({length:7},(_,j)=>`<rect x="${30+j*19}" y="${14+k*21}" width="17" height="17" fill="${f}" stroke="${INK}" stroke-width="1"/>`).join('')}</g>`;
 const rows=(n,f)=>Array.from({length:n},(_,k)=>row(k,1,f)).join('');
add({id:'g2tt',g:'g2',ref:'g2-8-0',title:'7 × 8 忘了怎麼辦？',desc:'從會的乘法推出來。',steps:[
 {say:'7 × 8 是 8 個 7。如果一^1下子^1想不起來，先想會的：7 × 7 ＝ 49。',draw:t=>Array.from({length:7},(_,k)=>row(k,ck(t,k/7,(k+1)/7))).join('')+TS(200,80,'7 × 7 ＝ 49',22,INK,ck(t,.7,1))},
 {say:'7 × 8 比 7 × 7 多 1 個 7，再加一^2排：49 ＋ 7 ＝ 56。',draw:t=>rows(7)+row(7,t,P)+TS(200,80,'7 × 7 ＝ 49',20)+TS(200,130,'再加一個 7',18,RED,t)+TS(200,175,'49 ＋ 7 ＝ 56',22,INK,ck(t,.5,1))},
 {say:'也可以從 7 × 10 ＝ 70 開始，拿掉 2 個 7：70 － 14 ＝ 56。',draw:t=>rows(8)+row(8,1-.7*t,B)+row(9,1-.7*t,B)+TS(200,60,'7 × 10 ＝ 70',20)+TS(200,110,'拿掉 2 個 7',18,RED,t)+TS(200,160,'70 － 14 ＝ 56',22,INK,ck(t,.5,1))},
 {say:'兩種方法都得到 7 × 8 ＝ 56。乘法表背不出來，也可以自己推！',draw:t=>rows(8)+good(285,90,'7 × 8 ＝ 56',t,26)+T(285,135,'7 × 7 ＋ 7',16,DG,'middle',t)+T(285,165,'7 × 10 － 7 × 2',16,DG,'middle',t)}]})}

/* 10. 面的大小比較：格子要一樣大 */
{const big=(x,y,cut=0,o=1)=>{let s='';for(let i=0;i<6;i++){const bx=x+(i%3)*40,by=y+Math.floor(i/3)*40;s+=`<rect x="${bx}" y="${by}" width="40" height="40" fill="${Y}" stroke="${INK}" stroke-width="1.5" opacity="${o}"/>`+(cut?ln(bx+20,by,bx+20,by+40,INK,1,cut)+ln(bx,by+20,bx+40,by+20,INK,1,cut):'')}return s};
 const small=(x,y,o=1)=>{let s='';for(let i=0;i<12;i++)s+=`<rect x="${x+(i%4)*20}" y="${y+Math.floor(i/4)*20}" width="20" height="20" fill="${B}" stroke="${INK}" stroke-width="1.2" opacity="${o}"/>`;return s};
add({id:'g2area',g:'g2',ref:'g2-9-0',title:'格子不一樣大，不能直接比',desc:'格子比較多，面就比較大嗎？',steps:[
 {say:'甲用 6 個大格子^1鋪滿，乙用 12 個小格子^1鋪滿。乙的格子^1比較多，乙比較大嗎？',draw:t=>big(40,70)+small(250,80,t)+T(100,60,'甲：6 格',17)+T(290,60,'乙：12 格',17,INK,'middle',t)+T(200,28,'哪一個面比較大？',19)},
 {say:'格子^1大小不一^1樣！1 個大格子^1，可以切成 4 個小格子^1。',draw:t=>big(40,70,t)+small(250,80)+T(100,60,'甲',17)+T(290,60,'乙',17)+T(200,200,'1 個大格子 ＝ 4 個小格子',18,RED,'middle',t)},
 {say:'換成一^1樣的小格子^1再數^1：甲有 6 × 4 ＝ 24 個，乙只有 12 個。',draw:t=>big(40,70,1)+small(250,80)+T(100,60,'甲：24 個小格子',16,INK,'middle',t)+T(290,60,'乙：12 個小格子',16,INK,'middle',t)},
 {say:'把乙疊到甲上面^1，只蓋住一^1半。甲比較大！格子^1要一^1樣大，格子^1數^1才能比。',draw:t=>big(40,70,1)+`<g transform="translate(${L(250,40,t)} ${L(80,70,t)})">${small(0,0,.85)}</g>`+good(280,120,'甲比較大',ck(t,.6,1),22)+bad(280,160,'格子多就比較大',ck(t,.6,1))}]})}
}
