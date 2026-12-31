/* 數學題型的改寫：左邊是出題程式原本的句子（# 數字、F 分數、X 文字），右邊是換過情境和說法的句子 */
(function(){const D={};
const N='(\\d+(?:[.,]\\d+)*)',FR='(\u0001\\d+\u0002)',W='([^，。？、]{1,16}?)',C={};
const rx=(L,g)=>C[L]||(C[L]=new RegExp((g?'()':'^(【生活情境】)?')+L.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/#/g,'\u0003').replace(/F/g,'\u0004').replace(/X/g,'\u0005').replace(/\u0003/g,N).replace(/\u0004/g,FR).replace(/\u0005/g,W)));
window.RWMISS={};
window.RWQ=function(id,q){const R=D[id];if(!R||!q||!q.q)return q;const s=String(q.q),i=s.search(/<svg|<div|<table|<br/),h=i<0?s:s.slice(0,i),t=i<0?'':s.slice(i),fr=[];
const p=h.replace(/<span class="fr[\s\S]*?<\/span><\/span>(<\/span>)*/g,m=>'\u0001'+(fr.push(m)-1)+'\u0002');
if(R[0][2]){let o=p;for(const[L,r]of R){const m=rx(L,1).exec(o);if(m)o=o.slice(0,m.index)+r.replace(/\{(\d+)\}/g,(a,n)=>m[+n+1])+o.slice(m.index+m[0].length)}return{...q,q:o.replace(/\u0001(\d+)\u0002/g,(a,n)=>fr[n])+t}}
for(const[L,r]of R){const m=rx(L).exec(p);if(!m)continue;const o=r.replace(/\{(\d+)\}/g,(a,n)=>m[+n+1])+p.slice(m[0].length);return{...q,q:o.replace(/\u0001(\d+)\u0002/g,(a,n)=>fr[n])+t}}
window.RWMISS[id]=p;return q}})();
