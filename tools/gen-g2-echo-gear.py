"""2탄 메아리 던전 보상 그림 → assets/g2-echo-gear-v1.png (4×5, 칸 160px, 투명 바탕)
   칸 0~7  「가라앉은 이름」 동료 장비: 몸빛 구슬 · 장부 · 물살 활 · 망치 · 렌즈 날 · 가벼운 옷 · 무거운 옷 · 정표
   칸 8~15 전설 「바닥의 빛」 같은 순서
   칸 16 바닥의 메아리 조각(재료) · 칸 17 처음 부른 소리(보스 증표)
   python3 tools/gen-g2-echo-gear.py  (Pillow만 씀 · 4배로 그린 뒤 줄여 부드럽게)"""
import math, os
from PIL import Image, ImageDraw, ImageFilter

K = 4
C = 160 * K
COLS, ROWS = 4, 5
OUT = os.path.join(os.path.dirname(__file__), '..', 'assets', 'g2-echo-gear-v1.png')

def rgb(h, a=255):
    h = h.lstrip('#'); return tuple(int(h[i:i+2], 16) for i in (0, 2, 4)) + (a,)

# 가라앉은 이름: 물에 잠긴 돌빛(남회색) + 옅은 소리빛(하늘)
SUNK = dict(dark='#1c2238', mid='#4a5a82', lite='#a8c0e8', glow='#d8f0ff', line='#0c1020')
# 바닥의 빛: 바닥 검정 + 스며든 새벽빛(금)
DEEP = dict(dark='#1a1206', mid='#6a4a1a', lite='#f0c060', glow='#fff4c8', line='#0a0602')

def rings(d, cx, cy, r0, n, col, w):
    for i in range(n):
        r = r0 + i * 9 * K
        a = max(40, 200 - i * 55)
        d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=col[:3] + (a,), width=w)

