/* =====================================================================
   1부 5장 「들개왕」 — 다가오는 그림자 · 들개왕의 몸 안 · 돌려드림 · 레아 · 새벽
   ===================================================================== */
function newC5(){return {started:false,phase:'',t:0,shadowX:0,near:0,holes:0,frost:0,palm:0,spawnT:0,pour:0,lit:0,unravel:0,fails:0,done:false,leaT:0,lea:null,ring:0};}
const _reset1=reset;reset=function(){_reset1();S.c5=newC5();};
const PALM_GOAL=24;

Object.assign(ITEMS,{
  reedgift:{name:'사르의 붉은 갈대',type:'etc',icon:'reed',color:['#ff9a7a','#c84a3a','#6a1a1a'],sell:0,desc:'"가다가 꺼진 횃대를 보거든 그걸 넣어라."'},
  ashring:{name:'횃대 재 반지',type:'equip',slot:'ring',who:'any',icon:'ring',color:['#e8e0d0','#b0a490','#6a6050'],stats:{int:4,luk:4,hp:40,def:3},price:0,reqLv:12,desc:'열두 횃대의 재를 굳혀 만든 반지'}
});
Object.assign(MOBS,{
  kdog:{name:'들개',lv:0,hp:99999,atk:0,xp:0,coin:[0,0],vk:'kdog',s:1,bw:26,bh:16,spd:52,drops:[],kd:true,noLabel:true},
  kpaw:{name:'들개왕의 앞발',lv:0,hp:99999,atk:24,xp:0,coin:[0,0],vk:'dog',s:2.4,bw:26,bh:16,spd:0,drops:[],paw:true,noLabel:true},
  ldog:{name:'붉은 천의 들개',lv:0,hp:99999,atk:0,xp:0,coin:[0,0],vk:'ldog',s:1,bw:26,bh:16,spd:30,drops:[],lea:true,noLabel:true}
});
Object.assign(DOGC,{kdog:DOGC.sdog,ldog:{b:['#2a2430','#18141e','#0c0a10'],rim:'#6a5a70',ear:'#3a3040',glow:'#ffd0c8',cloth:true}});

/* 들개왕의 몸 안 */
(function(){const m=mkMap('kingin','들개왕의 몸 안',44,16,'shade');m.bright=1;m.kingin=true;m.safe=true;
  solid(m,0,0,0,15);solid(m,43,0,43,15);solid(m,1,13,42,15);m.start={c:8,r:12};m.seonC=22;MAPS.kingin=m;})();

/* ---------- 시작 ---------- */
function startCh5(){const c5=S.c5;c5.started=true;c5.phase='approach';c5.t=0;c5.shadowX=0;c5.near=0;c5.holes=0;
  S.state='play';loadMap('hilltop',null);P.x=30*TS;P.y=17*TS-P.h;S.win=null;
  for(const id in C){const c=C[id];c.down=false;c.hp=c.st.hpMax;c.L=60;c.D=0;}
  S.state='chcard';S.c4.cardT=0;S.c4.card={t1:'1부 「만기」 · 5장',t2:'들개왕'};
  S.c4.afterCard=()=>scene([['','',['오르마 굴마을의 밤. 언덕 아래에 체불의 들개왕이 나타났다. 수백 마리 들개가 서로 엉겨 붙어 언덕만 해진 녹틸이다.','십삼 년 동안 해마다 셈날 무렵 나타나 굴마을 사람을 한 명씩 데려갔다. 사르의 아내도 그렇게 데려갔다. 그런데 올해는 셈날보다 일찍 왔다. 세온이 오르마에 들어온 바로 그 밤에.']],
    ['seon','세온','(들개왕이 첫발을 내디뎠다. 한 걸음뿐인데 어느새 언덕 바로 아래까지 와 있다. 땅을 울릴 만큼 거대한 몸인데 발소리는 들리지 않는다. 마른 갈대가 쓸리는 소리만 낮게 지나간다. 세온은 그 조용함이 더 무서웠다.)'],
    ['bran','브란','물러서지 마. 앞다리부터 거둔다.'],['sar','사르','해 봤자 소용없어. 십삼 년 동안 해 볼 건 다 해 봤다고.']],()=>{hint('ch5a','들개왕의 앞발을 쳐 보자 · 그림자가 언덕을 올라온다');});}
