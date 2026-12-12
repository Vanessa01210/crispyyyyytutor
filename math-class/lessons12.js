/* 黑板動畫課（十二）：二年級下學期，每個單元兩堂 */
{const {Y,P,G,B,INK,W,MU,RED,DG,L,T,R,ck,ln,C,Gp,bad,good,pie,strip}=window.LZ;const add=o=>window.LESSONS.push(o);
const TS=(x,y,s,sz=18,f=INK,o=1)=>T(x,y,s,sz,f,'start',o);
const dot=(x,y,f=Y,r=7,o=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${INK}" stroke-width="1.2" opacity="${o}"/>`;
const box=(x,y,w,h,f=W,o=1,rx=8,st=INK)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" rx="${rx}" fill="${f}" stroke="${st}" stroke-width="1.5" opacity="${o}"/>`;
const rod=(x,y,o=1,f=B)=>`<g opacity="${o}"><rect x="${x}" y="${y}" width="12" height="90" fill="${f}" stroke="${INK}" stroke-width="1.3"/>${Array.from({length:9},(_,k)=>ln(x,y+9*(k+1),x+12,y+9*(k+1),INK,.7)).join('')}</g>`;
const flat=(x,y,o=1)=>`<g opacity="${o}"><rect x="${x}" y="${y}" width="90" height="90" fill="${Y}" stroke="${INK}" stroke-width="1.5"/>${Array.from({length:9},(_,k)=>ln(x,y+9*(k+1),x+90,y+9*(k+1),INK,.5)+ln(x+9*(k+1),y,x+9*(k+1),y+90,INK,.5)).join('')}</g>`;
const cube=(x,y,o=1,f=P)=>`<rect x="${x}" y="${y}" width="12" height="12" fill="${f}" stroke="${INK}" stroke-width="1.1" opacity="${o}"/>`;
const board=(v,o=[],x0=110,y0=70)=>['百','十','個'].map((h,i)=>{const c=v[i]==null?null:(typeof v[i]==='string'?[v[i]]:v[i]);return R(x0+i*60,y0,60,60,W)+T(x0+30+i*60,y0-8,h,15,MU)+(c?T(x0+30+i*60,y0+43,c[0],32,c[1]||INK,'middle',o[i]??1):'')}).join('');
/* 天平：tilt > 0 右邊下沉 */
const balance=(tilt,left,right)=>{const a=tilt*12*Math.PI/180,cx=200,cy=90,hw=120,lx=cx-hw*Math.cos(a),ly=cy-hw*Math.sin(a),rx=cx+hw*Math.cos(a),ry=cy+hw*Math.sin(a);
 return`<path d="M180 200h40l-14-110h-12z" fill="#c9915c" stroke="${INK}" stroke-width="1.5"/>`+ln(lx,ly,rx,ry,INK,5)+`<circle cx="${cx}" cy="${cy}" r="6" fill="${INK}"/>`+ln(lx,ly,lx,ly+40,INK,1.5)+ln(rx,ry,rx,ry+40,INK,1.5)+`<path d="M${lx-40} ${ly+40}h80l-10 10h-60z" fill="${W}" stroke="${INK}" stroke-width="1.5"/><path d="M${rx-40} ${ry+40}h80l-10 10h-60z" fill="${W}" stroke="${INK}" stroke-width="1.5"/>`+left(lx,ly+40)+right(rx,ry+40)};

/* ===== 1000 以內的數 ===== */
add({id:'g2b608',g:'g2',ref:'g2-10-0',title:'寫數字：六百零八',desc:'十位沒有東西，要寫什麼？',steps:[
 {say:'「六百零八」是 6 個百和 8 個一，十位沒有東西。',draw:t=>flat(20,40,t)+flat(32,52,t)+T(200,200,'6 個百、0 個十、8 個一',18,INK,'middle',t)+Array.from({length:8},(_,k)=>cube(150+(k%4)*16,80+Math.floor(k/4)*16,t)).join('')},
 {say:'放進定位板：百位放 6，個位放 8，十位沒有東西也要補 0。',draw:t=>board(['6',['0',RED],'8'],[1,t,1])+T(200,170,'608',30,INK,'middle',t)},
 {say:'六百零八 ＝ 608。寫成 68 少了一^1位，寫成 6008 多了一^1位。',draw:t=>board(['6',['0',RED],'8'])+good(200,175,'六百零八 ＝ 608',t,22)+bad(200,215,'68、6008',t)}]});
add({id:'g2b35ten',g:'g2',ref:'g2-10-1',title:'35 個十是多少？',desc:'10 個十可以換 1 個百。',steps:[
 {say:'35 個十，就是 35 條「十」的積木。',draw:t=>Array.from({length:35},(_,k)=>rod(12+(k%18)*21,20+Math.floor(k/18)*100,ck(t,k/35,(k+1)/35))).join('')},
 {say:'每 10 條十換成 1 片百：可以換 3 片百，還剩 5 條十。',draw:t=>[0,1,2].map(k=>Gp(1-t,Array.from({length:10},(_,j)=>rod(12+j*12+k*125,20)).join(''))+flat(20+k*110,30,t)).join('')+Array.from({length:5},(_,k)=>rod(20+k*20,140)).join('')+T(300,190,'3 個百、5 個十',18,RED,'middle',t)},
 {say:'3 個百、5 個十、0 個一，是 350。不^1是 35！',draw:t=>[0,1,2].map(k=>flat(20+k*110,30)).join('')+Array.from({length:5},(_,k)=>rod(20+k*20,140)).join('')+good(280,180,'35 個十 ＝ 350',t,22)+bad(280,215,'35',t)}]});

/* ===== 重量 ===== */
{const cotton=(x,y)=>`<ellipse cx="${x}" cy="${y-26}" rx="36" ry="24" fill="#f6dcd8" stroke="${INK}" stroke-width="1.5"/>`+T(x,y-20,'棉花糖',12);
 const stone=(x,y)=>`<ellipse cx="${x}" cy="${y-9}" rx="14" ry="9" fill="#a99f94" stroke="${INK}" stroke-width="1.5"/>`;
add({id:'g2bheavy',g:'g2',ref:'g2-11-0',title:'大的東西比較重嗎？',desc:'用天平比：往下沉的比較重。',steps:[
 {say:'一^1大包棉花糖和一^2顆小石頭^1，哪一^1個^1比較重？看起來棉花糖比較大……',draw:t=>Gp(t,cotton(100,150)+stone(300,150))+T(200,40,'哪一個比較重？',20)},
 {say:'放上天平：左邊放棉花糖、右邊放石頭^1。天平往石頭^1那邊沉下去^1了！',draw:t=>balance(t*1.2,cotton,stone)},
 {say:'天平往下沉的那一^2邊比較重，所以小石頭^1比較重。大的東西不一^1定比較重！',draw:t=>balance(1.2,cotton,stone)+good(200,225,'往下沉 → 比較重：石頭',t,18)}]})}
{const blocks=(n,f)=> (x,y)=>Array.from({length:n},(_,k)=>`<rect x="${x-34+(k%5)*14}" y="${y-12-Math.floor(k/5)*12}" width="12" height="11" fill="${f}" stroke="${INK}" stroke-width="1"/>`).join('');
 const marbles=n=>(x,y)=>Array.from({length:n},(_,k)=>dot(x-30+(k%5)*14,y-7-Math.floor(k/5)*13,B,6)).join('');
 const fruit=(c,lab)=>(x,y)=>`<circle cx="${x}" cy="${y-18}" r="17" fill="${c}" stroke="${INK}" stroke-width="1.5"/>`+T(x,y-13,lab,12);
add({id:'g2bunitw',g:'g2',ref:'g2-11-1',title:'用不一樣的東西當單位，不能比個數',desc:'6 個積木和 9 顆彈珠，誰比較重？',steps:[
 {say:'蘋果和 6 個積木一^1樣重；梨子^1和 9 顆彈珠一^1樣重。9 比 6 多，梨子^1比較重嗎？',draw:t=>`<g transform="translate(-5 10) scale(.55)">${balance(0,fruit('#e8a09a','蘋果'),blocks(6,Y))}</g><g transform="translate(185 10) scale(.55)">${balance(0,fruit('#cfe3b8','梨子'),marbles(9))}</g>`+T(105,150,'蘋果 ＝ 6 個積木',16)+T(295,150,'梨子 ＝ 9 顆彈珠',16,INK,'middle',t)+T(200,200,'9 比 6 多，梨子比較重？',18,RED,'middle',t)},
 {say:'積木和彈珠不一^1樣重！1 個積木比 1 顆彈珠重很多，數字不能直接比。',draw:t=>balance(-t*1.2,blocks(1,Y),marbles(1))+T(200,225,'1 個積木 比 1 顆彈珠 重',17,RED,'middle',t)},
 {say:'要用同一^2種東西當單位：都用積木量^1，蘋果 6 個、梨子^1 4 個，蘋果比較重！',draw:t=>T(110,60,'蘋果 ＝ 6 個積木',18)+T(290,60,'梨子 ＝ 4 個積木',18,INK,'middle',t)+good(200,140,'用一樣的單位才能比',t,22)+T(200,180,'6 ＞ 4，蘋果比較重',18,DG,'middle',t)}]})}

/* ===== 三位數加減 ===== */
{const base=C('368',260,70)+T(160,115,'＋',30)+C('275',260,115)+ln(150,130,280,130);
add({id:'g2bcarry2',g:'g2',ref:'g2-12-0',title:'連續進位：368 ＋ 275',desc:'十位加完又滿 10，還要再進位。',steps:[
 {say:'個位：8 ＋ 5 ＝ 13，寫 3，進 1 到十位。',draw:t=>base+C('3',260,175,INK,t)+T(230,40,'1',16,RED,'middle',t)+T(75,70,'8 ＋ 5 ＝ 13',16,RED,'middle',t)},
 {say:'十位：6 ＋ 7 ＋ 進位 1 ＝ 14，又滿 10 了！寫 4，再進 1 到百位。',draw:t=>base+C('3',260,175)+T(230,40,'1',16,RED)+C('4',230,175,INK,t)+T(200,40,'1',16,RED,'middle',t)+T(75,100,'6 ＋ 7 ＋ 1 ＝ 14',15,RED,'middle',t)},
 {say:'百位：3 ＋ 2 ＋ 進位 1 ＝ 6。答案是 643。十位忘了再進位，就會算成 533。',draw:t=>base+C('643',260,175)+T(230,40,'1',16,RED)+T(200,40,'1',16,RED)+good(345,110,'643',t,26)+bad(345,150,'533',t)}]})}
{const base=C('503',260,70)+T(160,115,'－',30)+C('128',260,115)+ln(150,130,280,130);
add({id:'g2bzero',g:'g2',ref:'g2-12-1',title:'十位是 0 的退位：503 － 128',desc:'0 沒得借怎麼辦？',steps:[
 {say:'個位 3 不^1夠減 8，要向十位借。可是十位是 0，沒得^1借！',draw:t=>base+T(345,70,'3 不夠減 8',16,RED,'middle',t)+`<circle cx="230" cy="58" r="18" fill="none" stroke="${RED}" stroke-width="2" opacity="${t}"/>`},
 {say:'先向百位借 1 個百給十位：百位 5 變 4，十位 0 變 10。',draw:t=>base+ln(188,48,212,76,RED,2.5,t)+T(200,36,'4',16,RED,'middle',t)+ln(218,48,242,76,RED,2.5,t)+T(230,36,'10',14,RED,'middle',t)},
 {say:'再從十位借 1 個十給個位：十位 10 變 9，個位變 13。',draw:t=>base+ln(188,48,212,76,RED,2.5)+T(200,36,'4',16,RED)+ln(218,48,242,76,RED,2.5)+T(230,30,'10',12,MU)+T(230,46,'9',16,RED,'middle',t)+T(278,46,'13',13,RED,'middle',t)},
 {say:'13 － 8 ＝ 5，9 － 2 ＝ 7，4 － 1 ＝ 3，答案 375。十位忘了變 9，就會算成 485。',draw:t=>base+ln(188,48,212,76,RED,2.5)+T(200,36,'4',16,RED)+ln(218,48,242,76,RED,2.5)+T(230,46,'9',16,RED)+T(278,46,'13',13,RED)+C('375',260,175,INK,t)+good(350,110,'375',t,26)+bad(350,150,'485',t)}]})}

/* ===== 平面圖形與立體形體 ===== */
{const x0=90,y0=60,w=210,h=110;
 const ant=t=>{const per=2*(w+h),d=t*per;let x,y;if(d<w){x=x0+d;y=y0}else if(d<w+h){x=x0+w;y=y0+d-w}else if(d<2*w+h){x=x0+w-(d-w-h);y=y0+h}else{x=x0;y=y0+h-(d-2*w-h)}return dot(x,y,RED,8)};
add({id:'g2bperi',g:'g2',ref:'g2-13-1',title:'周長：沿著邊走一圈',desc:'長 6 公分、寬 4 公分，周長是 10 公分嗎？',steps:[
 {say:'長方形長 6 公分、寬 4 公分。周長就是沿著邊走一^2圈的長度。',draw:t=>box(x0,y0,w,h,Y,1,0)+T(x0+w/2,y0-10,'6 公分',16)+T(x0-34,y0+h/2+5,'4 公分',16)+ant(t)},
 {say:'走一^2圈經過 4 個邊：上面^1 6、右邊 4、下面 6、左邊 4。',draw:t=>box(x0,y0,w,h,Y,1,0)+T(x0+w/2,y0-10,'6',18,RED)+T(x0+w+16,y0+h/2+5,'4',18,RED,'middle',ck(t,.25,.5))+T(x0+w/2,y0+h+24,'6',18,RED,'middle',ck(t,.5,.75))+T(x0-16,y0+h/2+5,'4',18,RED,'middle',ck(t,.75,1))+ant(t)},
 {say:'6 ＋ 4 ＋ 6 ＋ 4 ＝ 20 公分。只算 6 ＋ 4 ＝ 10，是只走了半圈！',draw:t=>box(x0,y0,w,h,Y,1,0)+T(x0+w/2,y0-10,'6',18,RED)+T(x0+w+16,y0+h/2+5,'4',18,RED)+T(x0+w/2,y0+h+24,'6',18,RED)+T(x0-16,y0+h/2+5,'4',18,RED)+good(x0+w/2,y0+h/2,'周長 20 公分',t,20)+bad(x0+w/2,225,'6 ＋ 4 ＝ 10 只有半圈',t)}]})}
{const cubeDraw=o=>`<g opacity="${o}"><path d="M80 90l40-30h90l-40 30z" fill="#f6dcd8" stroke="${INK}" stroke-width="1.5"/><path d="M170 90l40-30v90l-40 30z" fill="${B}" stroke="${INK}" stroke-width="1.5"/><rect x="80" y="90" width="90" height="90" fill="${Y}" stroke="${INK}" stroke-width="1.5"/></g>`;
 const net=(t)=>{const s=40,x=230,y=40;const f=[[1,0,'上'],[0,1,'左'],[1,1,'前'],[2,1,'右'],[3,1,'後'],[1,2,'下']];return f.map(([i,j,lab],k)=>`<rect x="${x+i*s}" y="${y+j*s}" width="${s}" height="${s}" fill="${[P,B,Y,B,G,P][k]}" stroke="${INK}" stroke-width="1.3" opacity="${ck(t,k/6,(k+1)/6)}"/>`+T(x+i*s+s/2,y+j*s+s/2+6,lab,13,INK,'middle',ck(t,k/6,(k+1)/6))).join('')};
add({id:'g2bcube',g:'g2',ref:'g2-13-2',title:'正方體有幾個面？',desc:'看不到的面也要數。',steps:[
 {say:'從前面看正方體，只看得^1到 3 個面：前面、上面^1、右邊。',draw:t=>cubeDraw(1)+T(125,215,'看得到 3 個面',17,RED,'middle',t)},
 {say:'看不^1到的還有下面、左邊、後面。把盒子^1拆開攤平，一^1個^1一^1個數。',draw:t=>cubeDraw(1-.5*t)+net(t)},
 {say:'上、下、前、後、左、右，一^1共 6 個面。只數^1看得^1到的 3 個面就少了一^1半！',draw:t=>cubeDraw(.5)+net(1)+good(310,200,'正方體有 6 個面',t,20)+bad(120,215,'3 個面',t)}]})}

/* ===== 乘法：0、1、十幾 ===== */
{const plate=(k,n,o=1)=>{const cx=60+k*95,cy=90;return`<g opacity="${o}"><ellipse cx="${cx}" cy="${cy}" rx="40" ry="28" fill="${W}" stroke="${INK}" stroke-width="1.5"/>${Array.from({length:n},(_,j)=>dot(cx-20+(j%4)*13,cy-8+Math.floor(j/4)*16,P,6)).join('')}</g>`};
add({id:'g2bzero0',g:'g2',ref:'g2-14-0',title:'7 × 0 ＝ ？',desc:'乘 0，答案還是 7 嗎？',steps:[
 {say:'7 × 3 是 3 盤、每盤 7 顆，一^1共 21 顆。',draw:t=>[0,1,2].map(k=>plate(k,7,ck(t,k/3,(k+1)/3))).join('')+T(200,170,'7 × 3 ＝ 21',22,INK,'middle',t)},
 {say:'盤子^1越來越少：7 × 2 ＝ 14，7 × 1 ＝ 7，每少一^2盤就少 7 顆。',draw:t=>[0,1,2].map(k=>plate(k,7,k===2?1-ck(t,0,.5):k===1?1-ck(t,.5,1):1)).join('')+T(200,170,t<.5?'7 × 2 ＝ 14':'7 × 1 ＝ 7',22)},
 {say:'7 × 0 是 0 盤，一^2顆都沒有，答案是 0。任何數乘 0 都是 0，不^1是原來的數！',draw:t=>plate(0,7,1-t)+T(200,100,'0 盤',22,MU,'middle',t)+good(200,170,'7 × 0 ＝ 0',t,26)+bad(200,210,'7 × 0 ＝ 7',t)}]})}
{const grpd=(k,o=1)=>{const x=30+k*120;return`<g opacity="${o}"><rect x="${x}" y="30" width="100" height="120" rx="10" fill="${W}" stroke="${MU}" stroke-dasharray="4 3"/>${rod(x+10,45)}${Array.from({length:4},(_,j)=>cube(x+40+(j%2)*16,60+Math.floor(j/2)*16)).join('')}</g>`};
add({id:'g2bteen',g:'g2',ref:'g2-14-2',title:'14 × 3：拆成 10 和 4',desc:'十幾乘以 3，超過九九乘法表怎麼辦？',steps:[
 {say:'14 × 3 是 3 個 14。每一^2組是 1 條十和 4 個一。',draw:t=>[0,1,2].map(k=>grpd(k,ck(t,k/3,(k+1)/3))).join('')+T(200,195,'3 個 14',20)},
 {say:'先數^1十：3 條十是 10 × 3 ＝ 30。再數^1一：3 組 4 個，是 4 × 3 ＝ 12。',draw:t=>[0,1,2].map(k=>grpd(k)).join('')+T(120,180,'10 × 3 ＝ 30',18,B==='x'?INK:DG,'middle',ck(t,0,.5))+T(290,180,'4 × 3 ＝ 12',18,RED,'middle',ck(t,.5,1))},
 {say:'合起來 30 ＋ 12 ＝ 42。寫成 14 ＋ 3 或只乘十位，都不^1對。',draw:t=>[0,1,2].map(k=>grpd(k)).join('')+good(200,185,'14 × 3 ＝ 30 ＋ 12 ＝ 42',t,20)+bad(200,222,'14 ＋ 3、34',t)}]})}

/* ===== 公尺與公分 ===== */
{const tape=(n,o=1)=>`<g opacity="${o}"><rect x="20" y="90" width="${3.4*n}" height="30" fill="${Y}" stroke="${INK}" stroke-width="1.5"/>${Array.from({length:Math.floor(n/10)+1},(_,k)=>ln(20+34*k,90,20+34*k,104,INK,1.2)+T(20+34*k,136,k*10,11)).join('')}</g>`;
add({id:'g2bm',g:'g2',ref:'g2-15-0',title:'1 公尺 5 公分是幾公分？',desc:'1 公尺有 100 公分。',steps:[
 {say:'1 公尺有多長？拉開^5捲尺數^1一^3數^1：從 0 到 100，是 100 公分。',draw:t=>tape(100*t)+T(200,50,'1 公尺 ＝ 100 公分',22,INK,'middle',ck(t,.8,1))},
 {say:'再多 5 公分，刻度到 105。所以 1 公尺 5 公分 ＝ 105 公分。',draw:t=>tape(100)+`<rect x="360" y="90" width="${17*t}" height="30" fill="${P}" stroke="${INK}"/>`+T(200,50,'100 ＋ 5 ＝ 105 公分',22,INK,'middle',t)},
 {say:'把 1 和 5 接起來寫成 15 公分，就少了好多！先把公尺換成 100 公分再加。',draw:t=>tape(100)+`<rect x="360" y="90" width="17" height="30" fill="${P}" stroke="${INK}"/>`+good(200,50,'1 公尺 5 公分 ＝ 105 公分',t,20)+bad(200,190,'15 公分',t,18)}]})}
add({id:'g2bmadd',g:'g2',ref:'g2-15-1',title:'公尺和公分要分開加',desc:'2 公尺 30 公分 ＋ 50 公分 ＝ ？',steps:[
 {say:'2 公尺 30 公分 ＋ 50 公分。50 是公分，不能加到公尺上。',draw:t=>T(200,60,'2 公尺 30 公分 ＋ 50 公分',22)+bad(200,110,'2 ＋ 50 ＝ 52 公尺？',t,17)},
 {say:'把一^1樣的單位排在一^2起：公尺和公尺加，公分和公分加。',draw:t=>R(80,80,110,50,W)+R(210,80,110,50,W)+T(135,72,'公尺',15,MU)+T(265,72,'公分',15,MU)+T(135,115,'2',26)+T(265,115,'30',26)+T(265,170,'＋ 50',24,RED,'middle',t)+T(135,170,'＋ 0',24,MU,'middle',t)},
 {say:'公分：30 ＋ 50 ＝ 80。公尺還是 2。答案是 2 公尺 80 公分。',draw:t=>R(80,80,110,50,W)+R(210,80,110,50,W)+T(135,72,'公尺',15,MU)+T(265,72,'公分',15,MU)+T(135,115,'2',26)+T(265,115,'80',26,RED,'middle',t)+good(200,190,'2 公尺 80 公分',t,22)}]});

/* ===== 乘與加減兩步驟 ===== */
{const bx=(k,o=1,cross=0)=>{const x=24+k*90;return`<g opacity="${o}"><rect x="${x}" y="50" width="76" height="60" rx="8" fill="${W}" stroke="${INK}" stroke-width="1.5"/>${Array.from({length:6},(_,j)=>dot(x+16+(j%3)*22,66+Math.floor(j/3)*24,P,8)).join('')}</g>`};
add({id:'g2bmulsub',g:'g2',ref:'g2-16-0',title:'買 4 盒、吃掉 5 顆，還剩幾顆？',desc:'算完乘法還沒結束。',steps:[
 {say:'每盒 6 顆，買了 4 盒：先算一^1共幾顆，6 × 4 ＝ 24。',draw:t=>[0,1,2,3].map(k=>bx(k,ck(t,k/4,(k+1)/4))).join('')+T(200,160,'6 × 4 ＝ 24',22,INK,'middle',t)},
 {say:'還沒結束！又吃掉 5 顆，要減掉：24 － 5 ＝ 19。',draw:t=>[0,1,2,3].map(k=>bx(k)).join('')+Array.from({length:5},(_,j)=>ln(306+(j%3)*22-6,66+Math.floor(j/3)*24-6,306+(j%3)*22+6,66+Math.floor(j/3)*24+6,RED,2.5,t)).join('')+T(200,160,'24 － 5 ＝ 19',22,INK,'middle',t)},
 {say:'兩步驟：先乘，再減。答案 19 顆。只寫 24 顆，就忘了吃掉的 5 顆。',draw:t=>[0,1,2,3].map(k=>bx(k)).join('')+good(200,165,'6 × 4 － 5 ＝ 19 顆',t,22)+bad(200,205,'24 顆',t)}]})}
{const bag=(k,o=1,f=Y)=>{const x=20+k*72;return`<g opacity="${o}"><path d="M${x} 70h56l-6 60h-44z" fill="${f}" stroke="${INK}" stroke-width="1.5"/>${T(x+28,108,'6',16)}</g>`};
add({id:'g2baddmul',g:'g2',ref:'g2-16-1',title:'先算一共幾包，再乘',desc:'原來 3 包、又買 2 包，每包 6 顆。',steps:[
 {say:'原來有 3 包糖，又買了 2 包，每包 6 顆。一^1共幾顆？',draw:t=>[0,1,2].map(k=>bag(k)).join('')+[3,4].map(k=>bag(k,t,P)).join('')+T(200,40,'3 包 ＋ 2 包，每包 6 顆',18)},
 {say:'先算一^1共幾包：3 ＋ 2 ＝ 5 包。',draw:t=>[0,1,2].map(k=>bag(k)).join('')+[3,4].map(k=>bag(k,1,P)).join('')+T(200,170,'3 ＋ 2 ＝ 5 包',22,INK,'middle',t)},
 {say:'再算一^1共幾顆：6 × 5 ＝ 30 顆。寫成 3 ＋ 2 × 6，順序就亂了。',draw:t=>[0,1,2].map(k=>bag(k)).join('')+[3,4].map(k=>bag(k,1,P)).join('')+good(200,170,'6 × 5 ＝ 30 顆',t,22)+bad(200,210,'3 ＋ 2 × 6',t)}]})}

/* ===== 年、月、日 ===== */
{const fist=t=>{let s=`<path d="M30 70q0-30 40-30h270q30 0 30 30v40h-340z" fill="#f6dcd8" stroke="${INK}" stroke-width="1.5"/>`;
  for(let i=0;i<7;i++){const x=58+i*48;s+=i%2===0?`<circle cx="${x}" cy="60" r="18" fill="#fbe9e6" stroke="${INK}" stroke-width="1.3"/>`:ln(x,48,x,74,MU,1.5)}
  for(let m=1;m<=12;m++){const i=m<=7?m-1:m-8,row=m<=7?0:1,x=58+i*48;s+=T(x,150+row*36,m+'月',15,i%2===0?RED:DG,'middle',ck(t,(m-1)/12,m/12))}
  return s+T(58+48,200,'2 月：28 或 29 天',12,MU,'middle',t)};
add({id:'g2bmonth',g:'g2',ref:'g2-17-0',title:'大月、小月：用拳頭記',desc:'4 月有 31 天嗎？',steps:[
 {say:'握起拳頭^1，從食指的關節開始：凸起來的是大月 31 天，凹下去的是小月 30 天。',draw:t=>fist(t)},
 {say:'1、3、5、7 月在凸的地方，是大月；2、4、6 月在凹的地方。數^1到 7 月後，從頭再來：8 月又是凸的。',draw:t=>fist(1)+TS(30,26,'凸：31 天',16,RED,t)+TS(270,26,'凹：30 天',16,DG,t)},
 {say:'4 月在凹的地方，是小月，有 30 天。2 月最特別，只有 28 或 29 天。',draw:t=>fist(1)+good(160,26,'4 月有 30 天',t,20)+bad(320,26,'31 天',t)}]})}
{const cell=(d,x,o=1,hl=0)=>`<rect x="${x}" y="80" width="44" height="44" fill="${hl?Y:W}" stroke="${INK}" stroke-width="1.3" opacity="${o}"/>`+T(x+22,108,d,16,INK,'middle',o);
add({id:'g2bdays',g:'g2',ref:'g2-17-1',title:'5 號到 9 號，經過幾天？',desc:'開始那天不算。',steps:[
 {say:'從 5 號到 9 號。有人數^1 5、6、7、8、9，說經過 5 天。對嗎？',draw:t=>[5,6,7,8,9].map((d,i)=>cell(d,70+i*54,1,i===0||i===4)).join('')+bad(200,170,'數了 5 個數 → 5 天？',t,17)},
 {say:'「經過」是從 5 號跳到 9 號，數^1跳了幾下：1、2、3、4。',draw:t=>[5,6,7,8,9].map((d,i)=>cell(d,70+i*54,1,i===0||i===4)).join('')+[0,1,2,3].map(i=>`<path d="M${92+i*54} 76q27 -30 54 0" fill="none" stroke="${RED}" stroke-width="2.5" opacity="${ck(t,i/4,(i+1)/4)}"/>`+T(119+i*54,50,i+1,16,RED,'middle',ck(t,i/4,(i+1)/4))).join('')},
 {say:'跳了 4 下，經過 4 天，也就是 9 － 5 ＝ 4。「一^1共有幾天」才是 5 天。',draw:t=>[5,6,7,8,9].map((d,i)=>cell(d,70+i*54,1,i===0||i===4)).join('')+[0,1,2,3].map(i=>`<path d="M${92+i*54} 76q27 -30 54 0" fill="none" stroke="${RED}" stroke-width="2.5"/>`).join('')+good(200,170,'經過 9 － 5 ＝ 4 天',t,22)+T(200,210,'一共有幾天：5 天（頭尾都算）',15,DG,'middle',t)}]})}

/* ===== 分裝與平分 ===== */
{const kid=(k)=>`<circle cx="${70+k*130}" cy="200" r="16" fill="#f6dcd8" stroke="${INK}" stroke-width="1.5"/>`;
 const pos=(i,t)=>{const p=i%3,j=Math.floor(i/3);return[L(60+(i%9)*30,58+p*130+(j%2)*24,t),L(40+Math.floor(i/9)*24,168-Math.floor(j/2)*22,t)]};
add({id:'g2bdiv',g:'g2',ref:'g2-18-0',title:'平分：一人一顆輪流分',desc:'18 顆平分給 3 人，是 18 － 3 嗎？',steps:[
 {say:'18 顆糖平分給 3 個人。平分就是每個人分到的一^1樣多。',draw:t=>[0,1,2].map(kid).join('')+Array.from({length:18},(_,i)=>dot(60+(i%9)*30,40+Math.floor(i/9)*24,P,9,t)).join('')},
 {say:'一^2人一^2顆輪流分：第 1 輪每人 1 顆、第 2 輪每人再 1 顆……分到糖果沒有為止。',draw:t=>[0,1,2].map(kid).join('')+Array.from({length:18},(_,i)=>{const[x,y]=pos(i,ck(t,i/18,(i+1)/18));return dot(x,y,P,9)}).join('')},
 {say:'每人分到 6 顆：3 × 6 ＝ 18。用 18 － 3 ＝ 15 是把 3 顆拿走，不^1是平分！',draw:t=>[0,1,2].map(kid).join('')+Array.from({length:18},(_,i)=>{const[x,y]=pos(i,1);return dot(x,y,P,9)}).join('')+good(200,30,'每人 6 顆（3 × 6 ＝ 18）',t,20)+bad(330,70,'18 － 3 ＝ 15',t)}]})}
{const at=(i)=>[60+(i%7)*44,60+Math.floor(i/7)*44];
add({id:'g2brem',g:'g2',ref:'g2-18-1',title:'分不完的怎麼辦？',desc:'13 顆每人 4 顆，可以分給幾人？',steps:[
 {say:'13 顆糖，每人分 4 顆。4 顆 4 顆圈起來。',draw:t=>Array.from({length:13},(_,i)=>dot(40+i*26,90,P,9,ck(t,i/13,(i+1)/13))).join('')},
 {say:'圈了 3 圈，每圈 4 顆，剩下^1 1 顆。',draw:t=>Array.from({length:13},(_,i)=>dot(40+i*26,90,P,9)).join('')+[0,1,2].map(k=>`<rect x="${26+k*104}" y="72" width="100" height="36" rx="18" fill="none" stroke="${DG}" stroke-width="2.5" opacity="${ck(t,k/3,(k+1)/3)}"/>`).join('')+T(352,130,'剩 1 顆',15,RED,'middle',ck(t,.8,1))},
 {say:'剩下的 1 顆不^1夠 4 顆，不能再分給一^1個人。最多分給 3 人，剩 1 顆。',draw:t=>Array.from({length:13},(_,i)=>dot(40+i*26,90,P,9)).join('')+[0,1,2].map(k=>`<rect x="${26+k*104}" y="72" width="100" height="36" rx="18" fill="none" stroke="${DG}" stroke-width="2.5"/>`).join('')+good(200,170,'3 人，剩 1 顆',t,22)+bad(200,210,'4 人',t)}]})}

/* ===== 認識分數 ===== */
{const uneven=(cx,cy,r,o=1)=>{const a=[0,140,220,290,360];return a.slice(0,4).map((s,i)=>{const e=a[i+1],p=(d)=>[cx+r*Math.sin(d*Math.PI/180),cy-r*Math.cos(d*Math.PI/180)];const[x1,y1]=p(s),[x2,y2]=p(e);return`<path d="M${cx} ${cy}L${x1} ${y1}A${r} ${r} 0 ${e-s>180?1:0} 1 ${x2} ${y2}Z" fill="${i===2?Y:W}" stroke="${INK}" stroke-width="1.5" opacity="${o}"/>`}).join('')};
add({id:'g2bfair',g:'g2',ref:'g2-19-0',title:'一定要平分，才是 1/4',desc:'切成 4 塊拿 1 塊，就是 1/4 嗎？',steps:[
 {say:'左邊的蛋糕切成 4 塊，可是大小不一^1樣。塗色的那 1 塊是 1/4 嗎？',draw:t=>uneven(110,115,72,1)+T(110,215,'4 塊不一樣大',15,MU,'middle',t)},
 {say:'右邊的蛋糕平分成 4 塊，每一^1塊一^1樣大。這樣的 1 塊才是 1/4。',draw:t=>uneven(110,115,72,1)+pie(290,115,72,4,[Y,W,W,W],[t,t,t,t])+T(290,215,'平分成 4 塊',15,DG,'middle',t)},
 {say:'幾分之一一定要「平分」。左邊沒有平分，不能說是 1/4。',draw:t=>uneven(110,115,72,1)+pie(290,115,72,4,[Y,W,W,W])+bad(110,215,'不是 1/4',t,16)+good(290,215,'是 1/4',t,18)}]})}
add({id:'g2bfcmp',g:'g2',ref:'g2-19-1',title:'1/4 和 1/8，誰比較大？',desc:'8 比 4 大，所以 1/8 比較大嗎？',steps:[
 {say:'兩條一^1樣長的紙條，一^2條平分成 4 份，一^2條平分成 8 份。',draw:t=>strip(60,60,280,36,4,0,Y,t)+strip(60,130,280,36,8,0,B,t)+TS(10,85,'4 份',15)+TS(10,155,'8 份',15)},
 {say:'各塗 1 份：1/4 是 4 份中的 1 份，1/8 是 8 份中的 1 份。',draw:t=>strip(60,60,280,36,4,t>.3?1:0,Y)+strip(60,130,280,36,8,t>.6?1:0,B)+T(30,85,'1/4',16)+T(30,155,'1/8',16)},
 {say:'分成越多份，每一^1份越小。1/4 比 1/8 大！不能只看 8 比 4 大。',draw:t=>strip(60,60,280,36,4,1,Y)+strip(60,130,280,36,8,1,B)+T(30,85,'1/4',16)+T(30,155,'1/8',16)+good(200,210,'1/4 ＞ 1/8',t,24)+bad(330,30,'1/8 比較大',t)}]});
}
