/* 무작위 조작: 키·화면 단추·맵 이동·날짜 넘김·쓰러짐·저장을 마구 섞고, 매번 지켜져야 할 규칙(점수 합·물건 개수·체력 범위·벽 속·이상한 글자)을 살핀다. node tools/audit-fuzz.cjs <1|2> <0 새 게임|1 중반|2 끝> <씨앗> <횟수> */
const H=require('./lib-headless.cjs'),fs=require('fs');const [g,st,seed,ops]=process.argv.slice(2).map(Number);
const T=new Map();let ctxInfo='';const note=(k,d)=>{const o=T.get(k)||{n:0,d};o.n++;T.set(k,o);};
const bad=/undefined|NaN|\[object|\bnull\b|Infinity/;
const r=H(g,{storage:g===2?H.unlock():new Map(),seed,texts:t=>{if(bad.test(t))note('글자 '+t.slice(0,60),ctxInfo);}});
r(fs.readFileSync(__dirname+'/lib-headless-setup.js','utf8'));r(`__setup(${g},${st})`);
r(`globalThis.__sp=()=>{const o={};for(const id in C){if(${g}===2&&id!=='seon')continue;const c=C[id];o[id]={ap:c.apFree+Object.values(c.ap).reduce((a,b)=>a+b,0),sp:c.spFree+Object.values(c.sk).reduce((a,b)=>a+(+b||0),0)};}return o;};
globalThis.__cnt=()=>{const o={};const add=(id,n)=>{o[id]=(o[id]||0)+n;};for(const x of S.inv.equip)add(iid(x),1);for(const id in C)for(const s in C[id].eq)if(C[id].eq[s])add(iid(C[id].eq[s]),1);for(const t of ['use','etc'])for(const k in S.inv[t])add(k,S.inv[t][k]);for(const m of S.inv.mail||[])add(iid(m.id),m.n);for(const x of S.inv.mate||[])add(iid(x),1);if(S.g2&&S.g2.meq)for(const k in S.g2.meq)for(const s in S.g2.meq[k]){const x=S.g2.meq[k][s];if(x)add(iid(x),1);}return o;};
globalThis.__inv=()=>{const B=[];const F=Number.isFinite;if(!F(S.coins)||S.coins<0)B.push('광닢 '+S.coins);else if(S.coins%1)B.push('광닢 소수 '+S.coins);if(!F(S.xp)||S.xp<0)B.push('경험치 '+S.xp);if(!F(P.x+P.y+P.vx+P.vy))B.push('위치 NaN');
 for(const id in C){const c=C[id];if(!F(c.hp+c.L+c.D))B.push(id+' NaN');if(c.hp<0||c.hp>c.st.hpMax+1)B.push(id+' HP '+c.hp+'/'+c.st.hpMax);if(c.L<-.01||c.L>c.st.Lmax+.01)B.push(id+' 광 '+c.L+'/'+c.st.Lmax);if(c.D<0||c.D>c.limit+3)B.push(id+' 빚 '+c.D);if(c.apFree<0||c.spFree<0)B.push(id+' 남은 점수 음수 '+c.apFree+' '+c.spFree);
  for(const k in c.sk)if(!(c.sk[k]>=0)||c.sk[k]>((SKILLS[id].find(s=>s.id===k)||{}).max||99))B.push(id+' 스킬 단계 '+k+' '+c.sk[k]);for(const s in c.eq)if(c.eq[s]&&!ITEMS[iid(c.eq[s])])B.push('없는 장비 '+s);}
 for(const t of ['use','etc'])for(const k in S.inv[t]){if(!ITEMS[k])B.push('없는 아이템 '+k);if(!(S.inv[t][k]>0)||S.inv[t][k]%1)B.push('개수 '+k+' '+S.inv[t][k]);}
 if(P.x<-2||P.x>M.cols*TS+2||P.y>M.rows*TS+60)B.push('맵 밖 '+M.id+' '+[P.x|0,P.y|0]);{const cx=Math.floor((P.x+P.w/2)/TS),cy=Math.floor((P.y+P.h/2)/TS);if(isSolid(cx,cy))B.push('벽 속 '+M.id+' @'+[cx,cy]);}
 if(!MAPS[S.map]||M.id!==S.map)B.push('맵 어긋남');return B;};`);
const rnd=()=>r('__rnd()');let trail=[];const act=(name,code)=>{trail.push(name);if(trail.length>14)trail.shift();ctxInfo=trail.join(' > ');try{return r(code);}catch(e){note('예외 '+String(e.message).slice(0,140),ctxInfo+' :: '+(e.stack||'').split('\n').slice(1,4).join(' '));return null;}};
r(`globalThis.__day=0;{const D=Date;globalThis.Date=class extends D{constructor(...a){if(a.length)super(...a);else super(D.now()+__day*864e5);}static now(){return D.now()+__day*864e5;}};}`);r('ItemCatalog.open=()=>{}');const WINS=[...new Set([...fs.readFileSync(__dirname+(g===1?'/../index.html':'/../geonnen/index.html'),'utf8').matchAll(/S\.win\s*={2,3}\s*'(\w+)'/g)].map(m=>m[1]))];
const KEYS=r.J("[...new Set(Object.values(KEYMAP))]");
for(let i=0;i<ops;i++){
 const b=r.J('__sp()'),c0=r.J('__cnt()'),coin0=r('S.coins'),lv0=r('S.lv');const x=rnd();let name;
 if(x<.62){const n=act('그리기','renderWorld();renderHUD();S.hits.length');const hi=r('(()=>{const L=S.hits.map((h,i)=>i).filter(i=>S.hits[i].fn);return L.length?L[__rnd()*L.length|0]:-1})()');if(hi>=0){name=r(`(()=>{const h=S.hits[${hi}];return (S.win||S.state)+' 누름 '+(h.x|0)+','+(h.y|0)+' '+String(h.fn).replace(/\\s+/g,' ').slice(0,70)})()`);act(name,`(()=>{const h=S.hits[${hi}];mouse.x=h.x+h.w/2;mouse.y=h.y+h.h/2;for(let i=S.hits.length-1;i>=0;i--){const q=S.hits[i];if(mouse.x>=q.x&&mouse.x<q.x+q.w&&mouse.y>=q.y&&mouse.y<q.y+q.h){if(q.fn){q.fn();return;}if(!q.tp)return;}}})()`);}}
 else if(x<.9){const k=KEYS[rnd()*KEYS.length|0];name=r("(S.win||S.state)")+' 키 '+k;act(name,`press('${k}');step(1/60);for(const k in pressed)pressed[k]=false;for(let i=0;i<${rnd()*20|0};i++)step(1/60);release('${k}');`);}
 else if(x<.905){name='아무 맵';act(name,`(()=>{if(S.state!=='play')return;const L=Object.keys(MAPS).filter(id=>${g}===1?!/^g[123]c|^g2/.test(id):/^g[123]c|^g2f/.test(id));goMap(L[__rnd()*L.length|0]);for(let i=0;i<80;i++)step(1/60);})()`);name='아무 맵 '+r('M.id');trail[trail.length-1]=name;}
 else if(x<.915){name='전투';act(name,`(()=>{for(let k=0;k<12&&S.state==='play';k++){const L=enemies.filter(e=>!e.gone);const e=L[__rnd()*L.length|0];if(e){P.x=e.x-14;P.y=e.y+e.h-P.h;P.face=1;}const c=['attack','sk1','sk2','sk3','sk4','claim','repay','tag'][__rnd()*8|0];pressed[c]=true;for(let i=0;i<15;i++){step(1/60);for(const q in pressed)pressed[q]=false;}}})()`);}
 else if(x<.918){name='날짜 넘김';act(name,'__day++');}
 else if(x<.921){name='즉사';act(name,"if(S.state==='play'){for(const id in C){C[id].hp=1;C[id].buf={};}P.inv=0;P.dashT=0;hurtPlayer(99999,P.x,true);hurtPlayer(99999,P.x,true);}");}
 else if(x<.93){name='여러 초 진행';act(name,`keys.right=__rnd()<.5;keys.left=!keys.right;for(let i=0;i<150;i++){step(1/60);for(const k in pressed)pressed[k]=false;}keys.left=keys.right=false;`);}
 else if(x<.95){name='맵 이동';act(name,`(()=>{if(S.state!=='play')return;const L=visPortals();if(!L.length)return;const p=L[__rnd()*L.length|0];P.x=p.c*TS+3;P.y=(p.r+1)*TS-P.h;useThing({k:'portal',p});for(let i=0;i<80;i++)step(1/60);})()`);}
 else if(x<.955){const w=WINS[rnd()*WINS.length|0];name='창 '+w;act(name,`if(S.state==='play'){${w==='enhance'?'openEnhance()':`S.win='${w}';if('${w}'==='shop'&&!S.shopList)S.shopList=typeof HUB_SHOP==='function'?HUB_SHOP():null`}}`);}
 else if(x<.97){name='대화 상대';act(name,`(()=>{if(S.state!=='play')return;const L=visNPCs();if(!L.length)return;const n=L[__rnd()*L.length|0];P.x=n.c*TS+3;P.y=(n.r+1)*TS-P.h;S.win=null;npcTalk(n.id);})()`);}
 else if(x<.985){name='타이머';act(name,'0');const L=r.timers.splice(0);for(const t of L)try{t.f();}catch(e){note('타이머 예외 '+e.message.slice(0,120),ctxInfo+(e.stack||'').split('\n')[1]);}}
 else {name='저장·불러오기';act(name,"if(S.state==='play'||S.state==='pause'){save();continueGame();}");}
 for(const m of r.J('__inv()'))note('규칙 '+m.replace(/-?\d{3,}(\.\d+)?/g,'#'),m+' | '+ctxInfo);
 const lv1=r('S.lv'),a=r.J('__sp()');if(lv1===lv0)for(const id in a){if(a[id].ap!==b[id].ap)note('AP 합 '+id+' '+(a[id].ap>b[id].ap?'늘어남':'줄어듦'),b[id].ap+'→'+a[id].ap+' | '+ctxInfo);if(a[id].sp!==b[id].sp)note('SP 합 '+id+' '+(a[id].sp>b[id].sp?'늘어남':'줄어듦'),b[id].sp+'→'+a[id].sp+' | '+ctxInfo);}
 const c1=r.J('__cnt()'),coin1=r('S.coins');if(/누름/.test(name||'')&&!/talk/.test(name)){const up=[],dn=[];for(const k of new Set([...Object.keys(c0),...Object.keys(c1)])){const d=(c1[k]||0)-(c0[k]||0);if(d>0)up.push(k+'+'+d);if(d<0)dn.push(k+d);}
  if(up.length&&!dn.length&&coin1>=coin0)note('공짜 물건 '+name.replace(/\d+,\d+/,'').slice(0,60),up.slice(0,4)+' 광닢 '+coin0+'→'+coin1);
  if(dn.length&&!up.length&&coin1<=coin0)note('물건만 사라짐 '+name.replace(/\d+,\d+/,'').slice(0,60),dn.slice(0,4)+' 광닢 '+coin0+'→'+coin1);
  if(up.length&&coin1<coin0&&!/buy|enh/.test(name))note('구매? '+name.replace(/\d+,\d+/,'').slice(0,60),up.slice(0,4)+' '+(coin1-coin0));
  if(!up.length&&!dn.length&&coin1!==coin0)note('광닢만 바뀜 '+(coin1>coin0?'+':'-')+name.replace(/\d+,\d+/,'').slice(0,60),coin0+'→'+coin1);}
 if(r("S.state")==='dead')act('부활','S.deadT=0;respawn()');if(r("S.state")==='title'){act('타이틀','loadData()?continueGame():newGame()');}
 if(i%60===59){const s=r(`(()=>{let n=0;S.win=null;while(S.state!=='play'&&n++<400){pressed.esc=S.state!=='pause'||true;pressed.ok=true;step(1/60);for(const k in pressed)pressed[k]=false;if(S.talk&&S.talk.choices&&S.talk.i>=S.talk.lines.length-1){const c=S.talk.choices[S.talk.choices.length-1];S.talk=null;S.state='play';c.fn();}}return S.state;})()`);if(s!=='play')note('못 빠져나옴 '+s,ctxInfo);}
}
for(const e of r.errs)note(e.slice(0,160),'');
console.log(JSON.stringify([...T].map(([k,v])=>[k,v.n,v.d])));
