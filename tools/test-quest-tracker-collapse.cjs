const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const source=fs.readFileSync('src/p9b_guidance_shops.js','utf8');
const start=source.indexOf('drawQuestTracker=function(){');
const end=source.indexOf('\n',source.indexOf('});};',start))+1;
assert(start>=0&&end>start);
const hits=[],drawn=[],S={},XKEYS=[],ctx={S,XKEYS,UW:960,QUESTS:{a:{name:'첫 퀘스트'},b:{name:'두 번째 퀘스트'}},
  qActive:()=>true,rr:(...a)=>drawn.push(a),txt:(...a)=>drawn.push(a),txtFit:(...a)=>drawn.push(a),hit:(...a)=>hits.push(a),
  questGuidance:()=>['목적지'],openQuestGuide:()=>{},save:()=>{ctx.saved=S.questTrackerCollapsed;}};
vm.createContext(ctx);vm.runInContext(source.slice(start,end),ctx);
vm.runInContext(fs.readFileSync('src/p9zr_quest_tracker_state.js','utf8'),ctx);
assert(XKEYS.includes('questTrackerCollapsed'));
ctx.drawQuestTracker();assert.equal(hits.length,3,'expanded header and two quest rows');
assert(drawn.some(x=>x.includes('접기')),'separate collapse label');
assert(!drawn.some(x=>x.includes('클릭해서 안내')));
assert.equal(hits[0][2],61,'only the rectangular button toggles');
hits[0][4]();assert.equal(S.questTrackerCollapsed,true);assert.equal(ctx.saved,true);
hits.length=0;drawn.length=0;ctx.drawQuestTracker();
assert.equal(hits.length,1,'collapsed header is the only clickable region');
assert.equal(hits[0][2],61,'collapsed expand button width');
assert.equal(drawn[0][2],170,'collapsed panel width');
assert.equal(drawn[0][3],30,'collapsed height');
assert(drawn.some(x=>x.includes('펼치기')),'separate expand label');
hits[0][4]();assert.equal(S.questTrackerCollapsed,false);
hits.length=0;ctx.drawQuestTracker();assert.equal(hits.length,3);
console.log('Quest tracker collapse, reopen and save: OK');
