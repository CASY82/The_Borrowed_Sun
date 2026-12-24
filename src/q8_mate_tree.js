/* ===== 2탄 · 동료 스킬 트리 (사용자 요청 2026-12-11: 디아블로 4 용병처럼 동료 스킬을 직접 찍기) · 기술 연출 · 손님 보강 · 사이드 기술 =====
   동료마다 고유 기술(핵심) 하나 + 네 단계. 단계는 새벽 레벨(10·16·22·30)로 열리고, 단계마다 둘 중 하나를 고른다.
   고른 것은 싸움이 끝나면 언제든 무료로 바꾼다(동료 관리 창 H → 「기술」 탭). 효과는 g2TV(동료, 키, 기본값)로 읽는다. */
const G2MT_LV=[10,16,22,30];
const G2_TREE={
  miru:[
    [{n:'넓은 덮개',d:'몸빛 덮개 보호막 20% → 28%',fx:{shield:1.4}},{n:'따뜻한 구슬',d:'회복 구슬 회복량 +50%',fx:{heal:1}}],
    [{n:'덮개가 풀리면',d:'보호막이 깨질 때 그 동료 HP 10% 회복',fx:{shieldHeal:1}},{n:'먼저 일으키기',d:'미루가 쓰러진 동료를 일으키는 시간 6초 → 3.5초',fx:{revive:1}}],
    [{n:'살구빛 걸음',d:'덮개를 두른 동료 이동 속도 +20%',fx:{coverSpd:1}},{n:'매듭 같이 묶기',d:'싸우는 중 매듭 보충 20초 → 14초',fx:{knot:1}}],
    [{n:'다시 덮기',d:'몸빛 덮개 재사용 −30%',fx:{cd:0.7}},{n:'매일 밤 부르기',d:'새벽의 받기('+KT.claim+') 광 +15%',fx:{recv:1}}]],
  tesa:[
    [{n:'두 장 읽기',d:'이름 읽기가 곁의 적 하나에도 (최대 2)',fx:{two:1}},{n:'깊이 읽기',d:'이름 읽기 막 −30% → −45%',fx:{cut:0.45}}],
    [{n:'셈 표시',d:'읽힌 적이 받는 피해 더 +12%',fx:{mark2:1}},{n:'장부 던지기',d:'기본 공격이 뒤의 적 하나를 꿰뚫음 (50%)',fx:{pierce:1}}],
    [{n:'빈칸 메우기',d:'읽힌 시간 6초 → 10초',fx:{readT:10}},{n:'붓 끈',d:'이름 읽기 재사용 −25%',fx:{cd:0.75}}],
    [{n:'이름 줄',d:'고임을 읽으면 가장 가까운 동료 빛 +1단',fx:{lineGive:1}},{n:'셈지기의 눈',d:'읽힌 엘리트·보스의 공격 −20%',fx:{weak:1}}]],
  ina:[
    [{n:'물살 일곱',d:'물살 화살 5발 → 7발',fx:{volley:7}},{n:'긴 메아리',d:'따라 하기 위력 60% → 85%',fx:{echoPow:1.42}}],
    [{n:'거리 두기',d:'사거리 200 → 240',fx:{range:240}},{n:'잠기는 화살',d:'기본 공격이 적을 0.3초 묶고 느리게',fx:{slow:1}}],
    [{n:'오래 듣기',d:'따라 하기 창 3초 → 5초',fx:{echoWin:5}},{n:'그림자 사냥',d:'에코가 기본 공격을 30%로 한 번 더',fx:{shadow:1}}],
    [{n:'빠른 시위',d:'공격 속도 +20%',fx:{aspd:1}},{n:'에코의 목소리',d:'따라 하면 원래 쓴 동료의 재사용 절반',fx:{echoCd:1}}]],
  goram:[
    [{n:'넓은 불',d:'도발 반경 260 → 380',fx:{tauntR:380}},{n:'단단한 뼈',d:'버팀 받는 피해 −40% → −55%',fx:{armor:0.45}}],
    [{n:'길게 타는 불',d:'도발 6초 → 9초',fx:{tauntT:1.5}},{n:'망치 울림',d:'망치가 적을 0.6초 기절',fx:{stun:1}}],
    [{n:'불 곁에서',d:'도발하는 동안 파티 HP 10% 천천히 회복',fx:{warm:1}},{n:'뼈배 장인',d:'최대 HP +20%',fx:{hp:1.2}}],
    [{n:'불을 다시 나누자',d:'재사용 −30%',fx:{cd:0.7}},{n:'앞에 선다',d:'새벽 HP 50% 아래면 새벽 앞으로 뛰어들어 4초 도발 (20초마다)',fx:{guard:1}}]]};
function g2TreeOf(mid){S.g2.mtree=S.g2.mtree||{};return S.g2.mtree[mid]=S.g2.mtree[mid]||{};}
function g2MissingTier(mid,tier){
  const choices=g2TreeOf(mid);
  for(let i=0;i<tier;i++)if(!G2_TREE[mid][i][choices[i]])return i+1;
  return 0;
}
function g2TV(mid,key,def){const T=G2_TREE[mid];if(!T||!S.g2)return def;const p=g2TreeOf(mid);let v=def;for(let i=0;i<T.length;i++){if(S.lv<G2MT_LV[i])break;const c=p[i];if(!T[i][c])break;const fx=T[i][c].fx;if(key in fx)v=fx[key];}return v;}
function g2TreePick(mid,tier,c){if(S.lv<G2MT_LV[tier]){toast('Lv '+G2MT_LV[tier]+'에 열린다',1.4);return;}if(S.g2.combatT>0){toast('싸움이 끝나면 바꿀 수 있다',1.4);return;}
  const missing=g2MissingTier(mid,tier);
  if(missing){toast(missing+'단 기술을 먼저 고르세요',1.4);return;}
  const p=g2TreeOf(mid);p[tier]=c;const m=G2_MSTORE[mid];if(m)mateCalc(m);toast(MATES[mid].name+' · '+G2_TREE[mid][tier][c].n,1.4);save();}
