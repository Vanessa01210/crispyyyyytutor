"""把數學名詞加上白話小註解（每一堂課／每一段文字只註解第一次出現）。"""
import re, sys
G=[('被除數','÷ 前面的數'),('(?<!被)除數','÷ 後面的數'),('基準量','拿來當作「1」比較的那一個'),('最簡分數','分子分母不能再一起約小的分數'),('最簡整數比','不能再一起約小的比'),
   ('最大公因數','兩個數都能整除的數裡面，最大的那一個'),('(?<!大)公因數','兩個數都能整除的數'),('最小公倍數','兩個數的倍數裡，第一個一起碰到的'),('(?<!小)公倍數','兩個數都有的倍數'),
   ('十分位','小數點後第 1 位'),('百分位','小數點後第 2 位'),('扇形','像一片披薩的形狀'),('圓周率','大約是 3.14'),('底面積','最底下那一面的大小'),
   ('比值','前面的數 ÷ 後面的數'),('前項和後項','比號前面和後面的數'),('假分數','分子比分母大或一樣大的分數'),('垂直','交叉成直角'),('間隔數','兩棵樹中間的空隙有幾個'),('試商','先猜猜看商是多少')]
def gloss(text, seen):
    for pat, g in G:
        key=pat
        if key in seen: continue
        m=re.search(pat+r'(?!（)', text)
        if m and g not in text:
            text=text[:m.end()]+f'（{g}）'+text[m.end():]; seen.add(key)
    return text
n=0
for fn in sys.argv[1:]:
    s=open(fn,encoding='utf-8').read()
    if fn.startswith('lessons'):
        parts=re.split(r"(add\(\{id:'|\{id:')",s); out=[]
        for p in parts:
            seen=set()
            def rep(m):
                global n; t=gloss(m.group(1),seen); n+=t!=m.group(1); return "say:'"+t+"'"
            out.append(re.sub(r"say:'([^']*)'",rep,p))
        s2=''.join(out)
    else:
        def rep2(m):
            global n; t=gloss(m.group(0),set()); n+=t!=m.group(0); return t
        s2=re.sub(r"steps:\[[^\]]*\]",rep2,s)
    open(fn,'w',encoding='utf-8').write(s2)
print('changed',n)