function shadowTouch(){const c5=S.c5;c5.phase='inside0';P.cur='seon';
  scene([['bran','브란','세온, 뒤로!'],['seon','세온','(들개왕의 그림자가 불빛을 거슬러 비탈을 올라와 세온의 발끝을 덮었다. 눈앞이 뒤집혔다.)']],()=>{loadMap('kingin',null);S.flash=1;S.shake=4;c5.phase='inside';c5.frost=0;c5.palm=0;c5.spawnT=0.5;P.cur='bran';
    P.x=6*TS;P.y=13*TS-P.h;
    scene([['seon','세온',['(사방에 회색 털과 다리가 빽빽하다. 세온은 들개왕의 몸 안에 서 있었다. 털이 뺨을 스칠 때마다 몸 안에서 무언가가 조금씩 빠져나간다.)','얼마를 내면 집에 갈 수 있어? … 아버지가 빌린 빚인데 왜 내가 갚아야 해? … 봄에 씨앗을 사야 했어. 비가 오지 않았거든. … 손의 문양을 긁어내면 끝난다며. 왜 아직도 여기 있어?','(이것이 오르마의 빚이었다. 장부원 지도에서 빈칸으로 남은 땅. 기록에서 지웠다고, 장부문을 긁어냈다고 빚까지 사라지지는 않았다. 쌓인 빚은 그림자가 되었고, 개의 모습으로 모여 해마다 셈날이면 주인을 찾아 들판을 건넜다.)','(루센 첫 등대가 바다 끝까지 빛을 뻗은 밤, 오르마도 그 불빛을 보았을 것이다. 어떤 장부에도 적히지 않고, 값을 요구하지 않는 빛을. 들개왕은 잡아먹으러 온 게 아니었다. 자신들이 진 것을 세온에게 맡기고 싶었던 것이다.)']],
      ['seon','세온','(개들이 왼손에 코를 댄다. 장부문이 하얗게 타오른다. 하지만 세온에게는 답할 숫자가 없었다. 셀 수 없는 사람에게서는 빚을 받아 갈 수도 없다. 코를 댄 개들이 하나둘 균형을 잃고 거대한 몸에서 떨어져 나간다.)'],
      ['bran','브란','떨어진 개들은 내가 맡을게! 넌 손을 계속 들고 있어!']],()=>hint('ch5b','브란을 조작한다 · 세온에게 코를 대고 떨어져 나온 들개(?)를 공격하거나 사슬로 거두자 · 세온의 손이 다 얼기 전에'));});}
function failInside(){const c5=S.c5;c5.fails++;S.flash=0.8;toast('세온의 손끝이 다 얼었다… 다시',2.6);loadMap('kingin',null);c5.frost=0;c5.palm=Math.max(0,c5.palm-8);c5.spawnT=1;P.cur='bran';P.x=6*TS;P.y=13*TS-P.h;}
function palmFull(){const c5=S.c5;c5.phase='out0';
  scene([['seon','세온','브란! 그만하면 손이……!'],['bran','브란','(개를 한 마리 거둘 때마다 브란의 장부문이 밝아진다. 호박색에서 붉은색으로, 끝내 손가락뼈가 비쳐 보일 만큼 흰빛으로. 빛은 한곳에 끝없이 담아 둘 수 없다. 브란의 손도 곧 한계에 닿을 것이다.)'],
    ['bran','브란','사르! 갈대를 횃대에 넣어! 남김없이!'],['seon','세온','(브란이 등을 돌려 개들 사이를 빠져나가 하얀 출구 쪽으로 달려간다. 세온은 그가 왜 가는지 알 것 같아 입을 다물고, 떨리는 왼손을 조금 더 높이 든다.)']],()=>{c5.phase='pour';c5.pour=0;c5.lit=0;loadMap('hilltop',null);S.flash=1;P.cur='bran';P.x=19*TS;P.y=17*TS-P.h;
    scene([['sar','사르','(들개왕의 몸 곳곳에 눈부신 구멍이 뚫린다. 굴마을 사람들이었다. 화로의 열조차 아끼던 사람들이 겨울에 쓸 갈대를 안고 들판으로 달려 나가, 사십 년 동안 꺼져 있던 횃대마다 불을 넣었다.)'],['bran','브란','(거두는 손으로 돌려줄 수도 있다. 루센에서 브란이 보여 준 그대로였다. 브란은 거둔 빛을 몸에 쌓아 두는 대신 횃대의 불로 돌리고 있었다. 불길을 타고 올라간 빛은 대원장으로 돌아간다.)']],
      ()=>hint('ch5c','사다리를 올라 횃대 바구니 옆에서 ↑를 누르고 있자 · 거둔 빛을 불에 붓는다'));});}
