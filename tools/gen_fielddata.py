# 기획서 4장 표에서 사냥터 데이터(src/p5p_fielddata.js)를 만든다. 표를 고치면 다시 실행.
import re,json,sys
d=open('work/2026-11-29-expansion-design.md',encoding='utf-8').read()
n=lambda s:int(s.replace(',',''))
F=[]
for f in re.findall(r"^\| (F\d\d) \| (.+?) \(`(hf_\w+)`\) \| (.+?) \| `(\w+)` \| ([ABC]) \| (\d+)~(\d+) \| (.+?) \| (.+?) \|$",d,re.M):
    no,name,mid,reg,theme,typ,lo,hi,ent,tiers=f
    m=re.match(r"(\w+) \(c(\d+):(\d+)\)",ent)
    F.append(dict(no=no,name=name,id=mid,reg=reg,theme=theme,type=typ,lv=[int(lo),int(hi)],entry=[m.group(1),int(m.group(2)),int(m.group(3))] if m else None,tiers=[int(t) for t in re.findall(r"T(\d+)",tiers)]))
mobs={}
for r in re.findall(r"^\| (F\d\d) \| `(f\d\d[abc])` \| (.+?) \| (\d+) \| (\w+)( · 비행)? \| ([\d,]+) \| ([\d,]+) \| ([\d,]+) \| (\d+)~(\d+) \|$",d,re.M):
    mobs.setdefault(r[0],[]).append(dict(id=r[1],name=r[2],lv=int(r[3]),vk=r[4],fly=bool(r[5]),hp=n(r[6]),atk=n(r[7]),xp=n(r[8]),coin=[int(r[9]),int(r[10])]))
pal={p[0]:list(p[1:]) for p in re.findall(r"\| (F\d\d) \| (#\w{6}) · (#\w{6}) · (#\w{6}) \|",d)}
boss={}
for b in re.findall(r"^\| (F\d\d) \| `(f\d\dboss)` \| (.+?) \| (\d+) \| (\w+) · s([\d.]+) \| ([\d,]+)(?: \(×40\))? \| (\d+) \| ([\d,]+)(?: \(×25\))? \| ([\d,]+)~([\d,]+)(?: \(×15\))? \| 실제 시간 (\d+)(분|시간) \|$",d,re.M):
    boss[b[0]]=dict(id=b[1],name=b[2],lv=int(b[3]),vk=b[4],s=float(b[5]),hp=n(b[6]),atk=int(b[7]),xp=n(b[8]),coin=[n(b[9]),n(b[10])],re=int(b[11])*(60 if b[12]=='분' else 3600))
mat={m[0]:dict(mat=m[1].strip(),target=m[2].strip()) for m in re.findall(r"\| (F\d\d) \| ([^|]+?) \| ([^|]+?) 외 \|",d)}
for f in F:
    f['mobs']=mobs[f['no']];f['pal']=pal[f['no']];f['boss']=boss.get(f['no']);f.update(mat[f['no']])
assert len(F)==25 and all(len(f['mobs'])==3 for f in F)
open('src/p5p_fielddata.js','w',encoding='utf-8').write('/* ===== 사냥터 데이터 F01~F25 (tools/gen_fielddata.py가 기획서 4장 표에서 생성) ===== */\nconst FIELDS='+json.dumps(F,ensure_ascii=False,separators=(',',':')).replace('},{"no"','},\n{"no"')+';\n')
print('ok',len(F))
