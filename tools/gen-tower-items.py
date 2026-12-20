"""백 층 등대 아이템 그림 6×4 (128px 칸) → assets/tower-items-v1.png
칸: 0 등대 숫돌 · 1 등대 촉진제 · 2 새김 덜어내기표 · 3 겹보증서 · 4 안전선 표식 · 5 등잔 확정권 · 6 빛 옮김 돌 · 7 빛 조각 상자
    8 백지 주문서 · 9 지움 주문서 · 10 덧칸 주문서 · 11 등대 주문서 꾸러미 · 12 계단 갈고리 · 13 계단 사슬 · 14 털모자 · 15 외투 · 16 장화 · 17 등잔 고리
    18 꼭대기 등잔 갈고리 · 19 꼭대기 등잔 사슬 · 20 백 번째 계단의 고리 · 21 등잔 심지(화면용) · 22 일지 쪽(화면용) · 23 등잔 기름(화면용)"""
from PIL import Image, ImageDraw, ImageFilter
import math, os
C=128; im=Image.new('RGBA',(C*6,C*4),(0,0,0,0))
def cell(n):
    layer=Image.new('RGBA',(C,C),(0,0,0,0)); return layer, ImageDraw.Draw(layer)
def glow(layer,col,r=40,cx=64,cy=64,a=110):
    g=Image.new('RGBA',(C,C),(0,0,0,0)); d=ImageDraw.Draw(g); d.ellipse((cx-r,cy-r,cx+r,cy+r),fill=col+(a,)); g=g.filter(ImageFilter.GaussianBlur(14)); return Image.alpha_composite(g,layer)
def outline(d,shape,pts,fill,ol=(40,24,10,255),w=4):
    getattr(d,shape)(pts,fill=fill,outline=ol,width=w)
