/* 黑板動畫課（九）：拆長題目、列算式、帶符號搬家、組合圖形、扇形、比…多幾分之幾（都可以動手拉） */
{const {Y,P,G,B,INK,W,MU,RED,DG,L,T,R,pie,ck,ln,strip,C,Fr,X,Gp,bad,good,grid}=window.LZ;const add=o=>window.LESSONS.push(o);
const dot=(x,y,f=Y,r=9,o=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${INK}" stroke-width="1.2" opacity="${o}"/>`;
const box=(x,y,w,h,f=W,o=1,rx=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" stroke="${INK}" stroke-width="1.5" opacity="${o}"/>`;
const TS=(x,y,s,sz=18,f=INK,o=1)=>T(x,y,s,sz,f,'start',o);

/* 三年級：除法應用題，先拆題目 */
{const story=(o1=1)=>TS(24,40,'媽媽買了 48 顆草莓，',18)+TS(206,40,'一共花了 120 元。',18,INK,o1)+TS(24,72,'她把草莓平分裝成 6 盒，',18)+TS(24,104,'每盒有幾顆？',18);
 const ring=t=>`<ellipse cx="78" cy="98" rx="62" ry="18" fill="none" stroke="${DG}" stroke-width="3" stroke-dasharray="${400*t} 400"/>`;
 const strike=t=>ln(206,34,206+150*t,34,RED,3);
 const pos0=k=>[30+(k%16)*21,138+Math.floor(k/16)*18],boxX=b=>24+b*60,dst=k=>{const b=k%6,j=Math.floor(k/6);return[boxX(b)+12+(j%2)*24,150+Math.floor(j/2)*18]};
add({id:'divstory',g:'g3',ref:'g3-3-3',title:'題目好長！先拆再列式',desc:'動手拉：圈出要問什麼、畫掉用不到的數字。',steps:[
 {say:'題目很長的時候，不要急著找數字來算。先把題目唸一遍。',draw:t=>Gp(t,story())},
 {say:'第一步：圈出最後一句「要問什麼」。這題問的是「每盒有幾顆」。拉拉看！',pull:'拉：圈出要問什麼',draw:t=>story()+ring(t)+T(300,104,t>.9?'要問：每盒幾顆':'',15,DG)},
 {say:'第二步：找出用不到的數字。「花了 120 元」和每盒幾顆沒有關係，把它畫掉。拉拉看！',pull:'拉：畫掉用不到的數字',draw:t=>story(1-.5*t)+ring(1)+strike(t)+T(300,104,'要問：每盒幾顆',15,DG)+T(282,62,t>.9?'用不到！':'',14,RED)},
 {say:'第三步：48 顆平分成 6 盒，一盒一顆輪流放。拉拉看！',pull:'拉：分分看',draw:t=>story(.5)+strike(1)+ring(1)+Array.from({length:6},(_,b)=>`<rect x="${boxX(b)}" y="136" width="56" height="84" rx="10" fill="${W}" stroke="${MU}" stroke-dasharray="4 3"/>`).join('')+Array.from({length:48},(_,k)=>{const a=pos0(k),d=dst(k),s=ck(t,k/48*.85,k/48*.85+.15);return dot(L(a[0],d[0],s),L(a[1],d[1],s),P,6)}).join('')},
 {say:'每盒 8 顆：48 ÷ 6 ＝ 8。先圈出「要問什麼」，再挑需要的數字，長題目就不可怕了。用 120 ÷ 6 就是把用不到的數字拿來算了。',draw:t=>story(.5)+strike(1)+ring(1)+good(200,170,'48 ÷ 6 ＝ 8（顆）',t,24)+bad(200,210,'120 ÷ 6',t,16)}]})}

/* 五年級：畫線段圖，列出一個算式 */
{const u=1.7,x0=30,story=TS(16,34,'買 4 個 35 元的麵包和一瓶 25 元的牛奶，',16)+TS(16,58,'付了 200 元，可以找回多少元？',16);
 const pay=t=>`<rect x="${x0}" y="100" width="${200*u*t}" height="34" fill="${W}" stroke="${INK}" stroke-width="2"/>`+T(x0+100*u,92,t>.5?'付了 200 元':'',14,MU);
 const items=t=>Array.from({length:5},(_,i)=>{const w=i<4?35:25,x=x0+(i<4?i*35:140)*u,o=ck(t,i/5,(i+1)/5);return`<rect x="${x}" y="100" width="${w*u}" height="34" fill="${i<4?Y:B}" stroke="${INK}" stroke-width="1.5" opacity="${o}"/>`+T(x+w*u/2,122,i<4?'35':'25',13,INK,'middle',o)}).join('')+T(x0+70*u,152,t>.9?'麵包 35 × 4':'',13)+T(x0+152.5*u,152,t>.9?'牛奶':'',13);
add({id:'barexpr',g:'g5',ref:'g5-6-11',title:'畫線段圖，列出一個算式',desc:'動手拉：一段一段放上去，看出先算什麼。',steps:[
 {say:'題目有好幾個數字，不要照順序亂湊。先畫圖想清楚。',draw:t=>Gp(t,story)},
 {say:'先畫出付的錢：200 元，畫一條長長的線段。拉拉看！',pull:'拉：畫出付的錢',draw:t=>story+pay(t)},
 {say:'把買的東西一段一段放上去：4 個麵包、1 瓶牛奶。拉拉看！',pull:'拉：放上買的東西',draw:t=>story+pay(1)+items(t)},
 {say:'剩下沒被蓋住的那段，就是找回的錢。所以要先算「花了多少」，再用 200 去減。拉拉看！',pull:'拉：找出剩下的錢',draw:t=>story+pay(1)+items(1)+`<rect x="${x0+165*u}" y="100" width="${35*u}" height="34" fill="${G}" opacity="${t}" stroke="${INK}" stroke-width="1.5"/>`+T(x0+182.5*u,122,'？',15,INK,'middle',t)+T(x0+182.5*u,152,t>.5?'找回':'',13,DG)},
 {say:'花的錢是 35 × 4 ＋ 25，要先算，所以加括號：200 －（35 × 4 ＋ 25）＝ 35。照數字出現的順序寫成 35 × 4 ＋ 25 － 200，意思就不對了。',draw:t=>story+pay(1)+items(1)+`<rect x="${x0+165*u}" y="100" width="${35*u}" height="34" fill="${G}" stroke="${INK}" stroke-width="1.5"/>`+good(200,196,'200 －（35 × 4 ＋ 25）＝ 35',t,19)+bad(200,226,'35 × 4 ＋ 25 － 200',t,14)}]})}

/* 五年級：交換位置要帶著符號一起搬 */
{const card=(x,y,s,f,o=1)=>Gp(o,box(x-38,y-26,76,48,f,1,12)+T(x,y+8,s,22));
add({id:'carrysign',g:'g5',ref:'g5-6-12',title:'換位置，要帶著符號一起搬',desc:'動手拉：把「＋64」整張卡片搬過去。',steps:[
 {say:'100 － 36 ＋ 64。如果先算 100 ＋ 64，會比較好算。可以換位置嗎？',draw:t=>Gp(t,card(80,90,'100',Y)+card(190,90,'－ 36',P)+card(300,90,'＋ 64',G))},
 {say:'每個數字和它前面的符號是同一張卡片。把「＋ 64」整張卡片搬到前面。拉拉看！',pull:'拉：整張卡片一起搬',draw:t=>card(80,90,'100',Y)+card(L(190,300,t),L(90,90,t)+Math.sin(t*Math.PI)*-40,'－ 36',P)+card(L(300,190,t),90+Math.sin(t*Math.PI)*40,'＋ 64',G)+T(200,200,t>.95?'100 ＋ 64 － 36 ＝ 164 － 36 ＝ 128':'',18,DG)},
 {say:'如果只搬數字、符號留在原地，就變成 100 － 64 ＋ 36 ＝ 72，答案不一樣了！搬家的時候，符號要跟著數字走。',draw:t=>card(80,70,'100',Y)+card(190,70,'＋ 64',G)+card(300,70,'－ 36',P)+good(200,130,'100 － 36 ＋ 64 ＝ 100 ＋ 64 － 36 ＝ 128',t,15)+bad(200,170,'100 － 64 ＋ 36 ＝ 72',t,15)}]})}

/* 五年級：組合圖形，切開或補起來 */
{const u=16,x0=40,y0=50,X=v=>x0+v*u,Y_=v=>y0+v*u,Lpts=[[0,0],[6,0],[6,3],[10,3],[10,8],[0,8]].map(([a,b])=>`${X(a)},${Y_(b)}`).join(' ');
 const shape=(f=Y)=>`<polygon points="${Lpts}" fill="${f}" stroke="${INK}" stroke-width="2"/>`,labs=T(X(5),Y_(8)+20,'10',14)+T(X(0)-14,Y_(4)+5,'8',14)+T(X(3),Y_(0)-6,'6',14)+T(X(8),Y_(3)-6,'4',14)+T(X(10)+14,Y_(5.5)+5,'5',14)+T(X(6)-12,Y_(1.5)+5,'3',14);
add({id:'lshape',g:'g5',ref:'g5-3-4',title:'組合圖形：切開或補起來',desc:'動手拉：兩種方法，答案要一樣。',steps:[
 {say:'這個 L 形的面積是多少？它不是長方形，要先想辦法變成會算的形狀。',draw:t=>Gp(t,shape()+labs)},
 {say:'方法一：橫著切一刀，分成上下兩塊長方形，每一塊重新標長和寬。拉拉看！',pull:'拉：切開成兩塊',draw:t=>{const d=24*t;return`<rect x="${X(0)}" y="${Y_(0)-d}" width="${6*u}" height="${3*u}" fill="${P}" stroke="${INK}" stroke-width="2"/>`+`<rect x="${X(0)}" y="${Y_(3)}" width="${10*u}" height="${5*u}" fill="${Y}" stroke="${INK}" stroke-width="2"/>`+T(X(3),Y_(1.5)-d+5,t>.9?'6 × 3 ＝ 18':'',14)+T(X(5),Y_(5.5)+5,t>.9?'10 × 5 ＝ 50':'',14)+T(320,110,t>.9?'18 ＋ 50':'',15,DG)+T(320,134,t>.9?'＝ 68':'',17,DG)}},
 {say:'方法二：把缺的那一角補起來，變成 10 × 8 的大長方形，再減掉補上去的 4 × 3。拉拉看！',pull:'拉：補成大長方形',draw:t=>shape()+labs+`<rect x="${X(6)}" y="${Y_(0)}" width="${4*u}" height="${3*u}" fill="${B}" stroke="${RED}" stroke-width="2" stroke-dasharray="5 4" opacity="${t}"/>`+T(310,110,t>.9?'10 × 8 － 4 × 3':'',14,DG)+T(310,134,t>.9?'＝ 80 － 12 ＝ 68':'',15,DG)},
 {say:'兩種方法都是 68 平方公分，可以互相檢查。切開時要用每一塊自己的長和寬，如果把重疊的地方算了兩次，答案就會太大。',draw:t=>shape()+labs+good(305,90,'切開：18 ＋ 50 ＝ 68',t,14)+good(305,116,'補起來：80 － 12 ＝ 68',t,14)+bad(305,160,'重疊的地方算兩次',t,13)}]})}

/* 六年級：扇形是圓的幾分之幾 */
{const cx=130,cy=125,r=90,pt=a=>[cx+r*Math.sin(a*Math.PI/180),cy-r*Math.cos(a*Math.PI/180)];
 const sector=a=>{if(a<=0)return'';if(a>=359.5)return`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${P}" stroke="${INK}" stroke-width="2"/>`;const[x,y]=pt(a);return`<path d="M${cx} ${cy}L${cx} ${cy-r}A${r} ${r} 0 ${a>180?1:0} 1 ${x} ${y}Z" fill="${P}" stroke="${INK}" stroke-width="2"/>`};
 const circle=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${W}" stroke="${INK}" stroke-width="1.5" stroke-dasharray="5 4"/>`+ln(cx,cy,cx,cy-r,INK,2)+T(cx+8,cy-r/2,'10',13,INK,'start');
 const fm=x=>String(Math.round(x*100)/100);
add({id:'sectorfrac',g:'g6',ref:'g6-4-3',title:'扇形是圓的幾分之幾',desc:'動手拉：拉開圓心角，看弧長和面積怎麼變。',steps:[
 {say:'半徑 10 公分的圓：圓周長 ＝ 20 × 3.14 ＝ 62.8，面積 ＝ 10 × 10 × 3.14 ＝ 314。',draw:t=>Gp(t,circle)+T(320,100,'整個圓（360°）',14)+T(320,128,'周長 62.8',14)+T(320,152,'面積 314',14)},
 {say:'扇形（像一片披薩的形狀）只是圓的一部分。拉開圓心角，看看它是圓的幾分之幾，弧長和面積也跟著變。拉拉看！',pull:'拉：拉開圓心角',draw:t=>{const a=Math.round(360*t/15)*15,f=a/360;return circle+sector(a)+T(320,70,`圓心角 ${a}°`,16)+T(320,98,`＝ 圓的 ${a}/360`,14,RED)+T(320,132,`弧長 ＝ 62.8 × ${a}/360`,12)+T(320,152,`＝ ${fm(62.8*f)}`,14,DG)+T(320,180,`面積 ＝ 314 × ${a}/360`,12)+T(320,200,`＝ ${fm(314*f)}`,14,DG)}},
 {say:'90° 是圓的 1/4：弧長 62.8 × 1/4 ＝ 15.7，面積 314 × 1/4 ＝ 78.5。扇形周長還要加兩條半徑：15.7 ＋ 10 ＋ 10 ＝ 35.7。直接用 10 × 10 × 3.14，就把整個圓都算進去了。',draw:t=>circle+sector(90)+good(320,70,'90° ＝ 圓的 1/4',t,15)+good(320,100,'弧長 15.7',t,14)+good(320,124,'面積 78.5',t,14)+good(320,148,'周長 15.7＋10＋10',t,13)+bad(320,190,'10×10×3.14＝314',t,13)}]})}

/* 六年級：比…多幾分之幾 */
{const u=12,x0=80,seg=5*u,bar=(y,n,f,o=1)=>Array.from({length:n},(_,i)=>`<rect x="${x0+i*seg}" y="${y}" width="${seg}" height="30" fill="${f}" stroke="${INK}" stroke-width="1.5" opacity="${o}"/>`).join('');
add({id:'morethan',g:'g6',ref:'g6-2-4',title:'比…多 1/4：誰是基準量？',desc:'動手拉：把女生分成 4 份，男生再多 1 份。',steps:[
 {say:'女生 20 人，男生比女生多 1/4，男生有幾人？「比女生多」，女生就是基準量（拿來當作「1」比較的那一個），當作 1。',draw:t=>T(200,36,'女生 20 人，男生比女生多 1/4',16)+Gp(t,`<rect x="${x0}" y="70" width="${4*seg}" height="30" fill="${Y}" stroke="${INK}" stroke-width="1.5"/>`)+T(50,91,'女生',14)+T(x0+2*seg,64,'20 人（當作 1）',13,MU)},
 {say:'把女生平分成 4 份，每份是 20 ÷ 4 ＝ 5 人。拉拉看！',pull:'拉：女生分成 4 份',draw:t=>T(200,36,'女生 20 人，男生比女生多 1/4',16)+`<rect x="${x0}" y="70" width="${4*seg}" height="30" fill="${Y}" stroke="${INK}" stroke-width="1.5"/>`+[1,2,3].map(i=>ln(x0+i*seg,70,x0+i*seg,100,INK,1.5,t)).join('')+[0,1,2,3].map(i=>T(x0+i*seg+seg/2,91,'5',13,INK,'middle',t)).join('')+T(50,91,'女生',14)},
 {say:'男生 ＝ 女生的 4 份，再多 1 份。拉拉看！',pull:'拉：畫出男生',draw:t=>T(200,36,'女生 20 人，男生比女生多 1/4',16)+bar(70,4,Y)+[0,1,2,3].map(i=>T(x0+i*seg+seg/2,91,'5',13)).join('')+T(50,91,'女生',14)+bar(140,4,B,ck(t,0,.6))+`<rect x="${x0+4*seg}" y="140" width="${seg}" height="30" fill="${RED}" fill-opacity=".35" stroke="${RED}" stroke-width="2" opacity="${ck(t,.6,1)}"/>`+T(x0+4.5*seg,190,'多的 1 份',12,RED,'middle',ck(t,.6,1))+T(50,161,'男生',14)},
 {say:'男生是 5 份：20 ×（1 ＋ 1/4）＝ 25 人。20 × 1/4 ＝ 5 只是「多出來的那 1 份」，不是男生的人數。',draw:t=>T(200,36,'女生 20 人，男生比女生多 1/4',16)+bar(70,4,Y)+bar(140,4,B)+`<rect x="${x0+4*seg}" y="140" width="${seg}" height="30" fill="${RED}" fill-opacity=".35" stroke="${RED}" stroke-width="2"/>`+T(50,91,'女生',14)+T(50,161,'男生',14)+good(200,206,'20 ×（1 ＋ 1/4）＝ 25（人）',t,18)+bad(200,232,'20 × 1/4 ＝ 5',t,13)}]})}
}