function g2TreeOpen(mid){const T=G2_TREE[mid];if(!T)return 0;let n=0;for(let i=0;i<T.length;i++)if(S.lv>=G2MT_LV[i]&&!g2MissingTier(mid,i)&&g2TreeOf(mid)[i]==null)n++;return n;}
/* 저장 */
{const _in=g2InitState;g2InitState=function(o){_in(o);o=o||{};S.g2.mtree=o.mtree||{};
 for(const mid of Object.keys(S.g2.mtree))if(G2_TREE[mid]){
  const picks=S.g2.mtree[mid];
  for(let i=0;i<G2_TREE[mid].length;i++)if(g2MissingTier(mid,i))delete picks[i];
 }
 S.g2.side=o.side||{};S.g2.dshield=null;S.g2.guardT=0;};}
{const _sz=g2Serialize;g2Serialize=function(){const o=_sz();o.mtree=S.g2.mtree;o.side=S.g2.side;return o;};}
/* 단계가 새로 열리면 알려 준다 */
{const _gx=gainXP;gainXP=function(n,...a){const lv=S.lv;_gx(n,...a);if(g2On()&&S.lv>lv&&G2MT_LV.some(l=>lv<l&&S.lv>=l))hint('g2tree'+S.lv,'동료 기술 단계가 열렸다 — '+KT.g2Mates+' 동료 관리 창 「기술」에서 둘 중 하나를 고른다');};}

/* ---------- 「기술」 탭 ---------- */
function g2DrawTreeTab(x,y,w,h,R){const G=S.g2,ids=R.filter(id=>G2_TREE[id]);if(!ids.length)return;const id=ids[Math.min(G.mwSel,ids.length-1)]||ids[0],d=MATES[id],T=G2_TREE[id],p=g2TreeOf(id),fight=G.combatT>0;
  btn(x+14,y+72,28,24,'◀',()=>{G.mwSel=(Math.min(G.mwSel,ids.length-1)+ids.length-1)%ids.length;});btn(x+214,y+72,28,24,'▶',()=>{G.mwSel=(Math.min(G.mwSel,ids.length-1)+1)%ids.length;});
  txt(d.name+' · '+G2_ROLE[d.role],x+128,y+90,15,'#3a2a10','center','900');const op=g2TreeOpen(id);if(op)txt('고를 수 있는 단계 '+op,x+w-20,y+90,12,'#c8341a','right','800');
  rr(x+14,y+102,w-28,40,6,'#f2e2c0','#c8a060');g2NodeIcon(id,-1,x+22,y+106);txt('핵심 · '+d.skill.name,x+60,y+118,13,'#3a2a10','left','900');txtFit(G2_SKDESC[id]||'',x+60,y+135,w-90,11,'#5a4a30','600');
  T.forEach((row,i)=>{const cy=y+150+i*66,missing=g2MissingTier(id,i),open=S.lv>=G2MT_LV[i]&&!missing;u.strokeStyle='#c8a060';u.lineWidth=2;u.beginPath();u.moveTo(x+w/2,cy-8);u.lineTo(x+w/2,cy);u.stroke();
    txt((i+1)+'단',x+30,cy+26,14,open?'#3a2a10':'#9a8a70','center','900');txt('Lv '+G2MT_LV[i],x+30,cy+44,10,open?'#7a6a50':'#a8987e','center','700');
    row.forEach((nd,c)=>{const nx=x+58+c*266,on=open&&p[i]===c,dis=!open||fight;rr(nx,cy,258,58,8,on?'#ffe2a6':open?'#fffaf0':'#e4dccc',on?'#d88a2a':'#c8b48a');
      u.globalAlpha=open?1:0.45;g2NodeIcon(id,i*2+c,nx+8,cy+12);txt(nd.n,nx+48,cy+22,13,'#3a2a10','left','900');txtFit(nd.d,nx+48,cy+42,200,11,'#5a4a30','600');u.globalAlpha=1;
      if(on)txt('고름',nx+250,cy+20,10,'#c86a1a','right','900');hit(nx,cy,258,58,()=>{if(!dis)g2TreePick(id,i,c);else if(missing)toast(missing+'단 기술을 먼저 고르세요',1.4);else if(!open)toast('Lv '+G2MT_LV[i]+'에 열린다',1.2);else toast('싸움이 끝나면 바꿀 수 있다',1.2);},nd.n+' — '+nd.d);});});
  txt(fight?'싸움이 끝나면 바꿀 수 있다':'단계마다 하나 · 언제든 무료로 다시 고른다 · 편성에서 빠져도 그대로',x+w/2,y+h-14,11,fight?'#a8501a':'#7a6a50','center','600');}