function unravel(){const c5=S.c5;c5.phase='unravel';c5.unravel=0.001;toast('들개왕이 풀린다',3);S.shake=4;}
function afterUnravel(){const c5=S.c5;c5.phase='lea0';
  scene([['seon','세온','(개들이 일제히 고개를 든다. "얼마?" 하던 소리가 그치고, 긴 항해 끝에 집이 보였을 때 같은 한숨이 들린다. 개들은 뛰지 않았다. 집으로 걸어가듯 각자 가까운 횃대로 향했다. 언덕에는 앞다리에 붉은 천을 묶은 개 한 마리만 남았다.)'],
    ['bran','브란','(무릎까지 차오른 그늘 속에서 쓰러지려는 순간, 하얀 사슬이 세온의 허리를 감아 출구 쪽으로 끌어당긴다.)']],()=>{c5.phase='lea';P.cur='bran';P.x=14*TS;P.y=17*TS-P.h;
    const e=mkMob('ldog',9,16,null);e.face=1;enemies.push(e);c5.lea=e;
    scene([['bran','브란',['아프지? 그럼 괜찮아. 아무 느낌도 안 돌아왔으면 다리를 잃을 뻔했어.','그늘 안에 너무 오래 있었어. 조금만 더 늦었으면 발이 그쪽에 남았을 거야.']],
      ['sar','사르',['(불빛 끝에 검은 개 한 마리가 서 있다. 보통 개의 그림자 같지만, 앞다리에 묶인 붉은 천만은 이쪽 세상에서도 진짜다. 사르가 그 앞에 무릎을 꿇는다.)','레아.']],['seon','세온','(개의 몸이 가볍게 떨렸다. 브란은 사슬을 집어 들지 않았다.)'],
      ['sar','사르',['십삼 년 전 셈날에 처음 왔어. 굴마을 입구까지 와서 사람 하나를 찾더라고. 손바닥에 장부문이 남은 사람. 당시 어른들 중엔 레아뿐이었어.','희년회는 문양을 긁어내면 빚에서도 벗어날 수 있다고 했어. 나도 믿었지. 장부에는 더는 안 적혔어. 하지만 빚은 그대로였어. 그게 그림자가 됐고, 개가 돼서 다시 돌아왔어.','주인이 자기 이름을 지워 버리면 빚은 같은 땅에서 빚을 나눠 진 사람에게 가. 우리가 피하겠다고 지운 빚을 그 사람들이 대신 졌어. 희년회는 이걸 몰라. 알아도 인정하지 않겠지. 루센 불씨도, 카논 불씨도, 세라핀도.']],
      ['sar','사르',['(손목의 붉은 천을 이로 물어 푼다. 흉터 위에 천을 펼쳐 검은 개에게 내민다.)','바보 같은 사람. 내가 그랬잖아. 매일 밤 갈대 한 줌씩 태워서 삼천 년 치 빚을 어떻게 갚겠어.','(개가 다가와 천에 코를 댄다. 이번에는 "얼마?" 하는 소리가 들리지 않는다.)','그런데 네 대신 십삼 년을 지켜 보니까…… 이 언덕에 해가 반 시각쯤은 더 머물더라.']]],
      ()=>{c5.phase='leawalk';c5.leaT=0;});});}
