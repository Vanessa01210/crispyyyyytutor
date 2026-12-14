/* ---------- 酥酥甜點店：進貨 → 訂價 → 營業 → 出清 → 老闆算帳 ----------
   商店街買的東西會變成店裡的裝潢，裝潢越多人氣越高（最多 +30%） */
(function(){
  const DESSERTS = [
    { id:"ck", em:"🍪", nm:"餅乾",     cost:4,  ref:8,  un:0 },
    { id:"dn", em:"🍩", nm:"甜甜圈",   cost:6,  ref:12, un:0 },
    { id:"cc", em:"🧁", nm:"杯子蛋糕", cost:8,  ref:15, un:0 },
    { id:"ic", em:"🍦", nm:"霜淇淋",   cost:5,  ref:11, un:100 },
    { id:"bt", em:"🧋", nm:"珍珠奶茶", cost:10, ref:20, un:300 },
    { id:"sc", em:"🍰", nm:"草莓蛋糕", cost:15, ref:30, un:600 }
  ];
  const ROUNDS = 3, MAXQ = 8;
  const GUESTS = ["👧","🧒","👦","👩","👨","👵","🧓","👱‍♀️","🐻","🐰","🐱","🐶"];
  const S = k => SUSU.get(k), W = (k, v) => SUSU.set(k, v);
  const day = () => new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Taipei" });
  const el = id => document.getElementById(id);
  const wait = ms => new Promise(r => setTimeout(r, ms));

  function decor(){
    let d = SUSU.get("decor", null);
    if (!d) { const n = SUSU.get("shop", 0) || 0; d = n ? { "以前買的禮物": { em:"🎁", pr:50, q:n } } : {}; SUSU.set("decor", d); }
    return d;
  }
  function pop(){ const v = Object.values(decor()).reduce((a, x) => a + x.pr * x.q, 0); return Math.min(0.3, v / 3000); }
  function life(){ return SUSU.get("bk-life", 0) || 0; }
  function today(){ const t = SUSU.get("bk-day", null); return t && t.d === day() ? t : { d: day(), r: 0, n: 0 }; }
  function unlocked(){ return DESSERTS.filter(x => life() >= x.un); }

  let plan = {}, phase = "plan", run = null;
  function init(){
    const L = life(); unlocked().forEach(x => { if (!plan[x.id]) plan[x.id] = { q: 0, p: x.ref }; });
    if (!Object.values(plan).some(v => v.q)) { const f = unlocked()[0]; plan[f.id].q = 4; }
  }
  const costOf = () => unlocked().reduce((a, x) => a + (plan[x.id] ? plan[x.id].q * x.cost : 0), 0);

  function head(){
    const d = decor(), list = [];
    Object.values(d).forEach(x => { for (let i = 0; i < Math.min(x.q, 6); i++) list.push(x.em); });
    const t = today();
    return `<div class="bk-shop"><div class="bk-sign">🧁 我的甜點店</div>
      <div class="bk-decor">${list.length ? list.slice(0, 24).join("") : "<small>店裡空空的…去商店街買東西來佈置，人氣會變高喔！</small>"}</div>
      <div class="bk-meta"><span>人氣 <b>+${Math.round(pop() * 100)}%</b></span><span>今天營業 <b>${t.r} / ${ROUNDS}</b> 次</span><span>今天遊戲還能賺 <b>${SUSU.gameLeft()}</b></span></div></div>`;
  }

  function render(){
    const box = el("bkBox"); if (!box) return;
    if (phase !== "plan") return;
    init();
    const t = today(), c = costOf(), coins = SUSU.coins(), next = DESSERTS.find(x => life() < x.un);
    let why = "";
    if (t.r >= ROUNDS) why = "今天營業 3 次了，明天再開店吧 🌙";
    else if (!c) why = "先進一些甜點吧";
    else if (coins < c) why = `酥酥幣不夠，還差 ${c - coins}`;
    box.innerHTML = head() + `
      <p class="bk-tip">① 決定每種進幾個 ② 訂售價 ③ 開店！訂太貴客人會走掉，太便宜就賺不到喔。</p>
      ${unlocked().map(x => { const p = plan[x.id]; return `<div class="bk-row">
        <span class="bk-em">${x.em}</span><div class="bk-nm">${x.nm}<small>成本 ${x.cost} 幣・行情約 ${x.ref}</small></div>
        <div class="bk-ctl"><small>進貨</small><span class="bk-st"><button data-a="q" data-i="${x.id}" data-d="-1">−</button><b>${p.q}</b><button data-a="q" data-i="${x.id}" data-d="1">＋</button></span></div>
        <div class="bk-ctl"><small>售價</small><span class="bk-st"><button data-a="p" data-i="${x.id}" data-d="-1">−</button><b>${p.p}</b><button data-a="p" data-i="${x.id}" data-d="1">＋</button></span></div></div>`; }).join("")}
      ${next ? `<p class="bk-tip">🔒 店賺滿 ${next.un} 幣會解鎖 ${next.em}${next.nm}（目前 ${life()}）</p>` : ""}
      <div class="center" style="margin-top:10px"><button class="btn" id="bkGo" ${why ? "disabled" : ""}>${why || `付 ${c} 幣進貨，開店！`}</button></div>`;
    box.querySelectorAll("[data-a]").forEach(b => b.onclick = () => {
      const x = DESSERTS.find(y => y.id === b.dataset.i), p = plan[x.id], d = +b.dataset.d;
      if (b.dataset.a === "q") p.q = Math.max(0, Math.min(MAXQ, p.q + d)); else p.p = Math.max(1, Math.min(x.ref * 2, p.p + d));
      render();
    });
    const g = el("bkGo"); if (g && !why) g.onclick = open;
  }

  async function open(){
    const c = costOf(); if (!spend(c)) return;
    const t = today(); t.r++; SUSU.set("bk-day", t);
    phase = "open"; sfx.register && sfx.register();
    const stock = {}; unlocked().forEach(x => { if (plan[x.id].q) stock[x.id] = plan[x.id].q; });
    run = { cost: c, rev: 0, sold: {}, left: stock };
    const P = pop(), N = 6 + Math.round(P * 20);
    el("bkBox").innerHTML = head() + `<div class="bk-floor" id="bkFloor"></div><p class="bk-cash">收銀機：<b id="bkRev">0</b> 幣</p><div id="bkAfter"></div>`;
    const floor = el("bkFloor");
    for (let i = 0; i < N; i++) {
      const ids = Object.keys(run.left).filter(k => run.left[k] > 0); if (!ids.length) break;
      const pick = ids[Math.floor(Math.random() * ids.length)], x = DESSERTS.find(y => y.id === pick), price = plan[x.id].p;
      const will = x.ref * (0.75 + Math.random() * 0.6) * (1 + P);
      const g = GUESTS[Math.floor(Math.random() * GUESTS.length)], ok = price <= will;
      const row = document.createElement("div"); row.className = "bk-guest";
      row.innerHTML = `<span class="bk-g">${g}</span><span class="bk-say">我想要${x.em}${x.nm}…${ok ? `<b>買了！+${price}</b>` : `<i>${price > x.ref * 1.3 ? "太貴了吧 😣" : "嗯…有點貴，下次再來"}</i>`}</span>`;
      floor.prepend(row); while (floor.children.length > 5) floor.lastChild.remove();
      if (ok) { run.left[x.id]--; run.sold[x.id] = (run.sold[x.id] || 0) + 1; run.rev += price; el("bkRev").textContent = run.rev; sfx.ching && sfx.ching(); } else sfx.bonk && sfx.bonk();
      await wait(950);
    }
    const left = Object.values(run.left).reduce((a, b) => a + b, 0);
    if (left) {
      el("bkAfter").innerHTML = `<p class="bk-tip">打烊時間到！還剩 ${left} 個甜點。</p><div class="center bk-btns"><button class="btn" id="bkSale">剩下的打 5 折出清</button><button class="btn ghost" id="bkNo">不出清，關店</button></div>`;
      el("bkSale").onclick = sale; el("bkNo").onclick = () => { run.waste = left; settle(); };
    } else { el("bkAfter").innerHTML = `<p class="bk-tip">🎉 全部賣光了！</p>`; await wait(700); settle(); }
  }

  async function sale(){
    el("bkAfter").innerHTML = `<p class="bk-tip">出清中…</p>`; let w = 0;
    for (const id of Object.keys(run.left)) {
      const x = DESSERTS.find(y => y.id === id), half = Math.max(1, Math.floor(plan[id].p / 2));
      for (let k = run.left[id]; k > 0; k--) {
        if (Math.random() < 0.8) { run.rev += half; run.left[id]--; run.sold[id] = (run.sold[id] || 0) + 1; el("bkRev").textContent = run.rev; sfx.ching && sfx.ching(); await wait(260); } else w++;
      }
    }
    run.waste = w; settle(true);
  }

  function settle(onSale){
    phase = "math";
    const R = run.rev, C = run.cost, gain = R >= C, ans = Math.abs(R - C);
    const soldTxt = Object.keys(run.sold).map(id => { const x = DESSERTS.find(y => y.id === id); return `${x.em}×${run.sold[id]}`; }).join("　") || "一個都沒賣出去";
    el("bkAfter").innerHTML = `<div class="bk-acct"><h3>📒 老闆算帳</h3>
      <p>賣出：${soldTxt}${run.waste ? `<br><small>沒賣掉、只好丟掉的：${run.waste} 個</small>` : ""}</p>
      <p>收入 <b>${R}</b> 幣　進貨成本 <b>${C}</b> 幣</p>
      <p>${gain ? "今天<b>賺</b>了多少幣？" : "今天<b>虧</b>了多少幣？"}<small>（算對再加 10% 獎金）</small></p>
      <div class="bk-ans"><input id="bkIn" inputmode="numeric" pattern="[0-9]*" autocomplete="off"><button class="btn" id="bkChk">確定</button></div><p class="bk-fb" id="bkFb"></p></div>`;
    let tries = 0;
    const done = right => {
      const bonus = right && gain && R > C ? Math.max(1, Math.round((R - C) * 0.1)) : 0;
      const t = today(), back = Math.min(R, C), profit = R + bonus - back;
      if (back > 0) SUSU.earn(back, "", null, { quiet: true });   // 進貨本金收回，不算遊戲幣
      const got = profit > 0 ? earn(profit, el("bkAfter")) : (SUSU.task("relax"), 0);
      const capped = profit > got; let net = R - C + bonus; if (net > 0) net = got;
      const pay = back + got;
      t.n += Math.max(0, net); SUSU.set("bk-day", t); SUSU.set("bk-life", life() + Math.max(0, net));
      el("bkFb").innerHTML = (right ? `✅ 答對了！${bonus ? `獎金 +${bonus}` : ""}` : `正確算法：${gain ? `${R} − ${C} ＝ ${ans}，賺了 ${ans}` : `${C} − ${R} ＝ ${ans}，虧了 ${ans}`}`) +
        `<br>收銀機的 ${pay} 幣收進錢包了${capped ? "（今天的遊戲幣上限 50 到了，多賺的收不進錢包）" : ""}${!gain ? "<br><small>下次試試少進一點貨，或把價錢調低一點？</small>" : ""}`;
      el("bkIn").disabled = true; el("bkChk").outerHTML = `<button class="btn" id="bkAgain">回到店裡</button>`;
      el("bkAgain").onclick = () => { phase = "plan"; render(); };
    };
    el("bkChk").onclick = () => {
      const v = +String(el("bkIn").value).replace(/[^\d]/g, "");
      if (el("bkIn").value === "") return;
      if (v === ans) return done(true);
      tries++; if (tries < 2) { el("bkFb").textContent = gain ? "再算一次：收入 − 成本 ＝ ？" : "再算一次：成本 − 收入 ＝ ？"; sfx.bonk && sfx.bonk(); return; }
      done(false);
    };
    el("bkIn").addEventListener("keydown", e => { if (e.key === "Enter") el("bkChk").click(); });
  }

  const css = `.bk-shop{background:linear-gradient(#f8dfda,#fff6f3);border:2px solid #e9a29a;border-radius:18px;padding:10px 12px;margin-bottom:8px}
.bk-sign{font-size:20px;color:#c9776d;text-align:center}
.bk-decor{min-height:34px;font-size:24px;text-align:center;letter-spacing:2px;line-height:1.4;word-break:break-all}
.bk-decor small{font-size:13px;color:var(--muted);letter-spacing:0}
.bk-meta{display:flex;justify-content:space-around;flex-wrap:wrap;gap:4px;font-size:13px;color:var(--muted)}
.bk-meta b{font-weight:400;color:var(--ink)}
.bk-tip{font-size:14px;color:var(--muted);margin:6px 0;text-align:center}
.bk-row{display:grid;grid-template-columns:34px 1fr auto auto;gap:6px;align-items:center;padding:6px 0;border-bottom:1.5px dashed var(--line)}
.bk-em{font-size:28px;text-align:center}.bk-nm{font-size:16px;line-height:1.3}.bk-nm small{display:block;font-size:12px;color:var(--muted)}
.bk-ctl{text-align:center;font-size:12px;color:var(--muted);line-height:1.2}
.bk-st{display:flex;align-items:center;border:2px solid var(--line);border-radius:99px;background:#fff;overflow:hidden;margin-top:2px}
.bk-st button{font:inherit;width:30px;height:30px;border:0;background:var(--paper,#fbf4ea);font-size:17px;color:var(--ink)}
.bk-st b{font-weight:400;min-width:28px;font-size:17px;color:var(--ink)}
.bk-floor{min-height:200px;display:flex;flex-direction:column;gap:6px;margin-top:6px}
.bk-guest{display:flex;align-items:center;gap:8px;animation:bkin .35s}
@keyframes bkin{from{opacity:0;transform:translateX(-30px)}}
.bk-g{font-size:30px}.bk-say{background:#fff;border:2px solid var(--line);border-radius:14px;padding:3px 10px;font-size:14px}
.bk-say b{font-weight:400;color:#6f8a5c;margin-left:4px}.bk-say i{font-style:normal;color:#c9776d;margin-left:4px}
.bk-cash{text-align:center;font-size:17px}.bk-cash b{font-weight:400;color:#b8862a;font-size:22px}
.bk-btns{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
.bk-acct{background:#fffdf8;border:2px solid var(--line);border-radius:16px;padding:10px 14px;margin-top:8px;position:relative}
.bk-acct h3{margin:0;font-weight:400;color:#c9776d}.bk-acct p{margin:6px 0;font-size:15px}.bk-acct b{font-weight:400;color:#b8862a;font-size:18px}
.bk-acct small{display:block;font-size:12px;color:var(--muted)}
.bk-ans{display:flex;gap:8px;align-items:center}
.bk-ans input{width:110px;font:inherit;font-size:22px;text-align:center;border:2px solid var(--line);border-radius:12px;padding:4px}
.bk-fb{min-height:1.3em;color:#c9776d;font-size:15px}
#bkGo:disabled{opacity:.55}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  window.BAKERY = { render, pop, decor };
  render();
})();
