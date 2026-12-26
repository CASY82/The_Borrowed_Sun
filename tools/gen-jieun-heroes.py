"""3탄 플레이어 세 직업(전사·궁수·마법사) 동작 시트와 칼·활 그림을 만든다.
새벽 시트(jieun/art/people.webp 첫 칸, extras.webp 7~18번째 칸)의 몸짓을 바탕으로
머리·옷·목도리 색을 바꾸고 모자·어깨받이·화살통을 그려 넣는다.
쓰는 법: python3 tools/gen-jieun-heroes.py   (Pillow, numpy 필요)
결과: jieun/art/hero.webp (한 줄 = 직업 하나, 96칸 13개), jieun/art/blades.webp (64칸, 여섯 개씩)
칸 순서와 손 자리는 src3/j1_art.js 의 HAND 와 짝이 맞아야 한다."""
import colorsys, math, pathlib
import numpy as np
from PIL import Image, ImageDraw

ART = pathlib.Path(__file__).resolve().parent.parent / 'jieun' / 'art'
T = 96
people = Image.open(ART / 'people.webp').convert('RGBA')
extras = Image.open(ART / 'extras.webp').convert('RGBA')
FRAMES = [people.crop((0, 0, T, T))] + [extras.crop((i % 6 * T, i // 6 * T, i % 6 * T + T, i // 6 * T + T)) for i in range(6, 18)]
# 0 서기 · 1~4 걷기 · 5 뛰기 · 6 웅크리기 · 7 (안 씀) · 8 내려치기 · 9 팔 들기 · 10 (안 씀) · 11 맞음 · 12 앉기
KEEP = [0, 1, 2, 3, 4, 5, 6, 8, 9, 11, 12]


def poly_mask(pts):
    m = Image.new('L', (T, T), 0)
    ImageDraw.Draw(m).polygon(pts, fill=255)
    return np.array(m) > 0


def clean(i, a):
    """원래 그림에 박혀 있는 망치·불빛을 지운다. 무기는 게임이 들려 준다."""
    y, x = np.mgrid[0:T, 0:T]
    r, g = a[..., 0].astype(int), a[..., 1].astype(int)
    if i == 8:
        a[((x >= 62) & (y >= 50)) | ((x >= 57) & (y >= 68)) | ((x >= 57) & (r > 225) & (g > 170))] = 0
    if i == 9:
        arm = poly_mask([(47, 45), (53, 35), (56, 28), (61, 25), (69, 27), (71, 34), (66, 40), (59, 46), (53, 53), (47, 56)])
        a[(x >= 51) & (y <= 62) & ~arm] = 0
        a[(x >= 50) & (y <= 62) & (r > 228) & (g > 188)] = 0
        a[(x >= 58) & (y <= 62) & (r > 205) & (g > 120) & (r - a[..., 2].astype(int) > 95)] = 0
        # 불빛 테두리가 얼굴 앞에 남긴 밝은 점
        a[(x >= 48) & (y <= 24) & ~arm] = 0
    if i == 11:
        a[(x >= 62) & (y >= 46) & (y <= 69)] = 0
    return a


def lum(a):
    return (a[..., 0] * .3 + a[..., 1] * .59 + a[..., 2] * .11) / 255


def ramp(v, cols):
    """밝기 0~1을 어두운 색 → 밝은 색 차례로 옮긴다"""
    c = np.array([[int(h[i:i + 2], 16) for i in (1, 3, 5)] for h in cols], float)
    p = np.clip(v, 0, 1) * (len(cols) - 1)
    k = np.minimum(p.astype(int), len(cols) - 2)
    f = (p - k)[..., None]
    return c[k] * (1 - f) + c[k + 1] * f


CLASSES = {
    'war': dict(hair=['#1c0f10', '#4a201a', '#8a3d26', '#c0683a', '#e8a066'], coat=['#1d1014', '#54181c', '#94302a', '#c8553c', '#eec49a'], scarf=['#1c1a22', '#4a4c58', '#8a909c', '#c6ccd4', '#f2f4f6']),
    'arc': dict(hair=['#1c120c', '#4a2f1a', '#80552c', '#b8864a', '#e6c086'], coat=['#0f1a12', '#23422a', '#437242', '#76a258', '#dfe0a6'], scarf=['#241808', '#6a4312', '#b07a1e', '#dcab3c', '#f8dc86']),
    'mag': dict(hair=['#100f1c', '#26233e', '#443f6a', '#6f6a9c', '#aaa8d0'], coat=['#140f24', '#33245c', '#5a3f94', '#8a68c4', '#e6d2f2'], scarf=['#2a1408', '#7a4a14', '#c48a28', '#ecc054', '#fff0a8']),
}


def parts(a, i):
    r, g, b = (a[..., i].astype(int) for i in range(3))
    mx, mn = a[..., :3].max(2).astype(int), a[..., :3].min(2).astype(int)
    on = a[..., 3] > 0
    y, x = np.mgrid[0:T, 0:T]
    sat = (mx - mn) / np.maximum(mx, 1)
    scarf = on & (r > 90) & (r - b > 70) & (r > g * 1.55) & (sat > .6)
    if i == 9:
        scarf &= x < 50
    ys = np.nonzero(scarf & (x > 20))[0]
    neck = int(np.percentile(ys, 12)) if len(ys) else 45
    hair = on & (mx > 62) & (b >= g + 1) & (b >= r - 16) & (sat < .3) & (y < neck + 14)
    hair |= on & (mx > 62) & (r - b < 34) & (sat < .24) & (y < neck)
    coat = on & (mx > 40) & (g > r + 3) & (b > r + 6) & (y > neck - 4)
    hair &= ~coat
    # 옷깃의 옅은 청록 무늬
    for _ in range(3):
        n = np.pad(coat, 1)
        near = n[:-2, 1:-1] | n[2:, 1:-1] | n[1:-1, :-2] | n[1:-1, 2:]
        coat |= near & on & (y > neck + 2) & (g >= r - 9) & (b >= r - 26) & (mx > 70) & ~hair & ~scarf
    return hair, coat, scarf, neck


def supersample(draw, o, z=1, k=6):
    """o 를 가운데로 z 배 크기로 그린다"""
    im = Image.new('RGBA', (T * k, T * k), (0, 0, 0, 0))
    k *= z
    draw(ImageDraw.Draw(im), k, (o[0] / z, o[1] / z))
    return finish(im.resize((T, T), Image.BOX))


def finish(im, line=(24, 16, 26)):
    """알파를 끊고 어두운 테두리를 두른다"""
    a = np.array(im)
    solid = a[..., 3] > 110
    a[..., 3] = np.where(solid, 255, 0)
    pad = np.pad(solid, 1)
    near = pad[:-2, 1:-1] | pad[2:, 1:-1] | pad[1:-1, :-2] | pad[1:-1, 2:]
    edge = near & ~solid
    a[edge] = (*line, 255)
    return Image.fromarray(a)


def pts(o, L, k):
    return [((o[0] + x) * k, (o[1] + y) * k) for x, y in L]


def curve(P, n=14):
    """점들을 부드럽게 이은 다각형"""
    out = []
    for i in range(len(P)):
        p0, p1, p2, p3 = (P[(i + j) % len(P)] for j in (-1, 0, 1, 2))
        for s in range(n):
            t = s / n
            out.append(tuple(.5 * (2 * p1[c] + (p2[c] - p0[c]) * t + (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * t * t + (3 * p1[c] - p0[c] - 3 * p2[c] + p3[c]) * t ** 3) for c in (0, 1)))
    return out


def cap(o):
    def d(g, k, o):
        F = lambda L, c: g.polygon(pts(o, curve(L), k), fill=c)
        g.polygon(pts(o, curve([(-17, -6), (-23, -17), (-34, -23), (-27, -10)]), k), fill='#c8452e')
        g.line(pts(o, [(-17, -6), (-31, -21)], k), fill='#f0906a', width=int(k))
        F([(-24, 7), (-20, -7), (-4, -13), (12, -9), (20, 5), (0, 9)], '#2f5a34')
        F([(-19, 2), (-14, -7), (-3, -11), (8, -8), (10, -2), (-6, 0)], '#4f8446')
        F([(-10, -6), (-3, -10), (4, -8), (-3, -5)], '#82b060')
        F([(-27, 8), (-14, 2), (6, 2), (30, 8), (12, 11), (-10, 10)], '#1f3f28')
        F([(-22, 7), (-10, 3), (6, 3), (24, 7), (8, 8)], '#3d6c3a')
        g.line(pts(o, [(-20, 2), (-6, -1), (10, 0), (18, 3)], k), fill='#c8963a', width=int(1.8 * k))
    return supersample(d, o, 0.8)


def hat(o):
    def d(g, k, o):
        F = lambda L, c: g.polygon(pts(o, curve(L), k), fill=c)
        F([(-19, 5), (-17, -8), (-22, -18), (-36, -20), (-24, -27), (-8, -22), (6, -10), (17, 5)], '#33245c')
        F([(-13, 3), (-11, -9), (-17, -20), (-26, -22), (-10, -20), (3, -9), (10, 3)], '#5a3f94')
        F([(-5, 0), (-6, -10), (-9, -17), (0, -8), (6, 0)], '#8a68c4')
        F([(-35, 8), (-18, 2), (8, 1), (33, 6), (16, 12), (-14, 13)], '#2a1d4c')
        F([(-29, 7), (-14, 3), (8, 2), (27, 6), (10, 8), (-12, 9)], '#6a4ca6')
        g.line(pts(o, [(-18, 1), (-4, 3), (15, 1)], k), fill='#c48a28', width=int(3 * k))
        g.line(pts(o, [(-17, 0), (-4, 2), (14, 0)], k), fill='#f4d070', width=int(1.2 * k))
        g.ellipse([(o[0] + 3) * k, (o[1] - 2.4) * k, (o[0] + 9) * k, (o[1] + 4) * k], fill='#ff9a48')
        g.ellipse([(o[0] + 4.4) * k, (o[1] - 1.4) * k, (o[0] + 7) * k, (o[1] + 1.2) * k], fill='#fff0b0')
    return supersample(d, o, 0.74)


def band(o):
    def d(g, k, o):
        g.line(pts(o, [(-22, 9), (-8, 4), (8, 4), (22, 9)], k), fill='#7a1f1c', width=int(5 * k), joint='curve')
        g.line(pts(o, [(-21, 8), (-8, 3.2), (8, 3.2), (21, 8)], k), fill='#d0483a', width=int(2.4 * k), joint='curve')
        g.polygon(pts(o, curve([(-21, 7), (-33, 6), (-39, 13), (-29, 13)]), k), fill='#b0382e')
        g.polygon(pts(o, curve([(-21, 9), (-31, 14), (-34, 22), (-25, 16)]), k), fill='#8a2822')
        g.rectangle([(o[0] + 9) * k, (o[1] + 1) * k, (o[0] + 17) * k, (o[1] + 8) * k], fill='#8a909c')
        g.rectangle([(o[0] + 10) * k, (o[1] + 2) * k, (o[0] + 15) * k, (o[1] + 4) * k], fill='#e4e8ee')
    return supersample(d, o, 0.86)


def pauldron(o):
    def d(g, k, o):
        E = lambda x0, y0, x1, y1, c: g.ellipse([(o[0] + x0) * k, (o[1] + y0) * k, (o[0] + x1) * k, (o[1] + y1) * k], fill=c)
        E(-9, -6, 9, 9, '#4a4c58'); E(-8, -6, 7, 6, '#7e8490'); E(-6, -5, 4, 3, '#aab0ba'); E(-4, -4, 0, 0, '#e4e8ee')
        E(-1.5, 4, 2, 7.5, '#d0a040')
    return supersample(d, o, 0.72)


def quiver(o):
    def d(g, k, o):
        for i, c in enumerate(['#d9563a', '#efe6d6', '#e0a83a']):
            g.line(pts(o, [(-1 + i * 3, 0), (-8 + i * 3.4, -14 - i)], k), fill='#a8885a', width=int(k))
            g.line(pts(o, [(-6 + i * 3.4, -10 - i), (-9 + i * 3.4, -16 - i)], k), fill=c, width=int(3 * k))
        g.polygon(pts(o, [(-7, -5), (5, -9), (13, 12), (4, 16)], k), fill='#5a3420')
        g.polygon(pts(o, [(-5, -4), (0, -6), (8, 13), (5, 14)], k), fill='#96643c')
        g.line(pts(o, [(-7, -4), (5, -8)], k), fill='#d0a040', width=int(2.4 * k))
    return supersample(d, o, 0.95)


GROUND = 92


def hero(cls, i):
    a = clean(i, np.array(FRAMES[i]))
    if i != 5:  # 발끝을 같은 높이에 맞춘다
        low = np.nonzero((a[..., 3] > 0).sum(1) > 3)[0].max() + 1
        a = np.roll(a, GROUND - low, 0)
    hair, coat, scarf, neck = parts(a, i)
    C, v, o = CLASSES[cls], lum(a), a.astype(float)
    for m, key, lo, hi in ((hair, 'hair', .22, .93), (coat, 'coat', .1, .86), (scarf, 'scarf', .12, .62)):
        o[..., :3] = np.where(m[..., None], ramp((v - lo) / (hi - lo), C[key]), o[..., :3])
    im = Image.fromarray(o.astype('uint8'))
    ys, xs = np.nonzero(hair & (np.mgrid[0:T, 0:T][0] < neck))
    x0, x1, top = np.percentile(xs, 3), np.percentile(xs, 97), np.percentile(ys, 1)
    head = ((x0 + x1) / 2 + 1, top + {'war': 6, 'arc': 9, 'mag': 11}[cls])
    cy, cx = np.nonzero(coat)
    up = cy < np.percentile(cy, 30)
    sh = (float(np.mean(cx[up])), float(np.percentile(cy, 12)))
    if cls != 'war':
        # 모자 챙 위로 삐져나온 머리카락
        q = np.array(im)
        yy, xx = np.mgrid[0:T, 0:T]
        q[(yy < head[1] + 4) & (xx < (48 if i == 9 else 96))] = 0
        im = Image.fromarray(q)
    if cls == 'arc':
        back = Image.new('RGBA', (T, T))
        back.alpha_composite(quiver((sh[0] - 13, sh[1] - 1)))
        back.alpha_composite(im)
        im = back
    if cls == 'war':
        im.alpha_composite(pauldron((sh[0] - 1, sh[1] + 2)))
    im.alpha_composite({'war': band, 'arc': cap, 'mag': hat}[cls](head))
    return im


# ---- 칼과 활: 왼쪽 아래가 손잡이, 오른쪽 위가 끝 ----
def slant(draw, k=6):
    """세로로 그려 45도 눕힌다. 가운데가 (0,0), 위가 끝"""
    n = 64 * k
    im = Image.new('RGBA', (n, n), (0, 0, 0, 0))
    draw(ImageDraw.Draw(im), lambda L: [((x + 32) * k, (y + 32) * k) for x, y in L], k)
    return finish(im.rotate(-45, Image.BICUBIC).resize((64, 64), Image.BOX), (16, 11, 20))


def sword(blade, grip, guard, w=4.4, tip='point', bend=0, gem=None, notch=0, long=0):
    dk, md, lt, hi = blade

    def d(g, P, k):
        top, bot = -34 - long, 17
        n = 40
        L, R, M = [], [], []
        for i in range(n + 1):
            t = i / n
            y = bot + (top - bot) * t
            c = bend * math.sin(t * math.pi * .5) ** 2 * 6
            q = min(1, (1 - t) / (.16 if tip == 'point' else .3)) if tip != 'square' else (1 if t < .97 else .75)
            ww = w * (.25 + .75 * q if tip == 'round' else q)
            j = notch * (1 if i % 6 < 3 else 0)
            L.append((c - ww, y)); R.append((c + ww + j, y)); M.append((c - ww * .1, y))
        g.polygon(P(L + R[::-1]), fill=dk)
        g.polygon(P(L + M[::-1]), fill=lt)
        g.polygon(P(M + [((m[0] + r[0]) / 2, m[1]) for m, r in zip(M, R)][::-1]), fill=md)
        g.line(P([(l[0] + 1, l[1]) for l in L[2:-4]]), fill=hi, width=int(k * 1.1))
        g.rectangle(sum(map(list, P([(-2.2, 18), (2.2, 33)])), []), fill=grip[0])
        for y in range(19, 33, 3):
            g.line(P([(-2.2, y + 1.4), (2.2, y)]), fill=grip[1], width=int(k * 1.2))
        g.polygon(P([(-9, 15.5), (0, 14), (9, 15.5), (9, 19), (0, 20), (-9, 19)]), fill=guard[0])
        g.line(P([(-8, 16.3), (8, 16.3)]), fill=guard[1], width=int(k * 1.2))
        g.ellipse(sum(map(list, P([(-3.2, 31.5), (3.2, 37.5)])), []), fill=guard[0])
        g.ellipse(sum(map(list, P([(-2.2, 32), (.6, 34.6)])), []), fill=guard[1])
        if gem:
            g.ellipse(sum(map(list, P([(-2.8, 14.4), (2.8, 20)])), []), fill=gem)
            g.ellipse(sum(map(list, P([(-1.8, 15), (.4, 17)])), []), fill='#fff6d8')
    return slant(d)


def bow(wood, grip, tipc, gem=None, spikes=None, fat=2.6):
    dk, md, lt = wood

    def d(g, P, k):
        arc = [(-14 + 24 * math.cos(a), 34 * math.sin(a)) for a in np.linspace(-1.2, 1.2, 40)]
        s0, s1 = arc[0], arc[-1]
        g.line(P([s0, s1]), fill='#efe6d2', width=int(k * .9))
        for col, ww, off in ((dk, fat + 1.2, 0), (md, fat, -.3), (lt, 1.1, -.9)):
            for i, (a, b) in enumerate(zip(arc, arc[1:])):
                q = ww * (.62 + .38 * math.sin((i + .5) / 39 * math.pi))
                g.line(P([(a[0] + off, a[1]), (b[0] + off, b[1])]), fill=col, width=int(k * q * 1.5))
                x, y = P([(a[0] + off, a[1])])[0]
                r = k * q * .75
                g.ellipse([x - r, y - r, x + r, y + r], fill=col)
        if spikes:
            for i in (7, 13, 26, 32):
                x, y = arc[i]
                n = math.atan2(y, x + 14)
                g.polygon(P([(x + math.cos(n + 1.6) * 2.4, y + math.sin(n + 1.6) * 2.4), (x + math.cos(n) * 8, y + math.sin(n) * 8), (x + math.cos(n - 1.6) * 2.4, y + math.sin(n - 1.6) * 2.4)]), fill=spikes)
        for x, y in (s0, s1):
            g.ellipse(sum(map(list, P([(x - 2.8, y - 2.8), (x + 2.8, y + 2.8)])), []), fill=tipc)
        g.rounded_rectangle(sum(map(list, P([(6.4, -7), (12.6, 7)])), []), 2 * k, fill=grip[0])
        for y in range(-6, 7, 3):
            g.line(P([(6.4, y + 1), (12.6, y)]), fill=grip[1], width=int(k * 1.1))
        if gem:
            g.ellipse(sum(map(list, P([(6, -3.6), (13.2, 3.6)])), []), fill=gem)
            g.ellipse(sum(map(list, P([(7.4, -2.4), (10, .2)])), []), fill='#fff6d8')
    return slant(d)


STEEL = ('#4a4f60', '#7e8698', '#b4bccb', '#eef2f8')
WOOD, LEATHER, BRASS, IRON = ('#4a2c1c', '#8a5a34'), ('#4a2020', '#8f4434'), ('#8a5a1e', '#eac25a'), ('#3a3c48', '#8a909c')
BLADES = [
    # 칼 바탕 아홉 (BASE.sword 차례)
    sword(STEEL, WOOD, ('#4a2c1c', '#8a5a34'), 5.4, 'square', long=-6),
    sword(STEEL, LEATHER, BRASS, 4.8, 'round', bend=1),
    sword(STEEL, ('#26304a', '#54688f'), BRASS, 4, gem='#ffb050'),
    sword(('#8a2f34', '#c9545a', '#f09a8e', '#ffe0d2'), WOOD, ('#b4a08a', '#f4e6d0'), 4.2, notch=2.2),
    sword(('#4a7a9c', '#7fb4d4', '#c4e8f6', '#ffffff'), ('#8a94a4', '#dfe8f0'), ('#6a86a0', '#dff2fa'), 4.4),
    sword(('#7a2416', '#c8502a', '#f49a4a', '#ffe9a0'), LEATHER, IRON, 5, 'round'),
    sword(('#8a7a5e', '#bfae8c', '#e6dabc', '#fffaea'), WOOD, ('#8a7a5e', '#e6dabc'), 4.4, bend=.7, notch=1.6),
    sword(('#2a2830', '#55525e', '#8a8792', '#c8c4cc'), ('#26222a', '#55525e'), ('#3a3640', '#8a8792'), 4.6, gem='#d9563a'),
    sword(('#a8641a', '#e8a53a', '#ffd97a', '#fffbe0'), ('#7a1f1c', '#d0483a'), BRASS, 5, gem='#ff7a30', long=1),
    # 활 바탕 아홉 (BASE.bow 차례)
    bow(('#4a2c1c', '#80552c', '#b8864a'), WOOD, '#5a3a24', fat=2.2),
    bow(('#4a3020', '#96703e', '#d0a868'), ('#26406a', '#6a90c0'), '#d8cbb0'),
    bow(('#3a2a24', '#7a5236', '#b08050'), ('#26304a', '#54688f'), '#eac25a', gem='#ffb050'),
    bow(('#8a2f34', '#d0605e', '#f6aa9a'), ('#b4a08a', '#f4e6d0'), '#ffe0d2', spikes='#e07a70'),
    bow(('#5a4638', '#9a8068', '#d6c4aa'), ('#c8d4de', '#ffffff'), '#efe6d2', fat=3.2),
    bow(('#3a3c48', '#737a88', '#b4bccb'), LEATHER, '#d0a040'),
    bow(('#8a7a5e', '#cfc09c', '#fbf3dc'), WOOD, '#8a7a5e', spikes='#efe4c6'),
    bow(('#2a2830', '#5c5964', '#9a96a2'), ('#26222a', '#76727e'), '#d9563a', gem='#d9563a'),
    bow(('#a8641a', '#eaa83c', '#ffe08a'), ('#7a1f1c', '#d0483a'), '#fff0b0', gem='#ff7a30', spikes='#ffd97a'),
    # 고유 활 넷 · 고유 칼 셋 (UQ 31번부터의 차례)
    bow(('#4a2c1c', '#9a5c2c', '#dc9450'), ('#7a1f1c', '#d0483a'), '#3f6a9a', fat=3),
    bow(('#4a7a9c', '#8cc0dc', '#e0f6ff'), ('#8a7a5e', '#fbf3dc'), '#ffffff', gem='#7fd0f0', spikes='#c4e8f6'),
    bow(('#1f4a6a', '#3f8ab4', '#8fd4ec'), ('#26422a', '#76a258'), '#bfeef6', gem='#8fe0a0'),
    bow(('#8a2a14', '#ea6a2a', '#ffc060'), BRASS, '#fff0b0', gem='#fff0b0', spikes='#ff9a48', fat=3),
    sword(('#4a4650', '#86808a', '#bcb6bc', '#eeeaea'), LEATHER, IRON, 4.8, 'round', bend=-1.4),
    sword(('#26304a', '#465a86', '#8094c0', '#d4def4'), ('#1c1a22', '#4a4c58'), ('#4a4c58', '#c6ccd4'), 4.2, notch=1.2),
    sword(('#a02a14', '#f0742a', '#ffd060', '#fffbe0'), ('#1c1a22', '#c48a28'), BRASS, 5.4, gem='#fff0b0', long=1),
]


def sheet(tiles, cols, d):
    s = Image.new('RGBA', (cols * d, -(-len(tiles) // cols) * d))
    for i, t in enumerate(tiles):
        s.paste(t, (i % cols * d, i // cols * d))
    return s


if __name__ == '__main__':
    sheet([hero(c, i) for c in CLASSES for i in KEEP], len(KEEP), T).save(ART / 'hero.webp', lossless=True, method=6)
    sheet(BLADES, 6, 64).save(ART / 'blades.webp', lossless=True, method=6)
