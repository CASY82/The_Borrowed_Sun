"""2탄 G16~G24 사냥터 재료 9종 그림 → assets/g2-materials-wild-v1.png (3×3, 칸 320px, 투명 바탕)
   python3 tools/gen-g2-wild-materials.py  (Pillow만 씀 · 4배로 그린 뒤 줄여 부드럽게)"""
import math, os
from PIL import Image, ImageDraw, ImageFilter, ImageChops

K = 4            # 확대 배율
C = 320 * K      # 칸 크기(확대)
OUT = os.path.join(os.path.dirname(__file__), '..', 'assets', 'g2-materials-wild-v1.png')

def rgb(h):
    h = h.lstrip('#'); return tuple(int(h[i:i+2], 16) for i in (0, 2, 4))

def lerp(a, b, t): return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))

def grad(size, top, bot, angle=90):
    """세로(또는 비스듬한) 빛 칠"""
    w, h = size; g = Image.new('RGBA', size)
    px = g.load(); a = math.radians(angle); dx, dy = math.cos(a), math.sin(a)
    n = abs(dx) * w + abs(dy) * h
    for y in range(0, h, 2):
        for x in range(0, w, 2):
            t = ((x * dx + y * dy) - min(0, dx * w) - min(0, dy * h)) / n
            c = lerp(top, bot, max(0, min(1, t))) + (255,)
            px[x, y] = c
            if x + 1 < w: px[x + 1, y] = c
            if y + 1 < h:
                px[x, y + 1] = c
                if x + 1 < w: px[x + 1, y + 1] = c
    return g

