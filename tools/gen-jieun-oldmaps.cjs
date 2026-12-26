/* 1·2탄 맵의 땅 생김새(땅 높이·발판·사다리)를 뽑아 3탄 자료 src3/a1_oldmaps.js 를 만든다. 1·2탄 파일은 읽기만 한다.
   쓰는 법: node tools/gen-jieun-oldmaps.cjs  (playwright 필요) — 1·2탄 맵을 고쳤거나 쓸 맵을 더할 때만 */
const path=require('path'),fs=require('fs');const {chromium}=require('playwright');const ROOT=path.resolve(__dirname,'..');
const USE={'index.html':['town','p3c12lusen','hill1','arena','orma1','orma2','bela1','salgu','haran','gordin','rail','raid_cradle','p3c10cradle','hf_emptynest','p3c8bay','p3c12first','p2c12nox','hf_seedfield','p2c10nox','p2c5tiel','hf_tielreed','p2c6shade','p2c6city','hf_lineplain'],
 'geonnen/index.html':['g1c2rocks','g1c1pier','g2f_canal','g1c3hall','g1c4lamp','g2f_w22','g1c6irene','g3c8bell','g2f_w17','g2f_coffin','g1c7bay','g1c12dock','g2f_w23','g2f_port','g2c10harbor','g2f_w20']};
function conv(m){const {cols:C,rows:R,grid:g}=m,S=(r,c)=>g[r][c]==='#';
  /* 땅: 맨 아래에서 이어진 흙의 꼭대기. 바닥 높이를 0 으로 본다 */
  const top=[];for(let c=0;c<C;c++){let r=R;while(r>0&&S(r-1,c))r--;top.push(r);}
  const cnt={};for(let c=1;c<C-1;c++)cnt[top[c]]=(cnt[top[c]]||0)+1;const base=Math.max(...Object.keys(cnt).filter(r=>+r<R&&cnt[r]>C*.06).map(Number));
  const h=top.map((r,c)=>c===0||c===C-1||r>=R||base-r>12?null:base-r);for(let c=1;c<C-1;c++)if(h[c]==null)h[c]=h[c-1]||0;h[0]=h[1];h[C-1]=h[C-2];
  const plats=[],steps=[],isP=(r,c)=>/[=]/.test(g[r][c]);
  const landing=(r,c)=>{let q=r+1;while(q<R&&!S(q,c)&&!(isP(q,c)||(g[q][c]!=='.'&&(isP(q,c-1)||isP(q,c+1)))))q++;return q;};
  for(let r=3;r<base;r++){let c=1;while(c<C-1){const f=S(r,c)&&!(base-r<=h[c])&&!S(r-1,c);const run=/[=|H]/.test(g[r][c])||f;if(!run){c++;continue;}let e=c,has=false;while(e<C-1&&(/[=|H]/.test(g[r][e])||(S(r,e)&&!(base-r<=h[e])&&!S(r-1,e)))){if(g[r][e]==='='||S(r,e))has=true;e++;}
      if(has&&e-c<C*.9&&e-c>=2){plats.push([c,e,base-r]);
        /* 3탄에는 사다리가 없다: 한 번에 못 뛰는 사다리 자리에는 디딤단을 놓는다 */
        for(let q=c;q<e;q++)if(/[H|]/.test(g[r][q])){const b=Math.min(landing(r,q),base-h[q]),gap=b-r;if(gap>4){const n=Math.ceil(gap/3.7)-1;for(let i=1;i<=n;i++){const y=base-b+gap*i/(n+1),x=q+(i%2?1.6:-1.6);steps.push([+(x-1.6).toFixed(1),+(x+1.6).toFixed(1),+y.toFixed(2)]);}}}}
      c=e;}}
  const rle=[];for(const v of h){const l=rle[rle.length-1];if(l&&l[0]===v)l[1]++;else rle.push([v,1]);}
  return {n:m.name.replace(/^G\d+ · /,''),w:C,g:rle,p:plats,s:steps};}
(async()=>{const b=await chromium.launch(),out={};await Promise.all(Object.keys(USE).map(async f=>{const p=await b.newPage();await p.goto('file://'+path.join(ROOT,f));await p.waitForFunction(()=>typeof MAPS!=='undefined'&&Object.keys(MAPS).length>300);
  const d=await p.evaluate(L=>L.map(k=>{const m=MAPS[k];return [k,m&&{name:m.name,cols:m.cols,rows:m.rows,grid:m.grid}];}),USE[f]);for(const [k,m] of d){if(!m)throw new Error('맵이 없다: '+k);out[k]=conv(m);}}));await b.close();
 const L=[...USE['index.html'],...USE['geonnen/index.html']].map(k=>' '+k+':'+JSON.stringify(out[k]));
 fs.writeFileSync(path.join(ROOT,'src3/a1_oldmaps.js'),'/* 1·2탄 맵의 땅 생김새. 손으로 고치지 말 것 — node tools/gen-jieun-oldmaps.cjs 가 만든다.\n   n 맵 이름 · w 너비(칸) · g 땅 높이[높이, 칸 수] · p 발판[왼쪽, 오른쪽, 높이] · s 사다리 대신 놓은 디딤단 */\nconst OLDMAP={\n'+L.join(',\n')+'\n};\n');
 for(const k in out)console.log(k,out[k].n,'너비',out[k].w,'발판',out[k].p.length,'디딤단',out[k].s.length,'높이',[...new Set(out[k].g.map(a=>a[0]))].join());})();
