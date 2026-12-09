"""依《重編國語辭典修訂本》檢查讀報文章的注音（破音字標記 ^n）。

用法：
  git clone --depth 1 https://github.com/g0v/moedict-data.git /tmp/moedict-data
  python3 tools/check_zhuyin.py /tmp/moedict-data            # 只檢查最新一期
  python3 tools/check_zhuyin.py /tmp/moedict-data --all      # 檢查全部
  python3 tools/check_zhuyin.py /tmp/moedict-data --fix      # 依辭典詞條自動改標記（只改最新一期；加 --all 改全部）

原理：
- 直接讀 tools/zhuyin-src.ttf 的 cmap 與 cmap format 14（變體選擇符），把每個字實際會顯示的注音解出來。
  ^n 代表 U+E01E0+n；不加標記就是字型預設讀音。
- 用 g0v/moedict-data 的 dict-revised.json（教育部《重編國語辭典修訂本》）切詞，
  被詞條涵蓋的破音字，以詞條注音為準；比對不同就列出（--fix 時直接改）。
- 沒被任何多字詞涵蓋的破音字（如單用的「為、得、地、長、還、和、了、著」）列在「單字待人工確認」，請逐一判斷。
- 老師指定（2026-12-09）的例外，優先於辭典：
  1. 「一」「不」要標變調（像國小課本）：一在四聲（含原調四聲的輕聲字，如「一個」ㄧˊ ˙ㄍㄜ）前讀ㄧˊ，
     在一二三聲前讀ㄧˋ；單用、詞尾、序數（第一、一月、一年級、一號、一樓）、數字連讀（一二三）讀ㄧ；
     「想一想」這類 V一V 的一讀輕聲。不在四聲前讀ㄅㄨˊ，其他讀ㄅㄨˋ；「要不要」這類 V不V 的不讀輕聲。
  2. 「姊」讀ㄐㄧㄝˇ（姊姊 ㄐㄧㄝˇ ˙ㄐㄧㄝ）；「場」讀ㄔㄤˇ（現場、市場、操場……）；「厚實」ㄏㄡˋ ㄕˊ。
注意：辭典切詞偶爾會切錯（例如「全世界都會」被當成「都會」），--fix 後請看輸出逐條確認；
REJECT 是已知會切錯的詞，可再增補。
"""
import json, re, sys, os, lzma, pickle, collections
from fontTools.ttLib import TTFont

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.dirname(HERE)
SYM = 'ㄅㄆㄇㄈㄉㄊㄋㄌㄍㄎㄏㄐㄑㄒㄓㄔㄕㄖㄗㄘㄙㄚㄛㄜㄝㄞㄟㄠㄡㄢㄣㄤㄥㄦㄧㄨㄩ'
TONE = {144: 'ˊ', 145: 'ˇ', 146: 'ˋ', 147: '˙'}
CTX_REJECT = [('地上', '濕地上')]  # (詞, 出現這段上下文時不當成這個詞)
REJECT = set('的是 中的 都會 比比 著用 中看 上當 平地 的信 就和 多得 中將 年成 子都 上都 地藏 話把 著想 著書 能為 算得 一聽 穿著 淺淺 暖暖 棄養 沒了 可不是 種花 它們 壞東西 得到 在場 起開'.split())


def norm(s):
    s = s.strip()
    return s[1:] + '˙' if s.startswith('˙') else s


class Font:
    def __init__(s):
        f = TTFont(os.path.join(HERE, 'zhuyin-src.ttf'))
        s.g = f['glyf']; s.cm = f.getBestCmap(); s.vs = {}
        for t in f['cmap'].tables:
            if t.format == 14:
                for v, l in t.uvsDict.items():
                    for u, gn in l:
                        s.vs.setdefault(chr(u), {})[v - 0xE01E0] = gn

    def dec(s, gn):
        gl = s.g[gn]
        if not gl.isComposite():
            return ''
        for c in gl.components:
            cg = s.g[c.glyphName]
            if cg.isComposite():
                out = t = ''
                for cc in cg.components:
                    i = int(cc.glyphName[5:])
                    if 107 <= i <= 143: out += SYM[i - 107]
                    elif i in TONE: t = TONE[i]
                return out + t
        return ''

    def read(s, ch, n=None):
        gn = s.cm.get(ord(ch)) if n is None else s.vs.get(ch, {}).get(n)
        return s.dec(gn) if gn else None

    def variants(s, ch):
        return {n: s.dec(g) for n, g in s.vs.get(ch, {}).items() if n > 0}

    def marker(s, ch, target):
        if s.read(ch) == target: return None
        for k, v in sorted(s.variants(ch).items()):
            if v == target: return k
        return 'MISSING'


