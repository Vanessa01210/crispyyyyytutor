/* 酥酥幣：全網站共用的錢包、每日零用錢、今日任務、跨頁面的點心卡任務
   沒登入：紀錄只存在這台裝置的瀏覽器（localStorage）
   用老師發的代號登入：紀錄同步到雲端（和獎勵小舖共用同一個 Firebase），換裝置也看得到，還能用酥酥幣換章 */
(function(){
  const P = "susu-relax-";               // 沿用紓壓小屋原本的存檔名稱，舊的錢不會不見
  const get = (k, d) => { try { const v = localStorage.getItem(P + k); return v == null ? d : JSON.parse(v); } catch(e){ return d; } };
  const set = (k, v) => { try { localStorage.setItem(P + k, JSON.stringify(v)); } catch(e){} };
  const raw = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch(e){ return d; } };
  const today = () => new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Taipei" });
  const root = (document.currentScript && document.currentScript.src) ? document.currentScript.src.replace(/susu\.js.*$/, "") : "./";

  // ---------- 錢包 ----------
  const RATE = { allowance: 200, first: 300, card: 100, allTasks: 100 };
  function coins(){ return get("coins", 0) || 0; }
  function paint(){ document.querySelectorAll(".coin-num").forEach(e => e.textContent = coins().toLocaleString()); const c = document.getElementById("susuChipNum"); if (c) c.textContent = coins().toLocaleString(); }
  function earned(){ return get("earned", {}); }
  // n：幾枚；why：跳出的說明；once：同一件事只給一次（例如同一份讀報）
  function earn(n, why, once, opt){
    if (once) { const e = earned(); if (e[once]) return false; e[once] = 1; set("earned", e); }
    set("coins", coins() + n); paint(); bump();
    if (!(opt && opt.quiet)) toast(`+${n} 🪙${why ? " " + why : ""}`);
    return true;
  }
  function spend(n){ if (coins() < n) return false; set("coins", coins() - n); paint(); bump(); return true; }

  // ---------- 今日任務：讀報、數學、紓壓 ----------
  function todayRec(){ const t = get("today", {}); if (t.date !== today()) return { date: today() }; return t; }
  function task(name){
    const t = todayRec(); if (t[name]) return; t[name] = 1; set("today", t);
    const s = stats(); if (t.read && t.math && t.relax && !t.allDayCounted) { t.allDayCounted = 1; set("today", t); s.allDays = (s.allDays || 0) + 1; set("stats", s); toast("🎉 今天三個任務都完成了！到護照領獎勵吧"); }
  }
  // 數學任務每天依進度出一個：常錯的單元 → 下一堂動畫課 → 下一個沒練過的單元 → 每日一題（一天固定，不會因為重新整理而換）
  // 老師指定的複習重點：該年級的數學任務都集中在這個單元
  const FOCUS = { g5: { id: "g5-u7", sem: "a", hu: 7, u: 6, gen: "order5", name: "整數四則計算" } };
  function mathTask(){
    const t = todayRec(), a = acct(), G = a && /^g[2-6]$/.test(a.grade || "") ? a.grade : null, F = G && FOCUS[G];
    if (F) {
      if (t.mt && (t.math || t.mt.focus === F.id)) return t.mt;
      const p = classData().plan; let mt;
      if (p && p.g === G && p.focus === F.id && p.nextLes) mt = { type: "les", id: p.nextLes.id, label: `${F.name}：看動畫課`, tip: p.nextLes.title, url: `../math-class/#lesson-${p.nextLes.id}` };
      else mt = { type: "unit", gen: F.gen, need: 4, n: 0, label: `${F.name}：練 4 題`, tip: "四則運算一題一題練，答對 4 題就完成", url: `../math-class/#pu-${G}-${F.u}` };
      mt.g = G; mt.focus = F.id; t.mt = mt; set("today", t); return mt;
    }
    // 帳號年級跟任務年級對不上（例如登入前算的任務），就重新出題
    if (t.mt && (t.math || !G || t.mt.g === G)) return t.mt;
    let p = classData().plan; if (G && p && p.g !== G) p = null; let mt;
    if (p && p.weak) mt = { type: "unit", weak: 1, gen: p.weak.gen, need: 4, n: 0, label: `複習：${p.weak.name}`, tip: "這個單元最近常錯，練到答對 4 題", url: `../math-class/#pu-${p.g}-${p.weak.u}` };
    else if (p && p.nextLes) mt = { type: "les", id: p.nextLes.id, label: "看下一堂動畫課", tip: p.nextLes.title, url: `../math-class/#lesson-${p.nextLes.id}` };
    else if (p && p.nextUnit) mt = { type: "unit", gen: p.nextUnit.gen, need: 3, n: 0, label: `練新單元：${p.nextUnit.name}`, tip: "一題一題練，答對 3 題", url: `../math-class/#pu-${p.g}-${p.nextUnit.u}` };
    else if (G && !p) mt = { type: "lesg", label: "看一堂動畫課", tip: "自己年級的動畫課，任選一堂看完", url: "../math-class/#lesson" };
    else mt = { type: "daily", label: "數學教室每日一題", tip: "今天的一題做完就完成", url: "../math-class/#daily" };
    mt.g = G || (p && p.g) || null; t.mt = mt; set("today", t); return mt;
  }
  function mathStep(e){
    const t = todayRec(); if (t.math) return; const mt = mathTask(); let ok = false;
    if (mt.type === "les") ok = e.t === "les" && e.v === mt.id;
    else if (mt.type === "lesg") ok = e.t === "les" && (!mt.g || e.g === mt.g);
    else if (mt.type === "daily") ok = e.t === "daily";
    else if (mt.type === "unit" && e.t === "prac" && e.keys && e.keys.includes(mt.gen)) {
      const t2 = todayRec(); t2.mt.n = (t2.mt.n || 0) + 1; set("today", t2); ok = t2.mt.n >= mt.need;
      if (!ok) toast(`🧮 數學任務 ${t2.mt.n} / ${mt.need}`);
    }
    if (ok) { toast("🧮 今天的數學任務完成！"); task("math"); }
  }
  function claimAll(){ const t = todayRec(); if (!(t.read && t.math && t.relax) || t.claimed) return false; t.claimed = 1; set("today", t); earn(RATE.allTasks, "今日任務全部完成！"); return true; }

  // ---------- 孩子頁的「今天的任務」：每日一題 → 數學課＋練習 → 讀報（四個小階段、畫面上三站） ----------
  const PRAC_NEED = 3;
  function kidPlan(){
    const t = todayRec(), a = (get("act", {}) || {})[today()] || {}, S = classData(), mt = mathTask(), pc = Math.min(PRAC_NEED, a.pc || 0), M = root + "math-class/";
    const dl = !!(S.dailyLog || {})[today()];
    const stages = [
      { ic: "❓", t: "每日一題", d: "今天的一題", ok: dl, url: M + "#daily" },
      { ic: "🧮", t: "數學課", d: mt.label, ok: !!t.math, url: root + mt.url.replace("../", "") },
      { ic: "✏️", t: "練習題", d: `再答對 ${PRAC_NEED - pc} 題`, ok: !!t.math && pc >= PRAC_NEED, url: M + "#prac-go" },
      { ic: "📰", t: "讀報", d: "讀一篇，寫完練習題", ok: !!t.read, url: root + "daily-reading/" }];
    const i = stages.findIndex(x => !x.ok);
    return { stages, at: i < 0 ? stages.length : i, next: i < 0 ? null : stages[i], relax: !!t.relax, claimed: !!t.claimed,
      stops: [stages[0], { ic: "🧮", t: "數學課＋練習", ok: stages[1].ok && stages[2].ok, url: (stages[1].ok ? stages[2] : stages[1]).url }, stages[3]] };
  }
  // 從大按鈕出發後，做完一站就在下方出現「下一站」
  const flowGet = () => { try { const v = sessionStorage.getItem("susu-flow"); return v == null ? null : +v; } catch(e){ return null; } };
  const flowSet = v => { try { v == null ? sessionStorage.removeItem("susu-flow") : sessionStorage.setItem("susu-flow", v); } catch(e){} };
  function flowTick(){
    const f = flowGet(); let b = document.getElementById("susuNext");
    if (f == null) { if (b) b.remove(); return; }
    const p = kidPlan(); if (p.at <= f) { if (b) b.remove(); return; }
    if (b && b.dataset.at === String(p.at)) return; if (b) b.remove();
    b = document.createElement("a"); b.id = "susuNext"; b.dataset.at = p.at; b.href = p.next ? p.next.url : root + "math-class/#";
    b.innerHTML = p.next ? `<small>✅ 完成！</small>下一站：${p.next.ic} ${esc(p.next.t)} →` : "<small>🎉 今天的任務都做完了！</small>回去領獎 →";
    b.onclick = () => { flowSet(p.next ? p.at : null); setTimeout(flowTick, 0); };
    document.body.appendChild(b);
  }
  setInterval(() => { if (document.visibilityState === "visible") flowTick(); }, 1000);

  // ---------- 統計（給護照和點心卡用） ----------
  function stats(){ return get("stats", { reads: [], perfect: [] }); }
  function read(id, right, total, title){
    const s = stats(); let got = 0; readDay();
    const first = !s.reads.includes(id);   // 只有第一次作答算全對加碼，看過答案再重寫不算
    if (first) { s.reads.push(id); set("stats", s); }
    if (earn(60, "讀完一份報！", "read:" + id, { quiet: true })) got += 60;
    if (first && total && right === total) { if (!s.perfect.includes(id)) { s.perfect.push(id); set("stats", s); } if (earn(40, "", "perfect:" + id, { quiet: true })) got += 40; }
    task("read"); act("r", id);
    if (got) bookAdd({ t: "r", s: title || ("讀報 " + id), n: got });
    if (got) toast(`+${got} 🪙 ${got > 60 ? "讀完又全對，太厲害了！" : "讀完一份報！"}`);
    else if (total && right === total && useItem("retry")) { earn(40, "", null, { quiet: true }); got = 40; bookAdd({ t: "r", s: "🔁 再挑戰 " + (title || id), n: 40 }); toast("🔁 用了再挑戰券，全對！+40 🪙"); }
    else toast("這一份之前已經領過酥酥幣囉，讀別期試試看 📰");
    return got;
  }



  // ---------- 道具（酥酥道具屋買的）：連讀保護卡、定存加息券、數學提示卡、讀報再挑戰券 ----------
  const ITEMS = {
    guard: { em: "🔥", nm: "連讀保護卡", pr: 150, max: 2, tip: "漏讀一天時自動使用，連讀天數不歸零" },
    boost: { em: "🏦", nm: "定存加息券", pr: 120, tip: "下一次定存利息變 15%（上限 150）" },
    hint:  { em: "💡", nm: "數學提示卡", pr: 10, tip: "練習卡住時看第一步提示，答對照樣領幣" },
    retry: { em: "🔁", nm: "讀報再挑戰券", pr: 30, tip: "讀過的報重寫一次，全對再領 40 幣（自動使用）" }
  };
  function items(){ return get("items", {}); }
  function itemN(k){ return items()[k] || 0; }
  function addItem(k, n){ const it = items(); const mx = ITEMS[k].max || 99; if ((it[k] || 0) + (n || 1) > mx) return false; it[k] = (it[k] || 0) + (n || 1); set("items", it); return true; }
  function useItem(k){ const it = items(); if (!it[k]) return false; it[k]--; set("items", it); return true; }

  // ---------- 小遊戲每天賺幣上限：所有小遊戲合計一天最多 50 ----------
  const GAME_CAP = 50;
  function gameLeft(){ const t = todayRec(); return Math.max(0, GAME_CAP - (t.gm || 0)); }
  function gameEarn(n){ const t = todayRec(), g = Math.max(0, Math.min(n, GAME_CAP - (t.gm || 0))); if (g) { t.gm = (t.gm || 0) + g; set("today", t); earn(g, "", null, { quiet: true }); } return g; }

  // ---------- 每日學習紀錄（家長週報用）：r 讀報、l 動畫課、v 圖解、p 練習作答、pc 練習答對、d 每日一題、dc 答對、dg 卡關診斷 ----------
  function act(k, item){
    if (!k) return; const t = get("act", {}) || {}, d = today(), o = t[d] || (t[d] = {});
    o[k] = (o[k] || 0) + 1;
    if (item) { const ks = k + "s", L = o[ks] || (o[ks] = []); if (!L.includes(item)) L.push(item); }
    const ds = Object.keys(t).sort(); while (ds.length > 120) delete t[ds.shift()];
    set("act", t);
  }
  // ---------- 各單元答對紀錄（家長週報的弱點雷達圖）：act 當天紀錄裡的 u：{單元名稱:[作答, 答對]} ----------
  function actU(unit, ok){
    if (!unit || unit === "其他") return; const t = get("act", {}) || {}, d = today(), o = t[d] || (t[d] = {}), U = o.u || (o.u = {}), x = U[unit] || (U[unit] = [0, 0]);
    x[0]++; if (ok) x[1]++; set("act", t);
  }
  // ---------- 段考模擬卷成績（最多保留 40 次） ----------
  function mockAdd(rec){ const L = get("mock", []) || []; L.push(rec); set("mock", L.slice(-40)); }
  // ---------- 問老師：每個月 2 題，存在帳號資料裡，老師在管理後台回覆 ----------
  const ASK_MAX = 2;
  let lastAsk = null;
  const within = (p, ms) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error("timeout")), ms))]);
  async function askList(){
    const a = acct(); if (!a) return [];
    try { await within(cloud(), 20000); const d = (await within(ref(a.code).get(), 20000)).data() || {}; lastAsk = d.ask || []; return lastAsk; }
    catch(e){ console.warn("askList", e); if (lastAsk) return lastAsk; const x = new Error(e && e.message === "timeout" ? "timeout" : "err"); x.info = `${stage}｜${(e && (e.code || e.message)) || e}`; throw x; }
  }
  async function askSend(text){
    const a = acct(); if (!a) throw new Error("要先登入才能問老師"); text = String(text || "").trim();
    if (text.length < 5) throw new Error("請多寫一點，讓老師看得懂題目和卡住的地方"); if (text.length > 600) throw new Error("最多 600 個字");
    await within(cloud(), 10000); const r = ref(a.code), d = (await within(r.get(), 10000)).data() || {}, L = d.ask || [], m = today().slice(0, 7);
    if (L.filter(x => x.m === m).length >= ASK_MAX) throw new Error(`這個月的 ${ASK_MAX} 題已經問完了，下個月 1 號恢復`);
    L.push({ id: Date.now().toString(36), at: Date.now(), m, q: text, a: "", aAt: 0 });
    await within(r.set({ ask: L.slice(-24), askNew: true }, { merge: true }), 10000); lastAsk = L; return L;
  }

  // ---------- 讀報存摺：每讀一份報記一行；結存＝讀報累積賺到的幣（含定存利息） ----------
  const MILES = [1000, 3000, 5000, 10000, 20000, 50000], STREAKS = [3, 7, 14, 30, 60, 100];
  const FD = { min: 100, days: 7, need: 5, rate: 0.1, cap: 100 };
  const addDays = (d, n) => { const x = new Date(d + "T00:00:00Z"); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
  function rdays(){ return get("rdays", []); }
  function readDay(d){
    const live = !d; d = d || today(); const r = rdays(); if (r.includes(d)) return;
    // 今天第一次讀，昨天沒讀、前天有讀 → 自動用一張連讀保護卡補昨天
    if (live) { const y = addDays(d, -1), pv = get("rprot", []); if (!r.includes(y) && !pv.includes(y) && (r.includes(addDays(y, -1)) || pv.includes(addDays(y, -1))) && useItem("guard")) { pv.push(y); set("rprot", pv); setTimeout(() => toast("🔥 用了一張連讀保護卡，連讀天數保住了！"), 3000); } }
    r.push(d); r.sort(); set("rdays", r);
  }
  function readStreak(d){ const r = new Set(rdays().concat(get("rprot", []))); let n = 0; d = d || today(); while (r.has(d)) { n++; d = addDays(d, -1); } return n; }
  function book(){ return get("book", null) || []; }
  // 加一行；同時檢查有沒有跨過里程碑、今天是不是新的連讀紀錄
  function bookAdd(row, list, quiet){
    const own = !list; list = list || book(); const d = ("d" in row) ? row.d : today();
    const bal = list.reduce((a, r) => a + (r.n || 0), 0);
    const firstToday = row.t === "r" && !list.some(r => r.t === "r" && r.d === d);
    list.push({ d, t: row.t, s: row.s, n: row.n || 0 });
    const nb = bal + (row.n || 0);
    MILES.forEach(m => { if (bal < m && nb >= m) { list.push({ d, t: "m", s: m >= 10000 ? (m / 10000) + " 萬" : m.toLocaleString(), n: 0 }); if (!quiet) setTimeout(() => toast(`★ 讀報存摺存滿 ${m.toLocaleString()}！`), 2800); } });
    if (firstToday) { const k = row.k || readStreak(d); if (STREAKS.includes(k)) list.push({ d, t: "k", s: `連讀 ${k} 天`, n: 0 }); }
    if (own) set("book", list);
    return list;
  }
  // 第一次打開：把以前的讀報紀錄整理成存摺
  function bookInit(){
    if (get("book", null)) return;
    const u = raw("dr-user", null), recs = u && u.id ? raw("dr-scores-" + u.id, []) : [];
    const byId = {};
    (Array.isArray(recs) ? recs : []).forEach(r => {
      if (!r || !r.article) return; const d = (r.at ? new Date(r.at).toLocaleDateString("sv-SE", { timeZone: "Asia/Taipei" }) : "");
      if (d) readDay(d);
      const o = byId[r.article] || (byId[r.article] = { d, s: r.title || ("讀報 " + r.article), perfect: false });
      if (r.total && r.right === r.total) o.perfect = true;
    });
    const s = stats();
    s.reads.forEach(id => { if (!byId[id]) byId[id] = { d: "", s: "讀報 " + id, perfect: s.perfect.includes(id) }; });
    const rows = Object.values(byId).sort((a, b) => (a.d || "0").localeCompare(b.d || "0"));
    let list = [], seen = new Set(); const rd = new Set(rdays());
    rows.forEach(o => {
      let k = 0; if (o.d && !seen.has(o.d)) { seen.add(o.d); let x = o.d; while (rd.has(x)) { k++; x = addDays(x, -1); } }
      list = bookAdd({ d: o.d, t: "r", s: o.s, n: 60 + (o.perfect ? 40 : 0), k: k || 99999 }, list, true);
    });
    set("book", list);
  }

  // ---------- 酥酥銀行定存：存 7 天，這 7 天讀報 5 天，到期領 10% 利息（最多 100） ----------
  function fd(){ return get("fd", null); }
  function fdInfo(){
    const f = fd(); if (!f) return null;
    const end = addDays(f.start, FD.days), r = rdays().filter(d => d >= f.start && d < end).length;
    const left = Math.max(0, Math.round((new Date(end + "T00:00:00Z") - new Date(today() + "T00:00:00Z")) / 864e5));
    const interest = f.boost ? Math.min(150, Math.round(f.amt * 0.15)) : Math.min(FD.cap, Math.round(f.amt * FD.rate));
    return { boost: !!f.boost, amt: f.amt, start: f.start, end, read: Math.min(r, FD.need), need: FD.need, left, interest, ok: r >= FD.need, due: today() >= end };
  }
  function fdDeposit(n){
    n = Math.floor(+n || 0);
    if (fd()) return "已經有一筆定存了，到期後才能再存";
    if (n < FD.min) return `最少要存 ${FD.min} 枚`;
    if (!spend(n)) return "酥酥幣不夠喔";
    const boost = useItem("boost");
    set("fd", boost ? { amt: n, start: today(), boost: 1 } : { amt: n, start: today() });
    bookAdd({ t: "fd", s: `存入定存 ${n.toLocaleString()} 枚（7 天）` });
    return "";
  }
  function fdSettle(early){
    const i = fdInfo(); if (!i) return "";
    if (!early && !i.due) return "";
    set("fd", null);
    const got = (!early && i.ok) ? i.interest : 0;
    earn(i.amt, "", null, { quiet: true });
    if (early) bookAdd({ t: "fd", s: `提前領回定存 ${i.amt.toLocaleString()} 枚` });
    else bookAdd({ t: "fd", s: `定存到期，領回 ${i.amt.toLocaleString()} 枚` });
    if (got) { earn(got, "", null, { quiet: true }); bookAdd({ t: "i", s: "定存利息", n: got }); }
    const msg = early ? `領回 ${i.amt} 枚（提前領回沒有利息）` : got ? `🏦 定存到期！領回 ${i.amt} 枚＋利息 ${got} 枚` : `🏦 定存到期，領回 ${i.amt} 枚（讀報不到 ${FD.need} 天，這次沒有利息）`;
    toast(msg); return msg;
  }

  // ---------- 跨網站的點心卡任務（數學教室和護照共用） ----------
  const gdexN = () => Object.keys(get("gDex", {})).length;
  const EXTRA_CARDS = [
    { id:"x1", name:"讀報小記者", need:3, cur:()=>stats().reads.length, desc:"讀完 3 份讀報", card:"鳳梨酥", fact:"一盒鳳梨酥 12 塊，送給 4 個朋友，每人 12 ÷ 4 ＝ 3 塊。" },
    { id:"x2", name:"讀報全對王", need:3, cur:()=>stats().perfect.length, desc:"讀報練習全對 3 次", card:"太陽餅", fact:"太陽餅直徑 10 公分，切成 4 等份，每份是一個 90° 的扇形。" },
    { id:"x3", name:"扭蛋收藏家", need:10, cur:gdexN, desc:"扭蛋圖鑑收集 10 種", card:"牛軋糖", fact:"一條牛軋糖 24 公分，切成每塊 3 公分，可以切 8 塊。" },
    { id:"x4", name:"商店街常客", need:20, cur:()=>get("shop", 0), desc:"在商店街買 20 樣東西", card:"芒果冰", fact:"芒果冰一碗 120 元，打七五折是 120 × 0.75 ＝ 90 元。" },
    { id:"x5", name:"全勤小酥酥", need:5, cur:()=>stats().allDays || 0, desc:"完成今日三任務 5 天", card:"蛋黃酥", fact:"蛋黃酥 6 顆一盒，買 4 盒共有 24 顆，吃掉 1/3 是 8 顆。" }
  ];
  const MATH_CARDS = [["b1","第一次打卡","雞蛋糕","第一次打卡"],["b2","暖身小點心","紅豆餅","連續打卡 3 天"],["b3","一週不斷電","草莓大福","連續打卡 7 天"],["b4","月度練功王","生日蛋糕","打卡 30 天"],
    ["b5","圖解小學徒","布丁","看 5 個圖解或動畫課"],["b6","圖解大師","馬卡龍","看 20 個圖解或動畫課"],["b7","找到卡關點","蛋塔","完成 1 次卡關診斷"],["b8","小小改考卷","泡芙","改考卷找到 5 個錯"],
    ["b9","火眼金睛","銅鑼燒","改考卷找到 15 個錯"],["b10","練習小達人","甜甜圈","練習答對 30 題"],["b11","點心快手","鬆餅","快手挑戰答對 10 題"],["b12","每日一酥","奶酥麵包","每日一題答對 7 次"]];
  function classData(){ return raw("susu-class", {}); }
  function ownCards(){ return (classData().cards || []); }
  // 達成條件就把跨網站的卡收進數學教室的卡冊，並送酥酥幣
  function awardExtra(){
    const S = classData(); S.cards = S.cards || []; const got = [];
    EXTRA_CARDS.forEach(c => { if (c.cur() >= c.need && !S.cards.includes(c.id)) { S.cards.push(c.id); got.push(c); } });
    if (got.length) { try { localStorage.setItem("susu-class", JSON.stringify(S)); } catch(e){}
      got.forEach((c, i) => setTimeout(() => { earn(RATE.card, `拿到點心卡「${c.card}」！`); }, i * 2200)); }
    return got;
  }

  // ---------- 每天第一次打開：零用錢 ----------
  function allowance(){
    const d = today(); let msg = "";
    if (get("coins", null) == null) {
      if (localStorage.getItem("susu-acct-used") === "1") { set("coins", 0); }   // 這台登出過帳號：不再送見面禮
      else { set("coins", RATE.first); set("allowanceDay", d); msg = `歡迎！先送你 ${RATE.first} 枚酥酥幣 🪙`; }
    }
    if (get("allowanceDay", "") !== d) { set("coins", coins() + RATE.allowance); msg = `今天的零用錢 +${RATE.allowance} 🪙`; }
    set("allowanceDay", d);
    const v = get("visits", []); if (!v.includes(d)) { v.push(d); set("visits", v.slice(-400)); }
    return msg;
  }
  function streak(){ const v = new Set(get("visits", [])); let n = 0; const dt = new Date(); for (;;) { const k = dt.toLocaleDateString("sv-SE", { timeZone: "Asia/Taipei" }); if (v.has(k)) { n++; dt.setDate(dt.getDate() - 1); } else break; } return n; }


  // ---------- 帳號與雲端同步 ----------
  const FB = { apiKey: "AIzaSyCDb4MX7fuKmENSFJF46mqFF8ub4KHKQ9Y", authDomain: "susu-reward-shop.firebaseapp.com", projectId: "susu-reward-shop", storageBucket: "susu-reward-shop.firebasestorage.app", messagingSenderId: "209214547498", appId: "1:209214547498:web:bf44fde3936d64016a4553" };
  const COL = "artifacts/susu-reward-system/public/data";
  const STAMP = { rate: 500, week: 10 };      // 500 酥酥幣換 1 個章，每週最多 10 個
  const _setItem = Storage.prototype.setItem;
  const lsSet = (k, v) => { try { _setItem.call(localStorage, k, v); } catch(e){} };
  const lsDel = k => { try { localStorage.removeItem(k); } catch(e){} };
  function acct(){ return raw("susu-acct", null); }
  function isSync(k){ if (!k) return false; if (k.startsWith(P) || k === "susu-class") return true; const a = acct(); return !!(a && k === "dr-scores-" + a.code); }
  function lsKeys(){ const out = []; try { for (let i = 0; i < localStorage.length; i++) out.push(localStorage.key(i)); } catch(e){} return out; }
  function snapshot(){ const o = {}; lsKeys().filter(isSync).forEach(k => o[k] = localStorage.getItem(k)); return o; }
  function summary(){ const S = classData(), c = S.cnt || {}, s = stats(); return { coins: coins(), reads: s.reads.length, perfect: s.perfect.length, math: (c.prac || 0) + (c.daily || 0), cards: (S.cards || []).length, streak: streak(), last: today(), wu: wrongUnits() }; }
  function wrongUnits(){ const u = {}; (get("wrong", []) || []).filter(x => !x.done).forEach(x => { const k = String(x.u || "其他").replace(/^.*?・/, ""); u[k] = (u[k] || 0) + 1; }); return u; }

  let fbP = null, db = null;
  function js(src){ return new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = () => no(new Error("load " + src)); document.head.appendChild(s); }); }
  // 用和獎勵小舖相同的新版 Firebase；學生只需要匿名登入，不載入 Google 登入用的隱藏視窗（iPhone 會卡在那裡）
  let stage = "";
  function cloud(){
    if (!fbP) fbP = (async () => {
      const V = "https://www.gstatic.com/firebasejs/10.8.0/"; stage = "載入";
      const [A, U, F] = await Promise.all([import(V + "firebase-app.js"), import(V + "firebase-auth.js"), import(V + "firebase-firestore.js")]);
      const app = A.getApps().find(x => x.name === "susu") || A.initializeApp(FB, "susu");
      let au; try { au = U.initializeAuth(app, { persistence: [U.browserLocalPersistence, U.inMemoryPersistence] }); } catch(e) { au = U.getAuth(app); }
      stage = "登入";
      await au.authStateReady();
      if (!au.currentUser) await U.signInAnonymously(au);
      let fs; try { fs = F.initializeFirestore(app, { experimentalForceLongPolling: true }); } catch(e) { fs = F.getFirestore(app); } stage = "讀取";
      const getR = async (d, n = 0) => { try { return await F.getDoc(d); } catch(e) { if (n < 2 && e && e.code === "unavailable") { await new Promise(r => setTimeout(r, 1500)); return getR(d, n + 1); } throw e; } };
      const wrap = d => ({ get: async () => { const x = await getR(d); return { exists: x.exists(), data: () => x.data() }; }, set: (v, o) => F.setDoc(d, v, o || {}) });
      db = { doc: p => wrap(F.doc(fs, p)), collection: p => ({ add: v => F.addDoc(F.collection(fs, p), v) }) };
      return db;
    })().catch(e => { fbP = null; throw e; });
    return fbP;
  }
  const ref = code => db.doc(`${COL}/students/${code}`);

  let ready = false, dirty = false, pushT = 0, pushing = null;
  // 任何頁面改到要同步的紀錄，就排隊上傳（1.5 秒內的變動合併成一次）
  Storage.prototype.setItem = function(k, v){
    _setItem.call(this, k, v);
    if (this === localStorage && isSync(k) && acct()) { dirty = true; if (ready) { clearTimeout(pushT); pushT = setTimeout(push, 1500); } }
  };
  function applyRemote(d){
    const data = d.data || {};
    lsKeys().filter(isSync).forEach(k => { if (!(k in data)) lsDel(k); });
    for (const k in data) lsSet(k, data[k]);
    lsSet("susu-sync-at", String(d.updatedAt || 0));
  }
  function reloadOnce(v){ try { if (sessionStorage.getItem("susu-reload") === String(v)) return false; sessionStorage.setItem("susu-reload", String(v)); } catch(e){ return false; } location.reload(); return true; }
  function forget(){ lsDel("susu-acct"); lsDel("dr-user"); lsDel("susu-sync-at"); ready = false; }
  function push(){
    const a = acct(); if (!a || !ready) return Promise.resolve();
    if (pushing) return pushing.then(() => dirty ? push() : null);
    clearTimeout(pushT);
    pushing = (async () => {
      const r = ref(a.code), s = await r.get();
      if (!s.exists) { forget(); return; }
      const d = s.data(), mine = +localStorage.getItem("susu-sync-at") || 0; lastAsk = d.ask || [];
      if ((d.updatedAt || 0) > mine) { applyRemote(d); reloadOnce(d.updatedAt); return; }   // 別台裝置剛更新過，以雲端為準
      dirty = false;
      const at = Date.now();
      await r.set({ data: snapshot(), summary: summary(), updatedAt: at }, { merge: true });
      lsSet("susu-sync-at", String(at));
    })().catch(e => console.warn("susu sync", e)).finally(() => { pushing = null; if (dirty && ready) pushT = setTimeout(push, 1500); });
    return pushing;
  }
  // 點心會員：第一次登入起算天數，到期後變回一般訪客（這台裝置上的紀錄保留）
  const expired = d => d && d.type === "member" && d.exp && d.exp < Date.now();
  function endMember(){ lsDel("susu-acct"); lsDel("susu-sync-at"); ready = false; setTimeout(() => toast("點心會員已經到期囉，紀錄還留在這台裝置上。想繼續使用請問酥酥老師 🍰"), 1200); }
  function isMember(){ const a = acct(); return !!(a && a.type === "member"); }
  async function startSync(){
    const a = acct(); if (!a) return;
    try {
      await cloud();
      const s = await ref(a.code).get();
      if (!s.exists) { forget(); toast("這個帳號已經不能用了，請問酥酥老師"); return; }
      const d = s.data(), mine = +localStorage.getItem("susu-sync-at") || 0; lastAsk = d.ask || [];
      if (expired(d)) { endMember(); return; }
      if ((d.grade || null) !== (a.grade || null) || d.name !== a.name || (d.type || null) !== (a.type || null) || (d.exp || null) !== (a.exp || null)) lsSet("susu-acct", JSON.stringify({ code: a.code, name: d.name || a.name, grade: d.grade || null, type: d.type || null, exp: d.exp || null }));
      if ((d.updatedAt || 0) > mine) { applyRemote(d); if (reloadOnce(d.updatedAt)) return; }
      ready = true; if (dirty) push();
    } catch(e) { console.warn("susu sync", e); }
  }
  addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden" && dirty && ready) push(); });

  // 第一次在這台裝置登入：把這台原本的紀錄併進帳號（酥酥幣相加，其他取聯集或較大的）
  function mergeVal(c, l, k){
    if (c == null) return l; if (l == null) return c;
    if (Array.isArray(c) && Array.isArray(l)) { const seen = new Set(c.map(x => JSON.stringify(x))); return c.concat(l.filter(x => !seen.has(JSON.stringify(x)))); }
    if (typeof c === "object" && typeof l === "object" && !Array.isArray(c) && !Array.isArray(l)) { const o = { ...c }; for (const kk in l) o[kk] = mergeVal(c[kk], l[kk], kk); return o; }
    if (typeof c === "number" && typeof l === "number") return k === "mem" ? Math.min(c || l, l || c) : Math.max(c, l);
    const D = /^\d{4}-\d\d-\d\d$/; if (typeof c === "string" && typeof l === "string" && D.test(c) && D.test(l)) return c > l ? c : l;
    return c === "" ? l : c;
  }
  function mergeData(C, L){
    const M = { ...C };
    for (const k in L) {
      if (!(k in C)) { M[k] = L[k]; continue; }
      if (k === P + "coins") { M[k] = String((+C[k] || 0) + (+L[k] || 0)); continue; }
      try { M[k] = JSON.stringify(mergeVal(JSON.parse(C[k]), JSON.parse(L[k]), "")); } catch(e){}
    }
    return M;
  }
  async function hash(code, pin){ const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`susu:${code}:${pin}`)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join(""); }
  async function login(code, pin){
    code = String(code || "").trim().toLowerCase(); pin = String(pin || "").trim();
    if (!code || !pin) throw new Error("代號和密碼都要填喔");
    try { await cloud(); } catch(e) { throw new Error("連不上網路，請稍後再試"); }
    let s; try { s = await ref(code).get(); } catch(e) { throw new Error(e && e.code === "permission-denied" ? "老師的資料庫還沒開放登入，請告訴酥酥老師" : "連不上網路，請稍後再試"); }
    if (!s.exists || s.data().pinHash !== await hash(code, pin)) throw new Error("代號或密碼不對，再試一次");
    const d = s.data(), name = d.name || code, C = d.data || {}, used = localStorage.getItem("susu-acct-used") === "1";
    if (expired(d)) throw new Error("這個點心會員已經到期了，想繼續使用請問酥酥老師");
    const exp = d.type === "member" ? (d.exp || Date.now() + (d.days || 30) * 864e5) : null;
    const L = {}; lsKeys().forEach(k => { if (k.startsWith(P) || k === "susu-class") L[k] = localStorage.getItem(k); });
    const du = raw("dr-user", null); if (du && du.id) { const v = localStorage.getItem("dr-scores-" + du.id); if (v) L["dr-scores-" + code] = v; }
    const M = !Object.keys(C).length ? L : used ? C : mergeData(C, L);
    // 數學教室還沒填名字，就用老師幫你取的名字
    try { const S = JSON.parse(M["susu-class"] || "{}"); if (!S.name) S.name = name; if (/^g[2-6]$/.test(d.grade || "")) S.grade = d.grade; M["susu-class"] = JSON.stringify(S); } catch(e){}
    lsKeys().forEach(k => { if (k.startsWith(P) || k === "susu-class") lsDel(k); });
    lsSet("susu-acct", JSON.stringify({ code, name, grade: d.grade || null, type: d.type || null, exp })); lsSet("susu-acct-used", "1");
    lsSet("dr-user", JSON.stringify({ id: code, name }));
    for (const k in M) lsSet(k, M[k]);
    const at = Date.now();
    try { await ref(code).set({ data: snapshot(), summary: summary(), updatedAt: at, lastLogin: at, ...(exp && !d.exp ? { exp } : {}) }, { merge: true }); } catch(e) { throw new Error(e && e.code === "permission-denied" ? "老師的資料庫還沒開放存檔，請告訴酥酥老師" : "存檔失敗，請再試一次"); }
    lsSet("susu-sync-at", String(at));
    return name;
  }
  async function logout(){
    const a = acct(); if (!a) return;
    if (ready) { dirty = true; await push(); }
    lsKeys().forEach(k => { if (k.startsWith(P) || k === "susu-class" || k === "dr-scores-" + a.code) lsDel(k); });
    forget(); location.reload();
  }

  // ---------- 酥酥幣換章（章蓋在紙本集點卡上） ----------
  function weekKey(){ const d = new Date(today() + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() - (d.getUTCDay() + 6) % 7); return d.toISOString().slice(0, 10); }
  async function stampInfo(){
    const a = acct(); if (!a) return null; await cloud();
    const w = ((await ref(a.code).get()).data() || {}).stampWeek;
    const used = w && w.week === weekKey() ? w.n : 0; return { used, left: Math.max(0, STAMP.week - used) };
  }
  async function exchange(n){
    const a = acct(); if (!a) throw new Error("要先登入才能換章喔");
    if (a.type === "member") throw new Error("換章是家教學生專用的喔");
    n = Math.floor(n); if (!(n >= 1)) throw new Error("至少換 1 個章");
    await cloud(); const r = ref(a.code), d = (await r.get()).data() || {};
    const wk = weekKey(), used = d.stampWeek && d.stampWeek.week === wk ? d.stampWeek.n : 0;
    if (used + n > STAMP.week) throw new Error(used >= STAMP.week ? "這週已經換滿 10 個章了，下週一再來" : `這週只能再換 ${STAMP.week - used} 個章`);
    const cost = n * STAMP.rate; if (coins() < cost) throw new Error("酥酥幣不夠喔");
    await db.collection(`${COL}/stampRequests`).add({ code: a.code, name: a.name, n, coins: cost, at: Date.now(), done: false });
    await r.set({ stampWeek: { week: wk, n: used + n } }, { merge: true });
    spend(cost); toast(`已送出：${n} 個章，上課時請老師蓋在集點卡上 🍯`);
    const log = get("stampLog", []); log.push({ at: Date.now(), n }); set("stampLog", log.slice(-30));
    return { left: STAMP.week - used - n };
  }

  // ---------- 登入視窗 ----------
  function openLogin(){
    let ov = document.getElementById("susuLogin");
    if (!ov) {
      ov = document.createElement("div"); ov.id = "susuLogin";
      ov.innerHTML = `<form class="sl-card" novalidate><h3>🔑 學生登入</h3><p>輸入酥酥老師給你的代號和密碼，換手機也能接著玩，還可以用酥酥幣換章！</p><label>代號<input name="c" autocomplete="username" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="例如 s123"></label><label>密碼（4 位數）<input name="p" type="password" inputmode="numeric" maxlength="6" autocomplete="current-password"></label><p class="sl-msg" aria-live="polite"></p><div class="sl-btns"><button type="submit">登入</button><button type="button" class="sl-x">取消</button></div><small>沒有代號也可以玩，紀錄會存在這台裝置。</small></form>`;
      document.body.appendChild(ov);
      const f = ov.querySelector("form"), msg = ov.querySelector(".sl-msg"), btn = f.querySelector("button");
      ov.querySelector(".sl-x").onclick = () => ov.classList.remove("on");
      ov.addEventListener("click", e => { if (e.target === ov) ov.classList.remove("on"); });
      f.onsubmit = async e => {
        e.preventDefault(); msg.textContent = "登入中……"; btn.disabled = true;
        try { const nm = await login(f.elements.c.value, f.elements.p.value); msg.textContent = `歡迎 ${nm}！正在載入你的紀錄…`; try { sessionStorage.removeItem("susu-reload"); } catch(e){} setTimeout(() => location.reload(), 700); }
        catch(err){ msg.textContent = err.message || "登入失敗，再試一次"; btn.disabled = false; }
      };
    }
    ov.classList.add("on"); setTimeout(() => { const i = ov.querySelector("input"); if (i) i.focus(); }, 60);
  }

  // ---------- 以前讀過的報：補登酥酥幣（每個名字只補一次） ----------
  function backfill(){
    const u = raw("dr-user", null); if (!u || !u.id) return "";
    const done = get("backfill", {}); if (done[u.id]) return "";
    const recs = raw("dr-scores-" + u.id, []); const s = stats(); let n = 0, got = 0;
    (Array.isArray(recs) ? recs : []).forEach(r => {
      const id = r && r.article; if (!id) return;
      if (!s.reads.includes(id)) s.reads.push(id);
      if (r.total && r.right === r.total && !s.perfect.includes(id)) s.perfect.push(id);
      set("stats", s);
      if (earn(60, "", "read:" + id, { quiet: true })) { got += 60; n++; }
      if (r.total && r.right === r.total && earn(40, "", "perfect:" + id, { quiet: true })) got += 40;
    });
    done[u.id] = 1; set("backfill", done);
    return got ? `補登以前讀過的 ${n} 份報 +${got} 🪙` : "";
  }

  // ---------- 畫面：右下角的小錢包、跳出提示 ----------
  let toastEl = null, toastT = 0;
  function toast(t){
    if (!document.body) return;
    if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "susu-toast"; document.body.appendChild(toastEl); }
    toastEl.textContent = t; toastEl.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove("on"), 2600);
  }
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;" })[c]);
  function bump(){ const c = document.getElementById("susuChip"); if (!c) return; c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump"); }
  function mountChip(){
    if (document.getElementById("susuChip") || document.body.dataset.noSusuChip === "1") return;
    const a = document.createElement("a"); a.id = "susuChip"; a.href = root + "passport/"; a.setAttribute("aria-label", "酥酥護照");
    const ac = acct();
    a.innerHTML = `🪙 <b id="susuChipNum">${coins().toLocaleString()}</b><span>${ac ? esc(ac.name) + " 的護照" : "酥酥護照"}</span>`; (document.getElementById("chipSlot") || document.body).appendChild(a);
  }
  const css = `#susuChip{position:fixed;left:12px;bottom:16px;z-index:40;display:flex;align-items:center;gap:5px;text-decoration:none;background:#fff8e6;border:2px solid #e7c27d;border-radius:99px;padding:4px 12px 4px 10px;color:#5a4033;font-size:14px;box-shadow:2px 3px 0 #e7c27d;font-family:inherit}
#susuChip b{font-weight:400;color:#b8862a;font-size:17px}#susuChip span{font-size:12px;color:#8a7263;border-left:1.5px solid #ecd9b0;padding-left:6px}
#chipSlot #susuChip{position:static;box-shadow:1px 2px 0 #e7c27d}#chipSlot #susuChip span{display:none}
#susuNext{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:60;width:min(92vw,420px);box-sizing:border-box;text-align:center;text-decoration:none;background:#7f9c6c;color:#fff;border:3px solid #6f8a5c;border-radius:24px;padding:9px 16px 11px;font-size:20px;line-height:1.4;font-family:inherit;box-shadow:0 6px 18px rgba(0,0,0,.22)}#susuNext small{display:block;font-size:14px}
#susuChip.bump{animation:susubump .45s}@keyframes susubump{40%{transform:scale(1.15)}}
.susu-toast{position:fixed;left:50%;top:14px;z-index:9999;transform:translate(-50%,-90px);background:#fff8e6;border:2px solid #e7c27d;border-radius:99px;padding:6px 18px;font-size:16px;color:#5a4033;box-shadow:0 4px 14px rgba(0,0,0,.14);transition:transform .35s;max-width:92vw;text-align:center;font-family:inherit}
.susu-toast.on{transform:translate(-50%,0)}
#susuLogin{position:fixed;inset:0;z-index:10000;background:rgba(90,64,51,.4);display:none;align-items:center;justify-content:center;padding:16px;font-family:inherit}
#susuLogin.on{display:flex}
#susuLogin .sl-card{background:#fffdf8;border:2px solid #e6d5c2;border-radius:22px;padding:18px 20px;width:100%;max-width:340px;color:#5a4033;box-shadow:4px 5px 0 #f6ead9;font-family:inherit}
#susuLogin h3{margin:0 0 4px;font-weight:400;font-size:22px;color:#c9776d}
#susuLogin p{margin:0 0 10px;font-size:14px;color:#8a7263;line-height:1.6}
#susuLogin label{display:block;font-size:15px;margin-bottom:8px}
#susuLogin input{display:block;width:100%;box-sizing:border-box;margin-top:3px;font:inherit;font-size:20px;letter-spacing:.08em;padding:7px 12px;border:2px solid #e6d5c2;border-radius:14px;background:#fff;color:#5a4033}
#susuLogin input:focus{outline:none;border-color:#e9a29a}
#susuLogin .sl-msg{min-height:1.4em;color:#c9776d;margin:4px 0}
#susuLogin .sl-btns{display:flex;gap:8px}
#susuLogin button{flex:1;font:inherit;font-size:17px;border-radius:99px;padding:7px;border:2px solid #c9776d;background:#e9a29a;color:#fff;cursor:pointer}
#susuLogin button.sl-x{background:#fff;color:#8a7263;border-color:#e6d5c2}
#susuLogin button:disabled{opacity:.6}
#susuLogin small{display:block;text-align:center;margin-top:10px;font-size:12px;color:#8a7263}`;

  function boot(){
    const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    const msg = allowance(), back = backfill(); bookInit(); const fdm = fdSettle(); mountChip(); paint(); if (!window.HUB) awardExtra();
    if (msg) setTimeout(() => toast(msg), 400);
    if (back) setTimeout(() => toast(back), msg ? 3200 : 400);
    if (fdm) setTimeout(() => toast(fdm), (msg ? 2800 : 0) + (back ? 2800 : 0) + 400);
    startSync();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();

  window.SUSU = { kidPlan, flowSet, coins, earn, spend, paint, toast, task, claimAll, todayRec, read, stats, streak, EXTRA_CARDS, MATH_CARDS, ownCards, awardExtra, classData, get, set, RATE,
    acct, isMember, login, logout, act, actU, mockAdd, askList, askSend, ASK_MAX, openLogin, exchange, stampInfo, STAMP, sync: push, mathTask, mathStep, FOCUS, book, fdInfo, fdDeposit, fdSettle, FD, readStreak, ITEMS, items, itemN, addItem, useItem, gameEarn, gameLeft, GAME_CAP };
})();