/* 노드 그림 (32×32 도트, 동료 색 + 기호) */
const G2_NIC={};
/* 노드마다 다른 그림: 12×12 격자 글리프(#=주색, o=밝은색) */
const G2_GLY={
 shield:['....####....','..########..','.##oooooo##.','.#oooooooo#.','.#oooooooo#.','.#oooooooo#.','..#oooooo#..','..#oooooo#..','...#oooo#...','....#oo#....','.....##.....','............'],
 orb:['............','....####....','..##oooo##..','..#oooooo#..','.#oo##oooo#.','.#oo#ooooo#.','.#oooooooo#.','..#oooooo#..','..##oooo##..','....####....','............','............'],
 heart:['............','.###....###.','#ooo#..#ooo#','#oooo##oooo#','#oooooooooo#','.#oooooooo#.','..#oooooo#..','...#oooo#...','....#oo#....','.....##.....','............','............'],
 rise:['.....##.....','....#oo#....','...#oooo#...','..#oooooo#..','.....oo.....','.....oo.....','..##.oo.##..','.#oo#oo#oo#.','.#oooooooo#.','..#oooooo#..','...######...','............'],
 foot:['.##.........','#oo#........','#oo#....##..','.##....#oo#.','.......#oo#.','..##....##..','.#oo#.......','.#oo#...##..','..##...#oo#.','.......#oo#.','........##..','............'],
 knot:['............','..##....##..','.#oo#..#oo#.','.#o.o##o.o#.','..#.oooo.#..','...#oooo#...','...#oooo#...','..#.oooo.#..','.#o.o##o.o#.','.#oo#..#oo#.','..##....##..','............'],
 loop:['............','...######...','..#oooooo#..','.#o#....#o#.','.#o#.....o#.','.#o#....###.','.#o#....#o#.','.#o#.....#..','..#o#.......','...#oooo#...','....####....','............'],
 moon:['............','....###.....','..##oo#.....','.#ooo#......','.#oo#.......','#ooo#.......','#ooo#.......','.#ooo#....#.','.#oooo####..','..##oooooo#.','....######..','............'],
 page:['.#########..','.#ooooooo##.','.#o#####o#o#','.#ooooooo###','.#o######o#.','.#ooooooo.#.','.#o######o#.','.#ooooooo.#.','.#o####oo.#.','.#ooooooo.#.','.##########.','............'],
 two:['#######.....','#ooooo#.....','#o###o#####.','#ooooo#ooo#.','#o###o###o#.','#ooooo#ooo#.','######o##o#.','.....#ooooo#','.....#o###o#','.....#ooooo#','.....#######','............'],
 eye:['............','............','...######...','.##oooooo##.','#oooo##oooo#','#ooo####ooo#','#oooo##oooo#','.##oooooo##.','...######...','............','............','............'],
 arrow:['.........##.','........#oo#','.......#oo#.','......#oo#..','.....#oo#...','#...#oo#....','##.#oo#.....','.##oo#......','..#oo#......','.#o##o#.....','#o#..#o#....','.#....#.....'],
 hour:['.##########.','..#oooooo#..','..#oooooo#..','...#oooo#...','....#oo#....','.....##.....','....#..#....','...#.oo.#...','..#.oooo.#..','..#oooooo#..','.##########.','............'],
 tie:['............','....####....','...#oooo#...','...#o##o#...','....#oo#....','.....##.....','....#oo#....','...#oooo#...','..#oooooo#..','.#oooooooo#.','.##########.','............'],
 star:['.....##.....','.....##.....','....#oo#....','#####oo#####','.#oooooooo#.','..#oooooo#..','...#oooo#...','..#oo##oo#..','.#oo#..#oo#.','.##......##.','............','............'],
 ray:['.....##.....','.#...##...#.','..#..##..#..','...#oooo#...','..#oooooo#..','##oooooooo##','##oooooooo##','..#oooooo#..','...#oooo#...','..#..##..#..','.#...##...#.','.....##.....'],
 fire:['.....#......','....#o#.....','....#o#..#..','...#oo#.#o#.','..#ooo##oo#.','..#oooooooo#','.#oooo##ooo#','.#ooo#..#oo#','.#ooo#..#oo#','..#ooo##oo#.','...######...','............'],
 bone:['.##......##.','#oo#....#oo#','#ooo####ooo#','.#oooooooo#.','..#oooooo#..','..#oooooo#..','..#oooooo#..','.#oooooooo#.','#ooo####ooo#','#oo#....#oo#','.##......##.','............'],
 hammer:['############','#oooooooooo#','#oooooooooo#','############','.....#o#....','.....#o#....','.....#o#....','.....#o#....','.....#o#....','.....#o#....','.....###....','............'],
 wave:['............','............','.##...##....','#oo#.#oo#...','#.oo#oo.o#..','...#oo...##.','............','.##...##....','#oo#.#oo#...','#.oo#oo.o#..','...#oo...##.','............'],
 shade:['....####....','...#....#...','..#.####.#..','..#.#oo#.#..','..#.oooo.#..','...#oooo#...','..#oooooo#..','.#oooooooo#.','.#oooooooo#.','.#o.o..o.o#.','............','............'],
 bow:['..##........','..#o##......','...#.o#.....','...#..o#....','...#...o#...','#####ooooo##','...#...o#...','...#..o#....','...#.o#.....','..#o##......','..##........','............'],
 core:['............','....####....','...#oooo#...','..#oo##oo#..','..#o#..#o#..','..#o#..#o#..','..#oo##oo#..','...#oooo#...','....####....','............','............','............']};
const G2_NGLY={miru:['shield','orb','heart','rise','foot','knot','hour','moon'],tesa:['two','page','eye','arrow','hour','tie','star','eye'],
  ina:['wave','loop','arrow','knot','hour','shade','bow','loop'],goram:['fire','bone','fire','hammer','heart','bone','hour','shield']};
