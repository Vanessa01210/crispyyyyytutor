/* 新題的說法：{1}、{2}…是原句裡依序出現的數字或分數；[甲,乙] 是把甲換成乙，X 代表一段文字 */
(function(){const D={"MA-4A-0-04-APN-004":["某數 ÷ {1} ＝ {2} …… {3}。某數 ÷ {4}，餘數是多少？"],"MA-4A-0-04-APN-011":["某數 ÷ {1} ＝ {2} …… {3}，某數是多少？"],"MA-3A-0-07-APN-012":["某數 ÷ {1} ＝ {2} …… {3}，某數是多少？"],"MA-4B-0-03-APN-004":["四捨五入到百位以後是 {1} 的整數，最大是多少？"],"MA-5A-0-08-APN-006":["上底 {2} 公分、高 {3} 公分的梯形，面積是 {1} 平方公分，下底是幾公分？"],"MA-5A-0-08-APN-003":["底是 {2} 公分的三角形，面積是 {1} 平方公分，高是幾公分？"],"MA-5B-0-10-APN-002":["有 {1} 條邊的角柱，側面有幾個？"],"MA-5A-0-07-APN-010":["前 {1} 次小考的平均是 {2} 分。想讓 {3} 次的平均變成 {4} 分，第 {3} 次要考幾分？"],"MA-6A-0-01-APN-012":["已知兩個數的最大公因數是 {1}、最小公倍數是 {2}。其中一個數是 {3}，另一個數是多少？"],"MA-5B-0-05-APN-002":["體積 {1} 立方公分的長方體磚塊，長 {2} 公分、寬 {3} 公分，高是幾公分？"],"MA-4B-0-06-MCN-002":["把正方形的邊長放大成 {1} 倍，面積是原來的幾倍？"]};
const old=window.RWQ,FRE=/<span class="fr[\s\S]*?<\/span><\/span>(?:<\/span>)*/g,NUM='\\d+(?:[.,]\\d+)*',FT='\u0001\\d+\u0002';window.NBMISS={};
window.RWQ=function(id,q){const r=D[id];if(!r)return old?old(id,q):q;if(!q||!q.q)return q;
const s=String(q.q),i=s.search(/<span class="qfig|<svg|<table/),h=i<0?s:s.slice(0,i),t=i<0?'':s.slice(i),fr=[];
const p=h.replace(FRE,m=>'\u0001'+(fr.push(m)-1)+'\u0002');let o,m;
if(r.length===1){m=p.match(new RegExp(FT+'|'+NUM,'g'))||[];o=r[0].replace(/\{(\d+)\}/g,(a,n)=>{if(m[n-1]===undefined)window.NBMISS[id]=p;return m[n-1]})}
else{const L=r[0].replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/#/g,'('+NUM+')').replace(/F/g,'('+FT+')').replace(/X/g,'(.+?)');m=new RegExp('^'+L).exec(p);if(!m){window.NBMISS[id]=p;return q}o=r[1].replace(/\{(\d+)\}/g,(a,n)=>String(m[n]).trim())+p.slice(m[0].length)}
return{...q,q:o.replace(/\u0001(\d+)\u0002/g,(a,n)=>fr[n])+t}}})();