function leaGone(){const c5=S.c5;c5.phase='dawn0';S.flash=0.4;
  scene([['seon','세온','(개가 횃대로 걸어간다. 걸을수록 검은 털은 회색이 되고, 회색은 연기가 된다. 개는 십삼 년 동안 불을 켜러 오르던 사람처럼 사다리를 한 칸씩 올라, 불 속으로 발을 내디딘다.)'],['seon','세온','(커다란 하얀 불똥 하나가 하늘로 떠올라 별만큼 작아질 때까지 사라지지 않았다. 세온의 왼손이 잠깐 따뜻해졌다. 사르는 붉은 천을 손목에 다시 감지 않고 횃대 기둥에 묶었다.)'],
    ['seon','세온','(세온이 사르 뒤로 다가가 숫자가 뜨지 않는 자기 손을 가슴에 댄다. 오르마의 인사다.) 레아는 이제 빚 없이 갔어요.'],['sar','사르','(사르는 돌아보지 않았다. 한 번 들썩인 어깨만이 들었다고 알려 주었다.)']],()=>{c5.phase='dawn';c5.dawnT=0;applyDawn(true);
    scene([['seon','세온','(평소보다 이른 새벽이 왔다. 동쪽 하늘이 우윳빛을 거쳐 옅은 복숭아색으로 바뀐다. 들판에는 굴마을 사람들이 밤새 켜 둔 횃대 열두 개가 큰 원을 이루며 타고 있다. 잿빛이던 흙에 희미하게 갈색이 돈다.)'],
      ['bran','브란',['밤새 내 장부를 확인했어. 개들한테서 받은 빛은 거둠으로, 횃대에 보낸 건 돌려드림으로 찍혔어. 양이 같아. 내 장부만 보면 아무것도 달라지지 않았지.','그런데 추심관에게만 보이는 지역 장부에는 다른 숫자가 나와. 오르마. 숫자가 둘. 새로 적힌 숫자가 조금 작아.','장부원은 횃대에 태운 갈대를 빚 상환으로 인정하지 않아. 그런데 대원장은 인정했어. 이 거울은 장부원이 아니라 대원장에 연결돼 있거든.']],
      ['sar','사르',['루센의 희년회에는 이렇게 알릴게. 아이와 추심관이 들개왕을 만나 둘 다 그늘이 됐다고.']],
      ['bran','브란','거짓말이잖아.'],
      ['sar','사르',['우리가 장부부터 훔쳤는데, 거짓말 하나가 더 큰 문제겠어?','등불길로 돌아가지 마. 카논까지 쉼터마다 희년회 사람이 있어. 벨라 숲을 지나 고원으로 오르는 옆길을 찾아. 반딧족 상인들이 쓰는 길이야.','(붉은 갈대 한 줌을 세온에게 건넨다.) 넌 빛을 빌리는 법은 알겠지. 갚는 법도 배워. 길에서 꺼진 횃대를 보면 이걸 넣어. 온 세상을 밝히기엔 모자라도, 그 근처는 달라질 테니까.']]],
      ()=>{addItem('reedgift',1);logMsg('사르의 붉은 갈대를 받았다','#ffb0a0');c5.ring=0.001;
        C5_Q={t:2.5,fn:()=>scene([['seon','세온','(아직 새벽빛이 닿지 않은 북쪽 하늘에 둥근 자국이 걸려 있다. 가장자리가 너무 반듯하다. 옅은 금빛 테두리 안은 하늘색이 아니라 아무것도 없는 어둠이었다. 하늘에 구멍을 뚫어 놓은 것처럼.)'],
          ['sar','사르','작년엔 없던 거야. 올가을부터 새벽마다 나타나. 옛 등지기 사제들이 남아 있었다면 이름이라도 붙였겠지.'],
          ['seon','세온','(바라보는 동안 줄곧 왼손이 따뜻하다. 정체는 몰랐다. 하지만 저것이 자신을 알고 있다는 느낌은 지울 수 없었다.)']],finishCh5)};tq.push(C5_Q);});});}
/* 풀림·레아·새벽 사이는 later/임시 몹으로 이어진다 — 그 사이 저장 후 다시 불러오거나 맵을 옮기면 5장이 멈춘다 → 언덕에서 이어 붙인다 */
let C5_Q=null;
function ch5Resume(){const c5=S.c5;if(M.id!=='hilltop'||S.state!=='play')return false;
  if(c5.phase==='unravel0'&&!tq.some(q=>q.fn===unravel)){unravel();return true;}
  if(c5.phase==='leawalk'&&!enemies.some(e=>e.d&&e.d.lea&&!e.gone)){leaGone();return true;}
  if(c5.phase==='dawn'&&c5.ring>0&&!(C5_Q&&tq.includes(C5_Q))){finishCh5();return true;}
  return false;}
function finishCh5(){const c5=S.c5;if(c5.done)return;c5.done=true;c5.phase='done';
  // 들개왕은 처치형 몬스터가 아니라 해방 연출로 끝난다. 완료 시 장 보스 드롭을 한 번 판정한다.
  if(typeof bossDrop==='function')bossDrop({d:{lv:Math.max(12,S.lv)}},{chapter:true});
  gainXP(4000);S.coins+=2000;addItem('ashring',1);addItem('hp2',10);addItem('mp2',10);for(const id in C)C[id].spFree+=1;
  logMsg('들개왕을 풀었다 · 광닢 2000 · 횃대 재 반지 · SP +1 (두 사람 모두)','#ffe08a');
  S.chEnd={t1:'1부 「만기」 · 5장',t2:'들개왕',sub:'천 번째 동지까지 아흔두 날이 남아 있었다.',info:'Lv '+S.lv+' · 몸 안 재시도 '+c5.fails+'번 · 오르마가 조금 밝아졌다',btn:'계속 (Enter)',next:null};
  S.state='chend';S.c4.cardT=0;save();}
