/* 小遊戲的單元內容（翻翻樂配對、泡泡規則、當小老師的小明算法）：共用工具
   GU[單元代號] ＝ { m:[配對], b:[[規則, 出題]], w:[小明的算法] }；單元代號：二年級 g2u0…，其他 g5a2 ＝ 五上第 2 個 */
window.GU={};
window.GUT=(()=>{const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,n=x=>String(+(+x).toFixed(5));
/* 分數文字：fr 不約分、sf 最簡、mx 帶分數（最簡） */
const fr=(a,b)=>`${a}/${b}`,sf=(a,b)=>{const g=gcd(a,b);a/=g;b/=g;return b===1?`${a}`:`${a}/${b}`},mx=(a,b)=>{const g=gcd(a,b);a/=g;b/=g;const w=Math.floor(a/b),r=a%b;return!r?`${w}`:w?`${w} 又 ${r}/${b}`:`${r}/${b}`};
/* 泡泡：從兩堆字裡挑 */
const cat=(rule,yes,no)=>[rule,()=>Math.random()<.5?[pick(yes),true]:[pick(no),false]];
/* 小明的算法：題目、正確步驟、答案、[[錯在第幾步(0 起), 從那一步開始的錯誤寫法, 說明]] */
const W=(q,s,ans,e)=>({q,s,ans,e});
const U=(id,o)=>{window.GU[id]=o};
/* 真分數 [a,b]，最簡 */
const pf=(lo,hi)=>{for(;;){const b=R(lo,hi),a=R(1,b-1);if(gcd(a,b)===1)return[a,b]}};
const until=(f,ok)=>{let v;do{v=f()}while(!ok(v));return v};
return{R,pick,shuf,gcd,lcm,n,fr,sf,mx,cat,W,U,pf,until}})();
