/* 黑板動畫課（十一）：二年級上學期，每個常見錯誤一堂（補齊第二、三個迷思） */
{const {Y,P,G,B,INK,W,MU,RED,DG,L,T,R,ck,ln,C,Gp,bad,good,strip}=window.LZ;const add=o=>window.LESSONS.push(o);
const TS=(x,y,s,sz=18,f=INK,o=1)=>T(x,y,s,sz,f,'start',o);
const dot=(x,y,f=Y,r=7,o=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${INK}" stroke-width="1.2" opacity="${o}"/>`;
const box=(x,y,w,h,f=W,o=1,rx=8,st=INK)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" rx="${rx}" fill="${f}" stroke="${st}" stroke-width="1.5" opacity="${o}"/>`;
const rod=(x,y,o=1,f=B,st=INK)=>`<g opacity="${o}"><rect x="${x}" y="${y}" width="14" height="100" fill="${f}" stroke="${st}" stroke-width="1.5"/>${Array.from({length:9},(_,k)=>ln(x,y+10*(k+1),x+14,y+10*(k+1),INK,.8)).join('')}</g>`;
const cube=(x,y,o=1,f=Y)=>`<rect x="${x}" y="${y}" width="15" height="15" fill="${f}" stroke="${INK}" stroke-width="1.2" opacity="${o}"/>`;
const coin=(x,y,v,o=1)=>`<g opacity="${o}"><circle cx="${x}" cy="${y}" r="${v===10?17:12}" fill="${v===10?'#f2d58a':'#e9e3d6'}" stroke="${INK}" stroke-width="1.4"/>${T(x,y+5,v,v===10?14:12)}</g>`;
const bill=(x,y,o=1)=>`<g opacity="${o}"><rect x="${x}" y="${y}" width="70" height="38" rx="4" fill="#b9d6c2" stroke="${INK}" stroke-width="1.4"/>${T(x+35,y+25,'100',16)}</g>`;
const board=(v,o=[],x0=110)=>['百','十','個'].map((h,i)=>{const c=v[i]==null?null:(typeof v[i]==='string'?[v[i]]:v[i]);return R(x0+i*60,70,60,60,W)+T(x0+30+i*60,62,h,15,MU)+(c?T(x0+30+i*60,113,c[0],32,c[1]||INK,'middle',o[i]??1):'')}).join('');
const cx0=110,cy0=122,cr=98;
const face=()=>`<circle cx="${cx0}" cy="${cy0}" r="${cr}" fill="${W}" stroke="${INK}" stroke-width="3"/>`+Array.from({length:60},(_,i)=>{const a=i*6*Math.PI/180,l=i%5?5:10;return ln(cx0+(cr-3)*Math.sin(a),cy0-(cr-3)*Math.cos(a),cx0+(cr-3-l)*Math.sin(a),cy0-(cr-3-l)*Math.cos(a),INK,i%5?1:2)}).join('')+Array.from({length:12},(_,i)=>{const a=(i+1)*30*Math.PI/180;return T(cx0+(cr-24)*Math.sin(a),cy0-(cr-24)*Math.cos(a)+6,i+1,17)}).join('');
const hands=(h,m,hc=INK,mc=INK,ho=1,mo=1)=>{const ha=((h%12)+m/60)*30*Math.PI/180,ma=m*6*Math.PI/180;return ln(cx0,cy0,cx0+cr*.5*Math.sin(ha),cy0-cr*.5*Math.cos(ha),hc,8,ho)+ln(cx0,cy0,cx0+cr*.8*Math.sin(ma),cy0-cr*.8*Math.cos(ma),mc,4,mo)+`<circle cx="${cx0}" cy="${cy0}" r="6" fill="${INK}"/>`};

/* g2-0-1 比大小：98 和 103 */
add({id:'g2cmp',g:'g2',ref:'g2-0-1',title:'98 和 103，誰比較大？',desc:'9 比 1 大，所以 98 比較大嗎？',steps:[
 {say:'98 和 103，哪一^1個^1比較大？有人說：「9 比 1 大，所以 98 比較大。」對嗎？',draw:t=>T(120,110,'98',48)+T(280,110,'103',48)+T(200,170,'9 比 1 大？',20,RED,'middle',t)},
 {say:'放進定位板看看^2：98 只有十位和個位，103 有百位、十位、個位。',draw:t=>board([null,'9','8'],[1,1,1],20)+board(['1','0','3'],[t,t,t],220)+T(110,160,'二位數',16,MU)+T(310,160,'三位數',16,MU,'middle',t)},
 {say:'先比位數：三位數一^1定比二位數大。103 有 1 個百，98 連 1 個百都沒有。',draw:t=>board([null,'9','8'],[],20)+board([['1',RED],'0','3'],[],220)+good(200,190,'103 ＞ 98',t,26)+bad(200,225,'只看第一個數字',t)}]});

/* g2-0-2 付錢：125 元 */
add({id:'g2money',g:'g2',ref:'g2-0-2',title:'付 125 元：幾張、幾個？',desc:'十元和一元的個數，別拿反了。',steps:[
 {say:'買一^1個^1 125 元的玩具，要怎麼付錢？先把 125 放進定位板。',draw:t=>board(['1','2','5'],[t,t,t])+T(200,170,'125 元',22,INK,'middle',t)},
 {say:'百位是 1：拿 1 張百元鈔。十位是 2：拿 2 個十元。個位是 5：拿 5 個一^2元。',draw:t=>board(['1','2','5'])+bill(40,160,ck(t,0,.3))+coin(150,180,10,ck(t,.3,.6))+coin(190,180,10,ck(t,.3,.6))+[0,1,2,3,4].map(k=>coin(240+k*27,180,1,ck(t,.6,1))).join('')},
 {say:'如果拿了 5 個十元、2 個一^2元，就變成 152 元，多付了！先說「幾個^1百、幾個^1十、幾個^1一」再拿錢。',draw:t=>board(['1','2','5'])+bill(40,160)+coin(150,180,10)+coin(190,180,10)+[0,1,2,3,4].map(k=>coin(240+k*27,180,1)).join('')+good(200,30,'1 個百、2 個十、5 個一',t,20)+bad(200,230,'5 個十、2 個一 → 152 元',t)}]});

/* g2-1-0 進位：47 ＋ 38 */
{const rods=(n,x0,o=1)=>Array.from({length:n},(_,i)=>rod(x0+i*18,40,o)).join('');
 const cubes=(n,x0,y0,f=Y,o=1)=>Array.from({length:n},(_,k)=>cube(x0+(k%5)*18,y0+Math.floor(k/5)*18,o,f)).join('');
add({id:'g2carry',g:'g2',ref:'g2-1-0',title:'進位：47 ＋ 38',desc:'個位滿 10，要換成 1 條十。',steps:[
 {say:'47 是 4 條十、7 個一；38 是 3 條十、8 個一。合在一^2起。',draw:t=>rods(4,20)+cubes(7,175,40)+Gp(t,rods(3,20+4*18)+cubes(8,175,100,P))+T(330,60,'47 ＋ 38',22)},
 {say:'先算個位：7 ＋ 8 ＝ 15 個一。超過 10 個了！',draw:t=>rods(7,20)+cubes(7,175,40)+cubes(8,175,100,P)+T(330,60,'47 ＋ 38',22)+T(330,110,'7 ＋ 8 ＝ 15',18,RED,'middle',t)},
 {say:'10 個一換成 1 條十，個位剩 5 個。換來的這 1 條十，就是要寫在十位的「進位 1」。',draw:t=>rods(7,20)+rod(L(175,146,t),40,1,G)+cubes(5,175,150,Y,1)+Array.from({length:10},(_,k)=>cube(175+(k%5)*18,40+Math.floor(k/5)*18+(k>=5?42:0),1-t,k<7?Y:P)).join('')+T(330,60,'47 ＋ 38',22)+T(330,110,'10 個一 → 1 條十',16,DG,'middle',t)},
 {say:'十位：4 ＋ 3 ＋ 進位的 1 ＝ 8 條十。答案是 85。忘了加進位就會寫成 75。',draw:t=>rods(7,20)+rod(146,40,1,G)+cubes(5,175,150)+good(310,90,'47 ＋ 38 ＝ 85',t,22)+T(310,130,'十位 4 ＋ 3 ＋ 1 ＝ 8',15,DG,'middle',t)+bad(310,200,'75',t)}]})}

/* g2-1-2 借了位，十位要少 1：63 － 28 */
{const base=(o=1)=>C('63',230,80)+T(170,125,'－',30)+C('28',230,125)+ln(160,140,250,140);
add({id:'g2borrow2',g:'g2',ref:'g2-1-2',title:'借了位，十位要少 1：63 － 28',desc:'個位借走 1 個十，十位還是 6 嗎？',steps:[
 {say:'63 － 28：個位 3 不^1夠減 8，要向十位借 1 個十。',draw:t=>base()+T(330,80,'3 不夠減 8',17,RED,'middle',t)},
 {say:'十位的 6 借出 1 個十，要劃掉改成 5；個位變成 13。',draw:t=>base()+ln(186,62,214,88,RED,2.5,t)+T(200,50,'5',18,RED,'middle',t)+T(246,60,'1',14,RED,'middle',t)+T(330,80,'6 → 5',17,RED,'middle',t)},
 {say:'個位 13 － 8 ＝ 5；十位用剩下的 5 去減：5 － 2 ＝ 3。答案是 35。',draw:t=>base()+ln(186,62,214,88,RED,2.5)+T(200,50,'5',18,RED)+T(246,60,'1',14,RED)+C('5',230,180,INK,ck(t,0,.5))+C('3',200,180,INK,ck(t,.5,1))+T(330,110,'13 － 8 ＝ 5',16,DG,'middle',ck(t,0,.5))+T(330,140,'5 － 2 ＝ 3',16,DG,'middle',ck(t,.5,1))},
 {say:'如果十位忘了改成 5，用 6 － 2 就會變成 45。借出去的那一^1位，一^1定要劃掉少 1。',draw:t=>base()+ln(186,62,214,88,RED,2.5)+T(200,50,'5',18,RED)+C('35',230,180)+good(330,110,'63 － 28 ＝ 35',t,20)+bad(330,150,'45',t)}]})}

/* g2-2-1 數格子不是數刻度線 */
{const U=60,x=i=>40+i*U;const ruler=`<rect x="28" y="110" width="290" height="56" rx="6" fill="${Y}" stroke="${INK}" stroke-width="1.5"/>`+Array.from({length:5},(_,i)=>ln(x(i),110,x(i),132,INK,1.8)+T(x(i),155,i,16)).join('');
add({id:'g2tick',g:'g2',ref:'g2-2-1',title:'數格子，不是數刻度線',desc:'從 0 數到 4，是幾公分？',steps:[
 {say:'緞帶從 0 量^1到 4。有人一^2條線一^2條線數^1：0、1、2、3、4，數^1到 5 條，就說是 5 公分。',draw:t=>ruler+`<rect x="${x(0)}" y="80" width="${4*U}" height="18" fill="${P}" stroke="${INK}"/>`+Array.from({length:5},(_,i)=>T(x(i),200,i+1,18,RED,'middle',ck(t,i/5,(i+1)/5))).join('')+T(350,200,'5 條線',15,RED,'middle',t)},
 {say:'1 公分是「兩條線中間的那一^2格」。從 0 到 1 才是第 1 格。',draw:t=>ruler+`<rect x="${x(0)}" y="80" width="${4*U}" height="18" fill="${P}" stroke="${INK}"/>`+`<rect x="${x(0)+3}" y="133" width="${(U-6)*t}" height="8" fill="${DG}"/>`+T(x(0)+U/2,200,'第 1 格',16,DG,'middle',t)},
 {say:'數^1格子^1：1、2、3、4，一^1共 4 格，所以緞帶長 4 公分。',draw:t=>ruler+`<rect x="${x(0)}" y="80" width="${4*U}" height="18" fill="${P}" stroke="${INK}"/>`+Array.from({length:4},(_,i)=>`<rect x="${x(i)+3}" y="133" width="${U-6}" height="8" fill="${DG}" opacity="${ck(t,i/4,(i+1)/4)}"/>`+T(x(i)+U/2,200,i+1,20,DG,'middle',ck(t,i/4,(i+1)/4))).join('')+good(200,40,'4 格 ＝ 4 公分',ck(t,.8,1),22)+bad(200,230,'數線變成 5 公分',ck(t,.8,1))}]})}

/* g2-2-2 用不同的東西量 */
{const er=(x,o=1)=>box(x,70,50,24,B,o,6);const cl=(x,o=1)=>`<rect x="${x}" y="150" width="34" height="14" rx="7" fill="none" stroke="${DG}" stroke-width="3" opacity="${o}"/>`;
add({id:'g2unit',g:'g2',ref:'g2-2-2',title:'用不一樣的東西量，不能直接比',desc:'5 個橡皮擦長和 8 個迴紋針長，誰比較長？',steps:[
 {say:'鉛筆有 5 個橡皮擦長，尺有 8 個迴紋針長。8 比 5 多，尺比較長嗎？',draw:t=>TS(20,62,'鉛筆',16)+box(70,40,250,16,Y,1,4)+[0,1,2,3,4].map(k=>er(70+k*50,ck(t,k/5,(k+1)/5))).join('')+TS(20,142,'尺',16)+box(70,120,272,16,G,1,4)+Array.from({length:8},(_,k)=>cl(70+k*34,ck(t,k/8,(k+1)/8))).join('')},
 {say:'橡皮擦比較長，迴紋針比較短。量^1的東西不一^1樣大，數字不能直接比。',draw:t=>TS(20,62,'鉛筆',16)+box(70,40,250,16,Y,1,4)+[0,1,2,3,4].map(k=>er(70+k*50)).join('')+TS(20,142,'尺',16)+box(70,120,272,16,G,1,4)+Array.from({length:8},(_,k)=>cl(70+k*34)).join('')+T(200,210,'1 個橡皮擦 比 1 個迴紋針 長',17,RED,'middle',t)},
 {say:'把兩樣東西並排，或都用公分量^1：其實鉛筆比較長！要用同一^2種單位量^1，才能比數字。',draw:t=>box(70,L(40,90,t),250,16,Y,1,4)+box(70,L(120,120,t),232,16,G,1,4)+TS(20,L(62,112,t),'鉛筆',16)+TS(20,142,'尺',16)+good(200,40,'鉛筆比較長',ck(t,.6,1),22)+T(200,200,'要用同一種單位（公分）量',16,DG,'middle',ck(t,.6,1))}]})}

/* g2-3-1 用加法驗算減法 */
{
add({id:'g2check',g:'g2',ref:'g2-3-1',title:'用加法驗算減法：52 － 18',desc:'算完怎麼知道對不對？',steps:[
 {say:'52 － 18，小明算出 44。對不^4對？用加法驗算：答案加回減數，要等於被減數。',draw:t=>T(200,50,'52 － 18 ＝ 44 ？',24)+T(200,110,'驗算：44 ＋ 18 ＝ ？',20,DG,'middle',t)},
 {say:'44 ＋ 18 ＝ 62，不^1是 52！所以 44 算錯了。',draw:t=>T(200,50,'52 － 18 ＝ 44 ？',24)+T(200,110,'驗算：44 ＋ 18 ＝ 62',20,DG)+bad(200,150,'62 不等於 52',t,18)},
 {say:'重^1新算：52 － 18 ＝ 34。再驗算 34 ＋ 18 ＝ 52，對了！加法和減法是一^2家人：拿走的加回去^1，就回到原來的數。',draw:t=>T(200,50,'52 － 18 ＝ 34',24)+box(60,140,136,30,Y,t,4)+box(196,140,72,30,B,t,4)+T(128,161,'34',16,INK,'middle',t)+T(232,161,'18',16,INK,'middle',t)+T(160,200,'34 ＋ 18 ＝ 52 ✓',20,DG,'middle',t)}]})}

/* g2-3-2 原來有多少 */
{const s=5;
add({id:'g2orig',g:'g2',ref:'g2-3-2',title:'原來有幾元？用掉 15、剩 23',desc:'看到「用掉」一定用減的嗎？',steps:[
 {say:'小明用掉 15 元，還剩 23 元。他原來有幾元？',draw:t=>T(200,40,'用掉 15 元，剩 23 元',20)+box(60,90,(15+23)*s*1.4,34,W,t,4)+T(200,160,'原來 ＝ ？',18,MU,'middle',t)},
 {say:'原來的錢，分成「用掉的」和「剩下的」兩段。',draw:t=>T(200,40,'原來的錢 ＝ 用掉的 ＋ 剩下的',18)+box(60,90,15*s*1.4,34,P,1,4)+box(60+15*s*1.4,90,23*s*1.4*t,34,Y,1,4)+T(60+15*s*.7,112,'15',16)+T(60+15*s*1.4+23*s*.7,112,'23',16,INK,'middle',t)},
 {say:'兩段合起來：15 ＋ 23 ＝ 38 元。原來的錢比剩下的多，所以要用加法。用減法的 8 元比剩下的還少，不合理！',draw:t=>box(60,90,15*s*1.4,34,P,1,4)+box(60+15*s*1.4,90,23*s*1.4,34,Y,1,4)+T(60+15*s*.7,112,'15',16)+T(60+15*s*1.4+23*s*.7,112,'23',16)+good(200,50,'15 ＋ 23 ＝ 38 元',t,22)+bad(200,175,'23 － 15 ＝ 8',t)}]})}

/* g2-4-1 杯子大小不一樣 */
{const big=(x,o=1)=>`<g opacity="${o}"><rect x="${x}" y="150" width="30" height="40" fill="${B}"/><path d="M${x} 150v40h30v-40" fill="none" stroke="${INK}" stroke-width="1.5"/></g>`;
 const sm=(x,o=1,y=170)=>`<g opacity="${o}"><rect x="${x}" y="${y}" width="20" height="20" fill="${B}"/><path d="M${x} ${y}v20h20v-20" fill="none" stroke="${INK}" stroke-width="1.5"/></g>`;
add({id:'g2cups',g:'g2',ref:'g2-4-1',title:'杯子不一樣大，不能比杯數',desc:'5 大杯和 6 小杯，誰比較多？',steps:[
 {say:'水壺倒出來是 5 大杯，水桶倒出來是 6 小杯。6 比 5 多，水桶裝比較多嗎？',draw:t=>TS(20,110,'水壺',17)+[0,1,2,3,4].map(k=>big(20+k*36,ck(t,k/5,(k+1)/5))).join('')+TS(220,110,'水桶',17)+Array.from({length:6},(_,k)=>sm(220+k*26,ck(t,k/6,(k+1)/6))).join('')},
 {say:'1 個大杯的水，可以倒滿 2 個小杯。',draw:t=>big(60,1)+sm(L(60,150,t),1)+sm(L(60,180,t),1)+T(200,60,'1 大杯 ＝ 2 小杯',20,RED,'middle',t)},
 {say:'換成小杯：水壺有 10 小杯，水桶只有 6 小杯，水壺裝得^1比較多！要用一^1樣的杯子^1量^1，杯數才能比。',draw:t=>TS(20,140,'水壺',16)+Array.from({length:10},(_,k)=>sm(70+k*24,1,125)).join('')+TS(20,195,'水桶',16)+Array.from({length:6},(_,k)=>sm(70+k*24,1)).join('')+good(200,50,'水壺 10 小杯 ＞ 水桶 6 小杯',t,19)}]})}

/* g2-5-1 變多還是變少 */
add({id:'g2dir',g:'g2',ref:'g2-5-1',title:'變多還是變少？',desc:'有 40 元，買了 12 元的筆，又拿到 5 元。',steps:[
 {say:'小美有 40 元，買了 12 元的筆，又拿到 5 元零用錢。每一^1步先問：變多還是變少？',draw:t=>T(200,40,'40 元 → 買筆 12 元 → 拿到 5 元',18)+T(110,110,'買筆：變少',20,RED,'middle',t)+T(290,110,'拿到：變多',20,DG,'middle',t)},
 {say:'買筆，錢變少，用減法：40 － 12 ＝ 28。',draw:t=>T(200,40,'40 － 12 ＝ 28',24,INK,'middle',t)+T(110,110,'買筆：變少 → 減',18,RED)},
 {say:'拿到零用錢，錢變多，用加法：28 ＋ 5 ＝ 33 元。全部都用減的 40 － 12 － 5 ＝ 23 是錯的。',draw:t=>T(200,40,'40 － 12 ＝ 28',22)+T(200,85,'28 ＋ 5 ＝ 33',24,INK,'middle',t)+T(110,130,'買筆：變少 → 減',16,RED)+T(290,130,'拿到：變多 → 加',16,DG,'middle',t)+good(200,180,'40 － 12 ＋ 5 ＝ 33 元',t,20)+bad(200,215,'40 － 12 － 5 ＝ 23',t)}]});

/* g2-6-1 5 × 4 不是 5 ＋ 4 */
{const grp=(k,o=1)=>`<g opacity="${o}"><rect x="${22+k*92}" y="60" width="80" height="62" rx="12" fill="${W}" stroke="${INK}" stroke-width="1.5"/>${Array.from({length:5},(_,j)=>dot(40+k*92+(j%3)*22,78+Math.floor(j/3)*24,P,8)).join('')}</g>`;
add({id:'g2plus',g:'g2',ref:'g2-6-1',title:'5 × 4 不是 5 ＋ 4',desc:'乘法是好幾個一樣的數連加。',steps:[
 {say:'5 × 4 ＝ 9？不^1對！5 ＋ 4 才是 9。乘法的意思^2不一^1樣。',draw:t=>T(200,60,'5 × 4 ＝ 9 ？',30)+bad(200,120,'5 ＋ 4 ＝ 9 是加法',t,18)},
 {say:'5 × 4 是「4 個 5」：每一^2圈 5 個，畫 4 圈。',draw:t=>[0,1,2,3].map(k=>grp(k,ck(t,k/4,(k+1)/4))).join('')+T(200,35,'4 個 5',20)},
 {say:'4 個 5 連加：5 ＋ 5 ＋ 5 ＋ 5 ＝ 20，所以 5 × 4 ＝ 20。',draw:t=>[0,1,2,3].map(k=>grp(k)+T(62+k*92,148,(k+1)*5,20,RED,'middle',ck(t,k/4,(k+1)/4))).join('')+T(200,35,'4 個 5',20)+good(200,195,'5 ＋ 5 ＋ 5 ＋ 5 ＝ 5 × 4 ＝ 20',ck(t,.8,1),20)}]})}

/* g2-6-2 8 × 7 用推的 */
{const row=(k,o=1,f=Y)=>`<g opacity="${o}">${Array.from({length:8},(_,j)=>`<rect x="${24+j*19}" y="${20+k*24}" width="17" height="20" fill="${f}" stroke="${INK}" stroke-width="1"/>`).join('')}</g>`;
add({id:'g2tt8',g:'g2',ref:'g2-6-2',title:'8 × 7 忘了？用 8 × 5 推',desc:'從好背的乘法往上加。',steps:[
 {say:'8 × 7 是 7 個 8。先想好背的：8 × 5 ＝ 40。',draw:t=>[0,1,2,3,4].map(k=>row(k,ck(t,k/5,(k+1)/5))).join('')+TS(210,80,'8 × 5 ＝ 40',22,INK,ck(t,.7,1))},
 {say:'還差^4 2 個 8：8 ＋ 8 ＝ 16。',draw:t=>[0,1,2,3,4].map(k=>row(k)).join('')+row(5,t,P)+row(6,t,P)+TS(210,80,'8 × 5 ＝ 40',20)+TS(210,170,'再加 2 個 8 ＝ 16',18,RED,t)},
 {say:'40 ＋ 16 ＝ 56，所以 8 × 7 ＝ 56。只加 1 個 8 會變成 48，要數^1清楚差^4幾個^1。',draw:t=>[0,1,2,3,4].map(k=>row(k)).join('')+row(5,1,P)+row(6,1,P)+TS(210,80,'40 ＋ 16',20)+good(285,130,'8 × 7 ＝ 56',t,24)+bad(285,170,'48',t)}]})}

/* g2-7-1 長針指 4 是 20 分 */
add({id:'g2min',g:'g2',ref:'g2-7-1',title:'長針指著 4，是 4 分嗎？',desc:'長針走一大格是 5 分。',steps:[
 {say:'現在短針在 2 和 3 中間，長針指著 4。是 2 點 4 分嗎？',draw:t=>face()+hands(2,20)+TS(235,100,'2 點 4 分？',20,RED,t)},
 {say:'長針從 12 開始，每走一^1大格是 5 分鐘。5、10、15、20。',draw:t=>face()+hands(2,20,INK,INK,.3,1)+[1,2,3,4].map(k=>{const a=k*30*Math.PI/180;return T(cx0+(cr+16)*Math.sin(a)+4,cy0-(cr+16)*Math.cos(a)+5,k*5,16,DG,'middle',ck(t,(k-1)/4,k/4))}).join('')+TS(235,120,'一大格 5 分',18,DG,t)},
 {say:'長針指著 4，就是 20 分。現在是 2 點 20 分。',draw:t=>face()+hands(2,20)+good(305,110,'2 點 20 分',t,24)+bad(305,155,'2 點 4 分',t,16)}]});

/* g2-7-2 短針快到 8，還是 7 點多 */
add({id:'g2hour',g:'g2',ref:'g2-7-2',title:'短針快到 8 了，是幾點？',desc:'還沒走到 8，就還是 7 點多。',steps:[
 {say:'短針在 7 和 8 中間，而且很靠近 8；長針指著 9。是 8 點 45 分嗎？',draw:t=>face()+hands(7,45)+TS(235,100,'8 點 45 分？',20,RED,t)},
 {say:'短針要「走到」8 才是 8 點。現在還沒到，就還是 7 點多。',draw:t=>face()+hands(7,45,RED,INK,1,.3)+TS(235,90,'還沒走到 8',18,RED,t)+TS(235,125,'→ 7 點多',20,RED,ck(t,.5,1))},
 {say:'長針指 9 是 45 分，所以是 7 點 45 分。再過 15 分鐘，才是 8 點。',draw:t=>face()+hands(7,45)+good(305,110,'7 點 45 分',t,24)+bad(305,155,'8 點 45 分',t,16)}]});

/* g2-8-1 一盒 6 顆，9 盒：6 × 9 */
{const bx=(k,o=1)=>{const x=22+(k%5)*74,y=40+Math.floor(k/5)*80;return`<g opacity="${o}"><rect x="${x}" y="${y}" width="64" height="52" rx="8" fill="${W}" stroke="${INK}" stroke-width="1.5"/>${Array.from({length:6},(_,j)=>dot(x+14+(j%3)*18,y+16+Math.floor(j/3)*20,P,7)).join('')}</g>`};
add({id:'g2order',g:'g2',ref:'g2-8-1',title:'一盒 6 顆，9 盒：6 × 9',desc:'先找「一份有幾個」。',steps:[
 {say:'一^2盒有 6 顆蛋糕球，有 9 盒，一^1共幾顆？',draw:t=>Array.from({length:9},(_,k)=>bx(k,ck(t,k/9,(k+1)/9))).join('')},
 {say:'一^1份有幾個^1？每盒 6 顆。有幾份？9 盒。乘號前面寫一^1份有幾個^1，後面寫有幾份。',draw:t=>Array.from({length:9},(_,k)=>bx(k)).join('')+T(200,215,'一份 6 顆，有 9 份 → 6 × 9',19,RED,'middle',t)},
 {say:'6 × 9 ＝ 54 顆。數^1數^1看：6、12、18、24、30、36、42、48、54。',draw:t=>Array.from({length:9},(_,k)=>bx(k)+T(54+(k%5)*74,104+Math.floor(k/5)*80,(k+1)*6,14,RED,'middle',ck(t,k/9,(k+1)/9))).join('')+good(330,215,'6 × 9 ＝ 54',ck(t,.8,1),20)}]})}

/* g2-9-1 細長的紙條比較大嗎？ */
{const sq=(x,y,f,o=1)=>`<rect x="${x}" y="${y}" width="24" height="24" fill="${f}" stroke="${INK}" stroke-width="1.2" opacity="${o}"/>`;
 const strip8=(x,y,o=1)=>Array.from({length:8},(_,k)=>sq(x+k*24,y,P,o)).join('');
 const sq9=(x,y,o=1)=>Array.from({length:9},(_,k)=>sq(x+(k%3)*24,y+Math.floor(k/3)*24,B,o)).join('');
add({id:'g2long',g:'g2',ref:'g2-9-1',title:'長長的紙條比較大嗎？',desc:'看起來比較長，面不一定比較大。',steps:[
 {say:'甲是一^2條長長的紙條，乙是方方的紙。甲比較長，甲的面比較大嗎？',draw:t=>`<rect x="30" y="80" width="192" height="24" fill="${P}" stroke="${INK}" stroke-width="1.5"/>`+`<rect x="270" y="60" width="72" height="72" fill="${B}" stroke="${INK}" stroke-width="1.5" opacity="${t}"/>`+T(126,70,'甲',17)+T(306,50,'乙',17,INK,'middle',t)},
 {say:'用一^1樣大的格子^1鋪鋪看：甲鋪了 8 格，乙鋪了 9 格。',draw:t=>strip8(30,80)+sq9(270,60)+T(126,70,'甲：8 格',16,INK,'middle',t)+T(306,50,'乙：9 格',16,INK,'middle',t)},
 {say:'乙有 9 格，比甲的 8 格多，乙的面比較大！比面的大小，要看整個^1面，不能只看長度。',draw:t=>strip8(30,80)+sq9(270,60)+T(126,70,'甲：8 格',16)+T(306,50,'乙：9 格',16)+good(200,190,'乙的面比較大',t,22)+bad(200,225,'比較長就比較大',t)}]})}
}

/* g2-6-3 幾的幾倍：2 的 3 倍（白話、多步驟） */
{const {Y,P,INK,W,MU,RED,DG,T,ck,ln,Gp,bad,good}=window.LZ;
 const dot=(x,y,f=P,r=10,o=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${INK}" stroke-width="1.3" opacity="${o}"/>`;
 const grp=(k,o=1,f=P)=>{const x=40+k*110;return`<g opacity="${o}"><rect x="${x}" y="60" width="90" height="56" rx="14" fill="${W}" stroke="${INK}" stroke-width="1.5"/>${dot(x+28,88,f)+dot(x+62,88,f)}</g>`};
 const lab=(k,s,o=1,c=MU)=>T(85+k*110,138,s,14,c,'middle',o);
window.LESSONS.push({id:'g2bei',g:'g2',ref:'g2-6-3',title:'什麼是「2 的 3 倍」？',desc:'倍，就是「像這樣的一份，有好幾份」。',steps:[
 {say:'小美有 2 顆糖。我們把這 2 顆糖，叫做「1 份」。',draw:t=>grp(0,t)+lab(0,'小美：1 份',t)+T(200,30,'小美有 2 顆糖',20)},
 {say:'哥哥^1的糖是小美的 3 倍。「3 倍」的意思^2是：像小美這樣的一^1份，哥哥^1有 3 份。',draw:t=>grp(0)+lab(0,'第 1 份')+grp(1,ck(t,0,.5))+lab(1,'第 2 份',ck(t,0,.5))+grp(2,ck(t,.5,1))+lab(2,'第 3 份',ck(t,.5,1))+T(200,30,'哥哥：小美的 3 倍',20,RED)},
 {say:'一^1份一^1份數^1數^1看：第 1 份是 2 顆，第 2 份到 4 顆，第 3 份到 6 顆。',draw:t=>[0,1,2].map(k=>grp(k)+T(85+k*110,168,(k+1)*2,26,RED,'middle',ck(t,k/3,(k+1)/3))).join('')+T(200,30,'2、4、6',20)},
 {say:'把 3 份合起來，可以寫成加法：2 ＋ 2 ＋ 2 ＝ 6。',draw:t=>[0,1,2].map(k=>grp(k)).join('')+T(200,175,'2 ＋ 2 ＋ 2 ＝ 6',24,INK,'middle',t)},
 {say:'有 3 個 2，我們可以說「2 有 3 個」，也可以說「2 的 3 倍」。這兩句話是一^1樣的意思^2。',draw:t=>[0,1,2].map(k=>grp(k)).join('')+T(200,165,'2 有 3 個',22,DG,'middle',t)+T(200,200,'＝ 2 的 3 倍',22,DG,'middle',ck(t,.4,1))},
 {say:'寫成乘法：先寫「一^1份是 2」，再寫「有 3 份」，就是 2 × 3 ＝ 6。',draw:t=>[0,1,2].map(k=>grp(k)).join('')+T(160,180,'2',36,RED)+T(200,178,'×',30)+T(240,180,'3',36,DG)+T(300,178,'＝ 6',30,INK,'middle',t)+T(160,218,'一份是 2',14,RED,'middle',t)+T(240,218,'有 3 份',14,DG,'middle',t)},
 {say:'小心！2 的 3 倍不^1是 2 ＋ 3。2 ＋ 3 ＝ 5，只是多了 3 顆糖，不^1是多了 3 份。',draw:t=>[0,1,2].map(k=>grp(k)).join('')+good(200,175,'2 的 3 倍 ＝ 2 × 3 ＝ 6',1,20)+bad(200,215,'2 ＋ 3 ＝ 5',t,18)},
 {say:'換你想想：5 的 2 倍是多少？就是 2 個 5：5 ＋ 5 ＝ 10，寫成 5 × 2 ＝ 10。',draw:t=>T(200,60,'5 的 2 倍 ＝ ？',24)+T(200,120,'2 個 5：5 ＋ 5 ＝ 10',20,DG,'middle',ck(t,.3,1))+good(200,170,'5 × 2 ＝ 10',ck(t,.6,1),24)}]})}