function applyDawn(now){if(!(S.c5&&(S.c5.done||now)))return;MAPS.orma1.bright=0.36;MAPS.orma2.bright=0.38;MAPS.hilltop.bright=0.52;MAPS.burrow.bright=0.14;}
const _loadMap1=loadMap;loadMap=function(id,from){applyDawn();_loadMap1(id,from);};

/* ---------- 들개 행동 ---------- */
function updateKDog(e,dt){const c5=S.c5,sx=M.seonC*TS+8;e.vy=Math.min(e.vy+1000*dt,440);
  if(e.state==='walk'){const dx=sx-(e.x+e.w/2);e.face=sign(dx)||1;e.vx=Math.abs(dx)>14?sign(dx)*e.d.spd:0;if(Math.abs(dx)<=16){e.state='sniff';e.t=1.1;e.vx=0;}}
  else if(e.state==='sniff'){e.t-=dt;c5.frost=Math.min(100,c5.frost+3.2*dt);if(e.t<=0){e.state='loose';e.t=7;e.vx=(Math.random()<0.5?-1:1)*22;floats.push({x:e.x+e.w/2,y:e.y-6,t:'얼마…?',life:1,col:'#3a3a44'});}}
  else if(e.state==='loose'){e.t-=dt;e.wob=(e.wob||0)+dt;if(Math.random()<dt*0.8)e.vx=(Math.random()<0.5?-1:1)*(14+Math.random()*20);if(e.hitWall)e.vx*=-1;e.face=sign(e.vx)||1;
    if(e.t<=0){e.state='walk';floats.push({x:e.x+e.w/2,y:e.y-6,t:'다시 붙었다',life:0.9,col:'#5a5a64'});}}
  moveX(e,e.vx*dt);moveY(e,e.vy*dt);}
function kdogHit(e,kb){const c5=S.c5;if(e.state!=='loose'){e.vx=sign(kb)*120;e.stun=0;if(Math.random()<0.3)floats.push({x:e.x+e.w/2,y:e.y-6,t:'세지 못한 개는 아직 붙어 있다',life:0.8,col:'#3a3a44'});return;}
  e.gone=true;e.dis=0.6;c5.palm++;gainXP(12,e.x+e.w/2,e.y-6);floats.push({x:e.x+e.w/2,y:e.y-14,t:'거둔다',life:0.8,col:'#1a1a22'});
  const bx=P.x+P.w/2,by=P.y+10;vfx.push({k:'wline',x0:bx,y0:by,x:e.x+e.w/2,y:e.y+e.h/2,t:0.4,T:0.4});
  for(let i=0;i<14;i++)parts.push({x:e.x+Math.random()*e.w,y:e.y+Math.random()*e.h,vx:(bx-e.x)*1.2*(0.6+Math.random()*0.5),vy:(by-e.y)*1.2*(0.6+Math.random()*0.5),life:0.6,col:'#2a2a32',g:false});
  if(c5.palm>=PALM_GOAL&&c5.phase==='inside')palmFull();}
const _hitMob0=hitMob;hitMob=function(e,mult,kb,tag){if(e&&e.d&&e.d.kd){kdogHit(e,kb||P.face);return;}
  if(e&&e.d&&e.d.paw){if(e.gone)return;e.flash=0.1;S.c5.holes++;floats.push({x:e.x+e.w/2+rnd(-10,10),y:e.y-4,t:'구멍 → 메워졌다',life:0.8,col:'#c8c0d0'});burst(e.x+e.w/2,e.y+e.h/2,'#2a2430',8,70);
    if(S.c5.holes===4)talk('sar','사르',['해 봤자 소용없어. 십삼 년 동안 해 볼 건 다 해 봤다고.']);return;}
  if(e&&e.d&&e.d.lea)return;_hitMob0(e,mult,kb,tag);};
const _updateMob0=updateMob;updateMob=function(e,dt){if(e.d.kd){updateKDog(e,dt);return;}
  if(e.d.paw){e.vx=0;e.vy=Math.min(e.vy+1000*dt,440);moveY(e,e.vy*dt);e.flash-=dt;e.x=Math.max(e.x,S.c5.shadowX-e.w-8);if(overlap(P,e))hurtPlayer(e.d.atk,e.x+e.w/2);return;}
  if(e.d.lea){updateLea(e,dt);return;}_updateMob0(e,dt);};
