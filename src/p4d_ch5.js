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
    ['seon','세온','(들개왕은 달려들지 않았다. 고개를 숙인 채 한 걸음을 내디뎠다. 그 한 걸음에 언덕까지의 거리가 반으로 줄었다. 들리는 건 갈대가 스치는 소리뿐이었다.)'],
    ['bran','브란','물러서지 마. 앞다리부터 거둔다.'],['sar','사르','해 봤자 소용없어. 십삼 년 동안 해 볼 건 다 해 봤다고.']],()=>{hint('ch5a','들개왕의 앞발을 쳐 보자 · 그림자가 언덕을 올라온다');});}
function shadowTouch(){const c5=S.c5;c5.phase='inside0';P.cur='seon';
  scene([['bran','브란','세온!'],['seon','세온','(들개왕의 그림자가 불빛을 거슬러 비탈을 올라와 세온의 발끝을 덮었다. 눈앞이 뒤집혔다.)']],()=>{loadMap('kingin',null);S.flash=1;S.shake=4;c5.phase='inside';c5.frost=0;c5.palm=0;c5.spawnT=0.5;P.cur='bran';
    P.x=6*TS;P.y=13*TS-P.h;
    scene([['seon','세온',['(하늘이 보이지 않는다. 사방이 개다. 회색 털, 회색 다리, 회색 등. 세온은 들개왕의 몸 안에 삼켜졌다.)','얼마. 우리 집 빚이야. 아버지가 빌린 거야. … 얼마. 씨앗값이었어. 그해 봄에 비가 안 와서. … 얼마. 긁었어. 긁으면 없어진다고 했어. 안 없어졌어.','(들개왕은 오르마의 빚이었다. 장부원 지도에서 빈칸인 땅의 빚. 장부문을 긁어냈다고 사라지지 않았다. 그늘이 되고, 개가 되어, 해마다 셈날이 오면 주인을 찾아 들판을 건넜다.)','("찾았다." 들개왕은 그렇게 말했었다. 루센 첫 등대의 빛이 바다 끝까지 뻗던 밤, 오르마의 빚들도 그 빛을 보았다. 장부에 적히지 않고 끝없이 흘러나오던 빛을. 저 아이라면 우리 빚을 다 갚아 줄 수 있을지도 모른다고. 그래서 셈날보다 일찍 세온을 찾아온 것이다.)']],
      ['seon','세온','(들개들이 왼손에 코를 댄다. 장부문이 하얗게 타오른다. 들개들은 세온을 셀 수 없었다. 세지 못한 들개들이 하나둘 거대한 몸에서 떨어져 나온다.)'],
      ['bran','브란','떨어지는 것들은 나한테 보내! 넌 손을 내리지 마!']],()=>hint('ch5b','브란을 조작한다 · 세온에게 코를 대고 떨어져 나온 들개(?)를 공격하거나 사슬로 거두자 · 세온의 손이 다 얼기 전에'));});}
function failInside(){const c5=S.c5;c5.fails++;S.flash=0.8;toast('세온의 손끝이 다 얼었다… 다시',2.6);loadMap('kingin',null);c5.frost=0;c5.palm=Math.max(0,c5.palm-8);c5.spawnT=1;P.cur='bran';P.x=6*TS;P.y=13*TS-P.h;}
function palmFull(){const c5=S.c5;c5.phase='out0';
  scene([['seon','세온','추심관님!'],['bran','브란','(브란의 장부문이 호박색에서 주홍으로, 주홍에서 흰빛으로 바뀐다. 손바닥 뼈가 비쳐 보일 만큼. 들개왕에게서 거둔 빛이 너무 많다. 거둔 빛은 어딘가로 보내야 한다.)'],
    ['bran','브란','사르! 갈대를 횃대에 넣어! 남김없이!'],['seon','세온','(브란이 등을 돌려 들개왕의 몸 밖, 하얀 구멍 쪽으로 달려간다. 세온은 손을 내리지 않는다.)']],()=>{c5.phase='pour';c5.pour=0;c5.lit=0;loadMap('hilltop',null);S.flash=1;P.cur='bran';P.x=19*TS;P.y=17*TS-P.h;
    scene([['sar','사르','(사르가 굴마을 쪽으로 소리친다. 사람들이 갈대 다발을 횃대 아래 쌓는다. 흉터 있는 손과 희미한 장부문의 손들이 갈대를 안고 들판으로 달려 나간다. 사십 년 동안 꺼져 있던 횃대들로.)'],['bran','브란','(거두는 것과 돌려드리는 건 같은 손으로 하는 일이다. 브란이 들개들에게서 거둔 빛을 갈대와 함께 횃대에 붓는다. 불길이 하늘로, 대원장으로 올라간다. 오르마의 빚이 갚아지고 있다.)']],
      ()=>hint('ch5c','사다리를 올라 횃대 바구니 옆에서 ↑를 누르고 있자 · 거둔 빛을 불에 붓는다'));});}