def paste(n,layer):
    im.alpha_composite(layer,((n%6)*C,(n//6)*C))
O=(42,26,12,255)
def stone(d,col,hi):
    outline(d,'polygon',[(24,84),(40,46),(92,38),(108,72),(86,100),(36,102)],col)
    d.polygon([(40,50),(90,42),(98,58),(46,64)],fill=hi)
    for i in range(3): d.line([(46+i*16,76),(56+i*16,92)],fill=(255,255,255,120),width=3)
def vial(d,col,hi):
    outline(d,'rounded_rectangle',(50,18,78,40),(220,200,170,255),w=3,)
    outline(d,'ellipse',(28,36,100,112),col)
    d.ellipse((40,48,64,72),fill=hi); d.rectangle((54,10,74,22),fill=(150,100,50,255),outline=O,width=3)
def paper(d,col,mark):
    outline(d,'polygon',[(28,22),(96,18),(102,104),(32,110)],(250,244,226,255))
    for i in range(4): d.line([(40,40+i*14),(88,38+i*14)],fill=(180,160,120,255),width=3)
    mark(d)
def scroll(d,body,seal):
    outline(d,'rounded_rectangle',(26,28,102,100),body,w=4)
    outline(d,'rounded_rectangle',(18,22,34,106),(200,168,112,255),w=3); outline(d,'rounded_rectangle',(94,22,110,106),(200,168,112,255),w=3)
    for i in range(3): d.line([(42,46+i*12),(86,46+i*12)],fill=(170,150,110,255),width=3)
    outline(d,'ellipse',(52,76,76,100),seal,w=3)
def ring(d,band,gem):
    d.ellipse((24,40,104,112),outline=O,width=16); d.ellipse((28,44,100,108),outline=band,width=8)
    outline(d,'polygon',[(64,14),(84,34),(64,54),(44,34)],gem); d.polygon([(64,20),(76,34),(64,34)],fill=(255,255,255,170))
def hook(d,metal,glowc):
    d.line([(36,104),(64,40)],fill=O,width=16); d.line([(36,104),(64,40)],fill=(120,80,40,255),width=9)
    d.arc((52,14,108,70),200,470,fill=O,width=16); d.arc((52,14,108,70),200,470,fill=metal,width=8)
    d.ellipse((84,36,100,52),fill=glowc,outline=O,width=3)
def chain(d,metal,glowc):
    for i in range(5):
        x=24+i*17; y=96-i*16; d.ellipse((x,y-12,x+26,y+12),outline=O,width=9); d.ellipse((x+2,y-10,x+24,y+10),outline=metal,width=4)
    outline(d,'ellipse',(90,10,116,36),glowc,w=4)
def lampflame(d,x,y,s=1.0):
    d.polygon([(x,y-26*s),(x+12*s,y-4*s),(x,y+6*s),(x-12*s,y-4*s)],fill=(255,180,60,255),outline=O)
    d.polygon([(x,y-14*s),(x+6*s,y-2*s),(x,y+3*s),(x-6*s,y-2*s)],fill=(255,244,200,255))
GOLD=(240,190,70,255); BLUE=(120,170,230,255); VIO=(170,120,232,255); RED=(230,90,60,255)
# 0 등대 숫돌
L,d=cell(0); stone(d,BLUE,(220,236,255,255)); lampflame(d,96,34,0.6); paste(0,glow(L,(140,190,255)))
# 1 등대 촉진제
L,d=cell(1); vial(d,GOLD,(255,248,210,255)); lampflame(d,64,82,0.7); paste(1,glow(L,(255,210,110)))
# 2 덜어내기표
L,d=cell(2); paper(d,None,lambda d:(d.line([(40,88),(88,60)],fill=RED,width=6),d.text((46,64),'½',fill=(160,40,20,255)))); d.ellipse((70,74,96,100),fill=(120,170,230,255),outline=O,width=3); paste(2,glow(L,(160,200,255),a=70))
# 3 겹보증서
L,d=cell(3)
for k,off in enumerate([10,0]):
    outline(d,'polygon',[(30+off,24+off),(92+off,20+off),(96+off,100+off),(34+off,104+off)],(250,240,220,255))
d.ellipse((60,70,92,102),fill=RED,outline=O,width=4); d.ellipse((66,76,86,96),fill=(255,170,140,255)); paste(3,glow(L,(255,140,110),a=70))
# 4 안전선 표식
L,d=cell(4); outline(d,'polygon',[(64,14),(104,34),(100,80),(64,110),(28,80),(24,34)],VIO); d.line([(40,66),(88,66)],fill=(255,240,200,255),width=8); d.line([(40,66),(88,66)],fill=O,width=2); paste(4,glow(L,(190,140,255)))
# 5 등잔 확정권
L,d=cell(5); outline(d,'rounded_rectangle',(18,32,110,96),(255,236,170,255),w=4); d.rectangle((18,32,40,96),fill=(240,180,60,255),outline=O,width=4)
lampflame(d,76,72,0.9); d.text((50,40),'100%',fill=(120,70,10,255)); paste(5,glow(L,(255,220,120)))
# 6 빛 옮김 돌
L,d=cell(6); outline(d,'ellipse',(16,52,62,98),VIO); outline(d,'ellipse',(66,30,112,76),VIO)
d.line([(48,62),(80,52)],fill=(255,240,200,255),width=6); d.polygon([(80,44),(92,52),(78,60)],fill=(255,240,200,255)); paste(6,glow(L,(190,140,255),a=80))
# 7 빛 조각 상자
L,d=cell(7); outline(d,'rectangle',(22,52,106,106),(170,110,60,255)); outline(d,'polygon',[(22,52),(40,30),(124,30),(106,52)],(200,140,80,255),w=4)
for x,y in [(46,40),(64,34),(82,40)]: d.polygon([(x,y-12),(x+6,y),(x,y+8),(x-6,y)],fill=(255,240,160,255),outline=O)
paste(7,glow(L,(255,230,140),a=80))
# 8~11 주문서
L,d=cell(8); scroll(d,(255,255,255,255),(220,220,232,255)); paste(8,L)
L,d=cell(9); scroll(d,(240,240,255,255),(130,130,216,255)); d.line([(42,58),(86,58)],fill=(130,130,216,255),width=6); paste(9,L)
L,d=cell(10); scroll(d,(255,240,248,255),(232,122,176,255)); d.line([(64,52),(64,72)],fill=(232,122,176,255),width=6); d.line([(54,62),(74,62)],fill=(232,122,176,255),width=6); paste(10,L)
L,d=cell(11); outline(d,'rounded_rectangle',(20,46,108,108),(220,170,90,255),w=4); d.line([(64,46),(64,108)],fill=O,width=4); d.line([(20,76),(108,76)],fill=O,width=4)
for x in (30,56,82): outline(d,'rounded_rectangle',(x,18,x+18,50),(255,248,224,255),w=3)
lampflame(d,96,40,0.5); paste(11,glow(L,(255,190,90),a=70))
# 12~17 전설 세트
L,d=cell(12); hook(d,(250,210,110,255),(255,244,200,255)); paste(12,glow(L,(255,190,90),a=90))
L,d=cell(13); chain(d,(250,210,110,255),(255,180,60,255)); paste(13,glow(L,(255,190,90),a=90))
L,d=cell(14); d.pieslice((22,30,106,114),180,360,fill=(200,90,50,255),outline=O,width=4); outline(d,'rounded_rectangle',(18,68,110,86),(250,230,190,255),w=4); outline(d,'ellipse',(54,10,74,30),(255,240,210,255)); paste(14,glow(L,(255,190,90),a=70))
L,d=cell(15); outline(d,'polygon',[(40,20),(88,20),(108,48),(98,110),(30,110),(20,48)],(140,90,50,255)); d.line([(64,24),(64,110)],fill=O,width=4)
for y in (54,74,94): d.ellipse((58,y-4,70,y+4),fill=GOLD)
paste(15,glow(L,(255,190,90),a=70))
L,d=cell(16); outline(d,'polygon',[(38,16),(70,16),(72,80),(108,90),(108,110),(34,110)],(120,70,40,255)); d.rectangle((38,16,70,30),fill=GOLD,outline=O,width=3)
for i in range(4): d.line([(40,44+i*12),(68,44+i*12)],fill=(220,170,110,255),width=3)
paste(16,glow(L,(255,190,90),a=70))
L,d=cell(17); ring(d,(250,200,90,255),(255,170,60,255)); lampflame(d,64,36,0.45); paste(17,glow(L,(255,190,90),a=90))
# 18~20 신화
L,d=cell(18); hook(d,(220,180,255,255),(255,240,200,255)); lampflame(d,92,44,0.7); paste(18,glow(L,(200,150,255),a=120))
L,d=cell(19); chain(d,(220,180,255,255),(255,200,90,255)); lampflame(d,103,22,0.6); paste(19,glow(L,(200,150,255),a=120))
L,d=cell(20); ring(d,(220,180,255,255),(255,236,180,255)); paste(20,glow(L,(200,150,255),a=120))
# 21 심지 · 22 일지 쪽 · 23 기름
L,d=cell(21); outline(d,'rectangle',(54,54,74,110),(240,228,200,255)); lampflame(d,64,46,1.2); paste(21,glow(L,(255,200,100)))
L,d=cell(22); paper(d,None,lambda d:lampflame(d,80,90,0.5)); paste(22,L)
L,d=cell(23); outline(d,'polygon',[(40,40),(88,40),(100,110),(28,110)],(200,140,50,255)); outline(d,'rectangle',(52,20,76,40),(150,100,50,255),w=3)
d.ellipse((44,62,68,86),fill=(255,230,150,255)); paste(23,glow(L,(255,200,100),a=80))
out=os.path.join(os.path.dirname(__file__),'..','assets','tower-items-v1.png'); im.save(out); print('saved',out,im.size)