function g2NodeIcon(mid,k,x,y){const key=mid+k;if(!G2_NIC[key]){const c=mkC(32,32),q=c.getContext('2d'),px=(col,a,b,w2,h2)=>{q.fillStyle=col;q.fillRect(a,b,w2||1,h2||1);};const col=MATES[mid].col;
    px('#2a2230',2,2,28,28);px(col,3,3,26,26);px('#1a1420',5,5,22,22);
    const g=G2_GLY[k<0?'core':((G2_NGLY[mid]||[])[k]||'star')]||G2_GLY.star,lite=k<0?'#fff6d8':(k%2?'#ffe0a8':'#cfe8ff');
    for(let r=0;r<12;r++)for(let cc=0;cc<12;cc++){const ch=g[r][cc];if(ch==='#')px(col,4+cc*2,4+r*2,2,2);else if(ch==='o')px(lite,4+cc*2,4+r*2,2,2);}
    if(k>=0)px('#fff',26,26,2,2);
    G2_NIC[key]=c;}u.drawImage(G2_NIC[key],x,y,32,32);}

/* ---------- 트리 효과 ---------- */
{const _ms=mateSkill;mateSkill=function(m,forced){const ok=_ms(m,forced);if(ok&&G2_TREE[m.id])m.skillCd*=g2TV(m.id,'cd',1);
  if(ok&&m.id==='miru'&&g2TV('miru','heal',0)){const all=[{w:'dawn',hp:C.seon.hp,mx:C.seon.st.hpMax}].concat(mates.filter(o=>!o.down).map(o=>({w:o,hp:o.hp,mx:o.hpMax}))).sort((a,b)=>a.hp/a.mx-b.hp/b.mx);
    const lo=all[0];if(lo.w==='dawn')C.seon.hp=Math.min(lo.mx,C.seon.hp+lo.mx*0.14);else lo.w.hp=Math.min(lo.mx,lo.w.hp+lo.mx*0.14);}return ok;};}
function g2TesaRead(m,t){const one=e=>{if(!e||e.gone)return;const had=e.mak>0;if(had)g2MakHit(e,e.mak*g2TV('tesa','cut',0.3),m);e.g2read=S.time+g2TV('tesa','readT',6);
    if(g2TV('tesa','weak',0)&&(e.elite||e.gb))e.g2weak=S.time+g2TV('tesa','readT',6);g2fx.push({k:'page',x0:m.x+m.w/2,y0:m.y+6,e,t:0.7,T:0.7});
    if(had&&g2TV('tesa','lineGive',0)){const o=mates.filter(q=>q!==m&&!q.down&&q.stage<3).sort((a,b)=>Math.abs(a.x-e.x)-Math.abs(b.x-e.x))[0];if(o){o.stage++;o.decayT=G2C.decay;g2fx.push({k:'beam',to:o,t:0.4,T:0.4});floats.push({x:o.x+5,y:o.y-20,t:'이름 줄 · 빛 '+o.stage+'단',life:1,col:'#9fd4ff'});}}};
  one(t);if(g2TV('tesa','two',0)){const o=live().filter(e=>e!==t&&Math.abs(e.x-t.x)<180&&Math.abs(e.y-t.y)<100).sort((a,b)=>Math.abs(a.x-t.x)-Math.abs(b.x-t.x))[0];if(o)one(o);}}
