#!/bin/bash
# 3탄 「지은 해」 산출물: src3/ → jieun/index.html. 1·2탄(build.sh, src/)과는 아무것도 나누지 않는다.
set -e
cd "$(dirname "$0")"
mkdir -p jieun
python3 - <<'PY'
import glob,json,base64,pathlib
art={p.stem:base64.b64encode(p.read_bytes()).decode() for p in sorted(pathlib.Path('jieun/art').glob('*.webp'))}
rd=lambda p:open(p,encoding='utf-8').read()
w=json.dumps(json.loads(rd('src3/world.json')),ensure_ascii=False,separators=(',',':'))
js="'use strict';\nconst WORLD="+w+';\nconst JIEUN_ART='+json.dumps(art)+';\n'+'\n'.join(rd(f) for f in sorted(glob.glob('src3/*.js')))
open('/tmp/jieun_all.js','w',encoding='utf-8').write(js)
page=rd('src3/page.html').replace('/*CSS*/',rd('src3/style.css')).replace('/*JS*/',js.replace('</script','<\\/script'))
open('jieun/index.html','w',encoding='utf-8').write(page)
PY
node --check /tmp/jieun_all.js
echo BUILD3_OK
