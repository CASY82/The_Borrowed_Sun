#!/bin/bash
# 3탄 외전 「지은 해 · 쿼터뷰」 산출물: src3/ 위에 src3q/ 를 덮어 oejeon/index.html 을 만든다.
# 같은 이름의 파일은 src3q 것을 쓴다. 스킬 표·아이템·저장 셈 등 나머지는 본편 3탄과 한 벌이다.
set -e
cd "$(dirname "$0")"
mkdir -p oejeon
python3 - <<'PY'
import json,base64,pathlib
# 옆으로 긴 지도 전용이라 쿼터뷰에서는 쓰지 않는 파일
SKIP={'a1_oldmaps.js','a2_oldworld.js'}
src={p.name:p for d in ('src3','src3q') for p in sorted(pathlib.Path(d).iterdir()) if p.name not in SKIP}
art={p.stem:base64.b64encode(p.read_bytes()).decode() for p in sorted(pathlib.Path('jieun/art').glob('*.webp'))}
def rd(n):
    text=src[n].read_text(encoding='utf-8')
    # 본편과 공유하는 UI에서 직접 출력하는 외전용 문구
    if n=='i2_rift_ui.js':
        text=text.replace("'적의 생기'","'적의 생명력'")
    if n=='e1_forge.js':
        text=text.replace(' · 불심 ',' · 주문력 ').replace(' · 손힘 ',' · 필요 힘 ').replace("'방어 '","'방어력 '")
    return text
w=json.dumps(json.loads(rd('world.json')),ensure_ascii=False,separators=(',',':'))
js="'use strict';\nconst WORLD="+w+';\nconst JIEUN_ART='+json.dumps(art)+';\n'+'\n'.join(rd(f) for f in sorted(src) if f.endswith('.js'))
open('/tmp/oejeon_all.js','w',encoding='utf-8').write(js)
page=rd('page.html').replace('/*CSS*/',rd('style.css')).replace('/*JS*/',js.replace('</script','<\\/script'))
open('oejeon/index.html','w',encoding='utf-8').write(page)
PY
node --check /tmp/oejeon_all.js
echo BUILD3Q_OK
