const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const store=new Map(),noop=()=>{};
function boot(){const ctx=new Proxy({measureText:()=>({width:12}),getImageData:()=>({data:new Uint8ClampedArray(4)}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)});
 const el=()=>({getContext:()=>ctx,style:{},addEventListener:noop,appendChild:noop,append:noop,setAttribute:noop,remove:noop,click:noop,getBoundingClientRect:()=>({width:960,height:540}),classList:{add:noop,remove:noop,toggle:noop},querySelector:()=>el(),parentNode:{replaceChild:noop},cloneNode(){return el();}});
 const c={console,document:{getElementById:()=>el(),createElement:()=>el(),addEventListener:noop,querySelector:()=>el(),querySelectorAll:()=>[],body:el()},Image:class{},localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)},performance:{now:()=>0},requestAnimationFrame:noop,setTimeout:noop,setInterval:noop,addEventListener:noop,devicePixelRatio:1,innerWidth:1000,innerHeight:800,Uint8Array,Uint8ClampedArray,location:{hash:'',pathname:'/',search:''},history:{replaceState:noop},alert:noop,confirm:()=>true,Blob:class{},URL:{createObjectURL:()=>'',revokeObjectURL:noop}};c.window=c;
 vm.createContext(c);const src=fs.readFileSync('index.html','utf8');vm.runInContext(src.slice(src.indexOf('<script>\n')+9,src.lastIndexOf('</script>')),c);return x=>vm.runInContext(x,c);}

