/* 使用統計：只記「次數」，不記 IP、姓名、帳號，也不記孩子答了什麼。
   是不是「新裝置、今天第一次來」由瀏覽器自己判斷，只把結果加 1，裝置編號不會上傳。
   每天一份文件：artifacts/susu-reward-system/public/data/stats/2026-12-28；後台「使用狀況」讀的就是這些。 */
(function(){
"use strict";
const HOST = "vanessa01210.github.io", T = window.__ST_TEST;
if (location.hostname !== HOST && !T) return;
const Q = "susu-st-q", ME = "susu-st", OFF = "susu-st-off";
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch(e){ return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch(e){ return false; } };
try { if (localStorage.getItem(OFF)) return; } catch(e){}
if (navigator.webdriver && !T || /bot|crawl|spider|preview|facebookexternalhit/i.test(navigator.userAgent)) return;

const URL_ = T && T.url || "https://firestore.googleapis.com/v1/projects/susu-reward-shop/databases/(default)/documents:commit?key=AIzaSyCDb4MX7fuKmENSFJF46mqFF8ub4KHKQ9Y";
const DOC = "projects/susu-reward-shop/databases/(default)/documents/artifacts/susu-reward-system/public/data/stats/";
const day = d => (d || new Date()).toLocaleDateString("sv-SE", { timeZone: "Asia/Taipei" });
const week = s => { const d = new Date(s + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() - (d.getUTCDay() + 6) % 7); return d.toISOString().slice(0, 10); };
const site = (location.pathname.match(/\/crispyyyyytutor\/([a-z-]+)\//) || [])[1] || "home";
const clean = s => String(s).replace(/[`\\]/g, "").replace(/\s+/g, " ").trim().slice(0, 60);

let mem = {};                                   // 瀏覽器不給存檔時，先放記憶體
function add(list){                             // list：[[欄位, 名稱或 null, 次數]]
  const d = day(), q = read(Q, null) || mem, o = q[d] = q[d] || {};
  for (const [f, k, n] of list) { const key = k == null ? f : f + "\n" + clean(k); o[key] = (o[key] || 0) + n; }
  for (const x of Object.keys(q).sort().slice(0, -7)) delete q[x];      // 送不出去的最多留 7 天
  if (!write(Q, q)) mem = q;
  soon();
}
const canStore = write("susu-st-t", 1);
const seenNew = key => { if (!canStore) return false; const m = read(ME, {}), s = m.seen = m.seen || {}; if (s[key]) return false; s[key] = 1; write(ME, m); return true; };

/* 看到一個頁面 */
function visit(){
  const d = day(), m = read(ME, {}), L = [["v", null, 1], ["p", site, 1]];
  if (canStore) {
    if (m.d !== d) {
      L.push(["ud", null, 1]);
      if (!m.d) L.push(["ua", null, 1]);
      if (!m.d || week(m.d) !== week(d)) L.push(["uw", null, 1]);
      if (!m.d || m.d.slice(0, 7) !== d.slice(0, 7)) L.push(["um", null, 1]);
      m.n = (m.n || 0) + 1; if (m.n === 2) L.push(["r2", null, 1]);
      m.d = d; write(ME, m);
    }
    if (seenNew("p:" + site)) L.push(["pu", site, 1]);
  }
  let s = null; try { s = sessionStorage.getItem("susu-ss"); sessionStorage.setItem("susu-ss", "1"); } catch(e){}
  const from = src(); if (!s && from) L.push(["s", null, 1], ["src", from, 1]);
  add(L);
}
/* 從哪裡來；從自己的網站點過來的不算 */
function src(){
  let h = ""; try { h = document.referrer ? new URL(document.referrer).hostname : ""; } catch(e){}
  if (h === location.hostname) return "";
  const u = navigator.userAgent, t = h + " " + (new URLSearchParams(location.search).get("from") || "");
  if (/threads/i.test(t) || /Barcelona/.test(u)) return "Threads";
  if (/instagram/i.test(t) || /Instagram/.test(u)) return "Instagram";
  if (/(^|\.)line\.(me|naver)|liff|\bline\b/i.test(t) || /\bLine\//.test(u)) return "LINE";
  if (/facebook|fb\./i.test(t) || /FBAN|FBAV/.test(u)) return "Facebook";
  if (/google/i.test(t)) return "Google 搜尋"; if (/yahoo/i.test(t)) return "Yahoo 搜尋"; if (/bing/i.test(t)) return "Bing 搜尋";
  return h ? "其他網站：" + h : "直接打開";
}
/* 用了一個東西。cat：g 遊戲、l 動畫課、u 英文課、r 讀報、w 小島、f 功能、b 教材、d 免費下載 */
const last = {};
function hit(cat, name){
  if (!name) return; const k = `${cat}|${site}|${clean(name)}`, now = Date.now();
  if (now - (last[k] || 0) < 3000) return; last[k] = now;
  const L = [["i", k, 1]]; if (seenNew("i:" + k)) L.push(["iu", k, 1]); add(L);
}

/* 送出：累加到當天那份；送不出去就留著，下次再送 */
let timer = 0, busy = false;
const soon = ms => { clearTimeout(timer); timer = setTimeout(send, ms || (T ? 200 : 5000)); };
const path = key => { const [f, k] = key.split("\n"); return k == null ? f : f + ".`" + k + "`"; };
async function send(){
  if (busy) return; const m = read(ME, {}); if (m.wait && m.wait > Date.now()) return;
  const stored = read(Q, null), q = stored || mem, days = Object.keys(q).filter(d => Object.keys(q[d]).length); if (!days.length) return;
  busy = true; try { localStorage.removeItem(Q); } catch(e){} mem = {};
  const writes = days.map(d => ({ update: { name: DOC + d, fields: {} }, updateMask: { fieldPaths: [] },
    updateTransforms: Object.entries({ v: 0, ...q[d] }).map(([k, n]) => ({ fieldPath: path(k), increment: { integerValue: String(n) } })) }));
  let ok = false, code = 0;
  try { const r = await fetch(URL_, { method: "POST", keepalive: true, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ writes }) }); ok = r.ok; code = r.status; } catch(e){}
  busy = false;
  if (ok) { if (Object.keys(read(Q, null) || mem).length) soon(); return; }
  const now = read(Q, null) || mem;             // 放回去
  days.forEach(d => { const o = now[d] = now[d] || {}; Object.entries(q[d]).forEach(([k, n]) => o[k] = (o[k] || 0) + n); });
  if (!write(Q, now)) mem = now;
  const x = read(ME, {}); x.wait = Date.now() + (code === 403 || code === 429 ? 36e5 : 6e4); write(ME, x);
}
addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") send(); });

/* ---------- 各個網站要記的東西 ---------- */
const wrap = (name, before, after) => { const o = window[name]; if (typeof o !== "function") return; window[name] = function(...a){ try { before && before(...a); } catch(e){} const r = o.apply(this, a); if (after) Promise.resolve(r).then(() => { try { after(...a); } catch(e){} }, () => {}); return r; }; };
const watchHash = f => { let h = null; const t = () => { if (location.hash === h) return; h = location.hash; try { f(h.slice(1)); } catch(e){} }; t(); addEventListener("hashchange", t); setInterval(t, 700); };
const click = f => document.addEventListener("click", e => { try { f(s => e.target.closest(s)); } catch(x){} }, true);
/* 會員功能：沒登入的人點到的是鎖頭，另外記，看得出哪個功能最多人想要 */
const paid = name => { let a = null; try { a = localStorage.getItem("susu-acct"); } catch(e){} a && a !== "null" ? hit(/文法練習題|修理站|分類籃/.test(name) ? "g" : "f", name) : hit("b", "還沒加入會員，點了：" + name); };
const SITES = {
  "math-class"(){
    const G = { gstart: "60 秒點心快手", gmem: "點心翻翻樂", gbub: "數字泡泡", gdart: "疊疊樂算到頂" };
    const F = { daily: "每日一題", "prac-go": "練習題", mock: "段考模擬卷", mypaper: "練習卷", wrong: "錯題本", review: "期末考複習計畫", test: "考試", family: "家長週報", parent: "家長專區" };
    click(q => { const b = q("button[id]"); if (b && G[b.id]) hit("g", G[b.id]); });
    watchHash(h => {
      if (h === "exam" || h === "fix") return hit("g", "當小老師");
      if (h.startsWith("lesson-")) { const l = LESSONS.find(x => x.id === h.slice(7)); return hit("l", l && l.title); }
      if (["mock", "mypaper", "wrong", "review", "family"].includes(h)) return paid(F[h]);
      hit("f", F[h] || (/^pu-/.test(h) ? F["prac-go"] : /^parent-/.test(h) ? F.parent : ""));
    });
  },
  english(){
    const S = { focus: "文法重點" };
    watchHash(h => { const m = /^u(\d+)(?:\/(\w+))?$/.exec(h); if (!m) return h === "focus" && hit("f", "文法重點"); const u = UNITS[m[1]]; if (!u) return;
      if (!m[2]) return hit("u", u.zt || u.title); if (m[2] === "sheet") return paid("學習單"); if (m[2] === "focus") return hit("f", S.focus); if (MGAMES[m[2]]) return paid(MGAMES[m[2]][1]);
      const g = GAMES[m[2]]; if (g) hit("g", g[1]); });
  },
  "daily-reading"(){ const g = () => { const a = document.querySelector('#pastList a[aria-current]'); if (!a) return setTimeout(g, 500); const no = (/第\s*(\d+)\s*期/.exec(a.textContent) || [])[1], c = a.cloneNode(true); c.querySelectorAll("small,rt").forEach(x => x.remove()); hit("r", `第 ${no} 期 ${pl(c.textContent)}`); }; g(); click(q => { if (q("#bpmfBtn")) hit("f", "一鍵注音"); }); },
  island(){
    const N = { help: "求助小屋", adult: "大人的小屋", book: "島民手冊", bay: "情緒海灣" };
    watchHash(h => { if (!h) return; const [a, b] = h.split("-"); const p = PLACES.find(x => x.id === a);
      if (b) { const s = (SUB[a] || []).find(x => x[0] === b); return hit("w", s && s[1]); } hit("w", N[h] || p && p.name); });
  },
  exam(){
    const N = { q: "下載考卷", a: "下載答案卷", do: "線上寫考卷", send: "派卷", build: "自動配一份考卷" };
    click(q => { const b = q("[data-pdf],[data-do]"), n = b && N[b.dataset.pdf || b.dataset.do]; if (n && !b.disabled) hit("f", "組卷：" + n); });
  },
  relax(){ wrap("show", g => hit("g", INFO[g][0])); let once = 0; click(q => { if (!once && q("#g-bubble")) { once = 1; hit("g", INFO.bubble[0]); } }); },
  passport(){},
  "reading-book"(){ const N = () => location.hash === "#junior" ? "國中版" : "國小版"; watchHash(() => hit("b", "試閱：文章讀心術 " + N())); click(q => { if (q("#pdf")) hit("b", "開試閱 PDF：文章讀心術 " + N()); }); },
  home(){
    click(q => {
      const a = q("a[href]"); if (!a) return; const li = a.closest(".files li"), res = a.closest(".res");
      if (li && res) return hit("d", `${res.querySelector("h3").textContent} ${li.querySelector(".name").textContent}`);
      const pr = a.closest(".prod,.card"); if (/試閱|內頁/.test(a.textContent + (a.closest(".trials") ? "試閱" : ""))) hit("b", "試閱：" + ((pr && pr.querySelector("h3") || a).textContent));
    });
    const item = id => { const c = document.getElementById("sel-" + id); return (PRODUCTS.find(p => p.id === id) || {}).name || id; };
    let n = 0; wrap("addToCart", () => n = cart.length, id => { if (cart.length > n) hit("b", "放進購物車：" + item(id)); });
    wrap("joinMember", () => { if (memGrade) hit("b", "點了加入會員"); });
    let o = null; wrap("submitOrder", () => o = step, () => { if (o !== 4 && step === 4) hit("b", "送出訂單"); });
  }
};
const pl = s => String(s).replace(/[\u{E0100}-\u{E01EF}]/gu, "").replace(/\^\d/g, "");
visit(); try { SITES[site] && SITES[site](); } catch(e){}
window.SUSU_STAT = { hit, send };
})();
