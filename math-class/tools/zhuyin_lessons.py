"""二年級動畫課的注音：依《重編國語辭典修訂本》標破音字（^n），並產生 math-class/zhuyin.woff。
用法：python3 tools/zhuyin_lessons.py /tmp/moedict-data [--fix]
只處理 lessons10～12.js 的 say:'…' 說明文字。"""
import os, re, sys, collections, subprocess
HERE = os.path.dirname(os.path.abspath(__file__)); MC = os.path.dirname(HERE)
DT = os.path.join(os.path.dirname(MC), 'daily-reading', 'tools'); sys.path.insert(0, DT)
import check_zhuyin as cz
FILES = ['lessons10.js', 'lessons11.js', 'lessons12.js']
F = cz.Font(); W = cz.load_moe(sys.argv[1]); FIX = '--fix' in sys.argv
for w in cz.REJECT: W.pop(w, None)
cz.teacher_overrides(W)
chg = collections.defaultdict(list); single = collections.defaultdict(list); slog = []; allc = set()

def process(raw):
    toks = []; i = 0
    while i < len(raw):
        c = raw[i]
        if i + 2 < len(raw) and raw[i + 1] == '^' and raw[i + 2].isdigit(): toks.append([c, int(raw[i + 2])]); i += 3
        else: toks.append([c, None]); i += 1
    cs = toks; n = len(cs); txt = ''.join(c for c, _ in cs); allc.update(txt)
    INF = (10 ** 9, 0); best = [INF] * (n + 1); back = [None] * (n + 1); best[0] = (0, 0)
    for i in range(n):
        if best[i] == INF: continue
        for L in range(1, 9):
            j = i + L
            if j > n: break
            w = txt[i:j]
            if L > 1 and w not in W: continue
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
        if exp is None: single[(c, r)].append(ctx); continue
        if r == exp: continue
        nm = F.marker(c, exp)
        if nm == 'MISSING': continue
        chg[(w, c, r, exp)].append(ctx)
        if FIX: t[1] = nm
    if FIX: cz.sandhi(F, cs, txt, slog)
    else: cz.sandhi(F, [list(x) for x in cs], txt, slog)
    return ''.join(c + (f'^{m}' if m is not None else '') for c, m in cs)

for fn in FILES:
    p = os.path.join(MC, fn); s = open(p, encoding='utf-8').read()
    s2 = re.sub(r"say:'([^']*)'", lambda m: "say:'" + process(m.group(1)) + "'", s)
    if FIX: open(p, 'w', encoding='utf-8').write(s2)
print('== 與辭典不同 ==')
for (w, c, r, e), v in sorted(chg.items(), key=lambda x: -len(x[1])): print(f'{len(v):3d} {w}：{c} {r}→{e}　{v[0]}')
print('== 一、不變調 ==', len(slog))
for x in slog[:60]: print(x)
print('== 單字待確認 ==')
for (c, r), v in sorted(single.items()): print(f'{c} {r}：' + ' / '.join(sorted(set(v))[:8]))
chars = {c for c in allc if re.match(r'[　-〿一-鿿＀-￯]', c)} | set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz .,:;!?()-%—…‧·・／～")
txt = os.path.join(HERE, '_c.txt'); open(txt, 'w', encoding='utf-8').write(''.join(sorted(chars)))
subprocess.run(['pyftsubset', os.path.join(DT, 'zhuyin-src.ttf'), f'--text-file={txt}', '--unicodes=U+E01E0-E01EF', '--layout-features=*', '--no-hinting', '--flavor=woff', f'--output-file={os.path.join(MC, "zhuyin.woff")}'], check=True)
os.remove(txt); print('zhuyin.woff', os.path.getsize(os.path.join(MC, 'zhuyin.woff')) // 1024, 'KB')
