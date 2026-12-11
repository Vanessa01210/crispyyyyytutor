/* 酥酥幣：全網站共用的錢包、每日零用錢、今日任務、跨頁面的點心卡任務
   所有紀錄都只存在這台裝置的瀏覽器（localStorage） */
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
  function claimAll(){ const t = todayRec(); if (!(t.read && t.math && t.relax) || t.claimed) return false; t.claimed = 1; set("today", t); earn(RATE.allTasks, "今日任務全部完成！"); return true; }

  // ---------- 統計（給護照和點心卡用） ----------
  function stats(){ return get("stats", { reads: [], perfect: [] }); }
  function read(id, right, total){
    const s = stats(); let got = 0;
    if (!s.reads.includes(id)) { s.reads.push(id); set("stats", s); }
    if (earn(60, "讀完一份報！", "read:" + id, { quiet: true })) got += 60;
    if (total && right === total) { if (!s.perfect.includes(id)) { s.perfect.push(id); set("stats", s); } if (earn(40, "", "perfect:" + id, { quiet: true })) got += 40; }
    task("read");
    if (got) toast(`+${got} 🪙 ${got > 60 ? "讀完又全對，太厲害了！" : "讀完一份報！"}`);
    else toast("這一份之前已經領過酥酥幣囉，讀別期試試看 📰");
    return got;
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
    if (get("coins", null) == null) { set("coins", RATE.first); msg = `歡迎！先送你 ${RATE.first} 枚酥酥幣 🪙`; }
    else if (get("allowanceDay", "") !== d) { set("coins", coins() + RATE.allowance); msg = `今天的零用錢 +${RATE.allowance} 🪙`; }
    set("allowanceDay", d);
    const v = get("visits", []); if (!v.includes(d)) { v.push(d); set("visits", v.slice(-400)); }
    return msg;
  }
  function streak(){ const v = new Set(get("visits", [])); let n = 0; const dt = new Date(); for (;;) { const k = dt.toLocaleDateString("sv-SE", { timeZone: "Asia/Taipei" }); if (v.has(k)) { n++; dt.setDate(dt.getDate() - 1); } else break; } return n; }

  // ---------- 畫面：右下角的小錢包、跳出提示 ----------
  let toastEl = null, toastT = 0;
  function toast(t){
    if (!document.body) return;
    if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "susu-toast"; document.body.appendChild(toastEl); }
    toastEl.textContent = t; toastEl.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove("on"), 2600);
  }
  function bump(){ const c = document.getElementById("susuChip"); if (!c) return; c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump"); }
  function mountChip(){
    if (document.getElementById("susuChip") || document.body.dataset.noSusuChip === "1") return;
    const a = document.createElement("a"); a.id = "susuChip"; a.href = root + "passport/"; a.setAttribute("aria-label", "酥酥護照");
    a.innerHTML = `🪙 <b id="susuChipNum">${coins().toLocaleString()}</b><span>酥酥護照</span>`; document.body.appendChild(a);
  }
  const css = `#susuChip{position:fixed;left:12px;bottom:16px;z-index:40;display:flex;align-items:center;gap:5px;text-decoration:none;background:#fff8e6;border:2px solid #e7c27d;border-radius:99px;padding:4px 12px 4px 10px;color:#5a4033;font-size:14px;box-shadow:2px 3px 0 #e7c27d;font-family:inherit}
#susuChip b{font-weight:400;color:#b8862a;font-size:17px}#susuChip span{font-size:12px;color:#8a7263;border-left:1.5px solid #ecd9b0;padding-left:6px}
#susuChip.bump{animation:susubump .45s}@keyframes susubump{40%{transform:scale(1.15)}}
.susu-toast{position:fixed;left:50%;top:14px;z-index:9999;transform:translate(-50%,-90px);background:#fff8e6;border:2px solid #e7c27d;border-radius:99px;padding:6px 18px;font-size:16px;color:#5a4033;box-shadow:0 4px 14px rgba(0,0,0,.14);transition:transform .35s;max-width:92vw;text-align:center;font-family:inherit}
.susu-toast.on{transform:translate(-50%,0)}`;

  function boot(){
    const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    const msg = allowance(); mountChip(); paint(); if (!window.HUB) awardExtra();
    if (msg) setTimeout(() => toast(msg), 400);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();

  window.SUSU = { coins, earn, spend, paint, toast, task, claimAll, todayRec, read, stats, streak, EXTRA_CARDS, MATH_CARDS, ownCards, awardExtra, classData, get, set, RATE };
})();