def load_moe(path):
    cache = os.path.join(path, '_words.pkl')
    if os.path.exists(cache):
        return pickle.load(open(cache, 'rb'))
    src = os.path.join(path, 'dict-revised.json')
    d = json.load(open(src)) if os.path.exists(src) else json.load(lzma.open(src + '.xz'))
    W = {}
    for e in d:
        t = e['title']
        if not re.fullmatch(r'[一-鿿]+', t): continue
        for h in e['heteronyms']:
            b = h.get('bopomofo')
            if not b: continue
            for alt in re.sub(r'（[^）]*）', '|', b).split('|'):
                sy = [norm(x) for x in alt.split()]
                if sy and len(sy) == len(t): W.setdefault(t, []).append(tuple(sy))
    pickle.dump(W, open(cache, 'wb'))
    return W


HZ = re.compile(r'[\u4e00-\u9fff]')
NUMS = set('一二三四五六七八九十零〇')
KEEP_PREV = set('第統唯萬之逐專單純劃合歸')


def teacher_overrides(W):
    for w in list(W):
        if '場' in w or '姊' in w:
            new = []
            for sy in W[w]:
                sy = list(sy)
                for k, ch in enumerate(w):
                    if ch == '場' and sy[k] == 'ㄔㄤˊ': sy[k] = 'ㄔㄤˇ'
                    if ch == '姊': sy[k] = 'ㄐㄧㄝ˙' if sy[k].endswith('˙') else 'ㄐㄧㄝˇ'
                new.append(tuple(sy))
            W[w] = new
    W['厚實'] = [('ㄏㄡˋ', 'ㄕˊ')]


def sandhi(F, cs, txt, log):
    """一、不 變調（cs 為 [字, 標記] 清單，直接修改）。"""
    def tone(r):
        return None if not r else {'ˊ': 2, 'ˇ': 3, 'ˋ': 4, '˙': 0}.get(r[-1], 1)
    def base(c, m):
        t = tone(F.read(c, m))
        if t == 0: t = tone(F.read(c))
        return None if t == 0 else t
    for i, t in enumerate(cs):
        c, m = t
        if c not in '一不': continue
        prev = txt[i - 1] if i else ''; nxt = txt[i + 1] if i + 1 < len(txt) else ''
        if c == '一':
            if (not HZ.match(nxt or 'x')) or nxt in NUMS or prev in KEEP_PREV or prev in NUMS \
                    or txt[i + 1:i + 3] == '年級' or nxt in '月號樓':
                new = None
            elif prev and prev == nxt and HZ.match(prev) and (i < 2 or txt[i - 2] != '一'):
                new = 3
            else:
                bt = base(*cs[i + 1]); new = None if bt is None else (1 if bt == 4 else 2)
        else:
            if F.read(c, m) == 'ㄅㄨ˙': continue
            if not HZ.match(nxt or 'x'): new = None
            elif prev and prev == nxt: new = 4
            else: new = 1 if base(*cs[i + 1]) == 4 else None
        if new != m:
            log.append((c, F.read(c, m), F.read(c, new), txt[max(0, i - 4):i + 5])); t[1] = new


