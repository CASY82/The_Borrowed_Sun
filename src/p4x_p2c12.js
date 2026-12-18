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
      ['lena','레나','(솔타르는 사흘간 장례를 치렀다. 사람들의 손등에 찍혀 있던 살구꽃 빚 자국은 깨끗한 빈칸으로 변했다. 미루와 레나, 세온은 이라의 저녁빛이 흘러간 그늘계 길을 따라 다시 녹스로 내려갔다.)']],hint:'마당 한가운데 · 등잔을 든 사람들'},
    {id:'song',when:{map:'p2c12yard',x:[26,34]},scene:[],hint:'보르스 · 세라핀'},
    {id:'bors',when:{map:'p2c12yard',talk:'bors'},scene:[]},
    {id:'down',when:{map:'p2c12yard',talk:'serafin'},scene:[],hint:'바닥의 구멍으로 (오른쪽 끝)'},
    {id:'thin',when:{map:'p2c12down',x:[40,60]},scene:[],go:{map:'p2c12nox',c:4,r:18}},
    {id:'field',when:{map:'p2c12nox'},scene:[
      ['miru','미루','보세요! 할머니의 저녁빛이 내려와서 녹스 사람들이 깨어나고 있어요! 그리고 저기… 이렌 바다에 잠들어 있던 열두 살 여자아이예요!']],hint:'레나는 무언가를 찾고 있다 · 들판의 가장자리'},
    {id:'ina',when:{map:'p2c12nox',talk:'ina'},scene:[
      ['ina','이나','(발밑의 그림자 에코를 내려다보며) 내 이름은 이나야. 500년 동안 자다 깨어났어. 너희가 보증해 줘서 내 그림자(에코)가 돌아왔대.']],hint:'들판 한가운데 · 처음 눈을 뜬 장로'},
    {id:'elder',when:{map:'p2c12nox',talk:'elder'},scene:[
      ['ina','이나','(깨어난 녹스 장로의 옛말을 통역하며) 장로님이 그러시는데… 충격적인 얘기야. \'우리 녹스도 이 해를 공허 너머 다른 세계에서 빌려 왔다\'고 하셔!'],
      ['lena','레나','뭐라고?! 그럼 녹스는 아르타에 해를 빌려준 게 아니라, 갚을 수 없어서 맡겨 놓은 거였어?! 대체 녹스의 만기는 언제야?!'],
      ['ina','이나','빌려준 사람들이 꺼지지 않는 등불을 표식으로 남겼대. 그 등이 꺼지면 만기래. 아르타 북쪽 끝… \'에이라\'라는 얼음 땅에 있대.']],go:{map:'p2c12eira',c:4,r:16}},
    {id:'eira',when:{map:'p2c12eira'},scene:[
      ['lena','레나','(바로 그 시각, 아르타 최북단 에이라의 얼음 방 \'침묵의 관\'. 천 년 동안 단 한 번도 흔들리지 않았던 \'마지막 등\'이 등지기 녹이의 눈앞에서 툭 꺼져 버렸고, 얼음 관들이 갈라지는 소리가 울려 퍼졌다.)']],hint:'방의 끝 · 마지막 등'},
    {id:'lamp',when:{map:'p2c12eira',at:{c:62,r:16,label:'마지막 등'}},fn:()=>{chs('p2c12').flags.out=1;MAPS.p2c12eira.bright=0.0;lvKey=-1;S.shake=4;},scene:[],finish:true}],
  finish:{xp:55000,coin:18000,items:[['hp3',8],['inkvial',12]],sub:'제2부 「긴 밤」 끝 — 에이라의 마지막 등이, 천 년 만에 처음으로 꺼졌다.',info:'다음: 3부 「돌아가는 장부」'},
  post(dt){const st=chs('p2c12');if(!st.done&&st.b.start&&P.cur!=='seon'&&['p2c12yard','p2c12down','p2c12nox','p2c12eira'].includes(M.id))P.cur='seon';if(M.id==='p2c12down'&&S.state==='play')for(const k of ['claim','sk1','sk2','sk3','sk4','repay'])pressed[k]=false;},
  things(cam){
    if(M.id==='p2c12yard'){for(let i=0;i<40;i++){const x=(10+i*1.1)*TS-cam.x+h2(i,5)*6,y=17*TS-cam.y,h=14+h2(i,6)*6;g.fillStyle=['#3a3040','#4a3a38','#2e3438'][i%3];g.fillRect(Math.round(x),Math.round(y-h),8,h);g.fillStyle='#9a9690';g.fillRect(Math.round(x+1),Math.round(y-h-5),6,5);g.fillStyle='#ffb060';g.fillRect(Math.round(x+3),Math.round(y-h-12+Math.sin(S.time*3+i)),2,4);}}
    if(M.id==='p2c12down'){g.strokeStyle='rgba(240,240,248,0.45)';for(let c=0;c<M.cols;c+=6){const X=Math.round(c*TS-cam.x)+0.5;g.beginPath();g.moveTo(X,16*TS-cam.y);g.lineTo(X,H);g.stroke();}g.strokeStyle='rgba(255,190,120,0.6)';g.beginPath();g.moveTo(-cam.x,16*TS-cam.y+2);g.lineTo(110*TS-cam.x,16*TS-cam.y+30);g.stroke();}
    if(M.id==='p2c12nox'){for(let i=0;i<46;i++){const c=3+i*2.5,X=c*TS-cam.x;if(X<-20||X>W+20)continue;const Y=19*TS-cam.y,open=h2(i,8)<0.3;g.fillStyle='rgba(230,226,214,0.55)';if(open){g.beginPath();g.ellipse(Math.round(X-5),Math.round(Y-6),5,7,-0.6,0,7);g.ellipse(Math.round(X+5),Math.round(Y-6),5,7,0.6,0,7);g.fill();g.fillStyle='rgba(255,170,110,0.6)';g.fillRect(Math.round(X-1),Math.round(Y-4),2,2);}else{g.beginPath();g.ellipse(Math.round(X),Math.round(Y-9),9,9,0,0,7);g.fill();}}
      const ex=116*TS-cam.x;if(ex<W){g.fillStyle='#141416';g.fillRect(Math.round(ex),Math.round(19*TS-cam.y),W,H);}}
    if(M.id==='p2c12eira'){const out=chs('p2c12').flags.out||chs('p2c12').done;for(let i=0;i<16;i++){const X=(8+i*3.4)*TS-cam.x,Y=17*TS-cam.y;g.fillStyle='rgba(180,210,240,0.35)';g.fillRect(Math.round(X),Math.round(Y-10),30,10);g.fillStyle='rgba(60,80,100,0.6)';g.fillRect(Math.round(X+6),Math.round(Y-8),18,5);g.fillStyle='#6a7a8a';g.fillRect(Math.round(X+14),Math.round(Y-40),1,8);g.fillRect(Math.round(X+12),Math.round(Y-32),5,1);}
      const LX=62*TS+8-cam.x,LY=12*TS-cam.y;g.fillStyle='rgba(200,220,240,0.5)';g.beginPath();g.arc(Math.round(LX),Math.round(LY),8,0,7);g.fill();if(!out){g.fillStyle='#ffe8a0';g.fillRect(Math.round(LX-1),Math.round(LY-4),3,6);}}},
  lights(cam){if(M.id==='p2c12yard'){for(let i=0;i<40;i+=3)light((10+i*1.1)*TS-cam.x,15*TS-cam.y,28,'rgba(255,170,100,A)');}
    if(M.id==='p2c12eira'&&!(chs('p2c12').flags.out||chs('p2c12').done))light(62*TS+8-cam.x,12*TS-cam.y,140,'rgba(255,240,200,A)');
    if(M.id==='p2c12nox')light(W*0.2,50,160,'rgba(255,190,140,A)');}
});