function unravel(){const c5=S.c5;c5.phase='unravel';c5.unravel=0.001;toast('들개왕이 풀린다',3);S.shake=4;}
function afterUnravel(){const c5=S.c5;c5.phase='lea0';
  scene([['seon','세온','(빚을 갚은 들개들이 하얀 구멍들을 향해 걸어간다. 뛰지 않는다. 집으로 돌아가는 개들처럼. 언덕 위에는 앞다리에 붉은 천을 묶은 들개 한 마리만 남았다.)'],
    ['bran','브란','(하얀 사슬이 날아와 세온의 허리를 감는다. 당긴다. 세상이 뒤집힌다.)']],()=>{c5.phase='lea';P.cur='bran';P.x=14*TS;P.y=17*TS-P.h;
    const e=mkMob('ldog',9,16,null);e.face=1;enemies.push(e);c5.lea=e;
    scene([['bran','브란',['아프지? 그럼 괜찮아. 아프지 않으면 다리를 잃어버린 거야.','그늘계에 너무 오래 있었어. 한 숨만 더 있었으면 네 발은 그늘이 됐을 거야.']],
      ['sar','사르',['(횃대 빛이 닿는 경계에 붉은 천을 묶은 들개가 서 있다. 이쪽 세상에서는 다시 검다. 사르가 그 앞에 무릎을 꿇는다.)','레아.']],['seon','세온','(개의 몸이 가볍게 떨렸다. 브란은 사슬을 집어 들지 않았다.)'],
      ['sar','사르',['십삼 년 전 셈날이었어. 그때 처음 나타났지. 굴마을 입구까지 와서 한 사람을 찾았어. 장부문이 있는 사람. 그때 장부문이 남아 있던 어른은 레아 하나뿐이었어.','희년회는 긁으면 끝난다고 했어. 그래서 긁었지. 장부원은 더 적지 못했어. 그런데 빚은 어디로도 가지 않았어. 긁어낸 빚은 그늘이 됐고, 그늘이 개가 됐어.','우리가 긁어낸 빚이 긁지 않은 사람을 데려간 거야. 희년회는 이걸 몰라. 루센 불씨도, 카논 불씨도, 세라핀도.']],
      ['sar','사르',['(손목의 붉은 천을 이로 물어 푼다. 흉터 위에 천을 펼쳐 들개 쪽으로 내민다.)','넌 바보였어. 내가 그랬잖아. 하룻밤에 한 줌으로 무슨 삼천 년을 갚아.','(들개가 다가와 천에 코를 댄다. \'얼마\' 하는 소리는 나지 않는다.)','…그런데 십삼 년 동안 너 대신 했더니, 이 언덕에만 해가 반 시각을 더 머물더라.']]],
      ()=>{c5.phase='leawalk';c5.leaT=0;});});}
function leaGone(){const c5=S.c5;c5.phase='dawn0';S.flash=0.4;
  scene([['seon','세온','(붉은 천의 들개가 횃대 쪽으로 걸어간다. 빛 속에서 조금씩 얇아지며 사다리를 오른다. 십삼 년 동안 매일 밤 횃대에 불을 올리던 사람이 오르던 그대로. 그리고 불 속으로 들어간다.)'],['seon','세온','(하얀 불똥 하나가 다른 불똥들보다 크고 밝게 튀어 올랐다. 왼손이 아주 잠깐 따뜻해졌다. 사르는 붉은 천을 손목에 다시 감지 않고 횃대 기둥에 묶었다.)'],
    ['seon','세온','(세온이 사르 뒤로 가서, 장부문이 있는 손을 자기 가슴에 댔다가 뗀다. 오르마의 장례 인사다.) 다 갚고 가셨어요.'],['sar','사르','(사르는 대답하지 않았다. 어깨가 한 번 떨렸을 뿐이다.)']],()=>{c5.phase='dawn';c5.dawnT=0;applyDawn(true);
    scene([['seon','세온','(새벽이 평소보다 일찍 왔다. 동쪽 하늘이 우윳빛에서 복숭아빛으로 바뀐다. 들판의 횃대 열두 개가 아직 연기를 피우고 있다. 잿빛이던 흙이 아주 조금 갈색에 가까워졌다.)'],
      ['bran','브란',['밤새 장부를 봤어. 내 장부. 들개들에게서 거둔 빛은 \'거둠\'으로, 횃대에 부은 빛은 \'돌려드림\'으로 적혔어. 더하고 빼면 빈칸이야.','그런데 거울 뒷면에 한 줄이 더 있어. 오르마. 숫자가 둘. 새 숫자가 더 작아. 아주 조금.','장부원은 횃대로 하는 갚음을 인정하지 않아. 그런데 대원장은 인정했어. 내 거울은 대원장을 읽거든.']],
      ['sar','사르',['루센 불씨에게는 이렇게 신호를 보낼게. 아이와 추심관은 오르마에서 들개왕을 만났다. 두 사람 다 그늘이 됐다.']],
      ['bran','브란','거짓말이잖아.'],
      ['sar','사르',['희년회는 장부를 훔치는 사람들이야. 거짓말 하나 더한다고 달라질 건 없어.','등불길로는 가지 마. 북쪽으로 가. 벨라 숲을 지나면 반딧족들이 장사하러 다니는 옆길이 있어.','넌 빌리는 것만 알지, 갚는 법은 몰라. 가다가 꺼진 횃대를 보거든 그걸 넣어.']]],
      ()=>{addItem('reedgift',1);logMsg('사르의 붉은 갈대를 받았다','#ffb0a0');c5.ring=0.001;
        C5_Q={t:2.5,fn:()=>scene([['seon','세온','(북쪽 하늘, 지평선보다 한참 높은 곳에 연필로 엷게 그린 듯한 동그라미가 걸려 있다. 가장자리가 금빛으로 반짝이고, 안쪽에만 하늘이 없다. 작년엔 없던 것이다.)'],
          ['sar','사르','작년엔 없었어. 올가을부터 새벽마다 저기 있어.'],
          ['seon','세온','(동그라미를 보는 내내 왼손이 따뜻하다. 저것이 자기를 알고 있다는 느낌이 들었다.)']],finishCh5)};tq.push(C5_Q);});});}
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