let G2_SUB=false;
{const _hb=hitMobBy;hitMobBy=function(e,dmg,src,kb){_hb(e,dmg,src,kb);if(Elements.isSecondary()||G2_SUB||!src||!src.id||!e)return;
  if(src.id==='goram'&&g2TV('goram','stun',0)&&!e.gb&&!e.gone)e.stun=Math.max(e.stun||0,0.6);
  if(src.id==='ina'&&g2TV('ina','slow',0)&&!e.gb&&!e.gone){e.stun=Math.max(e.stun||0,0.3);e.vx*=0.4;}
  if(src.id==='ina'&&g2TV('ina','shadow',0)&&!e.gone){later(0.14,()=>{if(e.gone)return;G2_SUB=true;try{_hb(e,Math.max(1,Math.round(dmg*0.3)),src,0);}finally{G2_SUB=false;}g2fx.push({k:'shade',e,t:0.3,T:0.3});});}
  if(src.id==='tesa'&&g2TV('tesa','pierce',0)){const b=live().find(o=>o!==e&&Math.abs(o.y-e.y)<50&&Math.sign(o.x-e.x)===Math.sign(e.x-src.x)&&Math.abs(o.x-e.x)<90);if(b){G2_SUB=true;try{_hb(b,Math.max(1,Math.round(dmg*0.5)),src,0);}finally{G2_SUB=false;}}}};}
{const _md=mateDmg;mateDmg=function(m,mult,e){let v=_md(m,mult,e);if(e&&e.g2read>S.time&&g2TV('tesa','mark2',0))v*=1.12;if(e&&e.g2exec>S.time)v*=1.1+g2Rank('exec')*0.005;
  if(S.g2.beatT>S.time){const p=g2BeatPh();if(p<0.16||p>0.9){v*=2;m.beatHit=S.time;}}return Math.max(1,Math.round(v));};}
{const _mc=mateCalc;mateCalc=function(m){m.hpMul0=g2TV(m.id,'hp',1);_mc(m);};}
{const _mm=mateMove;mateMove=function(m,gx,gy,dt,sp){if(m.shield&&m.shield.amt>0&&g2TV('miru','coverSpd',0)&&mates.some(o=>o.id==='miru'))sp=(sp||1)*1.2;return _mm(m,gx,gy,dt,sp);};}
{const _hm=hurtMate;hurtMate=function(m,d,fx){const had=m.shield&&m.shield.amt>0;_hm(m,d,fx);if(had&&!(m.shield&&m.shield.amt>0)&&!m.down&&g2TV('miru','shieldHeal',0)&&mates.some(o=>o.id==='miru')){m.hp=Math.min(m.hpMax,m.hp+m.hpMax*0.1);floats.push({x:m.x+5,y:m.y-22,t:'덮개가 풀리며 +10%',life:0.9,col:'#ffcf8a'});}};}
{const _rc=g2Receive;g2Receive=function(){const b=G2C.recvPct,on=g2TV('miru','recv',0)&&mates.some(o=>o.id==='miru'&&!o.down);if(on)G2C.recvPct=b*1.15;try{_rc();}finally{G2C.recvPct=b;}};}
/* 새벽 몸빛 덮개 (미루 기술은 새벽도 감싼다) · 셈지기의 눈 */
{const _hp=hurtPlayer;hurtPlayer=function(d,fx,un,ev){if(g2On()&&!G2_HIT){const D=S.g2.dshield;if(G2_ATK&&G2_ATK.g2weak>S.time)d=d*0.8;
    if(D&&D.t>0&&D.amt>0&&P.inv<=0){const a=Math.min(D.amt,d);D.amt-=a;d-=a;floats.push({x:P.x+5,y:P.y-10,t:'덮개 '+Math.round(a),life:0.7,col:'#ffe7a8'});if(d<=0){P.inv=0.3;return;}}}return _hp(d,fx,un,ev);};}
{const _pt=g2PartyTick;g2PartyTick=function(dt){const G=S.g2;_pt(dt);if(G.dshield){G.dshield.t-=dt;if(G.dshield.t<=0||G.dshield.amt<=0)G.dshield=null;}
  MATES.ina.range=g2TV('ina','range',200);
  const miru=mates.find(o=>o.id==='miru'&&!o.down);
  if(miru&&g2TV('miru','knot',0)&&G.combatT>0&&G.knots<G.knotMax)G.knotT+=dt*0.43;
  if(miru&&g2TV('miru','revive',0)){const dn=mates.find(o=>o.down&&Math.abs(o.x-miru.x)<26);if(dn)dn.revive+=dt*0.7;}
  const ina=mates.find(o=>o.id==='ina'&&!o.down);if(ina&&g2TV('ina','aspd',0))ina.atkCd-=dt*0.2;
  if(G.beatT>S.time)for(const m of mates)if(!m.down)m.atkCd-=dt*0.2;
  const gm=mates.find(o=>o.id==='goram'&&!o.down);
  if(gm&&gm.taunt>S.time&&g2TV('goram','warm',0)){const r=0.1/(gm.tauntDur||6)*dt;C.seon.hp=Math.min(C.seon.st.hpMax,C.seon.hp+C.seon.st.hpMax*r);for(const m of mates)if(!m.down)m.hp=Math.min(m.hpMax,m.hp+m.hpMax*r);}
  G.guardT=Math.max(0,(G.guardT||0)-dt);
  if(gm&&g2TV('goram','guard',0)&&G.guardT<=0&&C.seon.hp<C.seon.st.hpMax*0.5&&live().some(e=>Math.abs(e.x-P.x)<160)){G.guardT=20;gm.x=P.x+P.face*22;gm.y=P.y;gm.vx=gm.vy=0;g2Taunt(gm,4);mateSay(gm,'앞에 선다.');burst(gm.x+gm.w/2,gm.y+gm.h/2,'#ffb070',20,100);}};}

/* ---------- 손님 · 세라핀 흘림꾼 명단 ---------- */
function g2SerafinMark(m,e){const L=[e].concat(live().filter(o=>o!==e&&Math.abs(o.x-e.x)<200&&Math.abs(o.y-e.y)<120).sort((a,b)=>Math.abs(a.x-e.x)-Math.abs(b.x-e.x)).slice(0,2));
  for(const o of L){o.g2mark2=S.time+8;o.g2read=Math.max(o.g2read||0,S.time+4);if(o.mak>0)g2MakHit(o,o.mak*0.15,m);g2fx.push({k:'seal',x0:m.x+m.w/2,y0:m.y+6,e:o,t:0.6,T:0.6});}}

