/* 스킬 이펙트 전수 검사 (1탄 · 2탄): 액티브 스킬을 하나씩 실제로 써서
   - 스킬마다 그림이 뜨는지, 옛 공용 신호(빛살·기둥·고리·공용 그림)가 그대로 남지 않는지
   - 같은 원소·같은 모양이 겹치는 각성 스킬이 없는지, 원소마다 색이 다른지
   - 양쪽 방향·적 있음/없음에서 그리다가 오류가 나지 않는지 본다 */
const h=require('./lib-headless.cjs'),fs=require('fs'),path=require('path');let bad=0;
const ok=(n,v,why)=>{console.log((v?'ok  ':'FAIL')+' '+n+(v||why===undefined?'':' · '+why));if(!v)bad++;};
for(const G of [1,2]){const r=h(G,{storage:h.unlock()}),two=G===2,N=n=>G+'탄 '+n;
 r(`toast=()=>{};save=()=>{};hurtPlayer=()=>{};${two?"g2NewGame();for(const id of G2_CH)chs(id).done=true;g2Join('tesa',{cap:3});g2Join('ina');g2Join('goram');S.g2.party=['miru','tesa','ina'];S.g2.pov='dawn'":'newGame()'};S.state='play';S.talk=null;S.win=null;S.lv=200;S.awpv={seon:3,bran:3};
  S.aw={seon:{1:'done',2:'done',3:'done'},bran:{1:'done',2:'done',3:'done'}};for(const id in C)calc(C[id]);
  var KIND=Object.keys(MOBS).find(k=>MOBS[k].hp>20&&!MOBS[k].boss&&!MOBS[k].pack&&!MOBS[k].fly);
  var CAM=()=>({x:P.x-240,y:P.y-180});
  var LIST=[];for(const who of ${two?"['seon']":"['seon','bran']"})for(const s of SKILLS[who])if(s.active&&!/^aw[45]$/.test(s.tab))LIST.push({who,id:s.id,tab:s.tab,sum:!!(typeof SUMMON_SKILLS!=='undefined'&&SUMMON_SKILLS[s.id])});
  var GENERIC=['beam','ray','ring','line','stamp','slam','slash','swirl','bow','spriteArt'];
  function tryCast(q,face,n){const ch=C[q.who];P.cur=q.who;P.face=face;S.talk=null;S.state='play';S.win=null;for(const a of [enemies,vfx,tq,proj])a.length=0;SUMMON.length=0;ch.buf={};
   const m=/^([sb]sum\\d)_(strike|guard)/.exec(q.id);const go=id=>{ch.keys.A=id;ch.sk=Object.assign({},ch.sk,{[id]:10});ch.cd={};ch.L=1e6;ch.D=20;S.H=30;ch.out=0;ch.hp=ch.st.hpMax*.5;useSkill('A');};
   ${two?"mates.forEach((m,i)=>{m.down=false;m.hp=m.hpMax=1e9;m.x=P.x-30-i*30;m.y=P.y;m.stage=1;});":''}
   for(let i=0;i<n;i++){const e=mkMob(KIND,5,5,null);e.x=P.x+face*(46+i*38);e.y=P.y+P.h-e.h;e.hp=e.hpMax=1e13;e.d=Object.assign({},e.d,{spd:0,atk:0});e.mak=0;enemies.push(e);}
   if(m){go(m[1]+'_call');vfx.length=0;tq.length=0;}
   go(q.id);let look=[],left=[],shots=proj.length;const cam=CAM();SKPX.err=null;
   for(let i=0;i<48;i++){P.inv=1e9;ch.hp=ch.st.hpMax*.5;step(1/20);shots+=proj.length;drawVFX(cam);for(const p of proj)SKPX.proj(p,cam);
    for(const v of vfx){if(v.k==='spx')look.push(v.th+':'+v.o+':'+(v.sc||''));else if(/^(ufx2?|sfx2|afx2)$/.test(v.k))look.push(v.k+':'+(v.fx||v.sid||v.kind));else if(GENERIC.includes(v.k)&&v.t>0&&v.sk)left.push(v.k);}}
   return {look:[...new Set(look)],left:[...new Set(left)],shots,err:SKPX.err};}`);
 const list=r.J('LIST'),none=[],left=[],errs=[];
 for(const q of list)for(const [face,n] of [[1,5],[-1,5],[1,0]]){let o;try{o=r.J(`tryCast(${JSON.stringify(q)},${face},${n})`);}catch(e){errs.push(q.id+' '+e.message);continue;}
  if(o.err)errs.push(q.id+' '+o.err);if(n&&!o.look.length&&!o.shots)none.push(q.id);if(o.left.length)left.push(q.id+':'+o.left);}
 ok(N(`액티브 ${list.length}종 모두 그림이 뜬다`),list.length>70&&!none.length,[...new Set(none)].join());
 ok(N('옛 공용 신호가 그대로 남지 않는다'),!left.length,left.slice(0,8).join(' '));
 ok(N('양쪽 방향 · 적 있음/없음에서 그리기 오류 없음'),!errs.length&&!r.errs.length,errs.concat(r.errs).slice(0,5).join(' / '));
 if(!two){const B=r.J('SKPX.BUILD'),all=['seon','bran'].flatMap(w=>Object.values(B[w]).flat());
  ok(N('각성 갈래 18개가 저마다 다른 그림결'),all.length===18&&new Set(all).size===18);
  const dup=r.J(`(()=>{const m={},d=[];for(const who of ['seon','bran'])for(const s of SKILLS[who]){if(!s.active||!s.bk||/ult$/.test(s.id)||ULT_FX_IDS.includes(s.id))continue;const a=AWP[s.id]||{},k=SKPX.themeOf(who,s)+'|'+(a.slot||'')+'|'+(a.f||s.id);if(m[k])d.push(m[k]+'='+s.id);m[k]=s.id;}return d;})()`);
  ok(N('각성 스킬끼리 같은 그림 없음'),!dup.length,dup.join());
  /* 테두리색을 뺀 가운데 색이 원소마다 달라야 한다 */
  const mid=r.J("['fire','frost','shock','ink','wind','bind','sun','water','shadow','guard','crush'].map(k=>PIX.PAL[k].slice(1,4).join())");
  ok(N('원소 11종의 색이 모두 다르다'),new Set(mid).size===11);
  ok(N('방어 스킬 그림이 저마다 다르다'),(a=>new Set(a).size===a.length)(r.J('Object.values(SKPX.AURA).map(a=>a[3])')));}}
{const root=path.resolve(__dirname,'..'),f=path.join(root,'jieun/index.html');ok('3탄에는 들어가지 않는다',!fs.existsSync(f)||!fs.readFileSync(f,'utf8').includes('SKPX'));}
if(bad){console.log(bad+'개 실패');process.exit(1);}console.log('test-skill-pixfx OK');
