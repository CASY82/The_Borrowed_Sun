/* ===== 3부 「공허」 1장 「짧아지는 낮」 ===== */
defTheme('lusen_dawn',{sky:['#1a2030','#c8b490'],far:['#2a3040','#4a4a54'],shape:'waves',tiles:{top:'#6a5a4a',topLt:'#8a7a64',body:'#3a3028',bodyLt:'#4a3e34',bodyDk:'#201a14'},accent:'#ffd08a',part:{kind:'drift',col:'#e8e0d0',sp:0.06,size:1},lightCol:'rgba(255,210,150,A)'});
defTheme('kanon_open',{sky:['#3a4258','#9aa0aa'],far:['#4a4a54','#5a5a62'],shape:'city',tiles:{top:'#7a7468',topLt:'#9a9488',body:'#3a3630',bodyLt:'#46423a',bodyDk:'#22201c'},accent:'#e8c878',part:{kind:'drift',col:'#f0e8d0',sp:0.05,size:1},lightCol:'rgba(255,220,160,A)',sun:'#f0b070'});
defLook('hamel',{hs:'bart',hair:['#e0e0dc','#bcbcb6','#8a8a84'],coat:['#3a4a6a','#2a3650','#18203a'],scarf:['#c89a5a','#a07a3e','#6a4e24'],skin:['#e8c8a8','#c8a080','#8a6a50']});
Object.assign(NPCNAME,{hamel:'하멜'});
addEntry('p2c12eira',{c:4,r:16,to:'p3c1lamp',label:'세 번째 봄 · 루센 등대',hidden:()=>!chDone('p2c12')});
chapter({id:'p3c1',num:'3부 「공허」 · 1장',title:'짧아지는 낮',short:'3부 1장',prev:'p2c12',home:'p3c1lamp',
  party:st=>st.b.back?[{id:'miru',sc:0.82,glow:'255,190,140'}].concat(st.b.ina?[{id:'ina',sc:0.88}]:[]):[],
  maps:[
    {id:'p3c1lamp',name:'루센 등대 · 렌즈 방',cols:40,rows:18,theme:'lusen_dawn',bright:0.35,safe:true,ceil:2,ground:15,props:[[6,'shelf'],[34,'pillar']],start:{c:8,r:14},
      npcs:[{id:'miru',c:14,r:14,sc:0.82,glow:'255,190,140',before:'back'},{id:'hamel',c:24,r:14}]},
    {id:'p3c1kanon',name:'카논 · 지붕 없는 대장부실',cols:60,rows:20,theme:'kanon_open',bright:0.7,safe:true,ground:17,props:[[8,'shelf'],[16,'shelf'],[44,'shelf'],[52,'shelf']],start:{c:6,r:16},
      npcs:[{id:'lena',c:40,r:16,after:'letters'}]}],
  beats:[
    {id:'start',when:{map:'p3c1lamp'},card:true,fn:()=>{P.cur='seon';},scene:[
      ['miru','미루','(3년이 지났다. 19세가 된 미루는 살구등 상회를 개혁해 빛을 파는 대신 서로 이름을 걸어 나누는 \'매듭장부\'로 바꿨다. 그런데 올해 춘분, 해가 이틀이나 늦게 떴고, 해를 따라 돌아온 손가락 크기의 세온도 심상치 않은 표정이었다.)']],hint:'(세온은 아직 녹스에 있다) 동쪽 창 · 새벽을 기다리자'},
    {id:'dawn1',when:{map:'p3c1lamp',at:{c:32,r:14,label:'동쪽 창'}},scene:[],hint:'다음 날 새벽 · 다시 창가에서'},
    {id:'dawn3',when:{map:'p3c1lamp',at:{c:32,r:14,label:'동쪽 창 (사흘째)'}},fn:()=>{chs('p3c1').flags.sun=1;},scene:[],go:{map:'p3c1kanon',c:6,r:16}},
    {id:'letters',when:{map:'p3c1kanon'},fn:()=>{P.cur='bran';},scene:[],hint:'문간의 레나'},
    {id:'records',when:{map:'p3c1kanon',talk:'lena'},scene:[
      ['seon','세온','미루, 녹스에서도 해가 이틀 일찍 떠났대요. 오는 길에 끝없이 검은 공간에서 해가 자꾸 다른 쪽으로 가려 했고… 누군가 내 이름을 부르는 소리도 들었어요.'],
      ['lena','레나','(카논 대장부실에서 옛 기록을 펼치며) 브란 선배, 큰일이에요! 낮이 사흘 짧아졌는데, 이건 옛 녹스에서 해가 줄어들던 패턴과 똑같아요. 에이라의 마지막 등이 꺼진 3년 전부터 해가 원래 주인에게 돌아가기 시작한 거예요!']],go:{map:'p3c1lamp',c:20,r:14},fn:()=>{P.cur='seon';}},
    {id:'back',when:{map:'p3c1lamp'},fn:()=>{P.cur='seon';},scene:[],hint:'렌즈의 불이 돈다 · 돌지 않는 그림자 하나 (계단 입구)'},
    {id:'ina',when:{map:'p3c1lamp',at:{c:4,r:14,label:'돌지 않는 그림자'}},scene:[
      ['ina','이나','(루센 등대 그림자 속에서 에코와 함께 걸어 나오며) 녹스의 장로와 아우르가 보냈어. 해가 어디로 가는지 물어보러 같이 가자, 에이라로!']],finish:true}],
  finish:{xp:60000,coin:18000,items:[['hp3',6],['inkvial',10]],sub:'해가 이틀 늦게 떴다. 그리고 녹스의 사자가 왔다.',info:'3부 「공허」 시작'},
  things(cam){if(M.id==='p3c1lamp'){const X=20*TS-cam.x,Y=15*TS-cam.y;g.fillStyle='#6a5a3a';g.fillRect(Math.round(X-14),Math.round(Y-30),28,30);g.fillStyle='rgba(255,230,170,0.8)';g.fillRect(Math.round(X-10),Math.round(Y-26),20,18);
      const a=S.time*0.8;g.fillStyle='rgba(255,230,160,0.10)';g.beginPath();g.moveTo(X,Y-17);g.lineTo(X+Math.cos(a)*300,Y-17+Math.sin(a)*40-30);g.lineTo(X+Math.cos(a+0.15)*300,Y-17+Math.sin(a+0.15)*40);g.fill();
      if(chs('p3c1').b.back&&!chs('p3c1').b.ina){g.fillStyle='rgba(0,0,0,0.55)';g.fillRect(Math.round(4*TS-cam.x),Math.round(Y-26),10,26);}}},
  lights(cam){if(M.id==='p3c1lamp')light(20*TS-cam.x,13*TS-cam.y,90,'rgba(255,220,160,A)');}
});
