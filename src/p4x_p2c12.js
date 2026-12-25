/* ===== 2부 12장 「우리도 빌렸다」 — 2부 끝 ===== */
defTheme('eira_hall',{sky:['#02060c','#081420'],far:['#0a1828','#102030'],shape:'ice',tiles:{top:'#a8c8e0',topLt:'#e0f0ff',body:'#2a4058',bodyLt:'#36506a',bodyDk:'#14202e'},accent:'#ffe8b0',part:{kind:'drift',col:'#e0f0ff',sp:0.04,size:1},lightCol:'rgba(255,240,200,A)'});
defLook('nogi',{hs:'bart',hair:['#d8d8d8','#b0b0b0','#808080'],coat:['#5a6a7a','#44525e','#2a343e'],scarf:['#a87a5a','#86603e','#5a3e26']});
defLook('noxf',{hs:'nel',hair:['#c8c0b0','#a8a090','#787060'],coat:['#a8a090','#888070','#585040']});
Object.assign(NPCNAME,{ina:'이나',elder:'장로',nogi:'녹이',noxf:'녹스 사람'});defLook('elder',Object.assign({},LOOK.noxw||{},{kind:undefined}));
addEntry('p2c11roof',{c:56,r:14,to:'p2c12yard',label:'사흘 뒤 · 살구등 가문의 마당',hidden:()=>!chDone('p2c11')});
chapter({id:'p2c12',num:'2부 「긴 밤」 · 12장',title:'우리도 빌렸다',short:'2부 12장',prev:'p2c11',home:'p2c12yard',
  party:st=>[{id:'miru',sc:0.82,glow:'255,190,140'},{id:'lena'}].concat(st.b.ina?[{id:'ina',sc:0.8}]:[]),
  maps:[
    {id:'p2c12yard',name:'살구등 가문의 마당 · 장례',cols:60,rows:20,theme:'soltar_dark',bright:0.1,safe:true,ground:17,props:[[6,'house'],[50,'house'],[30,'pillar']],start:{c:4,r:16},
      npcs:[{id:'bors',c:14,r:16},{id:'serafin',c:44,r:16},{id:'porter',c:22,r:16},{id:'tclerk',c:26,r:16},{id:'kai',c:34,r:16}],portals:[{c:57,r:16,to:'p2c12down',label:'바닥의 구멍 · 아래로',need:'down'}]},
    {id:'p2c12down',name:'그늘계 · 엷어진 장부',cols:110,rows:20,theme:'underside',bright:0.92,safe:true,ground:16,start:{c:4,r:15},extra:{noLamp:true}},
    {id:'p2c12nox',name:'녹스 · 웅성거리는 들판',cols:120,rows:22,theme:'nox',bright:0.8,safe:true,ground:19,start:{c:4,r:18},
      npcs:[{id:'aurg',c:30,r:18,sc:2.2},{id:'noxf',c:20,r:18},{id:'noxf',c:44,r:18},{id:'noxf',c:52,r:18,sc:0.9},{id:'elder',c:60,r:18},{id:'ina',c:112,r:18,sc:0.8,before:'ina'}]},
    {id:'p2c12eira',name:'에이라 · 침묵의 관',cols:70,rows:20,theme:'eira_hall',bright:0.18,safe:true,ceil:2,ground:17,start:{c:4,r:16},npcs:[{id:'nogi',c:50,r:16}]}],
  beats:[
    {id:'start',when:{map:'p2c12yard'},card:true,fn:()=>{P.cur='seon';},scene:[
      ['lena','레나','(땅에 묻을 것이 아무것도 남아 있지 않았다. 레나는 그 사실을 기록해야 했다. 결국 이름만 또박또박 적었다. 솔타르는 꼬박 사흘 동안 장례를 치렀다.)']],hint:'마당 한가운데 · 등잔을 든 사람들'},
    {id:'song',when:{map:'p2c12yard',x:[26,34]},scene:[
      ['lena','레나','(사람들은 「돌려드립니다」를 불렀다. 등잔을 감싸 쥔 손마다, 살구꽃이 있던 자리에 선명한 하얀 줄이 새겨져 있었다.)']],hint:'보르스 · 세라핀'},
    {id:'bors',when:{map:'p2c12yard',talk:'bors'},scene:[
      ['bors','보르스','이 하얀 줄 말입니다. 썩 마음에 들지는 않습니다. 긁어낸 자리에도 똑같이 생겼거든요.']]},
    {id:'down',when:{map:'p2c12yard',talk:'serafin'},scene:[
      ['miru','미루','아래로 내려갈 거예요.'],
      ['lena','레나','에코는 완전히 사라진 게 아니야. 빚을 다 갚으면 장부에서는 지워져. 하지만 갚아 낸 빛은 반드시 어딘가에 가 닿아 있어. …나도 같이 갈게.']],hint:'바닥의 구멍으로 (오른쪽 끝)'},
    {id:'thin',when:{map:'p2c12down',x:[40,60]},scene:[
      ['lena','레나','(기우였다. 할머니의 저녁빛이 흘러간 길이 그늘계를 가로질러 이어져 있었다. 길가의 수많은 칸에서 글자들이 깨끗이 지워져 있었다.)']],go:{map:'p2c12nox',c:4,r:18}},
    {id:'field',when:{map:'p2c12nox'},scene:[
      ['lena','레나','(이전에 레나는 녹스를 \'바람도 발소리도 없는 들판\'이라고 기록했다. 그런데 이번에는 소리가 들렸다. 발소리였다. 잠들어 있던 씨앗들이 열려 있었다.)'],
      ['miru','미루','저녁빛이에요. 할머니 빛이에요.']],hint:'레나는 무언가를 찾고 있다 · 들판의 가장자리'},
    {id:'ina',when:{map:'p2c12nox',talk:'ina'},scene:[
      ['ina','이나','이나.'],
      ['ina','이나','나를 불렀어. 깊이 잠들어 있었는데, 아주 멀리서. 그리고 또 누군가가 아주 가까이서 내 이름을 여러 번 불렀어. 꼭 내 목소리처럼.'],
      ['lena','레나','(아이의 긴 그림자가 레나의 발끝까지 닿아 있었다. 이나는 그 그림자를 가만히 내려다보더니, 아주 작게 말했다.)'],
      ['ina','이나','이쪽.']],hint:'들판 한가운데 · 처음 눈을 뜬 장로'},
    {id:'elder',when:{map:'p2c12nox',talk:'elder'},scene:[
      ['aurg','아우르','(장로의 말을 옮기며) 작은 해에게 고맙다고 하십니다. 저녁빛을 보내 준 분께도. 천 년 동안 깨어나지 못했던 건, 그저 빛이 차가웠기 때문만은 아니었다고……. (통역이 뚝 멈춘다)'],
      ['ina','이나','우리도 이 해를 빌렸대. 공허 너머 또 다른 섬에서. 아르타에는 빌려준 게 아니라 맡긴 거래. 살아 있는 사람들의 하루하루로 빛을 데워 달라고.'],
      ['aurg','아우르','왜 제게 말씀하지 않으셨습니까.'],
      ['ina','이나','지키는 사람이 그게 남의 것이라는 걸 알게 되면, 끝까지 지켜 내지 못할 거라고…….'],
      ['miru','미루','그럼 녹스의 만기는 언제래요?'],
      ['ina','이나','장로님도 모른대. 대신 표식이 하나 있대. 절대 꺼지지 않는 등불. 그 등불이 꺼지는 날이 만기래. 그런데 그 등불은 녹스에 없대.'],
      ['lena','레나','에이라.']],go:{map:'p2c12eira',c:4,r:16}},
    {id:'eira',when:{map:'p2c12eira'},scene:[
      ['nogi','녹이','(얼음 대륙 에이라에게 \'긴 밤\'은 낯선 일이 아니었다. 수천 개의 침묵의 관이 늘어선 방의 맨 끝에, 기름도 심지도 없는 등불 하나가 걸려 있었다. 녹이는 그날 밤도 여느 때처럼 얼음 방으로 들어섰다.)']],hint:'방의 끝 · 마지막 등'},
    {id:'lamp',when:{map:'p2c12eira',at:{c:62,r:16,label:'마지막 등'}},fn:()=>{chs('p2c12').flags.out=1;MAPS.p2c12eira.bright=0.0;lvKey=-1;S.shake=4;},scene:[
      ['nogi','녹이','(불은 평소처럼 켜져 있었다. 녹이가 습관처럼 몸을 돌린 순간, 불꽃이 미세하게 흔들렸다. 방 안에는 한 점의 바람도 없었다.)'],
      ['nogi','녹이','(칠흑 같은 어둠 속, 등 뒤에서 얼음이 갈라지는 소리가 울려 퍼졌다. 하나가 아니었다. 에이라의 마지막 등이, 천 년 만에 처음으로 꺼졌다.)']],finish:true}],
  finish:{xp:55000,coin:18000,items:[['hp3',8],['inkvial',12]],sub:'제2부 「긴 밤」 끝 — 에이라의 마지막 등이, 천 년 만에 처음으로 꺼졌다.',info:'다음: 3부 「돌아가는 장부」'},
  post(dt){const st=chs('p2c12');if(!st.done&&st.b.start&&P.cur!=='seon'&&['p2c12yard','p2c12down','p2c12nox','p2c12eira'].includes(M.id))P.cur='seon';if(M.id==='p2c12down'&&S.state==='play')for(const k of ['claim','sk1','sk2','sk3','sk4','repay'])pressed[k]=false;},
  things(cam){
    if(M.id==='p2c12yard'){for(let i=0;i<40;i++){const x=(10+i*1.1)*TS-cam.x+h2(i,5)*6,y=17*TS-cam.y,h=14+h2(i,6)*6;StoryArt.person(i,x,y,h+8,.72);g.fillStyle='#ffb060';g.fillRect(Math.round(x+3),Math.round(y-h-12+Math.sin(S.time*3+i)),2,4);}}
    if(M.id==='p2c12down'){g.strokeStyle='rgba(240,240,248,0.45)';for(let c=0;c<M.cols;c+=6){const X=Math.round(c*TS-cam.x)+0.5;g.beginPath();g.moveTo(X,16*TS-cam.y);g.lineTo(X,H);g.stroke();}g.strokeStyle='rgba(255,190,120,0.6)';g.beginPath();g.moveTo(-cam.x,16*TS-cam.y+2);g.lineTo(110*TS-cam.x,16*TS-cam.y+30);g.stroke();}
    if(M.id==='p2c12nox'){for(let i=0;i<46;i++){const c=3+i*2.5,X=c*TS-cam.x;if(X<-20||X>W+20)continue;const Y=19*TS-cam.y,open=h2(i,8)<0.3;if(open)StoryArt.seeds(X,Y,21,13);else StoryArt.bud(X,Y,15,22,.7);}
      const ex=116*TS-cam.x;if(ex<W){g.fillStyle='#141416';g.fillRect(Math.round(ex),Math.round(19*TS-cam.y),W,H);}}
    if(M.id==='p2c12eira'){const out=chs('p2c12').flags.out||chs('p2c12').done;for(let i=0;i<16;i++){const X=(8+i*3.4)*TS-cam.x,Y=17*TS-cam.y;StoryArt.ice(X+15,Y,34,18,.8);}
      const LX=62*TS+8-cam.x,LY=12*TS-cam.y;(out?StoryArt.dark:StoryArt.light)(LX,LY+20,22,43);}},
  lights(cam){if(M.id==='p2c12yard'){for(let i=0;i<40;i+=3)light((10+i*1.1)*TS-cam.x,15*TS-cam.y,28,'rgba(255,170,100,A)');}
    if(M.id==='p2c12eira'&&!(chs('p2c12').flags.out||chs('p2c12').done))light(62*TS+8-cam.x,12*TS-cam.y,140,'rgba(255,240,200,A)');
    if(M.id==='p2c12nox')light(W*0.2,50,160,'rgba(255,190,140,A)');}
});