const run=boot();run('S.state="play";chs("p3c12").done=true;S.lv=120;loadMap("town")');
assert.equal(run('RAID_BOSSES.length'),4);
assert.ok(run('!!RAID_BY[raidWeekBoss()]'));
run("loadMap('raid_cradle','town');npcTalk('goram')");
assert.equal(run('S.talk.choices.length'),3);
const first=run('S.talk.choices[0].label');run('chooseTalk(0)');
assert.notEqual(run('raidState().pick'),undefined);
const seen={};
for(const k of ['knot','ledger','mask','gear']){
  run(`raidState().pick='${k}';raidState().pickWeek=raidWeek();loadMap('raid_cradle','town');for(let i=0;i<3;i++)useThing({k:'raidSeal',i,x:0,y:0});loadMap('raid_circuit','raid_cradle');S.fade=0;S.fadeTo=null;S.state='play';updateTQ(1/60)`);
  assert.equal(run('raidRun.boss.rb'),k);assert.equal(run('raidRun.boss.d.name'),run(`RAID_BY['${k}'].name`));
  /* 30초 돌리며 패턴 관찰 (플레이어는 무적) */
  const obs=run(`(()=>{const o={stamps:0,cogs:0,lights:0,tp:0,adds:0,pull:0,lash:0,warn:0};let lx=raidRun.boss.x;raidRun.boss.hp=raidRun.boss.hpMax*.5;
    for(let i=0;i<60*30;i++){P.inv=0;S.state='play';const hp=A().hp;if(raidRun.boss.rbShift>0)updateMob(raidRun.boss,1/60);updateTQ(1/60);A().hp=Math.max(A().hp,1e6);
      o.stamps=Math.max(o.stamps,raidFx.stamps.length);o.cogs=Math.max(o.cogs,raidFx.cogs.length);if(raidFx.lights)o.lights++;if(raidFx.pull>0)o.pull++;if(raidFx.lash)o.lash++;if(raidRun.warning)o.warn++;
      if(Math.abs(raidRun.boss.x-lx)>100)o.tp++;lx=raidRun.boss.x;}
    o.adds=enemies.filter(e=>e.temp&&!e.gone).length;return JSON.stringify(o);})()`);
  seen[k]=JSON.parse(obs);
  /* 그리기 오류 없음 */
  run('drawMob(raidRun.boss,S.cam);renderWorld();drawCh4HUD()');
  run('harvest(raidRun.boss,true)');assert.equal(run('S.bossActive'),false);assert.equal(run('enemies.filter(e=>e.temp&&!e.gone).length'),0);
}
console.log(seen);
assert.ok(seen.knot.warn>0&&seen.knot.lash>0,'knot: floor warn + lash');assert.equal(seen.ledger.warn,0);
assert.ok(seen.ledger.stamps>=2&&seen.ledger.adds>=1,'ledger: stamps + pages');
assert.ok(seen.mask.lights>0&&seen.mask.tp>0,'mask: lights + teleport');
assert.ok(seen.gear.cogs>0&&seen.gear.pull>0,'gear: cogs + pull');
assert.equal(run('raidState().clears'),4);
run('save()');const r2=boot();r2('continueGame()');assert.equal(r2('raidState().pick'),'gear');assert.equal(r2('raidPick()'),'gear');
/* 고른 매듭은 그 주에만: 지난주에 고른 것은 순환으로 돌아가고, 고람에게 '이번 주 매듭으로'를 고를 수 있다 */
r2("raidState().pickWeek='2000-1-3'");assert.equal(r2('raidPick()'),r2('raidWeekBoss()'));
r2("raidState().pickWeek=raidWeek();raidState().pick=RAID_BOSSES.find(b=>b.k!==raidWeekBoss()).k;S.state='play';S.talk=null;loadMap('raid_cradle','town');npcTalk('goram')");
const back=r2("S.talk.choices.findIndex(c=>c.label.startsWith('이번 주 매듭으로'))");assert.ok(back>=0,'reset choice');r2('chooseTalk('+back+')');assert.equal(r2('raidPick()'),r2('raidWeekBoss()'));
/* 세기: 어느 레벨이든 같은 레벨 필드 보스보다 체력이 많고, 레벨이 오르면 줄지 않으며, 졸개도 함께 자란다. 옛 최단 기록은 한 번만 비운다 */
{const r3=boot();r3('S.state="play";chs("p3c12").done=true');let prev=0;
 const enter=k=>r3(`raidState().pick='${k}';raidState().pickWeek=raidWeek();loadMap('raid_cradle','town');loadMap('raid_circuit','raid_cradle');S.fade=0;S.fadeTo=null;S.state='play';S.talk=null;updateTQ(1/60)`);
 for(const lv of [50,60,70,80,90,100,130,150,170,200,230,240,250]){r3(`S.lv=${lv}`);enter('ledger');const b=JSON.parse(r3('JSON.stringify({hp:raidRun.boss.hpMax,atk:raidRun.boss.d.atk})'));
  assert.ok(b.hp>=prev,'hp grows '+lv);prev=b.hp;const f=JSON.parse(r3(`JSON.stringify(MOBS['hb${Math.floor(lv/10)*10-10}_boss']||null)`));
  if(f&&f.lv===lv){assert.ok(b.hp>f.hp,`Lv${lv} 레이드 ${b.hp} > 필드 보스 ${f.hp}`);assert.ok(b.atk>f.atk,`Lv${lv} 공격`);}
  assert.ok(r3('MOBS.raid_page.hp')>1e4&&r3('MOBS.raid_page.lv')===r3('raidRun.boss.d.lv'));}
 const most=r3(`(()=>{let m=0;for(let i=0;i<60*90;i++){P.inv=1;S.state='play';if(raidRun.phase<3&&!(raidRun.boss.rbShift>0))raidRun.boss.hp=raidRun.boss.hpMax*.3;if(raidRun.boss.rbShift>0)updateMob(raidRun.boss,1/60);updateTQ(1/60);m=Math.max(m,enemies.filter(e=>e.kind==='raid_page'&&!e.gone).length);}return m;})()`);assert.ok(most>=2&&most<=4,'나방 상한 '+most);
 /* 쓰러지면 마을로, 다시 들어가면 새로 시작 */
 r3("S.state='dead';respawn();S.state='play'");assert.equal(r3('M.id'),'town');assert.equal(!!r3('S.bossActive'),false);enter('gear');assert.equal(r3('raidRun.boss.hp'),r3('raidRun.boss.hpMax'));
 r3('S.raid={clears:3,week:"",best:1,pending:[]}');assert.equal(r3('raidState().best'),0);r3('raidState().best=400');assert.equal(r3('raidState().best'),400);assert.equal(r3('raidState().clears'),3);}
const sequel=fs.readFileSync('geonnen/index.html','utf8');assert.ok(!sequel.includes('RAID_BOSSES'));
console.log('PASS: 4 raid bosses — pick via Goram, weekly rotation, unique looks/patterns, rewards, save');
