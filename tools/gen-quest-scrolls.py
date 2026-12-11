"""되셈 주문서 · 주문서 꾸러미 그림 (assets/scroll-quest-v1.png, 256x256 칸 2개) — python3 tools/gen-quest-scrolls.py
기존 주문서 시트(scroll-basic.png)처럼 양피지 두루마리 + 봉랍 + 문양. 4배로 그린 뒤 줄여 가장자리를 부드럽게 한다."""
from PIL import Image, ImageDraw, ImageFilter
import math, random, os
K=4; W=256*K
def parchment(d, box, base=(222,196,146), dark=(150,112,62)):
    x0,y0,x1,y1=box
    for i in range(y1-y0):
        t=i/(y1-y0); c=tuple(int(base[j]*(1-.18*t)+dark[j]*.0) for j in range(3))
        d.line([(x0,y0+i),(x1,y0+i)],fill=c+(255,))
def scroll(img, cx, cy, w, h, rot=0, paper=(226,200,150), seal=None, emblem=None, rnd=None, top=False):
    rnd=rnd or random.Random(1)
    L=Image.new('RGBA',(W,W),(0,0,0,0)); d=ImageDraw.Draw(L)
    x0,y0,x1,y1=cx-w//2,cy-h//2,cx+w//2,cy+h//2
    # 그림자
    d.rounded_rectangle([x0+18*K//4,y0+30,x1+18*K//4,y1+30],radius=30,fill=(40,24,10,90))
    # 종이 몸
    d.rounded_rectangle([x0,y0,x1,y1],radius=24,fill=paper+(255,),outline=(110,74,34,255),width=3*K)
    mix=lambda a,t:tuple(int(paper[j]*(1-a)+t[j]*a) for j in range(3))+(255,)
    for i in range(w//2):  # 가장자리 그늘 (가운데 밝고 양옆 어둡게)
        a=.28*(1-i/(w//2))**2
        d.line([(x0+3*K+i,y0+3*K),(x0+3*K+i,y1-3*K)],fill=mix(a,(120,84,40)));d.line([(x1-3*K-i,y0+3*K),(x1-3*K-i,y1-3*K)],fill=mix(a,(120,84,40)))
    for i in range(10,h-10,9):  # 결
        a=rnd.uniform(.02,.07); d.line([(x0+24,y0+i),(x1-24,y0+i+rnd.randint(-2,2))],fill=mix(a,(130,90,40)),width=2)
    for _ in range(14):  # 얼룩 (옅게)
        rx,ry=rnd.randint(x0+40,x1-40),rnd.randint(y0+40,y1-40); r=rnd.randint(10,30)
        d.ellipse([rx-r,ry-r,rx+r,ry+r],fill=mix(rnd.uniform(.04,.09),(150,110,60)))
    # 위·아래 말린 끝
    for yy in (y0, y1):
        d.rounded_rectangle([x0-28,yy-26,x1+28,yy+26],radius=26,fill=(196,160,104,255),outline=(100,66,30,255),width=3*K)
        d.rounded_rectangle([x0-20,yy-14,x1+20,yy-4],radius=6,fill=(236,214,166,200))
        for ex in (x0-28,x1+28):
            d.ellipse([ex-30,yy-30,ex+30,yy+30],fill=(120,120,128,255),outline=(60,60,66,255),width=3*K)
            d.ellipse([ex-14,yy-14,ex+14,yy+14],fill=(176,176,186,255))
    if emblem: emblem(d,cx,cy)
    if seal:
        sx,sy=cx,(y1-40 if not top else y0+150)
        d.polygon([(sx-34,sy+10),(sx-58,sy+120),(sx-20,sy+96),(sx-6,sy+128),(sx+4,sy+20)],fill=seal[2]+(255,))
        d.polygon([(sx+34,sy+10),(sx+58,sy+120),(sx+20,sy+96),(sx+6,sy+128),(sx-4,sy+20)],fill=seal[2]+(255,))
        d.ellipse([sx-62,sy-62,sx+62,sy+62],fill=seal[1]+(255,),outline=seal[2]+(255,),width=4*K)
        d.ellipse([sx-40,sy-40,sx+40,sy+40],outline=seal[0]+(255,),width=3*K)
        d.ellipse([sx-30,sy-44,sx-6,sy-24],fill=(255,255,255,140))
    if rot: L=L.rotate(rot,resample=Image.BICUBIC,center=(cx,cy))
    img.alpha_composite(L)
def redo_emblem(d,cx,cy):
    r=150; c=(110,64,190,255)
    d.arc([cx-r,cy-r-40,cx+r,cy+r-40],start=30,end=320,fill=c,width=26*K//4*3)
    a=math.radians(30); ex,ey=cx+r*math.cos(a),cy-40+r*math.sin(a)
    d.polygon([(ex-70,ey-10),(ex+40,ey-40),(ex+10,ey+80)],fill=c)
    for i,ch in enumerate([(-60,-60),(0,-90),(60,-60)]):
        d.ellipse([cx+ch[0]-14,cy-40+ch[1]+80-14,cx+ch[0]+14,cy-40+ch[1]+80+14],fill=(200,170,255,230))
def lines_emblem(col):
    def f(d,cx,cy):
        for i in range(4): d.line([(cx-120,cy-150+i*60),(cx+120,cy-150+i*60)],fill=col+(150,),width=10)
    return f
img=Image.new('RGBA',(W*2,W),(0,0,0,0))
# 1) 되셈 주문서: 자주 봉랍 + 되도는 화살
scroll(img,W//2,W//2-20,560,700,paper=(232,214,236),seal=((236,220,255),(150,100,220),(74,40,122)),emblem=redo_emblem)
# 2) 주문서 꾸러미: 세 장(100%·60%·30% 색)을 노끈으로 묶음
P=Image.new('RGBA',(W,W),(0,0,0,0))
scroll(P,W//2-170,W//2+40,360,560,rot=14,paper=(226,206,160),seal=((220,232,255),(110,150,210),(42,74,122)),emblem=None,rnd=random.Random(2),top=True)
scroll(P,W//2+170,W//2+40,360,560,rot=-14,paper=(232,206,170),seal=((255,226,190),(240,140,60),(122,58,8)),emblem=None,rnd=random.Random(3),top=True)
scroll(P,W//2,W//2-10,380,600,paper=(220,226,190),seal=((226,250,214),(110,190,90),(42,90,26)),emblem=None,rnd=random.Random(4),top=True)
d=ImageDraw.Draw(P)
d.rounded_rectangle([W//2-330,W//2+150,W//2+330,W//2+200],radius=20,fill=(140,92,34,255),outline=(80,50,14,255),width=10)
d.line([(W//2-320,W//2+165),(W//2+320,W//2+165)],fill=(206,160,80,255),width=8)
d.ellipse([W//2-60,W//2+120,W//2+60,W//2+230],fill=(232,184,74,255),outline=(122,82,8,255),width=12)
d.polygon([(W//2-20,W//2+200),(W//2-90,W//2+330),(W//2-30,W//2+300)],fill=(160,110,40,255))
d.polygon([(W//2+20,W//2+200),(W//2+90,W//2+330),(W//2+30,W//2+300)],fill=(160,110,40,255))
img.alpha_composite(P,(W,0))
out=img.resize((512,256),Image.LANCZOS)
os.makedirs('assets',exist_ok=True);out.save('assets/scroll-quest-v1.png');print('saved',out.size)
