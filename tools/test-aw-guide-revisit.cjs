const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const harness=fs.readFileSync('tools/test-dawn-awaken.cjs','utf8').split('const run=load(')[0];
const load=vm.runInNewContext(harness+'\nload',{require,console});
const run=load('index.html');
run("newGame();S.state='play';chs('p3c4').done=true;loadMap('p3c5tunnel','p3c4fire')");
assert.equal(run("visPortals().filter(p=>!p.rest).length"),0);
run("chs('p3c5').b.guide=true");
assert(run("visPortals().some(p=>p.to==='p3c5bay')"));
run("chs('p3c5').done=true;chs('p3c5').b={};chs('p3c4').b.door=true;loadMap('p3c4fire')");
for(const dest of ['p3c5tunnel','p3c4fire','p3c4stair','p3c4north','p3c3cave',
                    'p3c4north','p3c4stair','p3c4fire','p3c5tunnel','p3c5bay']){
  run(`{const portal=visPortals().find(p=>p.to==='${dest}');P.x=portal.c*TS+3;P.y=(portal.r+1)*TS-P.h;S.fadeTo=null;useThing(nearThings());}`);
  assert.equal(run('S.fadeTo'),dest);
  run('loadMap(S.fadeTo,S.map);S.fade=0');
}
run("chs('p3c4').done=false;loadMap('p3c4fire')");
assert.equal(run("visPortals().filter(p=>!p.rest).length"),2);
run("chs('p3c5').done=false;chs('p3c5').b={}");
assert.equal(run("visPortals().filter(p=>!p.rest).map(p=>p.to).join()"),'p3c4stair');
run("loadMap('town');S.lv=100;S.tagUnlocked=true;chs('c10').done=true;chs('p3c12').done=true");
assert(run("questRows('on','sub').includes('aw1s') && questRows('on','all').includes('aw1b')"));
assert(!run("questRows('can','all').includes('aw2s')"));
run("S.qCat='rep';openQuestGuide('aw1s');globalThis.clicks={};const oldBtn=btn;btn=(x,y,w,h,t,fn,...rest)=>{clicks[t]=fn;oldBtn(x,y,w,h,t,fn,...rest)};drawQuestWin();clicks['시험 받기']();drawQuestWin();drawQuestTracker()");
assert(run("S.qTrack==='aw1s'&&qActive('aw1s')&&S.qCat==='all'"));
assert(run("questGuidance('aw1s').join(' ').includes('40')"));
run("qSt('aw1s').step=1;qSt('aw1s').n=15;drawQuestWin()");
assert(run("qReady('aw1s')&&!!clicks['각성하기']&&qArrowInfo().here"));
run("awSt().seon[1]='done';qSt('aw1s').st='done'");
assert(run("questRows('on','all').includes('aw2s')&&!questRows('on','all').includes('aw1s')"));
const two=load('geonnen/index.html');
two("g2NewGame();S.lv=100;chs('g1c12').done=true");
assert(two("questRows('on','all').includes('g2aw1')&&!questRows('on','all').some(k=>k.startsWith('aw'))"));
console.log('PASS awakening list, tracker, buttons, routing and post-story return');