/* ---------- 사이드 기술 (기획서 4-7 · 5-1): 「렌즈 한 줌」(6장 「렌즈지기의 손」) · 「집행 표식」(8장 「보증인의 눈」) ---------- */
{const _cl=canLearn;canLearn=function(ch,s){if(isSun2&&s.g2side&&!(S.g2.side||{})[s.g2side])return s.g2side==='lens'?'1부 6장 사이드 「렌즈지기의 손」 뒤에 열림':'1부 8장 사이드 「보증인의 눈」 뒤에 열림';return _cl(ch,s);};}
{const _cd=skCdAt;skCdAt=function(ch,s,r){if(s&&s.id==='lens')return 30-rank(ch,'lens')*0.5;return _cd(ch,s,r);};}
{const _sc=g2SkillCast;g2SkillCast=function(sid,ch,s,l){if(sid!=='lens')return _sc(sid,ch,s,l);const m=selMate();if(!m||m.down){toast('고른 동료가 없다',1.2);return false;}
  if(Math.abs(m.x-P.x)>600){toast(m.d.name+'이(가) 너무 멀다',1.2);return false;}if(m.stage>=3){toast(m.d.name+' 빛 3단 · 가득',1.2);return false;}
  m.stage++;m.decayT=G2C.decay;S.g2.stats.gives++;g2fx.push({k:'lensB',to:m,t:0.7,T:0.7});floats.push({x:m.x+5,y:m.y-20,t:'렌즈 한 줌 · 빛 '+m.stage+'단',life:1,col:'#ffe08a'});return true;};}
{const _cf=g2CmdFocus;g2CmdFocus=function(){_cf();const F=S.g2.focus;if(F&&F.e&&g2Rank('exec')){F.e.g2exec=S.time+6;g2fx.push({k:'seal',x0:P.x+P.w/2,y0:P.y+6,e:F.e,t:0.6,T:0.6,col:'#ffb070'});}};}
function g2SideLearn(k){S.g2.side=S.g2.side||{};if(S.g2.side[k])return;S.g2.side[k]=1;C.seon.spFree+=1;const nm=k==='lens'?'렌즈 한 줌':'집행 표식';
  g2Banner('새 기술 「'+nm+'」 · SP +1');hint('g2side'+k,'새벽 스킬 창('+KT.winSkill+') 「동료 버프」 탭에서 「'+nm+'」을 배울 수 있다');save();}
MAPS.g1c6irene.npcs.push({id:'noxlens',c:30,r:19});MAPS.g1c8hall.npcs.push({id:'bran2',c:24,r:15,show:()=>bDone('g1c8','ledger')&&!bDone('g1c8','fall')});
MAPS.g1c11eira.npcs.push({id:'lena2',c:28,r:15,show:()=>!(S.g2.side||{}).exec});
defLook('noxlens',{hs:'bob',hair:['#c8ccd8','#9aa0b0','#5a6070'],coat:['#2a3448','#1e2638','#121826'],scarf:['#8ae0ff','#5ab0d0','#2a7090']});
LOOK.bran2=LOOK.bran||LOOK.elder;LOOK.lena2=LOOK.lena||LOOK.eirafolk;
{const _fr=frames;frames=function(id){if(id==='bran2')return _fr('bran');if(id==='lena2')return _fr('lena');return _fr(id);};}
Object.assign(NPCNAME,{noxlens:'녹스 서기 (렌즈 조각)',bran2:'브란',lena2:'레나'});
{const _nt=npcTalk;npcTalk=function(id){if(!g2On())return _nt(id);const sd=S.g2.side||{};
  if(id==='noxlens'){if(sd.lens){talk('noxlens','녹스 서기',['렌즈 조각은 아직 따뜻해요. 해가 지나간 길의 열이에요.']);return;}
    scene([['noxlens','녹스 서기','(유리 조각 하나를 내민다. 둥글고, 안에서 작게 돈다.) 이렌 바닥에서 건졌어요. 녹스에는 이런 유리가 없어요.'],
      ['echo','에코','(조각에 귀를 댄다. 크게 도는 소리를 아주 작게 흉내 낸다.)'],
      ['ina','이나','렌즈지기의 손이 닿았던 거야. 빛을 모으기만 하는 유리. …새벽, 쥐어 봐.'],
      ['dawn','새벽','(손바닥 위에서 조각이 한 바퀴 돌았다. 제 빛을 쓰지 않았는데, 고른 사람 쪽으로 빛이 한 줌 모였다.)']],()=>g2SideLearn('lens'));return;}
  if(id==='bran2'||id==='lena2'){if(sd.exec){talk(id,NPCNAME[id],['가리키는 손이 흔들리면 아무도 안 따라간다.']);return;}
    const L=id==='bran2'?[['bran','브란','(쇠사슬을 풀어 바닥에 놓는다.) 추심관은 표식부터 배운다. 누구에게서 받을지 손가락으로 정하는 거지.'],
      ['bran','브란','너는 받으러 온 게 아니다. 그러니 거꾸로 써라. 누구를 함께 칠지 가리켜. 동료들 눈이 거기 모인다.'],['dawn','새벽','(손가락 끝에 작은 고리가 생겼다. 끝이 벌어진 원.)']]
      :[['lena','레나','브란이 남긴 거야. 보증인의 눈. 가리키는 법. 너한테 가르쳐 주라고 했어.'],['dawn','새벽','(레나가 손가락으로 벽의 표식을 짚는다. 새벽의 손가락 끝에 작은 고리가 생겼다.)']];
    scene(L,()=>g2SideLearn('exec'));return;}
  _nt(id);};}

