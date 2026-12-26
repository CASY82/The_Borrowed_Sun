/* 재검수에서 찾은 버그 고침 검증: 굴마을 안내 순서 · 새김 창 긴 이름 · 의뢰 안내와 창 · 떠오르는 글자 · 화면 끝 이름표 */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
process.chdir(path.join(__dirname,'..'));
const load=eval('(()=>{'+fs.readFileSync('tools/test-party-smoke.cjs','utf8').split('const run=load(')[0]+';return load;})()');
/* 글자 폭을 어림(한글 1em · 그 밖 0.55em)하고 그린 글자를 모은다 */
const SPY=`globalThis.DR=[];u.measureText=t=>{const s=parseFloat((String(u.font).match(/([\\d.]+)px/)||[])[1]||12);let w=0;for(const c of String(t))w+=c>'\\u2000'?s:s*.55;return {width:w};};
 u.fillText=(t,x,y)=>{DR.push({t:String(t),x,y,w:u.measureText(t).width,al:u.textAlign});};`;

/* 1탄: 굴마을 안내 */
{const run=load('index.html');
 run(`newGame();S.talk=null;S.state='play';save=()=>{};S.lampLit=S.tagUnlocked=S.bossDone=true;S.lv=12;S.quests={q1:{st:'done'},q2:{st:'done'},q4:{st:'done'}};Object.assign(S.c4,{started:true,met:true,burrowSeen:true});loadMap('burrow',null);`);
 assert.equal(run("qAvail('q8')"),false);
 assert.match(run('mainTarget().label'),/붉은 갈대 한 줌.*받기/,'횃대를 받을 수 없으면 먼저 할 갈대를 가리킨다');
 run("qAccept('q6')");assert.doesNotMatch(run('mainTarget().label'),/언덕의 횃대/);
 run("addItem('reed',12)");assert.match(run('mainTarget().label'),/붉은 갈대 한 줌.*보고/,'다 모으면 보고하러');
 run("S.quests.q6.st='done'");assert.match(run('mainTarget().label'),/언덕의 횃대.*받기/,'갈대를 끝내면 횃대');}

/* 새김 창 · 의뢰 안내 · 떠오르는 글자 · 이름표 (공용 코드) */
for(const [file,start] of [['index.html','newGame()'],['geonnen/index.html','g2NewGame()']]){const run=load(file);
 run(`${start};S.talk=null;S.state='play';save=()=>{};S.lv=250;S.enOpt={};${SPY}`);
 const over=run(`(()=>{const bad=[],ids=Object.keys(ITEMS).filter(i=>ITEMS[i].type==='equip'||ITEMS[i].slot);let seen=0;for(const id of ids)for(const [en,q,sc] of [[0,0],[2,1],[15,2],[15,2,1]]){S.inv.equip=[Object.assign({id,en,q},sc?{scN:3,scOk:3}:{})];const T=enTargets(),k=T.findIndex(t=>t.bag!=null);if(k<0)continue;seen++;S.enSel=k;S.win='enhance';DR.length=0;try{drawEnhanceWin();}catch(e){bad.push(id+' '+e.message);continue;}
   for(const d of DR){if(d.al!=='left')continue;const lim=d.x<390?374.5:656;if(d.y<150&&d.x>390&&d.x+d.w>lim||d.x>140&&d.x<200&&d.x+d.w>lim)bad.push(id+'+'+en+' '+d.t);}
   const tail=enName(S.inv.equip[0]).match(/\\+.*$/);if(en&&(!tail||!DR.some(d=>d.x<200&&d.t.endsWith(tail[0]))||!DR.some(d=>d.x>450&&d.y<115&&!d.t.includes('최대')&&d.t.includes(tail[0].split(' [')[0]))))bad.push(id+' 새김 수치가 안 보임 '+enName(S.inv.equip[0]));}
   return {seen,bad:bad.slice(0,8)};})()`);
 assert.ok(over.seen>100,'검사한 장비 '+over.seen);assert.equal(over.bad.length,0,JSON.stringify(over.bad));
 run(`S.win=null;S.inv.equip=[];const cq=Object.keys(QUESTS).find(k=>{const n=[].concat(QUESTS[k].need||[])[0];return n&&n.type==='capture'&&n.map;});loadMap(QUESTS[cq].need.map,null);S.quests[cq]={st:'on',n:0};globalThis.hint=()=>{DR.length=0;drawCh4HUD();return DR.some(d=>d.t.includes('생포'));};`);
 assert.equal(run('hint()'),true,'평소에는 의뢰 안내가 보인다');run("S.win='enhance'");assert.equal(run('hint()'),false,'창이 열리면 숨는다');run('S.win=null');
 const f=run(`(()=>{floats.length=0;for(const t of ['+60 광','방어력 +30% · 1분','+60 HP'])floats.push({x:100,y:100,t,life:1,col:'#fff'});floats.push({x:400,y:100,t:'기절',life:1,col:'#fff'});placeFloats();const a=floats.map(f=>f.y);placeFloats();return [a,floats.map(f=>f.y)];})()`);
 assert.equal(JSON.stringify(f[0]),JSON.stringify([100,92,84,100]),'겹치는 글자만 위로');assert.equal(JSON.stringify(f[1]),JSON.stringify(f[0]),'한 번만 옮긴다');
 assert.equal(run('labelX(-10,80)'),44,'반쯤 걸친 이름은 안으로');assert.equal(run('labelX(UW+10,80)'),run('UW-44'));
 assert.ok(run('labelX(-60,80)')+40<=0,'나간 것은 이름도 없다');}
console.log('재검수 버그 고침 통과');