function updateLea(e,dt){const c5=S.c5;e.vy=Math.min(e.vy+1000*dt,440);
  if(c5.phase==='leawalk'){c5.leaT+=dt;const lad=22*TS;if(e.x<lad-4){e.vx=26;e.face=1;moveX(e,e.vx*dt);moveY(e,e.vy*dt);e.alpha=Math.max(0.35,1-c5.leaT*0.06);}
    else{e.vx=0;e.vy=0;e.y-=22*dt;e.alpha=Math.max(0,(e.alpha||0.4)-dt*0.08);if(e.y<10*TS){e.gone=true;e.dis=0;S.flash=0.5;for(let i=0;i<20;i++)parts.push({x:25*TS+8,y:M.bigTorch.r*TS-140,vx:rnd(-10,10),vy:-40-Math.random()*40,life:3,col:'#ffffff',g:false,spark:true});leaGone();}}}
  else{e.vx=0;moveY(e,e.vy*dt);}}

/* ---------- 매 프레임 ---------- */
function ch5Pre(dt){const c5=S.c5;if(!c5||!c5.started||c5.done)return false;if(ch5Resume())return true;
  if(M.kingin||c5.phase==='pour'){pressed.tag=false;}
  if(c5.phase==='approach'){c5.t+=dt;}
  return false;}
function ch5Post(dt){const c5=S.c5;if(!c5)return;
  if(c5.unravel>0&&c5.unravel<1){c5.unravel=Math.min(1,c5.unravel+dt/5);if(c5.unravel>=1)afterUnravel();}
  if(c5.ring>0)c5.ring+=dt;
  if(!c5.started||c5.done)return;
  if(c5.phase==='approach'&&M.id==='hilltop'&&S.state==='play'){c5.near=Math.min(1,c5.near+dt/24);c5.shadowX+=dt*(18+c5.t*0.9);
    c5.spawnT-=dt;if(c5.spawnT<=0){c5.spawnT=3.2;const e=mkMob('dog',2,18,null);e.temp=true;e.hpShow=3;enemies.push(e);}
    if(c5.shadowX>=P.x+2||c5.t>40)shadowTouch();}
  if(c5.phase==='inside'&&M.kingin&&S.state==='play'){c5.frost=Math.max(0,c5.frost-2*dt);c5.spawnT-=dt;
    const n=enemies.filter(e=>!e.gone&&e.d.kd).length;if(c5.spawnT<=0&&n<8){c5.spawnT=1.1+Math.random()*0.6;const side=Math.random()<0.5;const e=mkMob('kdog',side?2:41,12,null);e.state='walk';enemies.push(e);}
    if(c5.frost>=100)failInside();}
  if(c5.phase==='pour'&&M.id==='hilltop'&&S.state==='play'){const onLedge=P.y+P.h<=11*TS+2&&P.x>20*TS&&P.x<25*TS;c5.canPour=onLedge;
    if(onLedge&&keys.up){c5.pour=Math.min(1,c5.pour+dt/7);if(Math.random()<0.7)parts.push({x:25*TS+8+rnd(-8,8),y:M.bigTorch.r*TS-140,vx:rnd(-10,10),vy:-50-Math.random()*40,life:2.5,col:'#ffffff',g:false,spark:true});
      const L=Math.floor(c5.pour*12);if(L>c5.lit){c5.lit=L;toast(L===1?'하얀 구멍이 하나 더 뚫렸다':'들판의 횃대 '+L+'개째 · 굴마을 사람들이 갈대를 들고 달려간다',2);}
      if(c5.pour>=1){c5.phase='unravel0';later(0.6,unravel);}}}}

