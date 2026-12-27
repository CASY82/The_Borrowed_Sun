const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),headless=require('./lib-headless.cjs');
for(const g of [1,2]){
 const r=headless(g,{storage:headless.unlock()});
 r(fs.readFileSync(__dirname+'/lib-headless-setup.js','utf8'));r('__setup('+g+',2)');
 for(const who of g===1?['seon','bran']:['seon']){
  r('P.cur="'+who+'";S.skPage="base";S.skTab="atk";S.hits=[];S.win="skill";');
  const base=who==='bran'?'chain':g===1?'lamp':'palm';
  assert(!r('refundSP("'+base+'")'));
  r('S.skSel="'+base+'";A().sk[S.skSel]=2;drawSkillWin()');
  let sp=r('A().spFree');
  r('S.hits.find(h=>h.x===632&&h.y===436).fn()');
  assert.equal(r('A().sk[S.skSel]'),1);assert.equal(r('A().spFree'),sp+1);
  const ids=r('SKILLS[A().id].filter(s=>!/^aw[45]$/.test(s.tab)&&s.id!==S.skSel).map(s=>s.id)');
  r('globalThis.realSave=save;save=()=>{}');
  for(const id of ids){
   r('globalThis.sid='+JSON.stringify(id)+';A().sk[sid]=2;A().keys.X=A().keys.A2=sid;A().cd[sid]=7;');
   sp=r('A().spFree');
   assert(r('refundSP(sid)&&A().keys.X===sid&&A().sk[sid]===1'),id);
   assert(r('refundSP(sid)&&!A().keys.X&&!A().keys.A2&&A().cd[sid]===7'),id);
   assert(!r('refundSP(sid)'));assert.equal(r('A().spFree'),sp+2);
  }
  const deps=r(`SKILLS[A().id].flatMap(s=>[...s.pre,...(s.xpre||[])].map(p=>[p,s.id])).filter(([p])=>p!=='${base}')`);
  for(const [p,k] of deps){
   r('globalThis.pair='+JSON.stringify([p,k])+';A().sk[pair[0]]=A().sk[pair[1]]=1');
   assert(!r('refundSP(pair[0])'),p);r('delete A().sk[pair[0]];delete A().sk[pair[1]]');
  }
  r("save=realSave");console.log(g,who,ids.length+1,'skills',deps.length,'dependencies');
 }
}
const html=fs.readFileSync(__dirname+'/../jieun/index.html','utf8');
new vm.Script(html.slice(html.indexOf('<script>')+8,html.lastIndexOf('</script>')));
function cut(a,b){const n=html.indexOf(a);assert(n>=0&&html.indexOf(b,n)>n);return html.slice(n,html.indexOf(b,n));}
vm.runInNewContext(cut('const SK={','const clsOf=')+cut('const skMax=id','/* 쓰는 셈 */')+`
const G={hero:{safe:true,bf:{}}},toast=()=>{};let S;
for(const cls of CLS){
 const ids=Object.keys(SK).filter(k=>inCls(k,cls));
 for(const id of ids){
  S={cls,sk:{[id]:2},sp:0,bar:{L:id,R:id,k:[id,null]},resets:2};
  assert(refundPoint(id)&&S.sk[id]===1&&S.bar.L===id);
  G.hero.safe=false;assert(!refundPoint(id));G.hero.safe=true;
  assert(refundPoint(id)&&!refundPoint(id)&&S.sp===2&&S.resets===2);
  assert(S.bar.L==='atk'&&!S.bar.R&&!S.bar.k[0]);
  const p=preOf(id);
  if(p){S.sk[p]=S.sk[id]=1;assert(!refundPoint(p)&&S.sp===2);}
 }
 console.log(3,cls,ids.length,'skills');
}`,{assert,console});
// 3탄 패널에 연결한 실제 버튼 콜백으로도 확인한다.
vm.runInNewContext(cut('const SK={','const clsOf=')+cut('const skMax=id','/* 쓰는 셈 */')+`
const G={hero:{safe:true,bf:{}},ui:{sk:'hammer_swing'}},S={cls:'war',lv:70,sk:{hammer_swing:1},bar:{L:'hammer_swing',R:null,k:[]},sp:0,resets:0};
const noop=()=>{},toast=noop,head=noop,sl=id=>S.sk[id]||0,skURL=noop,skHTML=noop,
      row=noop,el=()=>({append:noop,style:{}}),TABS={atk:'공격'},KNAME={},barId=noop;
let click,saved=0,bars=0,refresh=0;
const btn=(label,fn,c,dis)=>{if(label==='−1 회수'&&!dis)click=fn;},saveNow=()=>saved++,buildBars=()=>bars++,refreshUI=()=>refresh++;
const panel={`+cut(' skill(p){const tab=',' quest(p){head(')+`};
panel.skill(el());click();
assert.equal(S.bar.L,'atk');assert.equal(S.sp,1);assert(saved===1&&bars===1&&refresh===1);
console.log('3 UI OK');`,{assert,console});
