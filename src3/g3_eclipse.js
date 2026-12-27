const SUN_NAMES=['검은 새벽','잿빛 왕','빌려준 자'];
function sunPart(i,p){
 if(R()>=p)return;
 sunState().parts[i]++;
 toast(SUN_MATS[i]+' +1');snd('unique');saveNow();
}
function sunDrop(m){
 if(G.rift||m.mom||m.clone)return;
 if(m.id==='b_knew')sunPart(3,.05);
 if(m.boss&&G.m.kind==='dungeon')sunPart(1,.03);
 else if(!m.boss&&G.m.kind==='world'&&[1,2].includes(m.rank))sunPart(0,.005);
}
function forgeSun(){
 const s=sunState();
 if(!s.parts.every(n=>n>0))return;
 s.parts=s.parts.map(n=>n-1);s.stones++;saveNow();snd('kiln');refreshUI();
}
function enterSun(replay=false){
 const s=sunState();
 if(G.rift||G.m.kind!=='world'||S.lv<70||(replay?!questDone('m309'):!s.stones))return;
 const t=TOWN[S.town]||TOWN.t_lusen;
 DGN.d_rift.entrance={map:t.map,x:t.sv.rift+1.6,y:null};
 if(!replay){s.stones--;if(!saveNow()){s.stones++;return;}}
 G.rift={sun:true,replay,n:replay?1:3,t:0,pt:0,falls:0,stage:0,st:'boss',mt:0};
 G.lastDg=null;G.dg={id:'d_rift',seed:R.int(1,999999),fl:{},mods:[]};
 enterDungeon('d_rift',1);G.hero.hp=P.life;G.hero.mp=P.mana;sunSpawn();
}
function sunSpawn(){
 const r=G.rift,i=r.stage;
 r.n=r.replay?1:[3,7,11][i];
 const x=G.hero.x>20?12:26;
 const m=mkBoss(r.replay?'b_knew':['b_ink','b_gulp','b_chisel'][i],70,x,gY(G.m,x),
 {name:r.replay?'기억 속의 그럴 줄 알았지':SUN_NAMES[i],sunBoss:r.replay?null:i,r:1.15});
 if(r.replay)m.xp=0;
 G.fx.push({k:'beam',x,y:m.y,c:'#ffb653',t:0,T:1.4});shake(5);startBoss(m);
 banner(m.name,r.replay?'기억의 결투':(i+1)+' / 3 · '+['분신과 흡혈','불길을 피해 방어를 지키자','빛나는 원 안에서 일식을 피하자'][i]);
}
const SUN_BP=[
 [['그림자 둘',m=>{summon(m,'drifting_oar',2,{shade:true,name:'새벽의 분신'});return 1;}],
  ['빛을 빼앗다',m=>{bC(m,G.hero.x,G.hero.y,3,1.3,BIG(m),{ty:'ash'});return 1.5;}]],
 [['잿불 길',m=>{for(const p of around(m,4,3))bC(m,p.x,p.y,1.8,1.1,MID(m),{ty:'fire',on:()=>zone({from:'e',k:'ember0',...p,r:1.8,T:5,dmg:SML(m)*.45,ty:'fire',src:m})});return 1.6;}],
  ['갑옷 깨기',m=>{bCone(m,6,1,1,BIG(m));return 1.4;}]],
 [['시간의 매듭',m=>{bC(m,G.hero.x,G.hero.y,2.6,1.25,MID(m),{ty:'cold',stun:1});return 1.5;}],
  ['빛 바꾸기',m=>{const ty=['fire','cold','ash'][m.shift=(1+(m.shift??-1))%3];
    for(const k of ['fire','cold','ash'])m.res[k]=k===ty?65:5;
    text(m.x,m.y,({fire:'불',cold:'추위',ash:'재'})[ty]+' 저항 ↑','#ffd080',1);
    for(const p of around(m,5,4))bC(m,p.x,p.y,1.7,1.4,MID(m),{ty});return 1.7;}],
  ['일식 · 빛의 원으로!',m=>{
    const x=CL(G.hero.x+(G.hero.x>20?-5:5),3,G.m.w-3);
    safeBlast(m,3.5,P.life*50,[{x,y:gY(G.m,x),r:2.4}],'ash').r=50;return 3.8;}]]
];
function sunClear(m){
 const r=G.rift,s=sunState();
 if(r.st!=='boss'||!m.dead)return;
 if(!r.replay&&r.stage<2){
  r.stage++;r.st='wait';r.delay=2.5;
  banner(m.name+' 격파','다음 상대 · '+SUN_NAMES[r.stage]);return;
 }
 r.st='done';
 if(r.replay){sunPart(3,.05);r.txt='기억의 결투를 마쳤다.';}
 else{
  s.wins++;
  const c=sunCharm(R.int(0,2));s.prizes.push(c);
  if(R()<.25)s.prizes.push(fin(mkUnique(sunStart+R.int(0,11),70)));
  if(!s.crown&&R()<.01){s.crown=true;s.wear=true;toast('외형 · 일식의 관');}
  r.txt=c.n+' 획득 · 잠든 해 제단에서 보상 수령';
  if(s.wins===1)r.txt+=' · 칭호 「해를 돌려준 자」';
 }
 banner('봉인 완료',r.txt);saveNow();
 const x=CL(m.x+2,3,G.m.w-3);
 addObj({x,y:gY(G.m,x),kind:'thedoor',label:'마을로',light:4,use:riftDoor});
}
function sunFall(){
 const r=G.rift;if(r.st==='done'){riftRise();return;}
 if(++r.falls>=3){
  r.st='failed';banner('도전 실패','세 번째 쓰러짐');
  fade(()=>{if(G.rift===r){riftRise();leaveDungeon();saveNow();}});return;
 }
 riftRise();toast('남은 목숨 '+(3-r.falls));
}
function sunExit(){
 const r=G.rift;
 if(r.st==='done')return fade(leaveDungeon);
 talk([['지문',r.replay?'기억의 결투를 중단할까?':'지금 떠나면 태양석을 돌려받지 못한다.']],null,[['계속 싸운다',()=>{}],['마을로',()=>fade(leaveDungeon)]]);
}