/* ---------- 그리기 ---------- */
function bgTorchLit(i){const c5=S.c5;if(!c5)return false;if(c5.done)return i%3===0&&i<36;return i%3===0&&Math.floor(i/3)<c5.lit;}
function drawKingBG(yo){const c5=S.c5,c4=S.c4;if(c5&&c5.done)return;if(!(c4.kingT>0))return;if(!kingC)kingC=buildKing();
  const k=Math.min(1,c4.kingT/5),br=1+Math.sin(S.time*1.6)*0.02,near=c5&&c5.started?c5.near:0,sc=1+near*0.5;
  const w=kingC.width*sc,h=kingC.height*sc*br;const low=c4.found>0?Math.min(1,c4.found)*14:0;const un=c5?c5.unravel:0;
  const x=Math.round(W*0.42-near*W*0.3),yb=Math.round(H-42+yo+low);
  if(un>0){const keep=1-un;g.globalAlpha=Math.max(0,1-un*0.6);g.drawImage(kingC,0,0,kingC.width,kingC.height*keep,x,yb-h*k,w,h*keep);g.globalAlpha=1;
    for(let i=0;i<24;i++){const t=(S.time*0.3+i*0.13)%1;g.fillStyle='rgba(20,18,26,0.8)';g.fillRect(Math.round(x+h2(i,7)*w+t*40),Math.round(yb-6-h2(i,8)*10),5,3);}}
  else g.drawImage(kingC,x,Math.round(yb-h*k),Math.round(w),Math.round(h));}
function drawRing(){const c5=S.c5;if(!c5||!(c5.ring>0))return;const a=Math.min(1,c5.ring/3);g.globalAlpha=a*0.85;g.strokeStyle='#e8d090';g.lineWidth=1;g.beginPath();g.arc(W*0.7,52,24,0,7);g.stroke();
  g.strokeStyle='rgba(255,240,200,0.35)';g.beginPath();g.arc(W*0.7,52,26,0,7);g.stroke();g.fillStyle='rgba(30,34,50,0.25)';g.beginPath();g.arc(W*0.7,52,23,0,7);g.fill();g.globalAlpha=1;}
function drawCh5BG(cam){if(!M.kingin)return false;const t=S.time;g.fillStyle='#8a8a90';g.fillRect(0,0,W,H);
  const D=mob('kdog','walk',0,1,false);for(let row=0;row<9;row++)for(let i=0;i<14;i++){const x=((i*44+row*19-cam.x*(0.3+row*0.05))%(W+60)+W+60)%(W+60)-40,y=row*24-4+Math.sin(t*1.4+i+row)*1.5;
    g.globalAlpha=0.45+row*0.06;draw(g,D,Math.round(x),Math.round(y),(i+row)%2===0);}g.globalAlpha=1;
  g.fillStyle=`rgba(120,120,128,${0.25+0.05*Math.sin(t*1.6)})`;g.fillRect(0,0,W,H);return true;}
function drawCh5Things(cam){const c5=S.c5;if(!c5)return;
  if(M.id==='hilltop'&&c5.started&&c5.phase==='approach'){const sx=c5.shadowX;g.fillStyle='#050408';
    for(let c=0;c*TS<sx;c++){let top=0;for(let r=1;r<M.rows;r++)if(isSolid(c,r)&&!isSolid(c,r-1)){top=r*TS;break;}const X=c*TS-cam.x,w=Math.min(TS,sx-c*TS);
      g.fillRect(Math.round(X),Math.round(top-cam.y-3-Math.abs(Math.sin(c+S.time*3))*2),Math.ceil(w),6);}
    const X=sx-cam.x;for(let i=0;i<5;i++){g.fillRect(Math.round(X-2+Math.sin(S.time*5+i)*2),Math.round(17*TS-cam.y-6-i*2),3,2);}}
  if((M.id==='hilltop')&&(c5.done||c5.phase==='dawn0'||c5.phase==='dawn')){const X=M.bigTorch.c*TS+8-cam.x,Y=M.bigTorch.r*TS-cam.y;g.fillStyle='#d8342a';g.fillRect(X-6,Y-40,12,3);g.fillStyle='#ff7a6a';g.fillRect(X-6,Y-40,12,1);g.fillStyle='#b02a2a';g.fillRect(X+5,Y-38,2,7);}
  if(M.id==='hilltop'&&c5.phase==='pour'){const X=22.5*TS-cam.x,Y=11*TS-cam.y;if(!c5.canPour){g.fillStyle=`rgba(255,240,200,${0.5+0.3*Math.sin(S.time*5)})`;g.fillRect(Math.round(X-1),Math.round(Y-14),3,8);}}
  if(M.kingin){const X=M.seonC*TS+8-cam.x,Y=13*TS-cam.y,fr=c5.frost;g.fillStyle='#000';g.beginPath();g.ellipse(Math.round(X),Math.round(Y),26+fr*0.3,4,0,0,7);g.fill();
    const F2=frames('seon');draw(g,F2.cast||F2.idle0,X-CGX,Y-CGY+1,false);
    const a=0.6+Math.sin(S.time*8)*0.3;g.fillStyle=`rgba(255,255,255,${a*0.4})`;g.fillRect(Math.round(X+4),Math.round(Y-36),12,12);g.fillStyle=`rgba(255,255,255,${a})`;g.fillRect(Math.round(X+8),Math.round(Y-32),4,4);
    if(fr>30){g.fillStyle=`rgba(240,248,255,${fr/100})`;g.fillRect(Math.round(X-7),Math.round(Y-6),14,6);}
    for(const e of enemies)if(!e.gone&&e.d.kd&&e.state==='loose'){const ex=e.x+e.w/2-cam.x,ey=e.y-cam.y;g.fillStyle='#ffffff';g.fillRect(Math.round(ex-3),Math.round(ey-12+Math.sin(S.time*6)*1),7,9);g.fillStyle='#1a1a22';g.font='bold 8px '+F;g.textAlign='center';g.fillText('?',Math.round(ex+0.5),Math.round(ey-5+Math.sin(S.time*6)*1));g.textAlign='left';}}}
