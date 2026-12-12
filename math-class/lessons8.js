/* 黑板動畫課（八）：五年級 面積、整數四則 —— 動手拉的課（step.pull 有值就要自己拉） */
{const {Y,P,G,B,INK,W,MU,RED,DG,L,T,R,pie,ck,ln,strip,C,Fr,X,Gp,bad,good,grid}=window.LZ;const add=o=>window.LESSONS.push(o);
const dot=(x,y,f=Y,r=9,o=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${INK}" stroke-width="1.2" opacity="${o}"/>`;
const poly=(pts,f,o=1,st=INK,dash='')=>`<polygon points="${pts.map(p=>p.join(',')).join(' ')}" fill="${f}" stroke="${st}" stroke-width="1.8" opacity="${o}"${dash?` stroke-dasharray="${dash}"`:''}/>`;
const mv=(pts,dx,dy)=>pts.map(([x,y])=>[x+dx,y+dy]);
const box=(x,y,w,h,f=W,o=1,rx=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" stroke="${INK}" stroke-width="1.5" opacity="${o}"/>`;

/* ===== 面積 ===== */

/* 梯形土地移走道路 */
{const LF=[[40,200],[88,200],[128,50],[65,50]],RD=[[88,200],[138,200],[178,50],[128,50]],RT=[[138,200],[215,200],[190,50],[178,50]];
 const hline=ln(65,50,65,200,'#3b78c4',2,1,'5 4')+`<path d="M65 190h10v10" fill="none" stroke="#3b78c4" stroke-width="2"/>`+T(52,130,'30',15);
 const land=(road=0,mrg=0,lab=1)=>poly(LF,Y)+poly(mv(RD,190*road,0),road?'#e6e9ee':'#e6e9ee',1,MU,'5 4')+poly(mv(RT,-50*mrg,0),Y)+hline+(lab?T(127,40,mrg>.5?'15':'25',15)+T(127,224,mrg>.5?'25':'35',15):'')+(road>.5?T(L(113,303,road),130,'10',14,MU):T(113,185,'10',13,MU));
add({id:'roadland',g:'g5',ref:'g5-3-2',title:'梯形土地挖掉一條路',desc:'動手拉：移走道路，再把剩下的拼起來。',steps:[
 {say:'一塊梯形土地，上底 25 公尺、下底 35 公尺、高 30 公尺。中間有一條寬 10 公尺的斜斜道路，剩下的地要種花，種花的面積是多少？',draw:t=>Gp(t,land())},
 {say:'先把灰色的道路移走。拉拉看！',pull:'拉：移走道路',draw:t=>land(t,0)+T(323,226,'道路 10 × 30 ＝ 300',12,MU,'middle',ck(t,.8,1))},
 {say:'再把右邊那塊往左推，和左邊拼在一起。拉拉看！',pull:'拉：把剩下的拼起來',draw:t=>poly(LF,Y)+poly(mv(RT,-50*t,0),Y)+hline+T(127,40,t>.5?'15':'？',15,t>.5?RED:INK)+T(127,224,t>.5?'25':'？',15,t>.5?RED:INK)},
 {say:'拼起來是一個小梯形：上底 25 － 10 ＝ 15，下底 35 － 10 ＝ 25，高還是 30。(15 ＋ 25) × 30 ÷ 2 ＝ 600 平方公尺。用大梯形 900 減掉道路 300，也是 600。',draw:t=>poly(LF,Y)+poly(mv(RT,-50,0),Y)+hline+T(127,40,'15',15,RED)+T(127,224,'25',15,RED)+good(300,70,'(15＋25)×30÷2',t,15)+good(300,96,'＝ 600（平方公尺）',t,15)+T(300,140,'檢查：900 － 300 ＝ 600 ✓',12,DG,'middle',ck(t,.5,1))+bad(300,180,'道路用斜邊長算',ck(t,.5,1),12)}]})}

/* 底不一定在下面 */
{const x0=40,y0=45,s=9,TL=[x0,y0],Q=[x0,y0+8*s],BR=[x0+24*s,y0+15*s],rect=`<rect x="${x0}" y="${y0}" width="${24*s}" height="${15*s}" fill="none" stroke="${INK}" stroke-width="1.5" stroke-dasharray="6 4"/>`;
 const tri=poly([TL,Q,BR],P)+T(x0+12*s,y0+15*s+20,'24',14)+T(x0+24*s+16,y0+7*s,'15',14)+T(x0-14,y0+4*s+5,'8',14,RED);
add({id:'baseside',g:'g5',ref:'g5-3-1',title:'三角形的底不一定在下面',desc:'動手拉：從頂點畫出高。',steps:[
 {say:'長方形長 24、寬 15。粉紅色三角形的面積是多少？它的底和高在哪裡？',draw:t=>rect+Gp(t,tri)},
 {say:'把左邊那條 8 當作底。高要從對面的頂點，畫一條和底「垂直（交叉成直角）」的線。拉拉看！',pull:'拉：從頂點畫出高',draw:t=>rect+tri+ln(TL[0],TL[1],Q[0],Q[1],RED,5)+ln(BR[0],BR[1],BR[0]-24*s*t,BR[1],DG,3,1,'6 4')+ln(x0,Q[1],x0,BR[1],MU,1.5,ck(t,.7,1),'3 3')+`<path d="M${x0} ${BR[1]-10}h10v10" fill="none" stroke="${DG}" stroke-width="2" opacity="${ck(t,.9,1)}"/>`+T(x0+12*s,BR[1]-8,`高 ${Math.round(24*t)}`,14,DG)},
 {say:'底是 8，高是 24（橫著的），面積 ＝ 8 × 24 ÷ 2 ＝ 96。底和高只要互相垂直就好，不一定一個躺著、一個站著。',draw:t=>rect+tri+ln(TL[0],TL[1],Q[0],Q[1],RED,5)+ln(BR[0],BR[1],x0,BR[1],DG,3,1,'6 4')+good(310,40,'8 × 24 ÷ 2 ＝ 96',t,16)+bad(310,64,'8 × 15 ÷ 2',t,13)}]})}

/* 斜線區域：拆成兩個三角形 */
{const x0=40,y0=45,s=9,TL=[x0,y0],Pt=[x0+12*s,y0],BR=[x0+24*s,y0+15*s],Q=[x0,y0+8*s],rect=`<rect x="${x0}" y="${y0}" width="${24*s}" height="${15*s}" fill="none" stroke="${INK}" stroke-width="1.5" stroke-dasharray="6 4"/>`;
 const labs=T(x0+6*s,y0-8,'12',14)+T(x0-14,y0+4*s+5,'8',14)+T(x0+12*s,y0+15*s+20,'24',14)+T(x0+24*s+16,y0+7*s,'15',14);
add({id:'splitquad',g:'g5',ref:'g5-3-0',title:'斜線區域：拆成兩個三角形',desc:'動手拉：畫對角線，再找每塊的底和高。',steps:[
 {say:'長方形長 24、寬 15，斜線區域不是三角形，也不是梯形，面積怎麼算？',draw:t=>rect+poly([TL,Pt,BR,Q],B,t)+labs},
 {say:'從左上角到右下角畫一條對角線，把它拆成兩個三角形。拉拉看！',pull:'拉：畫對角線',draw:t=>rect+poly([TL,Pt,BR,Q],B)+poly([TL,Pt,BR],Y,ck(t,.6,1))+poly([TL,BR,Q],P,ck(t,.6,1))+ln(TL[0],TL[1],L(TL[0],BR[0],t),L(TL[1],BR[1],t),RED,2.5,1,'6 4')+labs},
 {say:'找底和高：粉紅色的底是左邊的 8，高是橫的 24；黃色的底是上面的 12，高是直的 15。拉拉看！',pull:'拉：畫出兩個高',draw:t=>rect+poly([TL,Pt,BR],Y)+poly([TL,BR,Q],P)+labs+ln(BR[0],BR[1],BR[0]-24*s*ck(t,0,.5),BR[1],RED,3,1,'5 4')+ln(BR[0],BR[1],BR[0],BR[1]-15*s*ck(t,.5,1),'#c79a2a',3,1,'5 4')+T(x0+12*s,BR[1]-8,'高 24',13,RED,'middle',ck(t,.4,.5))+T(BR[0]-22,y0+7*s,'高 15',13,'#a5801f','middle',ck(t,.9,1))},
 {say:'8 × 24 ÷ 2 ＝ 96，12 × 15 ÷ 2 ＝ 90，加起來 96 ＋ 90 ＝ 186。奇怪的形狀，先拆成會算的三角形。',draw:t=>rect+poly([TL,Pt,BR],Y)+poly([TL,BR,Q],P)+labs+good(200,225,'8×24÷2 ＋ 12×15÷2 ＝ 96 ＋ 90 ＝ 186',t,15)}]})}

/* 等底等高：拉動頂點 */
{const by=190,ty=80,bx0=150,bx1=250,tri=ax=>{const s=ax<bx0||ax>bx1?ln(Math.min(ax,bx0),by,Math.max(ax,bx1),by,MU,1.5,1,'4 4'):'';return s+poly([[bx0,by],[bx1,by],[ax,ty]],Y)+ln(ax,ty,ax,by,RED,2,1,'5 4')+`<circle cx="${ax}" cy="${ty}" r="7" fill="${RED}"/>`};
 const frame=ln(20,ty,380,ty,DG,1.5,1,'6 5')+T(200,225,'底 6',14)+T(372,ty-8,'平行線',11,DG,'end');
add({id:'sameheight',g:'g5',ref:'g5-3-0',title:'等底等高的三角形',desc:'動手拉：頂點左右移，面積會變嗎？',steps:[
 {say:'三角形的底是 6，頂點在綠色的線上，高是 4。面積是 6 × 4 ÷ 2 ＝ 12。',draw:t=>frame+Gp(t,tri(200))+T(212,140,'高 4',13,RED,'start')},
 {say:'把頂點沿著綠色的線左右拉，三角形變得很斜。面積會變嗎？拉拉看！',pull:'拉：移動頂點',draw:t=>{const ax=L(30,370,t);return frame+tri(ax)+T(ax>300?ax-10:ax+10,140,'高 4',13,RED,ax>300?'end':'start')+T(80,30,'面積 ＝ 6 × 4 ÷ 2 ＝ 12',15,DG,'start')}},
 {say:'不管多斜，底一樣是 6，頂點到底線的垂直（交叉成直角）距離一樣是 4，面積都是 12。高可以畫在三角形外面。',draw:t=>frame+tri(340)+Gp(.35,tri(60))+tri(200)+T(200,30,'底一樣、高一樣 → 面積一樣',16,INK,'middle',t)}]})}

/* V 形斜線：底 12 是直的，高 25 是橫的 */
{const u=6.4,x0=40,y0=35,H=26,xm=x0+25*u,x1=x0+50*u,yb=y0+H*u,frame=`<rect x="${x0}" y="${y0}" width="${50*u}" height="${H*u}" fill="none" stroke="${INK}" stroke-width="1.5" stroke-dasharray="6 4"/>`+ln(xm,y0,xm,yb,INK,1.2,1,'4 4');
 const shapes=t=>{const top=L(yb-12*u,y0,t),bot=L(yb,y0+12*u,t);return poly([[x0,y0],[x0,y0+12*u],[xm,bot],[xm,top]],P)+poly([[x1,y0],[x1,y0+12*u],[xm,bot],[xm,top]],B)};
 const labs=T((x0+xm)/2,yb+20,'25',14)+T((xm+x1)/2,yb+20,'25',14)+T(x1+16,y0+6*u+5,'12',14,RED)+T(x0-14,y0+6*u+5,'12',14,RED);
add({id:'vshape',g:'g5',ref:'g5-3-1',title:'V 形斜線：底是直的 12',desc:'動手拉：把平行四邊形推正。',steps:[
 {say:'長方形的長是 50，一半是 25。兩塊斜線是平行四邊形，底是直立的 12。面積怎麼算？高在哪裡？',draw:t=>frame+Gp(t,shapes(0))+labs},
 {say:'底是直的 12，高就是和它垂直（交叉成直角）、橫著的 25。把平行四邊形往上推正，變成長 25、寬 12 的長方形，面積不會變。拉拉看！',pull:'拉：把平行四邊形推正',draw:t=>frame+shapes(t)+labs+ln(x0,y0+6*u,xm,y0+6*u,DG,2.5,ck(t,.7,1),'6 4')+T((x0+xm)/2,y0+6*u-6,'高 25',13,DG,'middle',ck(t,.7,1))},
 {say:'一塊是 25 × 12 ＝ 300，兩塊一樣大：25 × 12 × 2 ＝ 600。底不一定躺在下面，直的那條也可以當底，高就是和它垂直的距離。',draw:t=>frame+shapes(1)+labs+good(200,yb-30,'25 × 12 × 2 ＝ 600',t,20)+bad(200,yb-6,'用斜邊的長度算',t,13)}]})}

/* ===== 整數四則 ===== */

/* 連除三次：9900 ÷ 25 ÷ 4 ÷ 9 */
{const x0=50,y0=60,w=300,h=80,rect=`<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="${Y}" stroke="${INK}" stroke-width="2"/>`+T(x0+w/2,y0-10,'9900',15);
 const vcut=(k,o=1)=>Array.from({length:k},(_,i)=>ln(x0+w/25*(i+1),y0,x0+w/25*(i+1),y0+h,INK,1,o)).join(''),hcut=o=>[1,2,3].map(j=>ln(x0,y0+h/4*j,x0+w,y0+h/4*j,INK,1,o)).join('');
add({id:'condiv3',g:'g5',ref:'g5-6-2',title:'連除三次：9900 ÷ 25 ÷ 4 ÷ 9',desc:'動手拉：一刀一刀切，看看到底分成幾份。',steps:[
 {say:'有同學把 9900 ÷ 25 ÷ 4 ÷ 9 寫成 9900 ÷（25 ＋ 4 ＋ 9）。先想想：分了三次，一共分成幾份？',draw:t=>rect+bad(200,180,'9900 ÷（25 ＋ 4 ＋ 9）',t,17)},
 {say:'第一次：平分成 25 份。拉拉看！',pull:'拉：切成 25 份',draw:t=>{const k=Math.round(24*t);return rect+vcut(k)+T(200,175,`${k+1} 份`,18,RED)}},
 {say:'第二次：每一份再切成 4 份，一共 25 × 4 ＝ 100 份。拉拉看！',pull:'拉：每份再切 4 份',draw:t=>rect+vcut(24)+hcut(t)+T(200,175,t>.5?'25 × 4 ＝ 100 份':'25 份',18,RED)},
 {say:'第三次：100 小格，每一格再切成 9 份，一共 100 × 9 ＝ 900 份。拉拉看！',pull:'拉：每格再切 9 份',draw:t=>rect+vcut(24)+hcut(1)+`<rect x="${x0}" y="${y0}" width="${w/25}" height="${h/4}" fill="none" stroke="${RED}" stroke-width="2.5"/>`+ln(x0+w/50,y0+h/4,140,165,RED,1,1,'3 3')+`<rect x="140" y="160" width="120" height="44" fill="${Y}" stroke="${RED}" stroke-width="2"/>`+Array.from({length:8},(_,i)=>ln(140+120/9*(i+1),160,140+120/9*(i+1),204,INK,1,ck(t,i/8,(i+1)/8))).join('')+T(320,188,t>.9?'900 份':'？',16,RED)},
 {say:'分了三次，份數是「相乘」，不是相加：9900 ÷ 25 ÷ 4 ÷ 9 ＝ 9900 ÷（25 × 4 × 9）＝ 9900 ÷ 900 ＝ 11。',draw:t=>good(200,70,'9900 ÷ 25 ÷ 4 ÷ 9',1,20)+good(200,110,'＝ 9900 ÷（25 × 4 × 9）',t,18)+good(200,145,'＝ 9900 ÷ 900 ＝ 11',t,18)+bad(200,195,'9900 ÷（25 ＋ 4 ＋ 9）',t,15)}]})}

/* 連減：50 － 20 － 10 */
{const u=6,x0=50,bar=(a=0,b=0)=>`<rect x="${x0}" y="60" width="${20*u}" height="40" fill="${Y}" stroke="${INK}" stroke-width="1.5"/>`+`<rect x="${x0+20*u}" y="${60+90*b}" width="${10*u}" height="40" fill="${G}" stroke="${INK}" stroke-width="1.5" opacity="${1-.5*b}"/>`+`<rect x="${x0+30*u}" y="${60+90*a}" width="${20*u}" height="40" fill="${P}" stroke="${INK}" stroke-width="1.5" opacity="${1-.5*a}"/>`+T(x0+25*u,52,'50 元',14,MU);
add({id:'minus2',g:'g5',ref:'g5-6-4',title:'連減：50 － 20 － 10',desc:'動手拉：拿走兩次，可以寫成什麼？',steps:[
 {say:'有 50 元，先買 20 元的東西。拉拉看！',pull:'拉：拿走 20',draw:t=>bar(t,0)+T(x0+40*u,178,'－ 20',16,RED,'middle',t)},
 {say:'再買 10 元的東西。拉拉看！',pull:'拉：再拿走 10',draw:t=>bar(1,t)+T(x0+40*u,178,'－ 20',16,RED)+T(x0+25*u,178,'－ 10',16,DG,'middle',t)+T(x0+10*u,125,t>.9?'剩 20':'',15,INK)},
 {say:'拿走了 20 和 10，一共拿走 30：50 － 20 － 10 ＝ 50 －（20 ＋ 10）＝ 20。寫成 50 －（20 － 10），變成只拿走 10，剩 40，就錯了。',draw:t=>bar(1,1)+T(x0+10*u,125,'剩 20',15)+good(200,200,'50 － 20 － 10 ＝ 50 －（20 ＋ 10）＝ 20',t,15)+bad(200,228,'50 －（20 － 10）＝ 40',t,13)}]})}

/* 除法不能交換 */
{const pl=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="26" ry="10" fill="${W}" stroke="${MU}"/>`;
 const c1=k=>[40+k*22,50],d1=k=>[150+Math.floor(k/2)*80+(k%2?8:-8),58],c2=k=>[40+k*22,150],d2=j=>[60+j*56,170];
add({id:'swapdiv',g:'g5',ref:'g5-6-5',title:'6 ÷ 3 和 3 ÷ 6 一樣嗎？',desc:'動手拉：分餅乾，看看除法能不能交換。',steps:[
 {say:'6 片餅乾，平分給 3 個人。拉拉看！',pull:'拉：6 片分給 3 人',draw:t=>[0,1,2].map(p=>pl(150+p*80,66)).join('')+Array.from({length:6},(_,k)=>{const a=c1(k),b=d1(k);return dot(L(a[0],b[0],t),L(a[1],b[1],t),Y,9)}).join('')+T(360,40,t>.9?'每人 2 片':'',14,RED)},
 {say:'換成 3 片餅乾，平分給 6 個人：每片都要切成兩半。拉拉看！',pull:'拉：3 片分給 6 人',draw:t=>[0,1,2].map(p=>pl(150+p*80,66)).join('')+Array.from({length:6},(_,k)=>dot(...d1(k),Y,9)).join('')+T(360,40,'每人 2 片',14,RED)+Array.from({length:6},(_,j)=>pl(...d2(j))).join('')+Array.from({length:6},(_,j)=>{const a=c2(Math.floor(j/2)),b=d2(j),x=L(a[0],b[0],t),y=L(a[1],b[1]-8,t),half=j%2?'M0 -9A9 9 0 0 1 0 9Z':'M0 -9A9 9 0 0 0 0 9Z';return`<path d="${half}" transform="translate(${x+(t>0?(j%2?2:-2):0)} ${y})" fill="${P}" stroke="${INK}" stroke-width="1.2"/>`}).join('')+T(360,140,t>.9?'每人半片':'',14,RED)},
 {say:'6 ÷ 3 ＝ 2，3 ÷ 6 ＝ 1/2，答案差很多！加法、乘法可以交換，除法和減法不能交換。',draw:t=>good(200,90,'6 ÷ 3 ＝ 2',t,22)+good(200,130,'3 ÷ 6 ＝ 1/2',t,22)+bad(200,180,'6 ÷ 3 ＝ 3 ÷ 6',t,16)}]})}

/* 加權平均 */
{const base=200,hy=s=>base-(s-60)*6,bars=t=>Array.from({length:50},(_,i)=>{const s0=i<30?80:75,s=L(s0,78,t);return`<rect x="${40+i*6.4}" y="${hy(s)}" width="5" height="${base-hy(s)}" fill="${i<30?Y:P}"/>`}).join('')+ln(36,base,364,base,INK,2);
add({id:'wavg',g:'g5',ref:'g5-6-7',title:'兩班合起來的平均',desc:'動手拉：截長補短，把分數拉平。',steps:[
 {say:'A 班 30 人平均 80 分，B 班 20 人平均 75 分。全部 50 人的平均，是 (80 ＋ 75) ÷ 2 ＝ 77.5 嗎？',draw:t=>Gp(t,bars(0))+T(136,hy(80)-8,'A 班 30 人・80 分',13)+T(296,hy(75)-8,'B 班 20 人・75 分',13)},
 {say:'把高的分給矮的，截長補短，拉到全部一樣高。拉拉看！',pull:'拉：截長補短',draw:t=>bars(t)+ln(36,hy(77.5),364,hy(77.5),RED,1.5,1,'5 4')+T(372,hy(77.5)+4,'77.5',11,RED,'start')+T(200,40,t>.95?'拉平後是 78 分':'',17,DG)},
 {say:'A 班人比較多，平均會偏向 A 班。算總分：30 × 80 ＋ 20 × 75 ＝ 3900，3900 ÷ 50 ＝ 78 分。',draw:t=>bars(1)+good(200,40,'(30×80 ＋ 20×75) ÷ 50 ＝ 78',t,16)+bad(200,66,'(80 ＋ 75) ÷ 2 ＝ 77.5',t,13)}]})}

/* 找錢：一起扣掉 */
{const u=3,x0=50,parts=(t=0)=>`<rect x="${x0}" y="60" width="${100*u}" height="36" fill="${W}" stroke="${INK}" stroke-width="1.5"/>`+`<rect x="${x0}" y="60" width="${14*u}" height="36" fill="${G}"/>`+`<rect x="${x0+14*u}" y="${60+L(0,80,ck(t,0,.5))}" width="${36*u}" height="36" fill="${P}" stroke="${INK}" stroke-width="1.5"/>`+T(x0+32*u,L(84,164,ck(t,0,.5)),'筆 3×12＝36',12)+`<rect x="${x0+50*u}" y="${60+L(0,80,ck(t,.5,1))}" width="${50*u}" height="36" fill="${Y}" stroke="${INK}" stroke-width="1.5"/>`+T(x0+75*u,L(84,164,ck(t,.5,1)),'筆記本 2×25＝50',12)+T(x0+50*u,50,'100 元',13,MU);
add({id:'change',g:'g5',ref:'g5-6-8',title:'找錢：兩樣東西要一起扣',desc:'動手拉：把要付的錢拿出來。',steps:[
 {say:'帶 100 元，買 3 枝 12 元的筆和 2 本 25 元的筆記本，要找回多少錢？',draw:t=>Gp(t,parts(0))},
 {say:'把要付的錢從 100 元裡拿出來：先拿筆的錢，再拿筆記本的錢。拉拉看！',pull:'拉：把要付的錢拿出來',draw:t=>parts(t)+T(x0+7*u,120,t>.95?'找 14 元':'',14,DG)},
 {say:'兩樣都要從 100 元裡扣掉：100 － 3 × 12 － 2 × 25 ＝ 100 －（36 ＋ 50）＝ 14。寫成「＋ 2 × 25」，找的錢變 114 元，比帶的還多，一定錯了！',draw:t=>parts(1)+T(x0+7*u,120,'找 14 元',14,DG)+good(200,214,'100 － 3×12 － 2×25 ＝ 14',t,16)+bad(200,236,'100 － 3×12 ＋ 2×25',t,13)}]})}

/* 平均要考幾分 */
{const base=200,hy=s=>base-(s-60)*3.6,col=(i,s,f)=>`<rect x="${60+i*62}" y="${hy(s)}" width="44" height="${base-hy(s)}" fill="${f}" stroke="${INK}" stroke-width="1.2"/>`+T(82+i*62,hy(s)-6,Math.round(s),13);
 const four=[0,1,2,3].map(i=>col(i,80,Y)).join('')+ln(50,base,370,base,INK,2)+[1,2,3,4,5].map(i=>T(20+i*62,218,`第${i}次`,11,MU)).join('');
add({id:'avgtarget',g:'g5',ref:'g5-6-9',title:'平均要到 82，第 5 次要考幾分？',desc:'動手拉：調第 5 次的分數，看平均怎麼變。',steps:[
 {say:'前 4 次平均 80 分，總分是 80 × 4 ＝ 320。第 5 次要考幾分，5 次平均才會是 82？',draw:t=>Gp(t,four)+T(320,40,'總分 320',15)},
 {say:'拉高第 5 次的分數，看平均線怎麼變。找出平均剛好 82 的地方！',pull:'拉：調第 5 次的分數',draw:t=>{const s=Math.round(L(60,100,t)),avg=(320+s)/5,ok=avg===82;return four+col(4,s,ok?G:P)+ln(50,hy(avg),370,hy(avg),ok?DG:RED,2,1,'5 4')+T(200,36,`平均 ＝ (320 ＋ ${s}) ÷ 5 ＝ ${+avg.toFixed(1)}`,15,ok?DG:INK)}},
 {say:'平均 82，5 次總分要 82 × 5 ＝ 410。410 － 320 ＝ 90，第 5 次要考 90 分。只差 2 分平均，第 5 次就要比 80 多考 10 分喔！',draw:t=>four+col(4,90,G)+ln(50,hy(82),370,hy(82),DG,2,1,'5 4')+good(200,32,'82 × 5 － 320 ＝ 90（分）',t,16)+bad(200,56,'82 － 80 ＝ 2',t,13)}]})}

/* 25 × 36 拆成 25 × 4 × 9 */
{const p0=k=>[22+(k%18)*20,60+Math.floor(k/18)*20],p1=k=>{const g=Math.floor(k/4),j=k%4;return[34+g*40+(j%2)*14,62+Math.floor(j/2)*14]};
add({id:'regroup',g:'g5',ref:'g5-6-10',title:'25 × 36 怎麼算最快？',desc:'動手拉：把 36 拆成 4 × 9。',steps:[
 {say:'25 × 36，就是 36 個 25。每個點代表一個 25。',draw:t=>Array.from({length:36},(_,k)=>dot(...p0(k),Y,7,ck(t,k/36,(k+1)/36))).join('')},
 {say:'把 36 個點，4 個 4 個分一組，分成 9 組：36 ＝ 4 × 9。拉拉看！',pull:'拉：4 個一組',draw:t=>Array.from({length:36},(_,k)=>{const a=p0(k),b=p1(k);return dot(L(a[0],b[0],t),L(a[1],b[1],t),Y,7)}).join('')+Array.from({length:9},(_,g)=>`<rect x="${25+g*40}" y="52" width="32" height="32" rx="8" fill="none" stroke="${RED}" stroke-dasharray="3 3" opacity="${t}"/>`).join('')},
 {say:'每組是 4 個 25，就是 100！9 組就是 9 個 100。拉拉看！',pull:'拉：每組變成 100',draw:t=>Array.from({length:36},(_,k)=>dot(...p1(k),Y,7,1-t)).join('')+Array.from({length:9},(_,g)=>`<circle cx="${41+g*40}" cy="68" r="${15*t}" fill="${G}" stroke="${INK}"/>`+T(41+g*40,72,'100',10,INK,'middle',t)).join('')+T(200,130,t>.9?'9 個 100 ＝ 900':'',18,DG)},
 {say:'25 × 36 ＝ 25 × 4 × 9 ＝ 100 × 9 ＝ 900。36 要拆成「4 × 9」，不是「4 ＋ 9」，所以寫成 25 × 4 ＋ 9 是錯的。',draw:t=>Array.from({length:9},(_,g)=>`<circle cx="${41+g*40}" cy="68" r="15" fill="${G}" stroke="${INK}"/>`+T(41+g*40,72,'100',10)).join('')+good(200,140,'25 × 36 ＝ 25 × 4 × 9 ＝ 900',t,18)+bad(200,180,'25 × 4 ＋ 9',t,15)}]})}
}
{const l=window.LESSONS.find(x=>x.id==='regroup');l.steps.forEach(s=>{const d=s.draw;s.draw=t=>`<g transform="translate(0 50)">${d(t)}</g>`})}
