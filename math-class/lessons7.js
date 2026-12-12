/* 黑板動畫課（七）：五、六年級補充 */
{const {Y,P,G,B,INK,W,MU,RED,DG,L,T,R,pie,ck,ln,strip,C,Fr,X,Gp,bad,good,grid}=window.LZ;const add=o=>window.LESSONS.push(o);
const dot=(x,y,f=Y,r=9,o=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${INK}" stroke-width="1.2" opacity="${o}"/>`;
const box=(x,y,w,h,f=W,o=1,rx=10)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" stroke="${INK}" stroke-width="1.5" opacity="${o}"/>`;
const poly=(pts,f,o=1,st=INK)=>`<polygon points="${pts.map(p=>p.join(',')).join(' ')}" fill="${f}" stroke="${st}" stroke-width="1.8" opacity="${o}"/>`;
const WATER='#bcd9ea';
/* 扇形：從正上方順時針，角度 a0→a1 */
const pt=(cx,cy,r,a)=>[cx+r*Math.sin(a*Math.PI/180),cy-r*Math.cos(a*Math.PI/180)];
const wedge=(cx,cy,r,a0,a1,f,o=1)=>{const[x0,y0]=pt(cx,cy,r,a0),[x1,y1]=pt(cx,cy,r,a1);return`<path d="M${cx} ${cy}L${x0} ${y0}A${r} ${r} 0 ${a1-a0>180?1:0} 1 ${x1} ${y1}Z" fill="${f}" stroke="${INK}" stroke-width="1.5" opacity="${o}"/>`};
const arcp=(cx,cy,r,a0,a1)=>{const[x0,y0]=pt(cx,cy,r,a0),[x1,y1]=pt(cx,cy,r,a1);return`M${x0} ${y0}A${r} ${r} 0 ${a1-a0>180?1:0} 1 ${x1} ${y1}`};

/* ===== 五年級 ===== */

/* 位值：× 10、× 100 */
{const xo=p=>p>=0?200-60*p:260+(-p-1)*60,hd=['百','十','個','','十分位','百分位'],hx=[80,140,200,0,260,320];
 const board=hd.map((h,i)=>h?R(hx[i]-28,70,56,64,W)+T(hx[i],62,h,12,MU):'').join('')+`<circle cx="230" cy="122" r="5" fill="${RED}"/>`;
 const digs=(sh,o=1)=>[['3',0],['4',-1],['5',-2]].map(([d,p])=>T(L(xo(p),xo(p+sh),o),116,d,30)).join('');
add({id:'pv10',g:'g5',ref:'g5-2-9',u:'分數、小數乘法',nolink:1,title:'小數 × 10、× 100',desc:'為什麼看起來像小數點往右移？',steps:[
 {say:'3.45：個位 3、十分位（小數點後第 1 位） 4、百分位（小數點後第 2 位） 5。',draw:t=>board+Gp(t,digs(0,1))+T(200,180,'3.45',22,INK,'middle',t)},
 {say:'3.45 × 10：每個數字都變成 10 倍，整排往左移一位，變成 34.5。',draw:t=>board+digs(1,t)+good(200,180,'3.45 × 10 ＝ 34.5',ck(t,.7,1),20)},
 {say:'× 100 就往左移兩位，變成 345。數字往左移，看起來就像小數點往右移。',draw:t=>board+[['3',0],['4',-1],['5',-2]].map(([d,p])=>T(L(xo(p),xo(p+2),t),116,d,30)).join('')+good(200,180,'3.45 × 100 ＝ 345',ck(t,.7,1),20)+T(200,212,'× 10 移一位，× 100 移兩位',14,MU,'middle',ck(t,.7,1))}]})}

/* 帶分數乘帶分數 */
{const u=60,x0=40,y0=36,S=2.5*u,blk=(x,y,w,h,f,o=1)=>`<rect x="${x0+x}" y="${y0+y}" width="${w}" height="${h}" fill="${f}" stroke="${INK}" stroke-width="1.5" opacity="${o}"/>`;
 const base=o=>blk(0,0,2*u,2*u,Y,o)+blk(2*u,0,u/2,2*u,P,o)+blk(0,2*u,2*u,u/2,P,o)+blk(2*u,2*u,u/2,u/2,B,o)+ln(x0+u,y0,x0+u,y0+S,MU,.8,o)+ln(x0,y0+u,x0+S,y0+u,MU,.8,o);
add({id:'mixmul',g:'g5',ref:'g5-2-2',title:'2 又 1/2 × 2 又 1/2',desc:'整數乘整數、分數乘分數，對嗎？',steps:[
 {say:'把 2 又 1/2 × 2 又 1/2 畫成邊長 2 又 1/2 的正方形，面積就是答案。',draw:t=>base(t)+T(x0+S/2,y0+S+22,'2 又 1/2',14)+T(x0+S+30,y0+S/2,'2 又 1/2',14)},
 {say:'切成四塊：2 × 2 ＝ 4，兩條長條各是 2 × 1/2 ＝ 1，角落是 1/2 × 1/2 ＝ 1/4。',draw:t=>base(1)+T(x0+u,y0+u+6,'4',22,INK,'middle',ck(t,0,.3))+T(x0+2.25*u,y0+u+6,'1',18,INK,'middle',ck(t,.3,.6))+T(x0+u,y0+2.25*u+6,'1',18,INK,'middle',ck(t,.3,.6))+T(x0+2.25*u,y0+2.25*u+5,'1/4',11,INK,'middle',ck(t,.6,1))},
 {say:'加起來 4 ＋ 1 ＋ 1 ＋ 1/4 ＝ 6 又 1/4。只算 2 × 2 和 1/2 × 1/2，會漏掉兩條長條。也可以先化成假分數（分子比分母大或一樣大的分數）：5/2 × 5/2 ＝ 25/4。',draw:t=>base(1)+T(x0+u,y0+u+6,'4',22)+T(x0+2.25*u,y0+u+6,'1',18)+T(x0+u,y0+2.25*u+6,'1',18)+T(x0+2.25*u,y0+2.25*u+5,'1/4',11)+good(300,80,'4＋1＋1＋1/4',t,16)+good(300,110,'＝ 6 又 1/4',t,20)+bad(300,160,'4 又 1/4',t)+T(300,195,'5/2 × 5/2 ＝ 25/4',14,DG,'middle',t)}]})}

/* 3 ÷ 4 ＝ 3/4 */
{const CL=[Y,P,G,B],cx=[80,200,320];
add({id:'div34',g:'g5',ref:'g5-2-10',u:'分數、小數乘法',nolink:1,title:'3 個披薩分給 4 人',desc:'3 ÷ 4 為什麼是 3/4？',steps:[
 {say:'3 個披薩平分給 4 個人，每人分到多少？3 ÷ 4 不夠 1 個。',draw:t=>cx.map(x=>pie(x,100,46,1,['#f6e3bd'],[t])).join('')+T(200,190,'3 ÷ 4 ＝ ？',22,INK,'middle',t)},
 {say:'每個披薩都切成 4 片，4 個人每人從每個披薩拿 1 片。',draw:t=>cx.map(x=>pie(x,100,46,4,CL,[1,1,1,1].map(()=>.3+.7*t))).join('')+['甲','乙','丙','丁'].map((s,i)=>dot(110+i*60,185,CL[i],10)+T(110+i*60,212,s,13)).join('')},
 {say:'看黃色的人：拿到 3 片 1/4，就是 3/4 個。所以 3 ÷ 4 ＝ 3/4，被除數（÷ 前面的數）當分子，除數（÷ 後面的數）當分母。',draw:t=>cx.map(x=>pie(x,100,46,4,CL,[1,1-.7*t,1-.7*t,1-.7*t])).join('')+good(200,190,'3 ÷ 4 ＝ 3/4（個）',ck(t,.5,1),22)}]})}

/* 分數除以整數 */
add({id:'fracdivint',g:'g5',ref:'g5-2-11',u:'分數、小數乘法',nolink:1,title:'分數除以整數：3/5 ÷ 2',desc:'把塗色的部分再平分。',steps:[
 {say:'3/5：一條平分 5 份，塗 3 份。',draw:t=>strip(60,60,280,70,5,3,Y,t)+T(200,160,'3/5',22,INK,'middle',t)},
 {say:'÷ 2 就是把塗色的部分再平分成 2 份，取 1 份。從中間橫著切一刀，上面那半就是答案。',draw:t=>strip(60,60,280,70,5,3,Y)+`<rect x="60" y="60" width="168" height="35" fill="${P}" opacity="${t*.9}"/>`+ln(60,95,340,95,RED,2.5,t,'6 4')},
 {say:'橫切以後，整條變成 10 小格，粉紅色有 3 格：3/5 ÷ 2 ＝ 3/10，和 3/5 × 1/2 一樣。',draw:t=>strip(60,60,280,70,5,3,Y)+`<rect x="60" y="60" width="168" height="35" fill="${P}" opacity=".9"/>`+ln(60,95,340,95,INK,1.2)+good(200,165,'3/5 ÷ 2 ＝ 3/10',t,22)+T(200,198,'＝ 3/5 × 1/2',16,DG,'middle',t)}]});

/* 小數除以整數：8.4 ÷ 4 */
{const yuan=(x,y,o=1)=>dot(x,y,Y,13,o)+T(x,y+5,'1',12,INK,'middle',o),jiao=(x,y,o=1)=>dot(x,y,G,8,o)+T(x,y+4,'角',9,INK,'middle',o);
 const src=k=>k<8?[40+k*32,60]:[60+(k-8)*28,96],dst=k=>{if(k<8){const p=k%4,j=Math.floor(k/4);return[55+p*90+j*28,160]}const p=k-8;return[69+p*90,192]};
add({id:'decdivint',g:'g5',ref:'g5-2-4',title:'小數除以整數：8.4 ÷ 4',desc:'商的小數點要放哪裡？',steps:[
 {say:'8.4 元是 8 個 1 元和 4 個 1 角，要平分給 4 個人。',draw:t=>Array.from({length:12},(_,k)=>{const[x,y]=src(k);return k<8?yuan(x,y,t):jiao(x,y,t)}).join('')+T(330,80,'8.4 元',20,INK,'middle',t)},
 {say:'1 元先分：8 個 1 元，每人 2 個。1 角再分：4 個 1 角，每人 1 個。',draw:t=>[0,1,2,3].map(p=>box(30+p*90,135,78,78,W).replace('fill="#fffdf8"','fill="#fffdf8" stroke-dasharray="4 3"')).join('')+Array.from({length:12},(_,k)=>{const a=src(k),b=dst(k),s=ck(t,k/12*.8,k/12*.8+.2),x=L(a[0],b[0],s),y=L(a[1],b[1],s);return k<8?yuan(x,y):jiao(x,y)}).join('')},
 {say:'每人 2 元 1 角，就是 2.1 元。8.4 ÷ 4 ＝ 2.1：商的小數點要和被除數（÷ 前面的數）的小數點對齊，寫成 21 就差了 10 倍。',draw:t=>[0,1,2,3].map(p=>box(30+p*90,135,78,78,W)).join('')+Array.from({length:12},(_,k)=>{const[x,y]=dst(k);return k<8?yuan(x,y):jiao(x,y)}).join('')+good(200,60,'8.4 ÷ 4 ＝ 2.1（元）',t,22)+bad(200,96,'21',t)}]})}

/* 公畝、公頃 */
{const c=16;
add({id:'hectare',g:'g5',ref:'g5-4-30',u:'面積：公畝、公頃',nolink:1,title:'公畝和公頃有多大',desc:'從 10 公尺到 100 公尺的正方形。',steps:[
 {say:'邊長 10 公尺的正方形，面積是 100 平方公尺，叫做 1 公畝。差不多是一間教室再大一點。',draw:t=>`<rect x="40" y="40" width="${c}" height="${c}" fill="${Y}" stroke="${INK}" stroke-width="1.5" opacity="${t}"/>`+T(300,90,'10 公尺 × 10 公尺',15,INK,'middle',t)+good(300,120,'＝ 1 公畝',t,20)+T(300,148,'（100 平方公尺）',13,MU,'middle',t)},
 {say:'邊長放大到 100 公尺，一排可以放 10 個 1 公畝，排 10 排，就是 100 公畝。',draw:t=>{const n=Math.max(1,Math.round(100*t));let s='';for(let i=0;i<n;i++)s+=`<rect x="${40+(i%10)*c}" y="${40+Math.floor(i/10)*c}" width="${c}" height="${c}" fill="${i?'#f8ebcd':Y}" stroke="${MU}" stroke-width=".6"/>`;return s+T(300,90,`${n} 公畝`,22)}},
 {say:'100 公尺 × 100 公尺 ＝ 10000 平方公尺 ＝ 100 公畝，叫做 1 公頃。再往上，1 平方公里 ＝ 100 公頃。',draw:t=>{let s='';for(let i=0;i<100;i++)s+=`<rect x="${40+(i%10)*c}" y="${40+Math.floor(i/10)*c}" width="${c}" height="${c}" fill="${i?'#f8ebcd':Y}" stroke="${MU}" stroke-width=".6"/>`;return s+`<rect x="40" y="40" width="160" height="160" fill="none" stroke="${RED}" stroke-width="3"/>`+good(300,70,'1 公頃',t,22)+T(300,100,'＝ 100 公畝',15,INK,'middle',t)+T(300,124,'＝ 10000 平方公尺',14,INK,'middle',t)+T(300,170,'1 平方公里 ＝ 100 公頃',14,DG,'middle',ck(t,.5,1))}}]})}

/* 容積：要用內部的長寬高 */
{const outer=`<rect x="60" y="50" width="200" height="160" fill="#e9d8c4" stroke="${INK}" stroke-width="2"/>`,inner=`<rect x="80" y="50" width="160" height="140" fill="${W}" stroke="${INK}" stroke-width="1.5"/>`;
add({id:'capacity',g:'g5',ref:'g5-4-2',title:'容積：要量裡面',desc:'為什麼不能用外面的長寬高？',steps:[
 {say:'這是一個木盒的剖面圖。木板有厚度，外面量起來長 20 公分。',draw:t=>outer+inner+`<path d="M60 222h200" stroke="${INK}" stroke-width="1.5"/>`+T(160,238,'外面 20 公分',13)+T(330,100,'木板厚 2 公分',14,RED,'middle',t)+ln(60,60,80,60,RED,3,t)},
 {say:'容積是「裡面裝得下多少」，水只能裝在裡面，碰不到木板的位置。',draw:t=>outer+inner+`<rect x="80" y="${190-140*t}" width="160" height="${140*t}" fill="${WATER}"/>`+T(160,238,'外面 20 公分',13)+T(330,100,'水只在裡面',15,DG,'middle',t)},
 {say:'裡面的長 ＝ 20 － 2 － 2 ＝ 16 公分。左右各扣一片木板，底部也要扣。算容積要用內部的長、寬、高。',draw:t=>outer+inner+`<rect x="80" y="50" width="160" height="140" fill="${WATER}"/>`+`<path d="M80 30h160" stroke="${DG}" stroke-width="2"/>`+T(160,24,'裡面 16 公分',13,DG)+T(160,238,'外面 20 公分',13)+good(330,90,'20 － 2 － 2',t,16)+good(330,116,'＝ 16（公分）',t,17)+bad(330,160,'用外面的 20 算',t)}]})}

/* 排水法 */
{const tank=(h,stone=0,sy=60)=>`<rect x="100" y="${210-20*h}" width="200" height="${20*h}" fill="${WATER}"/>`+(stone?`<polygon points="${170},${sy+30} ${190},${sy} ${230},${sy+8} ${240},${sy+34} ${205},${sy+44}" fill="#a59383" stroke="${INK}" stroke-width="1.5"/>`:'')+`<path d="M100 30V210H300V30" fill="none" stroke="${INK}" stroke-width="3"/>`+[2,4,6,8].map(k=>ln(300,210-20*k,312,210-20*k,INK,1.5)+T(326,215-20*k,k,11,MU)).join('');
add({id:'displace',g:'g5',ref:'g5-4-2',title:'排水法：石頭的體積',desc:'形狀不規則的東西，體積怎麼量？',steps:[
 {say:'水箱底面是長 10 公分、寬 10 公分，現在水深 6 公分。',draw:t=>tank(6)+T(200,240,'底面 10 × 10 公分',13)+T(60,95,'水深',13,DG,'middle',t)+T(60,115,'6 公分',13,DG,'middle',t)},
 {say:'把石頭整個放進水裡，水位上升到 8 公分。',draw:t=>tank(L(6,8,ck(t,.4,1)),1,L(20,120,ck(t,0,.5)))+T(200,240,'底面 10 × 10 公分',13)},
 {say:'石頭把水擠上來，多出來的那一層水，就是石頭的體積：10 × 10 × 2 ＝ 200 立方公分。',draw:t=>tank(8,1,120)+`<rect x="100" y="50" width="200" height="40" fill="${RED}" opacity="${.35*t}"/>`+T(200,74,'上升 2 公分',14,RED,'middle',t)+good(200,20,'10 × 10 × 2 ＝ 200（立方公分）',t,16)}]})}

/* 三角形內角和 */
{const A=[40,200],Bp=[200,200],Cp=[120,84],Pp=[300,180],r=30;
 const aA=[Math.atan2(-(Cp[1]-A[1]),Cp[0]-A[0])*180/Math.PI,0],aB=[180,Math.atan2(-(Cp[1]-Bp[1]),Cp[0]-Bp[0])*180/Math.PI],aC=[Math.atan2(-(A[1]-Cp[1]),A[0]-Cp[0])*180/Math.PI+360,Math.atan2(-(Bp[1]-Cp[1]),Bp[0]-Cp[0])*180/Math.PI+360];
 /* 數學角（逆時針、y 朝上）→ 畫扇形 */
 const mw=(cx,cy,a0,a1,f,rot=0)=>{const p=a=>[cx+r*Math.cos((a+rot)*Math.PI/180),cy-r*Math.sin((a+rot)*Math.PI/180)];const lo=Math.min(a0,a1),hi=Math.max(a0,a1),[x0,y0]=p(lo),[x1,y1]=p(hi);return`<path d="M${cx} ${cy}L${x0} ${y0}A${r} ${r} 0 0 0 ${x1} ${y1}Z" fill="${f}" stroke="${INK}" stroke-width="1.2"/>`};
 const tri=poly([A,Bp,Cp],W);
add({id:'anglesum',g:'g5',ref:'g5-3-3',title:'三角形內角和是 180 度',desc:'大三角形的內角和比較大嗎？',steps:[
 {say:'三角形有三個角，分別塗上三種顏色。',draw:t=>tri+Gp(t,mw(...A,...aA,Y)+mw(...Bp,...aB,P)+mw(...Cp,...aC,G))},
 {say:'把三個角撕下來，頂點拼在同一個點上……',draw:t=>tri+mw(L(A[0],Pp[0],t),L(A[1],Pp[1],t),...aA,Y)+mw(L(Bp[0],Pp[0],t),L(Bp[1],Pp[1],t),...aB,P)+mw(L(Cp[0],Pp[0],t),L(Cp[1],Pp[1],t),...aC,G,180*t)},
 {say:'三個角剛好拼成一條直線，直線是 180 度。不管三角形大或小，內角和都是 180 度。',draw:t=>tri+mw(...Pp,...aA,Y)+mw(...Pp,...aB,P)+mw(...Pp,...aC,G,180)+ln(230,Pp[1],380,Pp[1],RED,3,t)+good(305,140,'180°',t,24)},
 {say:'四邊形畫一條對角線，切成兩個三角形，內角和就是 180 × 2 ＝ 360 度。',draw:t=>poly([[60,190],[220,200],[250,70],[100,60]],Y)+ln(60,190,250,70,RED,2.5,t,'6 4')+T(130,160,'180°',14,RED,'middle',t)+T(180,100,'180°',14,RED,'middle',t)+good(320,130,'360°',t,24)}]})}

/* 三根吸管拼三角形 */
{const U=25,straw=(x1,y1,x2,y2,c)=>ln(x1,y1,x2,y2,c,9)+ln(x1,y1,x2,y2,'#ffffff',2,.5);
 const endA=(x,y,len,deg)=>[x+len*Math.cos(deg*Math.PI/180),y-len*Math.sin(deg*Math.PI/180)];
add({id:'straws',g:'g5',ref:'g5-3-40',u:'幾何、面積',nolink:1,title:'三根吸管能圍成三角形嗎？',desc:'兩邊加起來要比第三邊長。',steps:[
 {say:'用 3 公分、4 公分、8 公分的吸管拼三角形。兩根短的立在長吸管的兩端，往中間倒下去……',draw:t=>{const a=L(70,0,t),b=L(110,180,t),[x1,y1]=endA(100,190,3*U,a),[x2,y2]=endA(300,190,4*U,b);return straw(100,190,300,190,MU)+straw(100,190,x1,y1,Y)+straw(300,190,x2,y2,P)+T(200,220,'8',14)+T(60,150,'3',14)+T(345,150,'4',14)}},
 {say:'就算完全放平，3 ＋ 4 ＝ 7 還是比 8 短，中間碰不到，圍不成三角形。',draw:t=>straw(100,190,300,190,MU)+straw(100,190,175,190,Y)+straw(300,190,200,190,P)+`<rect x="175" y="176" width="25" height="28" fill="none" stroke="${RED}" stroke-width="2.5" opacity="${t}"/>`+T(188,160,'差 1',14,RED,'middle',t)+bad(200,60,'3 ＋ 4 ＜ 8',t,18)},
 {say:'換成 3、4、5 公分：3 ＋ 4 ＝ 7 比 5 長，兩根吸管可以碰在一起，圍成三角形。任意兩邊加起來，都要比第三邊長。',draw:t=>{const ap=[140+45,190-60],a=L(80,Math.atan2(60,45)*180/Math.PI,t),b=L(100,180-Math.atan2(60,80)*180/Math.PI,t),[x1,y1]=endA(140,190,3*U,a),[x2,y2]=endA(265,190,4*U,b);return straw(140,190,265,190,MU)+straw(140,190,x1,y1,Y)+straw(265,190,x2,y2,P)+T(202,220,'5',14)+good(200,50,'3 ＋ 4 ＞ 5　✓',ck(t,.7,1),18)+T(200,80,'任兩邊和 ＞ 第三邊',15,DG,'middle',ck(t,.7,1))}}]})}

/* 面積公式一家人 */
{const tri0=[[100,180],[260,180],[160,90]];
add({id:'areafamily',g:'g5',ref:'g5-3-0',title:'面積公式一家人：都從長方形來',desc:'平行四邊形、三角形、梯形一路推。',steps:[
 {say:'先從長方形開始：一排 5 格，排 3 排，面積 ＝ 長 × 寬。',draw:t=>grid(100,60,32,Math.round(15*t),Y,5,3)+T(180,180,'長 5',14)+T(84,112,'寬 3',13)+good(200,215,'長方形 ＝ 長 × 寬',ck(t,.7,1),18)},
 {say:'平行四邊形：沿著高剪下左邊的三角形，移到右邊，變成長方形。所以平行四邊形 ＝ 底 × 高。',draw:t=>poly([[160,180],[260,180],[320,100],[160,100]],Y)+poly([[100+160*t,180],[160+160*t,100],[160+160*t,180]],P)+ln(160,100,160,180,RED,2,1,'5 4')+T(170,145,'高',13,RED,'start')+T(210,200,'底',14)+good(200,40,'平行四邊形 ＝ 底 × 高',ck(t,.7,1),18)},
 {say:'三角形：拿兩個一樣的三角形，一個轉半圈拼起來，變成平行四邊形。三角形是它的一半：底 × 高 ÷ 2。',draw:t=>poly(tri0,Y)+`<g transform="rotate(${180*t} 210 135)">${poly(tri0,P,.85)}</g>`+ln(160,90,160,180,RED,2,1,'5 4')+good(200,40,'三角形 ＝ 底 × 高 ÷ 2',ck(t,.7,1),18)},
 {say:'梯形：也是拿兩個一樣的梯形拼成平行四邊形，底變成「上底 ＋ 下底」，再除以 2。',draw:t=>poly([[60,190],[185,190],[160,90],[85,90]],Y)+`<g transform="rotate(${180*t} 172.5 140)">${poly([[60,190],[185,190],[160,90],[85,90]],P,.85)}</g>`+good(200,40,'梯形 ＝（上底 ＋ 下底）× 高 ÷ 2',ck(t,.7,1),16)},
 {say:'整理一下：長方形 → 平行四邊形 → 三角形、梯形。會剪、會拼，公式就不用死背。',draw:t=>[['長方形',200,40],['平行四邊形',200,110],['三角形',110,185],['梯形',290,185]].map(([s,x,y],i)=>Gp(ck(t,i/4,(i+1)/4),box(x-60,y-22,120,40,[Y,P,G,B][i],1,14)+T(x,y+4,s,15))).join('')+ln(200,58,200,88,INK,2,ck(t,.2,.4))+ln(180,130,120,163,INK,2,ck(t,.5,.7))+ln(220,130,280,163,INK,2,ck(t,.7,.9))+T(250,78,'剪下移過去',11,MU,'middle',ck(t,.2,.4))+T(200,150,'兩個拼起來',11,MU,'middle',ck(t,.6,.9))}]})}

/* 線對稱 */
{const rect=`<rect x="100" y="70" width="200" height="100" fill="${Y}" stroke="${INK}" stroke-width="2"/>`;
add({id:'symmetry',g:'g5',ref:'g5-5-2',title:'線對稱：摺摺看',desc:'長方形的對角線是對稱軸嗎？',steps:[
 {say:'長方形沿著直的中線摺起來，右半邊翻過去，和左半邊完全重疊 ✓。這條線是對稱軸。',draw:t=>rect+(t<.5?`<rect x="200" y="70" width="${100*(1-2*t)}" height="100" fill="${P}" stroke="${INK}" stroke-width="1.5" opacity=".85"/>`:`<rect x="${200-100*(2*t-1)}" y="70" width="${100*(2*t-1)}" height="100" fill="${P}" stroke="${INK}" stroke-width="1.5" opacity=".85"/>`)+ln(200,55,200,185,RED,2.5,1,'6 4')+T(330,60,'✓ 完全重疊',15,DG,'middle',ck(t,.9,1))},
 {say:'沿著對角線摺：翻過去的三角形跑到外面，沒有重疊 ✗。長方形的對角線不是對稱軸。',draw:t=>rect+poly([[100,70],[300,170],[L(100,180,t),L(170,10,t)]],P,.8)+ln(100,70,300,170,RED,2.5,1,'6 4')+T(330,200,'✗ 沒有重疊',15,RED,'middle',ck(t,.9,1))},
 {say:'平行四邊形沿中線對摺，翻過去的形狀方向反了，對不起來。不管怎麼摺都不會重疊，平行四邊形沒有對稱軸。',draw:t=>poly([[100,170],[260,170],[300,70],[140,70]],Y)+`<polygon points="300,170 140,170 100,70 260,70" fill="none" stroke="${RED}" stroke-width="2.5" stroke-dasharray="6 4" opacity="${t}"/>`+ln(200,55,200,185,MU,1.5,1,'4 4')+bad(200,215,'平行四邊形：0 條對稱軸',t,15)},
 {say:'對稱軸要「摺起來兩邊完全重疊」。長方形有 2 條，正方形有 4 條，平行四邊形 0 條。',draw:t=>`<rect x="140" y="50" width="120" height="120" fill="${Y}" stroke="${INK}" stroke-width="2"/>`+[[200,40,200,180],[130,110,270,110],[135,45,265,175],[265,45,135,175]].map(([a,b,c,d],i)=>ln(a,b,c,d,RED,2,ck(t,i/4,(i+1)/4),'6 4')).join('')+T(200,212,'正方形有 4 條對稱軸',16,INK,'middle',t)}]})}

/* 正方體展開圖 */
{const s=40,net=[[0,0,'1'],[0,1,'2'],[0,2,'3'],[0,3,'4'],[-1,1,'5'],[1,1,'6']],col={'1':Y,'3':Y,'2':P,'4':P,'5':G,'6':G};
 const face=(i,j,n,o=1,fill)=>`<rect x="${140+i*s}" y="${30+j*s}" width="${s}" height="${s}" fill="${fill||W}" stroke="${INK}" stroke-width="1.5" opacity="${o}"/>`+T(160+i*s,56+j*s,n,15,INK,'middle',o);
 const iso=o=>{const x=280,y=110,a=50,dx=25,dy=-20;return Gp(o,`<polygon points="${x},${y} ${x+dx},${y+dy} ${x+a+dx},${y+dy} ${x+a},${y}" fill="${col['4']}" stroke="${INK}"/><polygon points="${x+a},${y} ${x+a+dx},${y+dy} ${x+a+dx},${y+a+dy} ${x+a},${y+a}" fill="${col['6']}" stroke="${INK}"/><rect x="${x}" y="${y}" width="${a}" height="${a}" fill="${col['3']}" stroke="${INK}"/>`+T(x+a/2,y+30,'3',13)+T(x+a+12,y+a/2,'6',12)+T(x+a/2+12,y-7,'4',11))};
add({id:'netcube',g:'g5',ref:'g5-4-31',u:'正方體和長方體',nolink:1,title:'正方體展開圖：摺得起來嗎？',desc:'哪兩面會變成相對的面？',steps:[
 {say:'這是一個正方體的展開圖，6 個正方形排成十字形。',draw:t=>net.map(([i,j,n],k)=>face(i,j,n,ck(t,k/6,(k+1)/6))).join('')},
 {say:'以 2 號當底，把四周往上摺：5、6 立起來當左右兩面，1、3 立起來當前後，4 再摺下來蓋住上面。',draw:t=>net.map(([i,j,n])=>face(i,j,n,1-.7*t)).join('')+iso(t)},
 {say:'摺好以後，隔一格的兩面會變成相對的面：1 和 3、2 和 4、5 和 6，同顏色的就是相對面。',draw:t=>net.map(([i,j,n])=>face(i,j,n,1,t>0?col[n]:W)).join('')+T(320,80,'相對的面',16)+T(320,110,'1 和 3',15,INK,'middle',t)+T(320,135,'2 和 4',15,INK,'middle',t)+T(320,160,'5 和 6',15,INK,'middle',t)},
 {say:'如果 6 個正方形排成 2 排、每排 3 個，摺起來有兩面會疊在一起，缺一面，不能摺成正方體。',draw:t=>Array.from({length:6},(_,k)=>`<rect x="${110+(k%3)*s}" y="${60+Math.floor(k/3)*s}" width="${s}" height="${s}" fill="${W}" stroke="${INK}" stroke-width="1.5"/>`).join('')+X(170,100,40,t)+bad(170,180,'2 × 3 排法摺不起來',t,15)}]})}

/* ===== 六年級 ===== */

/* 質因數分解：因數樹 */
{const nd=(x,y,s,p=0,o=1)=>Gp(o,`<circle cx="${x}" cy="${y}" r="20" fill="${p?G:W}" stroke="${INK}" stroke-width="1.5"/>`+T(x,y+6,s,17)),br=(a,b,c,d,o)=>ln(a,b+20,c,d-20,INK,1.5,o);
add({id:'factortree',g:'g6',ref:'g6-0-1',title:'質因數分解：因數樹',desc:'36 ＝ 4 × 9 算分解完了嗎？',steps:[
 {say:'36 ＝ 4 × 9。可是 4 和 9 都不是質數，還沒分解完。',draw:t=>nd(200,36,'36')+br(200,36,130,100,t)+br(200,36,270,100,t)+nd(130,100,'4',0,t)+nd(270,100,'9',0,t)+bad(200,215,'36 ＝ 4 × 9（還沒完）',t)},
 {say:'繼續拆：4 ＝ 2 × 2，9 ＝ 3 × 3。拆到每一個都是質數（綠色），才停。',draw:t=>nd(200,36,'36')+br(200,36,130,100,1)+br(200,36,270,100,1)+nd(130,100,'4')+nd(270,100,'9')+[[95,'2'],[165,'2'],[235,'3'],[305,'3']].map(([x,s],i)=>br(i<2?130:270,100,x,165,t)+nd(x,165,s,1,t)).join('')},
 {say:'把樹最下面的質數乘起來：36 ＝ 2 × 2 × 3 × 3。',draw:t=>nd(200,36,'36')+br(200,36,130,100,1)+br(200,36,270,100,1)+nd(130,100,'4')+nd(270,100,'9')+[[95,'2'],[165,'2'],[235,'3'],[305,'3']].map(([x,s],i)=>br(i<2?130:270,100,x,165,1)+nd(x,165,s,1)).join('')+good(200,218,'36 ＝ 2 × 2 × 3 × 3',t,20)}]})}

/* 小數除法的餘數 */
{const grp=g=>[30+(g%6)*42,40+Math.floor(g/6)*42];
 const dots=(o=1,hl=0)=>{let s='';for(let g=0;g<18;g++){const[x,y]=grp(g);s+=`<rect x="${x-3}" y="${y-3}" width="34" height="34" rx="8" fill="none" stroke="${MU}" stroke-dasharray="3 3" opacity="${hl}"/>`;for(let k=0;k<4;k++)s+=dot(x+6+(k%2)*16,y+6+Math.floor(k/2)*16,G,6,o)}return s+dot(30+6,40+3*42+6,RED,6,o)};
add({id:'decrem',g:'g6',ref:'g6-1-3',title:'小數除法的餘數：7.3 ÷ 0.4',desc:'餘數是 1 還是 0.1？',steps:[
 {say:'7.3 元，每包 0.4 元，可以買幾包？兩個數都 × 10，變成 73 角 ÷ 4 角。每個綠點是 1 角。',draw:t=>dots(t)+T(330,60,'7.3 ÷ 0.4',18)+T(330,90,'↓ 都 × 10',13,MU)+T(330,118,'73 ÷ 4',18,RED,'middle',t)},
 {say:'4 角一包，可以包 18 包，最後剩下 1 個綠點。73 ÷ 4 ＝ 18 餘 1。',draw:t=>dots(1,t)+T(330,60,'73 ÷ 4',18)+T(330,90,'＝ 18 餘 1',18,INK,'middle',t)},
 {say:'剩下的是 1「角」，就是 0.1 元，所以餘數是 0.1，不是 1。驗算：0.4 × 18 ＋ 0.1 ＝ 7.3 ✓。餘數的小數點要對齊原本的被除數（÷ 前面的數）。',draw:t=>dots(1,1)+`<circle cx="36" cy="172" r="14" fill="none" stroke="${RED}" stroke-width="2.5" opacity="${t}"/>`+good(330,60,'餘數 0.1',t,20)+T(330,92,'0.4×18＋0.1',13,DG,'middle',t)+T(330,112,'＝ 7.3 ✓',13,DG,'middle',t)+bad(330,150,'餘數 1',t)}]})}

/* 比：調果汁 */
{const cup=(x,y,f,o=1)=>`<path d="M${x} ${y}l4 30h16l4 -30Z" fill="${f}" stroke="${INK}" stroke-width="1.2" opacity="${o}"/>`,JU='#f4b860';
 const pitcher=(x,o=1)=>Gp(o,`<path d="M${x} 130h70v70h-70Z" fill="#f7cf8f" stroke="${INK}" stroke-width="1.5"/>`);
add({id:'juice',g:'g6',ref:'g6-2-1',title:'比：調一壺一樣濃的果汁',desc:'3 ： 2 和 6 ： 4 為什麼相等？',steps:[
 {say:'左邊壺：3 杯果汁配 2 杯水，果汁和水的比是 3 ： 2。',draw:t=>[0,1,2].map(i=>cup(30+i*28,60,JU,ck(t,i/5,(i+1)/5))).join('')+[0,1].map(i=>cup(114+i*28,60,WATER,ck(t,(i+3)/5,(i+4)/5))).join('')+pitcher(70,t)+T(105,225,'3 ： 2',18)},
 {say:'右邊壺：6 杯果汁配 4 杯水。果汁多了一倍，水也多了一倍。',draw:t=>[0,1,2].map(i=>cup(30+i*28,60,JU)).join('')+[0,1].map(i=>cup(114+i*28,60,WATER)).join('')+pitcher(70)+T(105,225,'3 ： 2',18)+Array.from({length:6},(_,i)=>cup(215+(i%3)*26,40+Math.floor(i/3)*36,JU,t)).join('')+Array.from({length:4},(_,i)=>cup(300+(i%2)*26,40+Math.floor(i/2)*36,WATER,t)).join('')+pitcher(260,t)+T(295,225,'6 ： 4',18,INK,'middle',t)},
 {say:'兩壺的顏色一樣，味道一樣濃！前項和後項（比號前面和後面的數）同時 × 2，比不變：3 ： 2 ＝ 6 ： 4。比值（前面的數 ÷ 後面的數）都是 3 ÷ 2 ＝ 1.5。如果變成 6 ： 3，水不夠多，就比較濃了。',draw:t=>pitcher(70)+pitcher(260)+T(105,225,'3 ： 2',18)+T(295,225,'6 ： 4',18)+good(200,60,'3 ： 2 ＝ 6 ： 4',t,22)+T(200,92,'比值都是 1.5',15,DG,'middle',t)+bad(200,118,'6 ： 3 就比較濃',t,14)}]})}

/* 放大縮小與面積 */
{const sqg=(x,y,n,c,o=1)=>{let s=`<rect x="${x}" y="${y}" width="${n*c}" height="${n*c}" fill="${Y}" stroke="${INK}" stroke-width="2" opacity="${o}"/>`;for(let i=1;i<n;i++)s+=ln(x+i*c,y,x+i*c,y+n*c,INK,1,o,'4 3')+ln(x,y+i*c,x+n*c,y+i*c,INK,1,o,'4 3');return s};
add({id:'enlarge',g:'g6',ref:'g6-5-20',u:'放大與縮小',nolink:1,title:'放大 2 倍，面積變幾倍？',desc:'邊長和面積放大的倍數不一樣。',steps:[
 {say:'一個邊長 1 公分的正方形。',draw:t=>sqg(50,90,1,50,t)+T(75,165,'邊長 1',13)},
 {say:'放大 2 倍：邊長變 2 公分。裡面可以放幾個原來的小正方形？2 × 2 ＝ 4 個，面積是 4 倍。',draw:t=>sqg(50,90,1,50)+T(75,165,'邊長 1',13)+sqg(150,40,2,50,t)+T(200,165,'邊長 2',13)+T(330,90,'面積',16,INK,'middle',t)+good(330,120,'4 倍',t,22)},
 {say:'放大 3 倍：3 × 3 ＝ 9 倍。邊長放大幾倍，面積就放大「幾 × 幾」倍；角度不會變。',draw:t=>sqg(30,150,1,30)+sqg(80,120,2,30)+sqg(160,90,3,30,t)+T(45,200,'1',13)+T(110,200,'4',13)+T(205,200,'9',13,RED,'middle',t)+good(290,40,'3 × 3 ＝ 9 倍',t,18)+bad(290,68,'放大 2 倍 → 面積 2 倍',t,13)}]})}

/* 圓周長：圓滾一圈 */
{const r=40,C0=2*Math.PI*r,x0=50,gy=190,cy=gy-r;
 const roll=(t,trail=1)=>{const cx=x0+C0*t,a=-360*t,[px,py]=pt(cx,cy,r,180+(-a));return ln(20,gy,385,gy,INK,2)+(trail?ln(x0,gy,cx,gy,RED,5):'')+`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${Y}" fill-opacity=".7" stroke="${INK}" stroke-width="2"/>`+ln(cx,cy,px,py,MU,1.5)+`<circle cx="${px}" cy="${py}" r="6" fill="${RED}"/>`};
add({id:'circum',g:'g6',ref:'g6-4-0',title:'圓周長：讓圓滾一圈',desc:'圓周長 ＝ 直徑 × 3.14 怎麼來？',steps:[
 {say:'在圓的最下面點一個紅點，讓圓沿著直線滾。',draw:t=>Gp(t,roll(0))+T(200,60,'紅點貼著地面出發',16,RED,'middle',t)},
 {say:'圓往前滾一圈，紅點又回到最下面。滾過的這段紅線，就是把圓周攤平的長度。',dur:3200,draw:t=>roll(t)},
 {say:'量一量紅線：大約是 3 個直徑多一點，也就是直徑的 3.14 倍。所以圓周長 ＝ 直徑 × 3.14。',draw:t=>roll(1)+[0,1,2].map(k=>`<rect x="${x0+k*2*r}" y="${gy+8}" width="${2*r-2}" height="10" rx="3" fill="${[G,B,P][k]}" opacity="${ck(t,k/3,(k+1)/3)}"/>`).join('')+T(x0+3*2*r+8,gy+22,'多一點',11,RED,'start',ck(t,.9,1))+good(200,50,'圓周長 ＝ 直徑 × 3.14',ck(t,.9,1),20)}]})}

/* 圓周率：直徑繞圓周 */
{const cx=200,cy=125,r=70,seg=114.59;
add({id:'pi',g:'g6',ref:'g6-4-0',title:'圓周率：直徑繞圓一圈',desc:'3.14 是怎麼來的？',steps:[
 {say:'先量出這個圓的直徑，剪一條一樣長的繩子。',draw:t=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${W}" stroke="${INK}" stroke-width="2"/>`+ln(cx-r,cy,cx-r+2*r*t,cy,RED,4)+T(cx,cy-10,'直徑',14,RED,'middle',t)},
 {say:'把這條直徑長的繩子沿著圓周繞：繞 1 次、2 次、3 次……',dur:2400,draw:t=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${W}" stroke="${INK}" stroke-width="2"/>`+[0,1,2].map(k=>{const s=ck(t,k/3,(k+1)/3);return s>0?`<path d="${arcp(cx,cy,r,k*seg,k*seg+seg*s)}" fill="none" stroke="${[RED,DG,B][k]}" stroke-width="7"/>`+T(...pt(cx,cy,r+20,k*seg+seg/2),k+1,15,[RED,DG,INK][k],'middle',s):''}).join('')},
 {say:'繞了 3 次，還剩一小段，大約是 0.14 個直徑。不管圓多大，圓周長都是直徑的 3.14…倍，這個數叫做圓周率（大約是 3.14）。',draw:t=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${W}" stroke="${INK}" stroke-width="2"/>`+[0,1,2].map(k=>`<path d="${arcp(cx,cy,r,k*seg,k*seg+seg)}" fill="none" stroke="${[RED,DG,B][k]}" stroke-width="7"/>`+T(...pt(cx,cy,r+20,k*seg+seg/2),k+1,15)).join('')+`<path d="${arcp(cx,cy,r,3*seg,360)}" fill="none" stroke="${Y}" stroke-width="9" opacity="${t}"/>`+T(...pt(cx,cy,r+26,352),'0.14',12,RED,'middle',t)+good(200,236,'圓周長 ÷ 直徑 ＝ 3.14…',t,15)}]})}

/* 扇形周長 */
{const cx=120,cy=190,r=110,len=2*r+Math.PI*r/2,path=`M${cx} ${cy}L${cx+r} ${cy}A${r} ${r} 0 0 0 ${cx} ${cy-r}Z`;
add({id:'sector',g:'g6',ref:'g6-4-2',title:'扇形周長：別忘了兩條半徑',desc:'只算弧長就錯了。',steps:[
 {say:'這是圓的 1/4，半徑 10 公分。它的周長是多少？用手指沿著邊描一圈。',draw:t=>`<path d="${path}" fill="${Y}" stroke="${INK}" stroke-width="2" opacity="${t}"/>`+T(cx+r/2,cy+20,'半徑 10',13)},
 {say:'描一圈：從圓心沿半徑出去，走過彎彎的弧，再沿另一條半徑回到圓心。',dur:2600,draw:t=>`<path d="${path}" fill="${Y}" stroke="${INK}" stroke-width="2"/>`+`<path d="${path}" fill="none" stroke="${RED}" stroke-width="5" stroke-dasharray="${len}" stroke-dashoffset="${len*(1-t)}"/>`+T(cx+r/2,cy+20,'半徑 10',13)},
 {say:'弧長 ＝ 20 × 3.14 ÷ 4 ＝ 15.7，再加上兩條半徑：15.7 ＋ 10 ＋ 10 ＝ 35.7 公分。只算弧長 15.7 就漏了兩條邊。',draw:t=>`<path d="${path}" fill="${Y}" stroke="${RED}" stroke-width="4"/>`+T(cx+r/2,cy+20,'10',13,RED)+T(cx-16,cy-r/2,'10',13,RED)+T(cx+r*.8,cy-r*.8,'弧',13,RED)+good(310,90,'15.7 ＋ 10 ＋ 10',t,15)+good(310,118,'＝ 35.7（公分）',t,17)+bad(310,160,'只算弧長 15.7',t)}]})}

/* 柱體體積：疊硬幣 */
{const coin=(x,y,o=1,f=Y)=>`<ellipse cx="${x}" cy="${y}" rx="60" ry="16" fill="${f}" stroke="${INK}" stroke-width="1.2" opacity="${o}"/>`;
 const stack=n=>{let s='';for(let k=0;k<n;k++)s+=coin(120,200-k*9,1,k===n-1?'#fbe7b0':Y);return s};
 const tri=n=>{let s='';for(let k=0;k<n;k++){const y=200-k*9;s+=`<polygon points="270,${y} 360,${y} 330,${y-22}" fill="${k===n-1?'#f8dfda':P}" stroke="${INK}" stroke-width="1"/>`}return s};
add({id:'prismvol',g:'g6',ref:'g6-5-0',title:'柱體體積：一層一層疊',desc:'為什麼是底面積 × 高？',steps:[
 {say:'一枚硬幣的面，就是「底面積（最底下那一面的大小）」。',draw:t=>coin(120,200,t)+T(120,160,'底面積',16,RED,'middle',t)},
 {say:'一枚一枚往上疊，疊多高，就有幾層一樣大的底面積。圓柱的體積 ＝ 底面積 × 高。',draw:t=>stack(Math.max(1,Math.round(14*t)))+ln(200,200,200,200-13*9*t,RED,2.5)+T(214,200-6*9,'高',14,RED,'start',t)},
 {say:'不管底是圓形、三角形還是長方形，柱體體積都是「底面積 × 高」。三角柱不能直接用長 × 寬 × 高，要先算三角形的底面積。',draw:t=>stack(14)+tri(Math.max(1,Math.round(14*t)))+good(200,30,'柱體體積 ＝ 底面積 × 高',t,18)}]})}

/* 圓柱表面積：側面攤開 */
{const cyl=o=>Gp(o,`<path d="M40 60v120a50 14 0 0 0 100 0V60" fill="${Y}" stroke="${INK}" stroke-width="1.5"/><ellipse cx="90" cy="60" rx="50" ry="14" fill="#fbe7b0" stroke="${INK}" stroke-width="1.5"/>`);
add({id:'cylsurf',g:'g6',ref:'g6-5-1',title:'圓柱表面積：把側面攤開',desc:'側面攤開是什麼形狀？',steps:[
 {say:'圓柱有上、下兩個圓，還有一圈彎彎的側面。',draw:t=>cyl(t)+T(90,215,'上下兩個圓 ＋ 側面',13,INK,'middle',t)},
 {say:'沿著直線把側面剪開、攤平，變成一個長方形。長方形的寬就是圓柱的高。',draw:t=>cyl(1-.6*t)+`<rect x="170" y="60" width="${200*t}" height="120" fill="${Y}" stroke="${INK}" stroke-width="1.5"/>`+T(270,200,'長 ＝ 圓周長',14,RED,'middle',ck(t,.6,1))+T(385,125,'高',13,RED,'middle',ck(t,.6,1))},
 {say:'長方形的長，就是繞圓一圈的圓周長。表面積 ＝ 2 個圓的面積 ＋ 圓周長 × 高。',draw:t=>`<rect x="100" y="70" width="200" height="100" fill="${Y}" stroke="${INK}" stroke-width="1.5"/>`+`<circle cx="200" cy="40" r="30" fill="#fbe7b0" stroke="${INK}" stroke-width="1.5" opacity="${t}"/><circle cx="200" cy="200" r="30" fill="#fbe7b0" stroke="${INK}" stroke-width="1.5" opacity="${t}"/>`+T(200,125,'圓周長 × 高',15,RED)+T(355,90,'表面積',13,INK,'middle',t)+T(355,112,'＝ 2 個圓',13,INK,'middle',t)+T(355,134,'＋ 側面',13,INK,'middle',t)}]})}

/* 正比 */
{const xs=[1,2,3,4],tbl=(r1,r2,lab1,lab2,o3=0,r3=[],c3=DG)=>T(60,70,lab1,13,MU)+T(60,105,lab2,13,MU)+xs.map((_,i)=>T(140+i*55,70,r1[i],17)+T(140+i*55,105,r2[i],17)+(o3?T(140+i*55,140,r3[i],16,c3,'middle',o3):'')).join('')+ln(100,82,360,82,MU,1)+(o3?T(60,140,'y ÷ x',13,c3,'middle',o3):'');
add({id:'prop',g:'g6',ref:'g6-2-3',title:'正比：比值一直不變',desc:'一起變大就是正比嗎？',steps:[
 {say:'一枝鉛筆 5 元。買 1、2、3、4 枝，價錢是 5、10、15、20 元。',draw:t=>Gp(t,tbl([1,2,3,4],[5,10,15,20],'枝數 x','價錢 y'))},
 {say:'每一組都用價錢 ÷ 枝數，比值（前面的數 ÷ 後面的數）都是 5，一直不變，所以價錢和枝數成正比。',draw:t=>tbl([1,2,3,4],[5,10,15,20],'枝數 x','價錢 y',t,[5,5,5,5])+good(200,190,'比值固定 → 正比',ck(t,.6,1),18)},
 {say:'年齡和身高：7 歲 120 公分、8 歲 126 公分……雖然一起變大，但身高 ÷ 年齡不一樣，所以不是正比。',draw:t=>tbl([7,8,9,10],[120,126,133,137],'年齡','身高',t,['17.1','15.8','14.8','13.7'],RED)+bad(200,190,'比值一直在變 → 不是正比',ck(t,.6,1),15)}]})}

/* 圓形圖 */
{const cx=130,cy=125,r=85,data=[['香蕉',50,Y],['蘋果',25,P],['葡萄',25,G]];
add({id:'piechart',g:'g6',ref:'g6-5-5',title:'圓形圖：百分率變成角度',desc:'25% 是幾度？',steps:[
 {say:'全班最喜歡的水果：香蕉 50%、蘋果 25%、葡萄 25%。整個圓是 100%，也是 360 度。',draw:t=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${W}" stroke="${INK}" stroke-width="2" opacity="${t}"/>`+data.map(([s,p,c],i)=>T(320,80+i*30,`${s} ${p}%`,16,INK,'middle',t)).join('')},
 {say:'25% 是 1/4 個圓：360 × 25% ＝ 90 度。50% 是半個圓，是 180 度。',draw:t=>{let a=0;return data.map(([s,p,c],i)=>{const a0=a,a1=a+3.6*p;a=a1;const s2=ck(t,i/3,(i+1)/3);return s2>0?wedge(cx,cy,r,a0,a0+(a1-a0)*s2-.01,c)+T(...pt(cx,cy,r*.55,(a0+a1)/2),`${s} ${3.6*p}°`,13,INK,'middle',s2):''}).join('')}},
 {say:'所有部分加起來，一定是 100%、360 度。如果加起來變成 110%，代表有地方算錯了。',draw:t=>{let a=0;return data.map(([s,p,c])=>{const a0=a;a+=3.6*p;return wedge(cx,cy,r,a0,a-.01,c)+T(...pt(cx,cy,r*.55,(a0+a)/2),`${s} ${p}%`,13)}).join('')+good(320,100,'50＋25＋25',t,16)+good(320,128,'＝ 100%',t,20)+bad(320,170,'加起來 110%',t)}}]})}
}
