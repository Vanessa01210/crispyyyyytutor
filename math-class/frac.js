/* 畫面上的分數（3/4、2 又 1/2）自動改成上下排的數學寫法 */
{const RE=/(\d+)\s*又\s*(\d+)\/(\d+)|(\d+)\/(\d+)/g,app=document.getElementById('app');
 const ok=n=>{const p=n.parentElement;return p&&!p.closest('svg,.fs,script,style,textarea,[data-nofrac]')};
 const walk=root=>{if(!root)return;if(root.nodeType===1&&root.closest&&root.closest('svg'))return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>/\d\/\d/.test(n.nodeValue)&&ok(n)?1:3}),list=[];while(w.nextNode())list.push(w.currentNode);
  list.forEach(n=>{const s=n.nodeValue,fr=document.createDocumentFragment();let last=0;s.replace(RE,(m,wh,a,b,c,d,off)=>{fr.append(s.slice(last,off));const sp=document.createElement('span');sp.className='fr';sp.setAttribute('role','img');sp.setAttribute('aria-label',(wh?wh+'又':'')+(wh?b:d)+'分之'+(wh?a:c));sp.innerHTML=(wh?`<span>${wh}</span>`:'')+`<span class="fs" aria-hidden="true"><i>${wh?a:c}</i><i>${wh?b:d}</i></span>`;fr.append(sp);last=off+m.length});fr.append(s.slice(last));n.replaceWith(fr)})};
 const opt={childList:true,subtree:true,characterData:true};
 const mo=new MutationObserver(ms=>{mo.disconnect();for(const m of ms){const t=m.target;if(t.nodeType===1&&t.closest('svg'))continue;if(m.type==='characterData')walk(t.parentNode);else m.addedNodes.forEach(n=>walk(n.nodeType===3?n.parentNode:n))}mo.observe(app,opt)});
 window.FRACFIX=walk;if(app){walk(app);mo.observe(app,opt)}}