/* ---------- 연출 (월드 캔버스) ---------- */
{const _dm=drawMates;drawMates=function(cam){
  /* 에코 = 이나의 그림자: 늘 반 박자 늦게 따라오는 검푸른 몸 */
  for(const m of mates)if(m.id==='ina'&&!m.down){m.ecx=m.ecx==null?m.x:m.ecx+(m.x-m.face*10-m.ecx)*0.08;const X=Math.round(m.ecx+m.w/2-cam.x),Y=Math.round(m.y+m.h-cam.y);
    g.save();g.globalAlpha=0.38;g.translate(X,Y+1);if(m.face<0)g.scale(-1,1);const F2=frames('ina');const img=F2['idle'+(Math.floor(S.time*3)%4)]||F2.idle0;if(img){g.filter='brightness(0.15) sepia(1) hue-rotate(180deg) saturate(3)';g.drawImage(img,-CGX*0.86,-CGY*0.86,CW*0.86,CH*0.86);g.filter='none';}g.restore();}
  _dm(cam);
  for(const m of mates){if(m.down)continue;const X=Math.round(m.x+m.w/2-cam.x),Y=Math.round(m.y+m.h-cam.y);
    /* 고람 불: 도발 동안 발밑 불꽃 고리 + 버팀 테두리 */
    if(m.taunt>S.time){for(let i=0;i<10;i++){const a=i/10*Math.PI*2+S.time*2,r=16+Math.sin(S.time*9+i)*2,fx=X+Math.cos(a)*r,fy=Y-2+Math.sin(a)*4,h2=4+((i*7+Math.floor(S.time*12))%5);
        g.fillStyle=i%2?'rgba(255,170,80,0.9)':'rgba(255,110,40,0.85)';g.fillRect(Math.round(fx),Math.round(fy-h2),2,h2);g.fillStyle='rgba(255,240,180,0.9)';g.fillRect(Math.round(fx),Math.round(fy-h2),1,1);}
      g.strokeStyle='rgba(255,150,70,'+(0.35+0.25*Math.sin(S.time*8))+')';g.lineWidth=2;g.strokeRect(X-10,Y-38,20,38);g.lineWidth=1;}
    /* 미루 덮개: 살구빛 비늘 테두리 */
    if(m.shield&&m.shield.amt>0){for(let i=0;i<8;i++){const a=i/8*Math.PI*2+S.time*1.5;g.fillStyle='rgba(255,207,138,'+(0.5+0.3*Math.sin(S.time*5+i))+')';g.fillRect(Math.round(X+Math.cos(a)*15)-1,Math.round(Y-18+Math.sin(a)*19)-1,3,3);}}
    /* 하제 렌즈 박자: 박자마다 동료 발밑에 도는 고리 */
    if(S.g2.beatT>S.time){const p=g2BeatPh();g.strokeStyle='rgba(255,216,120,'+(0.25+0.6*(1-p))+')';g.beginPath();g.ellipse(X,Y-1,10+p*10,3+p*2,0,0,7);g.stroke();
      if(m.beatHit>S.time-0.3){g.fillStyle='#fff2c8';g.font='bold 8px '+F;g.textAlign='center';g.fillText('박자 ×2',X,Y-46);g.textAlign='left';}}}
  /* 새벽 덮개 */
  if(S.g2.dshield&&S.g2.dshield.amt>0){const X=Math.round(P.x+P.w/2-cam.x),Y=Math.round(P.y+P.h-cam.y);for(let i=0;i<8;i++){const a=i/8*Math.PI*2+S.time*1.5;g.fillStyle='rgba(255,207,138,0.7)';g.fillRect(Math.round(X+Math.cos(a)*14)-1,Math.round(Y-16+Math.sin(a)*17)-1,3,3);}}
  /* 적 위 표식: 테사 읽기(책) · 세라핀 명단(보라 도장) · 집행 표식(주황 고리) · 도발(!) */
  for(const e of enemies){if(e.gone)continue;const X=Math.round(e.x+e.w/2-cam.x),Y=Math.round(e.y-cam.y)-20;let ox=-10;
    if(e.g2read>S.time){g.fillStyle='#f4ecd8';g.fillRect(X+ox,Y,7,6);g.fillStyle='#5a6a9a';g.fillRect(X+ox+3,Y,1,6);g.fillRect(X+ox+1,Y+2,2,1);g.fillRect(X+ox+4,Y+2,2,1);ox+=9;}
    if(e.g2mark2>S.time){g.strokeStyle='#c8b4ff';g.beginPath();g.arc(X+ox+3,Y+3,3.5,0,7);g.stroke();g.fillStyle='#c8b4ff';g.fillRect(X+ox+2,Y+2,2,2);ox+=9;}
    if(e.g2exec>S.time){g.strokeStyle='#ffb070';g.beginPath();g.arc(X+ox+3,Y+3,3.5,0.5,Math.PI*2-0.5);g.stroke();ox+=9;}
    if(e.g2taunted>S.time){g.fillStyle='#ff7a3a';g.fillRect(X+ox+2,Y-1,2,5);g.fillRect(X+ox+2,Y+5,2,1);}}
  for(const f of g2fx){const a=f.t/f.T,p=1-a;
    if(f.k==='cover'){const X=f.x-cam.x,Y=f.y-cam.y,r=20+p*120;g.strokeStyle='rgba(255,207,138,'+a+')';g.lineWidth=3;g.beginPath();g.ellipse(Math.round(X),Math.round(Y-10),r,r*0.45,0,Math.PI,0);g.stroke();g.lineWidth=1;
      for(let i=0;i<14;i++){const ang=i/14*Math.PI;g.fillStyle='rgba(255,236,190,'+a+')';g.fillRect(Math.round(X+Math.cos(ang)*r),Math.round(Y-10-Math.sin(ang)*r*0.45-p*10),2,2);}}
    else if(f.k==='page'&&f.e&&!f.e.gone){const tx=f.e.x+f.e.w/2,ty=f.e.y+f.e.h/2;for(let i=0;i<3;i++){const q=Math.max(0,Math.min(1,p*1.4-i*0.15)),x=f.x0+(tx-f.x0)*q-cam.x,y=f.y0+(ty-f.y0)*q-cam.y-Math.sin(q*Math.PI)*18;
        g.fillStyle='rgba(244,236,216,'+Math.min(1,a*2)+')';g.save();g.translate(Math.round(x),Math.round(y));g.rotate(q*6+i);g.fillRect(-3,-4,6,8);g.fillStyle='rgba(90,106,154,0.9)';g.fillRect(-2,-2,4,1);g.fillRect(-2,0,4,1);g.restore();}
      if(p>0.6&&f.e.mak>=0){g.strokeStyle='rgba(160,210,255,'+a+')';const X=Math.round(tx-cam.x),Y=Math.round(ty-cam.y);g.beginPath();g.moveTo(X-8,Y-6);g.lineTo(X-2,Y);g.lineTo(X-5,Y+5);g.moveTo(X+6,Y-7);g.lineTo(X+1,Y-1);g.lineTo(X+7,Y+4);g.stroke();}}
    else if(f.k==='arrow'&&f.e){const tx=f.e.x+f.e.w/2,ty=f.e.y+f.e.h/2,x=f.x0+(tx-f.x0)*p-cam.x,y=f.y0+(ty-f.y0)*p-cam.y-Math.sin(p*Math.PI)*(f.arc||20);
      const x2=f.x0+(tx-f.x0)*Math.max(0,p-0.12)-cam.x,y2=f.y0+(ty-f.y0)*Math.max(0,p-0.12)-cam.y-Math.sin(Math.max(0,p-0.12)*Math.PI)*(f.arc||20);g.strokeStyle='rgba(168,220,255,0.95)';g.lineWidth=2;g.beginPath();g.moveTo(x2,y2);g.lineTo(x,y);g.stroke();g.lineWidth=1;g.fillStyle='#ffffff';g.fillRect(Math.round(x)-1,Math.round(y)-1,2,2);}
    else if(f.k==='echoW'&&f.m){const X=f.m.x+f.m.w/2-cam.x,Y=f.m.y+f.m.h/2-cam.y;for(let i=0;i<3;i++){const r=8+p*50-i*10;if(r<=0)continue;g.strokeStyle='rgba(40,60,120,'+(a*0.8)+')';g.lineWidth=2;g.beginPath();g.arc(Math.round(X),Math.round(Y),r,0,7);g.stroke();}g.lineWidth=1;
      g.fillStyle='rgba(200,216,255,'+a+')';g.font='bold 8px '+F;g.textAlign='center';g.fillText('따라 하기',Math.round(X),Math.round(Y-30-p*8));g.textAlign='left';}
    else if(f.k==='fire'&&f.m){const X=f.m.x+f.m.w/2-cam.x,Y=f.m.y+f.m.h-cam.y;g.strokeStyle='rgba(255,140,60,'+a+')';g.lineWidth=3;g.beginPath();g.ellipse(Math.round(X),Math.round(Y),20+p*110,6+p*20,0,0,7);g.stroke();g.lineWidth=1;}
    else if(f.k==='lensR'&&f.m){const X=f.m.x+f.m.w/2-cam.x,Y=f.m.y-cam.y-10;g.save();g.translate(Math.round(X),Math.round(Y));g.rotate(S.time*3);g.strokeStyle='rgba(255,216,120,'+a+')';g.lineWidth=2;
      g.beginPath();g.arc(0,0,10+p*30,0,Math.PI*1.4);g.stroke();g.beginPath();g.arc(0,0,6+p*18,Math.PI,Math.PI*2.4);g.stroke();g.restore();g.lineWidth=1;}
    else if(f.k==='seal'&&f.e&&!f.e.gone){const tx=f.e.x+f.e.w/2,ty=f.e.y-12,x=f.x0+(tx-f.x0)*p-cam.x,y=f.y0+(ty-f.y0)*p-cam.y;g.strokeStyle=f.col||'#c8b4ff';g.lineWidth=2;g.beginPath();g.arc(Math.round(x),Math.round(y),3+a*3,0,7);g.stroke();g.lineWidth=1;}
    else if(f.k==='shade'&&f.e&&!f.e.gone){const X=Math.round(f.e.x+f.e.w/2-cam.x),Y=Math.round(f.e.y+f.e.h/2-cam.y);g.fillStyle='rgba(30,40,90,'+(a*0.7)+')';g.fillRect(X-6,Y-6,12,12);}
    else if(f.k==='lensB'&&f.to){const sx=P.x+P.w/2-cam.x,sy=P.y+6-cam.y,tx=f.to.x+f.to.w/2-cam.x,ty=f.to.y+8-cam.y;g.strokeStyle='rgba(255,236,170,'+a+')';g.lineWidth=3;g.beginPath();g.moveTo(sx,sy);g.lineTo(tx,ty);g.stroke();g.lineWidth=1;
      g.strokeStyle='rgba(255,216,120,'+a+')';g.beginPath();g.arc(sx,sy-10,5+p*4,0,7);g.stroke();}}};}
/* 물살 화살은 포물선 줄기로 */
g2Volley=function(m,n,mult){const L=live().filter(e=>Math.abs(e.x-m.x)<m.d.range+60&&Math.abs(e.y-m.y)<120);if(!L.length)return false;
  for(let i=0;i<n;i++){const e=L[i%L.length];later(0.1*i,()=>{if(!e.gone){g2fx.push({k:'arrow',x0:m.x+m.w/2,y0:m.y+8,e,t:0.32,T:0.32,arc:14+i*4});later(0.28,()=>{if(!e.gone)SkillElements.scope({type:'multi'},()=>hitMobBy(e,mateDmg(m,mult,e),m,0));});}});}return true;};