def glow_layer(size, cx, cy, r, col):
    g = Image.new('RGBA', size, (0, 0, 0, 0)); d = ImageDraw.Draw(g)
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=col[:3] + (120,))
    return g.filter(ImageFilter.GaussianBlur(r // 2))

def item(kind, P, legend):
    im = Image.new('RGBA', (C, C), (0, 0, 0, 0))
    cx = cy = C // 2
    im.alpha_composite(glow_layer(im.size, cx, cy, C // 3, rgb(P['glow'])))
    d = ImageDraw.Draw(im)
    L, M, D, G, O = rgb(P['lite']), rgb(P['mid']), rgb(P['dark']), rgb(P['glow']), rgb(P['line'])
    w = 5 * K
    if kind == 'orb':
        d.rectangle([cx - 18*K, cy + 30*K, cx + 18*K, cy + 50*K], fill=D, outline=O, width=w)
        d.ellipse([cx - 34*K, cy - 40*K, cx + 34*K, cy + 28*K], fill=M, outline=O, width=w)
        d.ellipse([cx - 22*K, cy - 30*K, cx + 6*K, cy - 4*K], fill=L)
        rings(d, cx, cy - 6*K, 40*K, 2, G, 3*K)
    elif kind == 'ledger':
        d.rectangle([cx - 36*K, cy - 46*K, cx + 36*K, cy + 46*K], fill=D, outline=O, width=w)
        d.rectangle([cx - 26*K, cy - 38*K, cx + 30*K, cy + 38*K], fill=L)
        for i in range(5):
            y = cy - 26*K + i * 13*K
            d.line([cx - 18*K, y, cx + 22*K - (i % 2) * 14*K, y], fill=M, width=3*K)
        d.arc([cx - 10*K, cy + 6*K, cx + 30*K, cy + 46*K], 200, 340, fill=G, width=3*K)
    elif kind == 'tidebow':
        pts = [(cx - 10*K + int(math.sin(t / 20 * math.pi) * 34*K), cy - 52*K + t * 5.2*K) for t in range(21)]
        d.line(pts, fill=M, width=9*K); d.line(pts, fill=L, width=4*K)
        d.line([pts[0], pts[-1]], fill=G, width=2*K)
        d.polygon([(cx + 40*K, cy), (cx + 22*K, cy - 8*K), (cx + 22*K, cy + 8*K)], fill=G, outline=O)
        d.line([cx - 20*K, cy, cx + 24*K, cy], fill=L, width=3*K)
    elif kind == 'hammer':
        d.rectangle([cx - 6*K, cy - 14*K, cx + 6*K, cy + 52*K], fill=D, outline=O, width=3*K)
        d.rounded_rectangle([cx - 42*K, cy - 46*K, cx + 42*K, cy - 10*K], 8*K, fill=M, outline=O, width=w)
        d.rectangle([cx - 34*K, cy - 40*K, cx + 34*K, cy - 34*K], fill=L)
        rings(d, cx + 44*K, cy - 28*K, 8*K, 2, G, 3*K)
    elif kind == 'lensblade':
        d.polygon([(cx, cy - 56*K), (cx + 12*K, cy + 10*K), (cx, cy + 18*K), (cx - 12*K, cy + 10*K)], fill=L, outline=O)
        d.line([cx, cy - 50*K, cx, cy + 12*K], fill=G, width=3*K)
        d.rectangle([cx - 24*K, cy + 18*K, cx + 24*K, cy + 26*K], fill=M, outline=O, width=3*K)
        d.rectangle([cx - 5*K, cy + 26*K, cx + 5*K, cy + 52*K], fill=D, outline=O, width=3*K)
        d.ellipse([cx - 9*K, cy - 18*K, cx + 9*K, cy], outline=G, width=3*K)
    elif kind in ('lcoat', 'hcoat'):
        wide = 8*K if kind == 'hcoat' else 0
        body = [(cx - 30*K - wide, cy - 40*K), (cx - 10*K, cy - 48*K), (cx + 10*K, cy - 48*K), (cx + 30*K + wide, cy - 40*K),
                (cx + 44*K + wide, cy + 4*K), (cx + 30*K + wide, cy + 10*K), (cx + 28*K + wide, cy + 50*K),
                (cx - 28*K - wide, cy + 50*K), (cx - 30*K - wide, cy + 10*K), (cx - 44*K - wide, cy + 4*K)]
        d.polygon(body, fill=M, outline=O)
        d.line([cx, cy - 46*K, cx, cy + 48*K], fill=D, width=4*K)
        for i in range(3):
            y = cy - 10*K + i * 18*K
            d.arc([cx - 30*K - wide, y - 6*K, cx + 30*K + wide, y + 10*K], 10, 170, fill=L, width=3*K)
        d.ellipse([cx - 5*K, cy - 40*K, cx + 5*K, cy - 30*K], fill=G)
    elif kind == 'kp':
        d.line([cx, cy - 52*K, cx, cy - 22*K], fill=M, width=4*K)
        d.ellipse([cx - 30*K, cy - 26*K, cx + 30*K, cy + 34*K], fill=M, outline=O, width=w)
        d.ellipse([cx - 18*K, cy - 14*K, cx + 18*K, cy + 22*K], fill=L)
        rings(d, cx, cy + 4*K, 36*K, 2, G, 3*K)
    elif kind == 'shard':
        d.polygon([(cx - 8*K, cy - 50*K), (cx + 30*K, cy - 14*K), (cx + 14*K, cy + 44*K), (cx - 30*K, cy + 26*K), (cx - 34*K, cy - 18*K)], fill=M, outline=O)
        d.polygon([(cx - 8*K, cy - 40*K), (cx + 18*K, cy - 12*K), (cx - 4*K, cy + 10*K), (cx - 24*K, cy - 14*K)], fill=L)
        rings(d, cx, cy, 44*K, 2, G, 3*K)
    elif kind == 'token':
        rings(d, cx, cy, 14*K, 5, G, 4*K)
        d.ellipse([cx - 14*K, cy - 14*K, cx + 14*K, cy + 14*K], fill=L, outline=O, width=3*K)
        d.ellipse([cx - 5*K, cy - 5*K, cx + 5*K, cy + 5*K], fill=D)
    if legend and kind not in ('shard', 'token'):
        # 전설: 바닥으로 스며드는 금빛 점과 테
        for i in range(7):
            a = i / 7 * math.tau
            x, y = cx + math.cos(a) * 58*K, cy + math.sin(a) * 58*K
            d.ellipse([x - 3*K, y - 3*K, x + 3*K, y + 3*K], fill=G)
    return im.resize((C // K, C // K), Image.LANCZOS)

KINDS = ['orb', 'ledger', 'tidebow', 'hammer', 'lensblade', 'lcoat', 'hcoat', 'kp']
sheet = Image.new('RGBA', (COLS * C // K, ROWS * C // K), (0, 0, 0, 0))
cells = [item(k, SUNK, False) for k in KINDS] + [item(k, DEEP, True) for k in KINDS] + [item('shard', SUNK, False), item('token', DEEP, False)]
for n, c in enumerate(cells):
    sheet.paste(c, (n % COLS * C // K, n // COLS * C // K), c)
sheet.save(OUT)
print('saved', OUT, sheet.size)
