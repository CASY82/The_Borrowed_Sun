"""버프 물약 6종 그림 → assets/buff-potions-v1.png (3×2, 칸 256px, 투명 바탕)
   순서: 힘(작은·큰) · 단단함(작은·큰) · 생명(작은·큰)  — python3 tools/gen-buff-potions.py (Pillow, 4배로 그린 뒤 줄임)"""
import os, math
from PIL import Image, ImageDraw, ImageFilter
K=4; C=256*K
OUT=os.path.join(os.path.dirname(__file__),'..','assets','buff-potions-v1.png')
def rgb(h): h=h.lstrip('#'); return tuple(int(h[i:i+2],16) for i in (0,2,4))
POTS=[('#ff6a4a','#b0201a','#ffd0a0','sword'),('#ff4a3a','#8a1010','#ffe08a','sword'),
      ('#6ab0ff','#1a4a9a','#d8ecff','shield'),('#4a8aff','#10307a','#ffe08a','shield'),
      ('#6ae07a','#1a7a3a','#d8ffd8','heart'),('#3ad06a','#0a5a2a','#ffe08a','heart')]
def glyph(d,kind,cx,cy,s,col):
    if kind=='sword':
        d.polygon([(cx,cy-s),(cx+s*0.18,cy-s*0.75),(cx+s*0.12,cy+s*0.35),(cx-s*0.12,cy+s*0.35),(cx-s*0.18,cy-s*0.75)],fill=col)
        d.rectangle([cx-s*0.45,cy+s*0.35,cx+s*0.45,cy+s*0.5],fill=col);d.rectangle([cx-s*0.1,cy+s*0.5,cx+s*0.1,cy+s*0.9],fill=col)
    elif kind=='shield':
        d.polygon([(cx-s*0.7,cy-s*0.7),(cx+s*0.7,cy-s*0.7),(cx+s*0.6,cy+s*0.1),(cx,cy+s*0.9),(cx-s*0.6,cy+s*0.1)],fill=col)
    else:
        r=s*0.42;d.ellipse([cx-s*0.8,cy-s*0.7,cx-s*0.8+2*r,cy-s*0.7+2*r],fill=col);d.ellipse([cx+s*0.8-2*r,cy-s*0.7,cx+s*0.8,cy-s*0.7+2*r],fill=col)
        d.polygon([(cx-s*0.78,cy-s*0.25),(cx+s*0.78,cy-s*0.25),(cx,cy+s*0.85)],fill=col)
sheet=Image.new('RGBA',(3*C,2*C),(0,0,0,0))
for i,(hi,lo,gl,kind) in enumerate(POTS):
    big=i%2==1;cell=Image.new('RGBA',(C,C),(0,0,0,0));d=ImageDraw.Draw(cell)
    cx=C/2;r=C*(0.30 if big else 0.26);cy=C*0.60
    # 그림자
    sh=Image.new('RGBA',(C,C),(0,0,0,0));ImageDraw.Draw(sh).ellipse([cx-r*0.9,C*0.88,cx+r*0.9,C*0.95],fill=(0,0,0,90));cell=Image.alpha_composite(cell,sh.filter(ImageFilter.GaussianBlur(K*4)));d=ImageDraw.Draw(cell)
    # 목·마개
    nw=r*0.38;d.rectangle([cx-nw,cy-r*1.55,cx+nw,cy-r*0.8],fill=(230,236,245,230),outline=(60,50,70,255),width=K*3)
    d.rounded_rectangle([cx-nw*1.25,cy-r*1.85,cx+nw*1.25,cy-r*1.45],radius=K*6,fill=rgb('#8a5a2a'),outline=(50,30,10,255),width=K*3)
    if big: d.rounded_rectangle([cx-nw*1.4,cy-r*1.62,cx+nw*1.4,cy-r*1.5],radius=K*3,fill=rgb('#ffd060'))
    # 몸통 (위 밝게 아래 어둡게)
    body=Image.new('RGBA',(C,C),(0,0,0,0));bd=ImageDraw.Draw(body)
    H,L=rgb(hi),rgb(lo)
    for k in range(int(2*r),0,-K*2):
        t=k/(2*r);c=tuple(int(L[j]+(H[j]-L[j])*(t))for j in range(3))
        bd.ellipse([cx-k/2,cy-k/2-(2*r-k)*0.15,cx+k/2,cy+k/2-(2*r-k)*0.15],fill=c+(255,))
    cell=Image.alpha_composite(cell,body);d=ImageDraw.Draw(cell)
    d.ellipse([cx-r,cy-r,cx+r,cy+r],outline=(50,30,60,255),width=K*4)
    d.ellipse([cx-r*0.62,cy-r*0.72,cx-r*0.22,cy-r*0.32],fill=(255,255,255,150))
    glyph(d,kind,cx,cy+r*0.05,r*0.5,rgb(gl)+(240,))
    if big:
        for a in range(5):
            ang=math.radians(-90+a*72);sx,sy=cx+r*1.05*math.cos(ang)*0.95,cy-r*1.2+r*0.0
        for (sx,sy,ss) in [(cx+r*0.95,cy-r*0.95,r*0.22),(cx-r*1.0,cy-r*0.3,r*0.15)]:
            pts=[];[pts.append((sx+ss*(1 if j%2==0 else 0.4)*math.cos(math.radians(-90+j*45)),sy+ss*(1 if j%2==0 else 0.4)*math.sin(math.radians(-90+j*45)))) for j in range(8)]
            d.polygon(pts,fill=(255,240,160,255))
    sheet.paste(cell,((i%3)*C,(i//3)*C),cell)
sheet=sheet.resize((3*256,2*256),Image.LANCZOS);sheet.save(OUT);print('saved',OUT)
