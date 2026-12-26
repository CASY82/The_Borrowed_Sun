/* 길 막힘 전수 검사(1탄 · 2탄): 모든 장의 모든 박자 단계에서, 지나온 맵마다
   ① 보이는 문(또는 마을 이동진)이 있고 ② 다음 박자가 일어나는 맵까지 문으로 갈 수 있고 ③ 가게가 있는 마을까지 나갈 수 있다.
   2탄은 첫 마을(매듭섬 갯바위)이 열리기 전인 1부 1~2장만 ③에서 뺀다. node tools/test-no-dead-end.cjs */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const harness=fs.readFileSync('tools/test-dawn-awaken.cjs','utf8').split('const run=load(')[0];
const load=vm.runInNewContext(harness+'\nload',{require,console});
function audit(g2){const bad=[];let states=0;
  if(g2)g2NewGame();else newGame();S.state='play';S.talk=null;S.lv=250;
  if(!g2){S.tagUnlocked=S.lampLit=S.bossDone=true;for(const [k,v] of Object.entries({c4:{met:true},c5:{},c6:{stage:'done'},c7:{goram:true,elder:true,read:true,stairSeen:true,gordinSeen:true},c8:{door:true,night:true,owen:true}}))Object.assign(S[k],{started:true,done:true},v);}
  const village=id=>id==='g1c2rocks'||!!MAPS[id].waypoint,vis=[];
  const graph=()=>{const G={};for(const id in MAPS){if(!MAPS[id].portals)continue;M=MAPS[id];S.map=id;enemies.length=0;G[id]=visPortals().filter(p=>MAPS[p.to]).map(p=>p.to);}return G;};
  const into=(G,goal)=>{const R={},seen=new Set(goal),q=[...goal];for(const a in G)for(const b of G[a])(R[b]=R[b]||[]).push(a);while(q.length)for(const y of R[q.pop()]||[])if(!seen.has(y)){seen.add(y);q.push(y);}return seen;};
  const check=(tag,next,town)=>{if(typeof G2X_CACHE!=='undefined')G2X_CACHE.k=null;const G=graph(),toNext=next&&into(G,[next]),toTown=into(G,Object.keys(MAPS).filter(village));
    for(const m of vis){states++;if(!G[m].length&&!village(m))bad.push(tag+' '+m+' 문 없음');if(next&&!toNext.has(m)&&!(village(m)&&!G[m].length))bad.push(tag+' '+m+' → '+next+' 못 감');if(town&&!toTown.has(m))bad.push(tag+' '+m+' → 마을 못 감');}};
  const see=id=>{if(!vis.includes(id))vis.push(id);};
  for(const ch of CHAPTERS.filter(c=>!!c.g2===g2)){const st=chs(ch.id),town=!['g1c1','g1c2'].includes(ch.id);
    check(ch.id+' 시작 전',g2?null:ch.beats[0].when.map||ch.maps[0].id,town);
    st.started=true;if(g2)S.g2.lastCh=ch.id;let cur=ch.maps[0].id;see(cur);
    for(const b of ch.beats){const w=b.when||{};cur=w.map||cur;see(cur);check(ch.id+'.'+b.id,cur,town);st.b[b.id]=1;if(b.go){cur=b.go.map;see(cur);}}
    st.done=true;}
  check('엔딩 뒤',null,true);return JSON.stringify({bad,states,maps:vis.length});}
let failed=0;
for(const [file,g2] of [['index.html',false],['geonnen/index.html',true]]){const run=load(file),r=JSON.parse(run(`(${audit})(${g2})`));failed+=r.bad.length;
  console.log(file,'· 맵',r.maps,'· 확인한 상태',r.states,'· 문제',r.bad.length);if(r.bad.length)console.log(r.bad.slice(0,40).join('\n'));}
/* 1탄: 마을로 나간 문이 실제로 마을에 데려가고, 마을의 문이 하던 맵으로 돌려보낸다 */
const run=load('index.html');
const trip=JSON.parse(run(`(()=>{const out=[];newGame();S.state='play';S.talk=null;S.lv=60;S.tagUnlocked=S.lampLit=S.bossDone=true;for(const k of ['c4','c5','c6','c7','c8'])Object.assign(S[k],{started:true,done:true});awSt();S.aw.seon[1]=S.aw.bran[1]='done';
  const use=(to)=>{const p=visPortals().find(p=>p.rest&&(!to||p.to===to));if(!p)return null;P.x=p.c*TS+8-P.w/2;P.y=(p.r+1)*TS-P.h;const it=nearThings();if(!it||it.p!==p)return 'blocked';S.fade=0;S.fadeTo=null;useThing(it);const t=S.fadeTo;S.fade=0;loadMap(t,M.id);S.talk=null;S.state='play';return t;};
  loadMap('inkgol',null);for(const ch of CHAPTERS.filter(c=>!c.g2)){const st=chs(ch.id);st.started=true;for(const b of ch.beats){const map=(b.when||{}).map;if(map&&!MAPS[map].waypoint){loadMap(map,null);S.talk=null;S.state='play';const v=use();if(!v||!MAPS[v]||!MAPS[v].waypoint)out.push(ch.id+'.'+b.id+' '+map+' → '+v);else if(!visPortals().some(p=>p.to===map)&&restResumeMap(ch)===map)out.push(ch.id+'.'+b.id+' '+v+' 에 '+map+' 문 없음');}st.b[b.id]=1;}st.done=true;}
  return JSON.stringify(out);})()`));
console.log('마을 다녀오기 · 문제',trip.length);if(trip.length)console.log(trip.join('\n'));
/* 1차 각성 전에 12장 문 앞까지 와도 마을로 나갈 수 있다 · 장면이나 보스 싸움 중에는 숨는다 */
run("S.aw={};chs('c12').done=false;chs('c12').started=false;chs('c12').b={};S.restVil='inkgol';loadMap('c12hall',null)");
assert.equal(run("visPortals().filter(p=>p.rest).map(p=>p.to).join()"),'inkgol');
run("S.bossActive=true");assert.equal(run('visPortals().filter(p=>p.rest).length'),0);
assert.equal(failed+trip.length,0);console.log('PASS 길 막힘 없음');