def main():
    moe_path = sys.argv[1]; ALL = '--all' in sys.argv; FIX = '--fix' in sys.argv
    F = Font(); W = load_moe(moe_path)
    for w in REJECT: W.pop(w, None)
    teacher_overrides(W)
    sandhi_log = []
    H = os.path.join(SITE, 'index.html')
    h = open(H, encoding='utf-8').read()
    i0 = h.index('const ARTICLES=['); i1 = h.index('const ART=')
    seg = h[i0:i1]
    # 只處理第一篇（最新）或全部；以 zh/zhj 區塊為範圍，跳過 en 與注音欄
    first_end = seg.index('\n},\n{') if not ALL else len(seg)
    regions = [(m.start(), m.group(1)) for m in re.finditer(r'\n (zh|zhj|en):\{', seg)]
    def lang_at(p):
        L = None
        for st, l in regions:
            if st <= p: L = l
            else: break
        return L
    chg = collections.defaultdict(list); single = collections.defaultdict(list); missing = []

    def process(raw):
        toks = []; i = 0
        while i < len(raw):
            c = raw[i]
            if c in '{}': toks.append(c); i += 1; continue
            if i + 2 < len(raw) and raw[i + 1] == '^' and raw[i + 2].isdigit():
                toks.append([c, int(raw[i + 2])]); i += 3
            else:
                toks.append([c, None]); i += 1
        cs = [t for t in toks if isinstance(t, list)]; n = len(cs)
        txt = ''.join(c for c, _ in cs)
        INF = (10 ** 9, 0); best = [INF] * (n + 1); back = [None] * (n + 1); best[0] = (0, 0)
        for i in range(n):
            if best[i] == INF: continue
            for L in range(1, 9):
                j = i + L
                if j > n: break
                w = txt[i:j]
                if L > 1 and w not in W: continue
                if L > 1 and any(w == a and b in txt[max(0, i - 4):j + 4] for a, b in CTX_REJECT): continue
                ch = 0; tup = None
                if L > 1:
                    bt = None
                    for sy in W[w]:
                        mm = sum(1 for k in range(L) if F.variants(cs[i + k][0]) and F.read(*cs[i + k]) != sy[k])
                        if bt is None or mm < bt[0]: bt = (mm, sy)
                    ch, tup = bt
                cost = (best[i][0] + 1, best[i][1] + ch)
                if cost < best[j]: best[j] = cost; back[j] = (i, w, tup)
        res = [None] * n; j = n
        while j > 0:
            i, w, tup = back[j]
            for k in range(len(w)): res[i + k] = (w, tup[k] if tup else None)
            j = i
        for idx, t in enumerate(cs):
            c, m = t
            if not F.variants(c) or c in '一不': continue
            w, exp = res[idx]; ctx = txt[max(0, idx - 4):idx + 5]; r = F.read(c, m)
            if exp is None:
                single[(c, r)].append(ctx); continue
            if r == exp: continue
            nm = F.marker(c, exp)
            if nm == 'MISSING': missing.append((w, c, exp, ctx)); continue
            chg[(w, c, r, exp)].append(ctx)
            if FIX: t[1] = nm
        if FIX: sandhi(F, cs, txt, sandhi_log)
        else:
            tmp = [list(x) for x in cs]; before = len(sandhi_log); sandhi(F, tmp, txt, sandhi_log)
        return ''.join(t if isinstance(t, str) else t[0] + (f'^{t[1]}' if t[1] is not None else '') for t in toks)

    def repl(m):
        if m.start() > first_end or lang_at(m.start()) not in ('zh', 'zhj'): return m.group(0)
        s = m.group(1)
        if re.fullmatch(r'[ㄅ-ㄩˊˇˋ˙ ]+', s): return m.group(0)
        return '"' + process(s) + '"'
    new = re.sub(r'"((?:[^"\\]|\\.)*)"', repl, seg)
    print('== 與辭典詞條不同（%s）==' % ('已自動修改' if FIX else '未修改'))
    for (w, c, r, e), v in sorted(chg.items(), key=lambda x: -len(x[1])):
        print(f'{len(v):3d}  {w}：{c} {r} → {e}　例：{v[0]}')
    for x in missing: print('字型沒有這個讀音：', x)
    print('\n== 一、不 變調（%s）==' % ('已自動修改' if FIX else '需要修改'))
    for x in sandhi_log: print(f'{x[0]} {x[1]} → {x[2]}　例：{x[3]}')
    print('\n== 單字待人工確認（字 目前讀音：例句）==')
    for (c, r), v in sorted(single.items()):
        print(f'{c} {r}：' + ' / '.join(sorted(set(v))[:12]))
    if FIX:
        open(H, 'w', encoding='utf-8').write(h[:i0] + new + h[i1:])
        print('\n已寫回 index.html，記得執行 python3 tools/build_zhuyin.py')


if __name__ == '__main__':
    main()
