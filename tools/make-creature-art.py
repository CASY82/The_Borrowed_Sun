"""Build the original pixel creature atlas used by the world renderer."""
from PIL import Image, ImageDraw, ImageFilter

NAMES = ['norm', 'burnt', 'red', 'shadow', 'boss', 'dog', 'crab', 'bat',
         'moth', 'wisp', 'golem', 'doll', 'mask', 'bird', 'fish', 'book',
         'gear', 'plant', 'lamp', 'kleg', 'pbat', 'mossb']
PALETTES = [('#647bad','#293452','#bfeeff'),('#aa6755','#402831','#ffd28a'),
 ('#c9555c','#58232e','#ffe4b2'),('#77778c','#252533','#d9d9e8'),
 ('#8269b0','#2a2350','#f6e4ff'),('#887665','#3b322d','#f5ca8c'),
 ('#658aa3','#233e52','#d4f6ff'),('#826f9c','#302744','#eff4ff'),
 ('#8ab6aa','#335e67','#ebffda'),('#9ad7df','#426b91','#ffffca'),
 ('#b4a48c','#544d50','#fbecbd'),('#b29383','#493c4c','#fff1bf'),
 ('#bfb2a6','#3c354c','#f6e8d9'),('#809bae','#394666','#ffffff'),
 ('#75aaba','#274652','#e7ffff'),('#bda67f','#584450','#ffebba'),
 ('#b9a17e','#484457','#fff0b1'),('#7dba8a','#355342','#f9eebe'),
 ('#d9ad77','#674653','#fff8ad'),('#a79b84','#51474a','#ffde9a'),
 ('#8f84a5','#332d53','#f9eaff'),('#88a978','#354d3e','#d9ffa9')]
out = Image.new('RGBA', (64 * 6, 64 * 4))
for index, name in enumerate(NAMES):
    hi, dark, light = PALETTES[index]
    im = Image.new('RGBA', (32, 32)); d = ImageDraw.Draw(im)
    ellipse = lambda box, col: d.ellipse(box, fill=col)
    poly = lambda pts, col: d.polygon(pts, fill=col)
    rect = lambda box, col: d.rectangle(box, fill=col)
    if name in ('norm','burnt','red','shadow','boss','mossb'):
        for x in (8,13,20,24): rect((x,22,x+2,28),dark)
        ellipse((4,11,28,26),dark); ellipse((5,9,27,23),hi)
        for x in (7,12,20,25): poly([(x,12),(x+2,5),(x+4,13)],hi)
        for x in range(8,25,4): rect((x,11,x+1,12),light)
        if name=='mossb':
            for x in (7,14,22): poly([(x,10),(x+2,3),(x+4,10)],'#6dbb75')
    elif name=='dog':
        for x in (7,13,21,26): rect((x,20,x+2,28),dark)
        poly([(4,14),(10,10),(23,12),(27,18),(23,23),(8,22)],hi)
        poly([(20,12),(25,5),(25,14),(29,12),(30,20),(26,21)],dark)
        poly([(25,10),(27,4),(28,15)],hi); rect((27,16,28,17),light)
    elif name=='crab':
        for x in (6,10,20,24): poly([(x,21),(x-3,27),(x,26),(x+3,21)],dark)
        ellipse((8,13,24,24),hi)
        for x in (3,24): poly([(x,14),(x+4,9),(x+6,15),(x+4,21)],hi)
        for x in (12,19): rect((x,10,x+1,15),dark)
    elif name in ('bat','pbat','moth','bird'):
        wing = '#967bac' if name=='pbat' else hi
        poly([(16,14),(3,8),(1,18),(8,15),(12,22),(16,18)],wing)
        poly([(16,14),(29,8),(31,18),(24,15),(20,22),(16,18)],wing)
        ellipse((12,12,20,23),dark); ellipse((13,13,19,19),hi)
        for x in (13,18): poly([(x,14),(x,9),(x+2,14)],dark)
        if name=='moth':
            ellipse((3,10,13,19),light); ellipse((19,10,29,19),light)
        if name=='bird': poly([(18,20),(26,23),(19,24)],light)
    elif name=='fish':
        poly([(6,17),(1,10),(1,24)],hi); ellipse((6,11,28,24),hi)
        poly([(12,12),(18,5),(21,12)],dark); poly([(12,23),(18,29),(22,22)],dark)
        rect((23,15,25,17),light)
    elif name=='wisp':
        for x in (7,13,21): poly([(x,24),(x+3,7),(x+7,24)],hi)
        ellipse((9,12,24,26),dark); ellipse((11,10,23,23),hi)
    elif name=='golem':
        for x in (8,21): rect((x,23,x+4,28),dark)
        rect((7,10,25,25),hi); rect((10,5,22,13),dark)
        for x in (3,26): rect((x,13,x+4,23),hi)
        for x in (12,19): rect((x,13,x+1,17),light)
        poly([(14,20),(19,18),(17,24)],dark)
    elif name=='doll':
        rect((11,19,14,28),dark);rect((19,19,22,28),dark)
        poly([(9,12),(23,12),(26,22),(6,22)],hi)
        ellipse((10,4,22,16),hi);rect((12,7,20,8),light)
    elif name=='mask':
        poly([(8,8),(24,8),(27,23),(19,29),(9,24),(5,17)],dark)
        ellipse((10,7,22,21),light);rect((12,17,20,18),hi)
    elif name=='book':
        poly([(5,6),(16,9),(27,6),(27,27),(16,24),(5,27)],dark)
        poly([(7,8),(15,11),(15,22),(7,24)],hi)
        poly([(17,11),(25,8),(25,24),(17,22)],hi)
        rect((15,9,17,25),light)
    elif name=='gear':
        for x in range(5,28,5): rect((x,6,x+2,27),hi)
        for y in range(6,28,5): rect((5,y,27,y+2),hi)
        ellipse((8,8,24,24),dark); ellipse((11,11,21,21),hi);ellipse((14,14,18,18),dark)
    elif name=='plant':
        for x in (10,19): rect((x,21,x+2,28),dark)
        ellipse((7,13,25,25),hi)
        for x in (9,17,23): poly([(x,15),(x+2,4),(x+5,16)],light)
    elif name=='lamp':
        rect((10,24,22,27),dark);rect((12,8,20,24),hi)
        ellipse((11,5,21,13),dark);ellipse((13,8,19,20),light)
        rect((9,20,23,22),dark)
    elif name=='kleg':
        for x in (5,12,20,27): rect((x,14,x+2,29),dark)
        ellipse((8,9,24,22),hi);poly([(13,12),(16,2),(18,12)],light)
    # Consistent eye glints, shaded lower edge and a one-pixel dark silhouette.
    if name not in ('gear','book'):
        for x in (12,19): rect((x,16,x+2,18),light);rect((x+1,18,x+2,19),'#1d2437')
    alpha = im.getchannel('A')
    outline = alpha.filter(ImageFilter.MaxFilter(3))
    base = Image.new('RGBA', im.size, '#10131f');base.putalpha(outline)
    base.alpha_composite(im)
    sprite = base.resize((64,64),Image.Resampling.NEAREST)
    out.alpha_composite(sprite,((index%6)*64,(index//6)*64))
out.save('assets/creatures-v1.png', optimize=True)