def shape(cell, draw_fn, top, bot, outline, angle=90, ow=6):
    """draw_fn(d) 로 그린 모양을 빛 칠로 채우고 테를 두른다"""
    m = Image.new('L', cell.size, 0); draw_fn(ImageDraw.Draw(m), 255)
    g = grad(cell.size, rgb(top), rgb(bot), angle)
    cell.paste(g, (0, 0), m)
    edge = m.filter(ImageFilter.MaxFilter(ow * K // 2 * 2 + 1))
    ring = ImageChops.subtract(edge, m)
    cell.paste(Image.new('RGBA', cell.size, rgb(outline) + (255,)), (0, 0), ring)
    return m

def glow(cell, xy, r, col, a=150):
    l = Image.new('RGBA', cell.size, (0, 0, 0, 0)); d = ImageDraw.Draw(l)
    x, y = xy; d.ellipse((x - r, y - r, x + r, y + r), fill=rgb(col) + (a,))
    l = l.filter(ImageFilter.GaussianBlur(r * 0.45))
    cell.alpha_composite(l)

def hi(cell, box, a=110, col='#ffffff', blur=6):
    l = Image.new('RGBA', cell.size, (0, 0, 0, 0)); ImageDraw.Draw(l).ellipse(box, fill=rgb(col) + (a,))
    cell.alpha_composite(l.filter(ImageFilter.GaussianBlur(blur * K)))

def shadow(cell, cx, cy, rx, ry):
    l = Image.new('RGBA', cell.size, (0, 0, 0, 0)); ImageDraw.Draw(l).ellipse((cx - rx, cy - ry, cx + rx, cy + ry), fill=(30, 20, 10, 90))
    cell.alpha_composite(l.filter(ImageFilter.GaussianBlur(10 * K)))

def S(v): return int(v * K)

def P(pts): return [(S(x), S(y)) for x, y in pts]

def feather(cell, cx, cy, ang, ln, wd, top, bot, line, barbs):
    """깃털: 가운데 대 + 양쪽 깃 (ang 도)"""
    a = math.radians(ang); ux, uy = math.cos(a), math.sin(a); nx, ny = -uy, ux
    pts = []
    for i in range(0, 21):
        t = i / 20; w = wd * math.sin(math.pi * min(1, t * 1.05)) * (1 - 0.25 * t)
        pts.append((cx + ux * ln * (t - .5) + nx * w, cy + uy * ln * (t - .5) + ny * w))
    for i in range(20, -1, -1):
        t = i / 20; w = wd * math.sin(math.pi * min(1, t * 1.05)) * (1 - 0.25 * t) * 0.92
        pts.append((cx + ux * ln * (t - .5) - nx * w, cy + uy * ln * (t - .5) - ny * w))
    shape(cell, lambda d, f: d.polygon(P(pts), fill=f), top, bot, line, ang + 90)
    d = ImageDraw.Draw(cell)
    for i in range(1, barbs):
        t = i / barbs; bx, by = cx + ux * ln * (t - .5), cy + uy * ln * (t - .5)
        w = wd * math.sin(math.pi * t) * 0.85
        for sgn in (1, -1):
            d.line(P([(bx, by), (bx + nx * w * sgn + ux * 10, by + ny * w * sgn + uy * 10)]), fill=rgb(line) + (110,), width=S(1.6))
    d.line(P([(cx - ux * ln * .62, cy - uy * ln * .62), (cx + ux * ln * .5, cy + uy * ln * .5)]), fill=rgb('#f8f4ea'), width=S(4))
    d.line(P([(cx - ux * ln * .62, cy - uy * ln * .62), (cx + ux * ln * .5, cy + uy * ln * .5)]), fill=rgb(line) + (160,), width=S(1.4))

def crystal(cell, cx, cy, s, top, bot, line):
    pts = [(cx, cy - s), (cx + s * .55, cy - s * .2), (cx + s * .35, cy + s * .8), (cx - s * .4, cy + s * .85), (cx - s * .6, cy - s * .1)]
    shape(cell, lambda d, f: d.polygon(P(pts), fill=f), top, bot, line, 60, 4)
    d = ImageDraw.Draw(cell)
    d.line(P([(cx, cy - s), (cx - s * .05, cy + s * .82)]), fill=rgb('#ffffff') + (120,), width=S(2))
    d.polygon(P([(cx, cy - s), (cx + s * .55, cy - s * .2), (cx - s * .02, cy + s * .1)]), fill=rgb('#ffffff') + (70,))

# ---------- 9종 ----------
def seeds(c):      # G16 봄 언덕 들꽃씨
    shadow(c, S(160), S(250), S(95), S(16))
    for (x, y, a) in [(118, 178, -30), (168, 196, 10), (205, 160, 40)]:
        r = math.radians(a); pts = []
        for i in range(36):
            t = i / 36 * 2 * math.pi; rr = 34 * (1 + 0.55 * math.cos(t)) ** 0.9
            px, py = math.sin(t) * rr * 0.62, -math.cos(t) * rr
            pts.append((x + px * math.cos(r) - py * math.sin(r), y + px * math.sin(r) + py * math.cos(r)))
        shape(c, lambda d, f, pts=pts: d.polygon(P(pts), fill=f), '#e8b860', '#8a5a20', '#4a2c10', 120)
        hi(c, (S(x - 14), S(y - 30), S(x + 2), S(y - 6)), 120, blur=3)
    for i in range(6):     # 작은 노란 들꽃
        t = i / 6 * 2 * math.pi; x, y = 222 + math.cos(t) * 22, 92 + math.sin(t) * 22
        shape(c, lambda d, f, x=x, y=y: d.ellipse((S(x - 15), S(y - 15), S(x + 15), S(y + 15)), fill=f), '#fff6b0', '#f0c030', '#9a7010', 90, 3)
    shape(c, lambda d, f: d.ellipse((S(208), S(78), S(236), S(106)), fill=f), '#ffb040', '#c86010', '#6a3008', 90, 3)
    ImageDraw.Draw(c).line(P([(222, 112), (200, 150)]), fill=rgb('#5a8a2a'), width=S(5))

def pearl(c):      # G17 산호 얕은 물 진주
    shadow(c, S(160), S(250), S(110), S(18))
    shape(c, lambda d, f: d.pieslice((S(40), S(120), S(280), S(330)), 180, 360, fill=f), '#ffd0d8', '#c86a7a', '#6a2a3a', 90)
    d = ImageDraw.Draw(c)
    for i in range(7):
        a = math.pi + (i + .5) / 7 * math.pi; d.line(P([(160, 225), (160 + math.cos(a) * 112, 225 + math.sin(a) * 98)]), fill=rgb('#a04a5a') + (140,), width=S(2.5))
    shape(c, lambda d, f: d.chord((S(46), S(200), S(274), S(268)), 0, 180, fill=f), '#f0a8b8', '#9a4a5a', '#5a2030', 90)
    glow(c, (S(160), S(190)), S(70), '#ffffff', 90)
    shape(c, lambda d, f: d.ellipse((S(116), S(146), S(204), S(234)), fill=f), '#ffffff', '#d8c8e8', '#7a6a8a', 135, 4)
    hi(c, (S(132), S(156), S(166), S(186)), 200, blur=2)
    for (x, y) in [(70, 120), (250, 110), (240, 150)]:
        d.ellipse((S(x - 6), S(y - 6), S(x + 6), S(y + 6)), outline=rgb('#bfe8ff') + (200,), width=S(2))

def frost(c):      # G18 눈 벌판 서리 깃
    shadow(c, S(160), S(260), S(100), S(14))
    feather(c, 160, 160, -55, 250, 46, '#ffffff', '#9ac8f0', '#3a5a8a', 14)
    d = ImageDraw.Draw(c)
    for (x, y, s) in [(95, 95, 22), (232, 210, 16), (212, 92, 12)]:
        for k in range(3):
            a = k * math.pi / 3
            d.line(P([(x - math.cos(a) * s, y - math.sin(a) * s), (x + math.cos(a) * s, y + math.sin(a) * s)]), fill=rgb('#e8f6ff'), width=S(3))
        glow(c, (S(x), S(y)), S(s), '#bfe8ff', 120)

def fang(c):       # G19 협곡 소금 이빨
    shadow(c, S(160), S(262), S(90), S(14))
    pts = [(108, 70), (150, 60), (176, 90), (196, 150), (206, 210), (198, 262), (176, 238), (154, 186), (124, 128)]
    shape(c, lambda d, f: d.polygon(P(pts), fill=f), '#fffaf0', '#c8b088', '#5a4a30', 20)
    shape(c, lambda d, f: d.polygon(P([(102, 58), (156, 48), (180, 92), (120, 112)]), fill=f), '#a8784a', '#5a3a1a', '#2a1a08', 90)
    hi(c, (S(150), S(110), S(176), S(220)), 120, blur=4)
    for (x, y, s) in [(196, 196, 14), (178, 150, 10), (210, 238, 9), (130, 98, 8)]:
        crystal(c, x, y, s, '#ffffff', '#d8e0e8', '#8a9098')

def wind(c):       # G20 절벽 바람 깃털
    shadow(c, S(160), S(262), S(100), S(14))
    d = ImageDraw.Draw(c)
    for k, r in enumerate([110, 84, 60]):
        d.arc((S(160 - r), S(150 - r), S(160 + r), S(150 + r)), 200 + k * 25, 330 + k * 25, fill=rgb('#c8f0f0') + (150,), width=S(5 - k))
    feather(c, 160, 160, -40, 230, 40, '#d8f4f0', '#3a8a90', '#1a3a40', 12)
    glow(c, (S(110), S(205)), S(28), '#eaffff', 100)

def ember(c):      # G21 화산재 불씨 비늘
    shadow(c, S(160), S(262), S(96), S(15))
    pts = [(160, 60), (232, 98), (246, 170), (214, 236), (160, 262), (106, 236), (74, 170), (88, 98)]
    glow(c, (S(160), S(165)), S(82), '#ff7020', 90)
    shape(c, lambda d, f: d.polygon(P(pts), fill=f), '#ffb050', '#7a1a08', '#2a0800', 110)
    d = ImageDraw.Draw(c)
    for k in range(3):
        y0 = 110 + k * 46; d.arc((S(90), S(y0), S(230), S(y0 + 70)), 20, 160, fill=rgb('#3a0a00') + (150,), width=S(4))
    glow(c, (S(160), S(170)), S(40), '#fff0a0', 200)
    hi(c, (S(110), S(90), S(150), S(140)), 120, '#ffe0a0', 4)
    for (x, y) in [(232, 70), (250, 112), (88, 76)]:
        glow(c, (S(x), S(y)), S(9), '#ffd060', 230)

def cog(c):        # G22 지붕길 톱니 껍질
    shadow(c, S(160), S(262), S(100), S(15))
    pts = []
    for i in range(48):
        a = i / 48 * 2 * math.pi; r = 104 if (i // 2) % 2 == 0 else 84
        pts.append((160 + math.cos(a) * r, 160 + math.sin(a) * r))
    shape(c, lambda d, f: d.polygon(P(pts), fill=f), '#f0d090', '#7a5420', '#2a1a06', 120)
    shape(c, lambda d, f: d.ellipse((S(116), S(116), S(204), S(204)), fill=f), '#5a4020', '#a8844a', '#2a1a06', 300, 4)
    m = Image.new('L', c.size, 0); ImageDraw.Draw(m).ellipse((S(138), S(138), S(182), S(182)), fill=255)
    c.paste(Image.new('RGBA', c.size, (0, 0, 0, 0)), (0, 0), m)
    d = ImageDraw.Draw(c)
    for i in range(6):
        a = i / 6 * 2 * math.pi; d.ellipse((S(160 + math.cos(a) * 66 - 6), S(160 + math.sin(a) * 66 - 6), S(160 + math.cos(a) * 66 + 6), S(160 + math.sin(a) * 66 + 6)), fill=rgb('#3a2a10'))
    hi(c, (S(80), S(70), S(150), S(120)), 120, blur=6)
    d.line(P([(232, 220), (260, 252)]), fill=rgb('#6a8a5a') + (200,), width=S(6))

def sand(c):       # G23 하얀 땅 첫 모래 (작은 유리병)
    shadow(c, S(160), S(266), S(80), S(14))
    body = (96, 112, 224, 258)
    shape(c, lambda d, f: d.rounded_rectangle((S(98), S(176), S(222), S(256)), radius=S(30), fill=f), '#fffdf4', '#e0d4b8', '#8a7a5a', 90)
    l = Image.new('RGBA', c.size, (0, 0, 0, 0)); ImageDraw.Draw(l).rounded_rectangle((S(body[0]), S(body[1]), S(body[2]), S(body[3])), radius=S(40), fill=(200, 230, 240, 70), outline=(70, 90, 110, 230), width=S(5))
    c.alpha_composite(l)
    shape(c, lambda d, f: d.rectangle((S(132), S(74), S(188), S(114)), fill=f), '#c8a06a', '#7a5a2a', '#3a2a10', 90, 4)
    shape(c, lambda d, f: d.rectangle((S(124), S(104), S(196), S(118)), fill=f), '#e8d4a0', '#a08050', '#4a3a1a', 90, 3)
    hi(c, (S(108), S(124), S(130), S(236)), 150, blur=3)
    glow(c, (S(160), S(214)), S(50), '#fff6d8', 110)
    d = ImageDraw.Draw(c)
    for (x, y) in [(150, 200), (180, 210), (166, 228), (200, 232), (130, 236)]:
        d.ellipse((S(x - 2), S(y - 2), S(x + 2), S(y + 2)), fill=rgb('#ffffff'))

def echo(c):       # G24 공허 가장자리 메아리 조각
    shadow(c, S(160), S(262), S(90), S(14))
    d = ImageDraw.Draw(c)
    for r, a in [(118, 70), (96, 110), (74, 150)]:
        d.ellipse((S(160 - r), S(170 - r * .55), S(160 + r), S(170 + r * .55)), outline=rgb('#a8b0ff') + (a,), width=S(3))
    glow(c, (S(160), S(160)), S(70), '#7a70e0', 140)
    crystal(c, 160, 150, 96, '#e8e8ff', '#4a3a9a', '#1a1040')
    crystal(c, 102, 210, 34, '#d0d0ff', '#5a4ab0', '#1a1040')
    crystal(c, 220, 214, 26, '#d0d0ff', '#5a4ab0', '#1a1040')
    glow(c, (S(150), S(120)), S(16), '#ffffff', 200)

ICONS = [seeds, pearl, frost, fang, wind, ember, cog, sand, echo]
sheet = Image.new('RGBA', (320 * 3, 320 * 3), (0, 0, 0, 0))
for i, fn in enumerate(ICONS):
    cell = Image.new('RGBA', (C, C), (0, 0, 0, 0)); fn(cell)
    sheet.alpha_composite(cell.resize((320, 320), Image.LANCZOS), ((i % 3) * 320, (i // 3) * 320))
sheet.save(OUT, optimize=True)
print('wrote', os.path.normpath(OUT), sheet.size)
