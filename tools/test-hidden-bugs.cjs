/* 2026-12-24 색다른 검사(무작위 조작·방해 플레이·배치 검사)에서 찾은 버그가 다시 생기지 않는지 본다 */
const H=require('./lib-headless.cjs'),fs=require('fs'),assert=require('node:assert/strict');const setup=fs.readFileSync(__dirname+'/lib-headless-setup.js','utf8');
const open=(g,st)=>{const r=H(g,{storage:g===2?H.unlock():new Map(),seed:7});r(setup);r(`__setup(${g},${st})`);return r;};
const a=open(1,2);
/* 1) 장 사이에 사냥 세계를 다녀와도 다음 장 첫 장면에 닿는다 */
const stuck=a.J(`(()=>{const out=[];const reach=to=>{const seen={[M.id]:1},q=[M.id],m0=M,s0=S.map;while(q.length&&!seen[to]){const id=q.shift();M=MAPS[id];S.map=id;for(const p of M.portals){if(p.hidden&&p.hidden())continue;if(MAPS[p.to]&&!seen[p.to]){seen[p.to]=1;q.push(p.to);}}}M=m0;S.map=s0;return !!seen[to];};
 const L=CHAPTERS.filter(c=>!c.g2);L.forEach((ch,k)=>{S.ch={};L.slice(0,k).forEach(c=>{const s=chs(c.id);s.started=s.done=true;for(const b of c.beats)s.b[b.id]=1;});
  const to=storyHome();S.state='play';S.talk=null;loadMap('hub1',null);S.storyReturnStart=to;loadMap(to,'hub1');
  const first=ch.maps[0].id,w=(ch.beats[0].when||{}).map||first;if(!reach(w))out.push(ch.id+' '+to+' → '+w);
  if(isSolid(Math.floor((P.x+P.w/2)/TS),Math.floor((P.y+P.h/2)/TS)))out.push(ch.id+' 벽 속에 도착 '+to);});return out;})()`);
assert.deepEqual(stuck,[]);
/* 2) 사람·문·몬스터가 벽 속에 있거나, 보이는 문끼리 같은 칸에 겹치지 않는다 · 어느 문으로 와도 벽 속이 아니다 */
for(const [g,st] of [[1,0],[1,2],[2,2]]){const r=open(g,st);
 assert.deepEqual(r.J(`(()=>{const out=[];for(const id of Object.keys(MAPS).filter(id=>${g}===1?!/^g[123]c|^g2/.test(id):/^g[123]c|^g2/.test(id))){S.state='play';S.talk=null;loadMap(id,null);
  for(const [k,L] of [['사람',visNPCs()],['문',visPortals()],['몬스터',M.spawns]])for(const o of L)if(isSolid(o.c,o.r))out.push(id+' '+k+' '+(o.id||o.to||o.mob));
  const V=visPortals();V.forEach((p,i)=>V.slice(i+1).forEach(q=>{if(p.c===q.c&&p.r===q.r)out.push(id+' 겹친 문 '+p.to+'/'+q.to);}));
  for(const f of new Set(M.portals.map(p=>p.to))){loadMap(id,f);if(isSolid(Math.floor((P.x+P.w/2)/TS),Math.floor((P.y+P.h/2)/TS)))out.push(id+' ← '+f+' 벽 속에 도착');}}return out;})()`),[],g+'탄 배치');}
/* 3) 2탄: 화면 설정이 이어하기 뒤에도 남는다 */
const b=open(2,2);
b("S.qs={pot1:'hp3',pot2:'mp2'};S.questTrackerCollapsed=true;S.qTrack='g2_test';save();continueGame()");
assert.deepEqual(b.J('[S.qs,S.questTrackerCollapsed,S.qTrack]'),[{pot1:'hp3',pot2:'mp2'},true,'g2_test']);
/* 4) 2탄: 「모여」로 빨라지는 걸음과 경험치 글자 자리가 덧씌운 함수에서 사라지지 않는다 */
const vx=b.J("(()=>{const m=mates[0],go=sp=>{m.x=40*TS;m.vx=0;m.bound=0;m.down=false;const x=m.x;mateMove(m,m.x+4000,m.y+m.h,1/60,sp);return Math.max(Math.abs(m.vx),Math.abs(m.x-x));};return [go(1),go(1.3)];})()");
assert.ok(vx[1]>vx[0]*1.2,'모여 걸음 '+vx);
assert.deepEqual(b.J("(()=>{S.lv=50;floats=[];gainXP(5,111,222);const f=floats.find(f=>/EXP/.test(f.t));return [f.x,f.y];})()"),[111,222]);
console.log('PASS: 장 사이 왕복 · 배치 · 2탄 화면 설정 저장 · 덧씌운 함수 인자');