function drawCh5HUD(){const c5=S.c5;if(!c5||!c5.started||c5.done)return;const y=40;
  if(M.kingin&&S.state!=='chend'){const x=UW/2-250;rr(x,y,500,54,8,'rgba(250,248,240,0.93)','#1a1a20');
    txt('세온의 손',x+14,y+20,12,'#1a1a20','left','900');bar(x+86,y+9,150,13,c5.frost,100,'#d8ecff','#7aa8d8');txt(Math.floor(c5.frost)+'%',x+244,y+20,11,'#1a1a20','left','800');
    txt('브란의 장부문',x+270,y+20,12,'#1a1a20','left','900');bar(x+360,y+9,126,13,c5.palm,PALM_GOAL,'#fff8e0','#e8a020');
    txt('떨어져 나온 들개(?)를 거두자 · 붙어 있는 개는 거둘 수 없다 · 손이 다 얼면 다시',UW/2,y+42,11,'#2a2a32','center','700');}
  if(c5.phase==='approach'&&M.id==='hilltop'){txt('그림자가 빛을 거슬러 언덕을 올라온다',UW/2,y+10,13,'#f0e8ff','center','800');}
  if(c5.phase==='pour'&&M.id==='hilltop'){const x=UW/2-180;rr(x,y,360,46,8,'rgba(20,16,12,0.85)','#ffd27a');txt('돌려드림',x+14,y+20,12,'#ffe7a8','left','900');bar(x+80,y+9,220,13,c5.pour,1,'#fffbe8','#f0b04a');
    txt('횃대 '+c5.lit+'/12',x+346,y+20,11,'#ffe7a8','right','800');txt(c5.canPour?'↑ 누르고 있기':'사다리를 올라 바구니 옆으로',UW/2,y+38,11,'#ffe7a8','center','700');}}
/* 들개왕의 앞발 (작은 들개들이 엉겨 붙은 다리) */
MOBS.kpaw.vk='kleg';MOBS.kpaw.s=1;MOBS.kpaw.bw=34;MOBS.kpaw.bh=96;
let LEGC=null;
function legFrame(){if(LEGC)return LEGC;const w=44,h=108,c=mkC(w,h),x=c.getContext('2d');const G=h-2;
  x.fillStyle='#0a0810';x.fillRect(8,0,28,G-8);x.fillRect(2,G-12,40,12);for(const tx of [4,14,24,34]){x.fillRect(tx,G-14,6,4);}
  for(let i=0;i<60;i++){const X=6+Math.floor(h2(i,21)*32),Y=Math.floor(h2(i,22)*(G-14));x.fillStyle=h2(i,23)<0.5?'#1a1622':'#241e2c';x.fillRect(X-3,Y-1,7,3);x.fillRect(X+(h2(i,24)<0.5?-4:3),Y-3,2,2);
    if(h2(i,25)<0.1){x.fillStyle='#d8c8c0';x.fillRect(X,Y,1,1);}}
  return LEGC=outlineC(c,'#000000');}
const _blobFrame1=blobFrame;blobFrame=function(vk,kind,fi,s){return vk==='kleg'?legFrame():_blobFrame1(vk,kind,fi,s);};
const _loadMap2=loadMap;loadMap=function(id,from){_loadMap2(id,from);const c5=S.c5;if(c5&&c5.started&&!c5.done&&c5.phase==='approach'&&id==='hilltop'){c5.shadowX=0;c5.t=0;c5.near=0;c5.spawnT=1;const e=mkMob('kpaw',5,18,null);e.face=1;enemies.push(e);}};
