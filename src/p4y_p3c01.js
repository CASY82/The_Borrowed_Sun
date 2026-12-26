/* ===== 3부 「공허」 1장 「짧아지는 낮」 ===== */
defTheme('lusen_dawn',{sky:['#1a2030','#c8b490'],far:['#2a3040','#4a4a54'],shape:'waves',tiles:{top:'#6a5a4a',topLt:'#8a7a64',body:'#3a3028',bodyLt:'#4a3e34',bodyDk:'#201a14'},accent:'#ffd08a',part:{kind:'drift',col:'#e8e0d0',sp:0.06,size:1},lightCol:'rgba(255,210,150,A)'});
defTheme('kanon_open',{sky:['#3a4258','#9aa0aa'],far:['#4a4a54','#5a5a62'],shape:'city',tiles:{top:'#7a7468',topLt:'#9a9488',body:'#3a3630',bodyLt:'#46423a',bodyDk:'#22201c'},accent:'#e8c878',part:{kind:'drift',col:'#f0e8d0',sp:0.05,size:1},lightCol:'rgba(255,220,160,A)',sun:'#f0b070'});
defLook('hamel',{hs:'bart',hair:['#e0e0dc','#bcbcb6','#8a8a84'],coat:['#3a4a6a','#2a3650','#18203a'],scarf:['#c89a5a','#a07a3e','#6a4e24'],skin:['#e8c8a8','#c8a080','#8a6a50']});
Object.assign(NPCNAME,{hamel:'하멜'});
addEntry('p2c12eira',{c:4,r:16,to:'p3c1lamp',label:'여섯 번째 봄 · 루센 등대',hidden:()=>!chDone('p2c12')});
chapter({id:'p3c1',num:'3부 「공허」 · 1장',title:'짧아지는 낮',short:'3부 1장',prev:'p2c12',home:'p3c1lamp',
  party:st=>st.b.back?[{id:'miru',sc:0.82,glow:'255,190,140'}].concat(st.b.ina?[{id:'ina',sc:0.88}]:[]):[],
  maps:[
    {id:'p3c1lamp',name:'루센 등대 · 렌즈 방',cols:40,rows:18,theme:'lusen_dawn',bright:0.35,safe:true,ceil:2,ground:15,props:[[6,'shelf'],[34,'pillar']],start:{c:8,r:14},
      npcs:[{id:'miru',c:14,r:14,sc:0.82,glow:'255,190,140',before:'back'}]},
    {id:'p3c1kanon',name:'카논 · 지붕 없는 대장부실',cols:60,rows:20,theme:'kanon_open',bright:0.7,safe:true,ground:17,props:[[8,'shelf'],[16,'shelf'],[44,'shelf'],[52,'shelf']],start:{c:6,r:16},
      npcs:[{id:'lena',c:40,r:16,after:'letters'}]}],
  beats:[
    {id:'start',when:{map:'p3c1lamp'},card:true,fn:()=>{P.cur='seon';},scene:[
      ['miru','미루','(여섯 번째 봄이었다. 스물두 살이 된 미루는 춘분마다 루센에 왔다. 해가 녹스에서 돌아오면 세온도 함께 돌아왔다. 솔타르에서는 이제 누가 누구를 걸었는지만 적는 매듭장부를 썼다.)']],hint:'(세온은 아직 녹스에 있다) 동쪽 창 · 새벽을 기다리자'},
    {id:'dawn1',when:{map:'p3c1lamp',at:{c:32,r:14,label:'동쪽 창'}},scene:[
      ['miru','미루','(수평선은 금빛을 잠깐 머금었다가 도로 엷어졌다.) 오늘이 춘분이야. (넬이 이어 적는 하멜 할아버지의 수첩에 한 줄이 늘었다. \'춘분. 뜨지 않음.\')']],hint:'다음 날 새벽 · 다시 창가에서'},
    {id:'dawn3',when:{map:'p3c1lamp',at:{c:32,r:14,label:'동쪽 창 (사흘째)'}},fn:()=>{chs('p3c1').flags.sun=1;},scene:[
      ['seon','세온','미루. 며칠 늦었어요?'],
      ['miru','미루','이틀.']],go:{map:'p3c1kanon',c:6,r:16}},
    {id:'letters',when:{map:'p3c1kanon'},fn:()=>{P.cur='bran';},scene:[
      ['bran','브란','(카논의 대장부실에는 지붕이 없었다. 탁자에는 사흘 동안 도착한 편지 열여섯 통이 쌓여 있었다. \'해가 늦게 떴다.\' 여섯 해 동안 채운 새 장부가 서른여섯 권이었다.)']],hint:'문간의 레나'},
    {id:'records',when:{map:'p3c1kanon',talk:'lena'},scene:[
      ['lena','레나','(원년의 기록을 안고 뛰어 들어왔다.) 이틀이야. 작년 추분에는 하루 일찍 졌고.'],
      ['bran','브란','뛰어온 걸 보면 아무것도 아닌 게 아니군.'],
      ['lena','레나','원년 전에 녹스에서 해를 재던 기록이 딱 한 장 있어. 첫해, 사흘. 둘째 해, 엿새. 셋째 해, 열이틀. 줄기 시작하는 방식이…… 하루 일찍, 이틀 늦게. 이래. 똑같아.'],
      ['lena','레나','안 꺼지는 등이 꺼지면 그날이 만기라고 했지. 에이라의 마지막 등은 여섯 해 전 가을에 꺼졌어. 다섯 해는 남은 온기로 버틴 거야. 해가…… 제 주인한테 돌아가기 시작한 거야.'],
      ['bran','브란','누구지. 녹스에 해를 빌려준 사람들이.'],
      ['lena','레나','이름은 공허가 먹었대. 그런데 그 사람들의 등이 에이라에 있었어. 가고 싶어. 필경사한테 제일 무서운 게 못 읽은 장부거든.'],
      ['bran','브란','(장부의 새 장에) \'이름 모름. 약속의 내용: 모름. 지켜졌는가: 모름.\' …\'물어볼 것.\'']],go:{map:'p3c1lamp',c:20,r:14},fn:()=>{P.cur='seon';}},
    {id:'back',when:{map:'p3c1lamp'},fn:()=>{P.cur='seon';},scene:[
      ['seon','세온','해가 녹스를 떠나는 건 봤어요. 거기서도 이틀 일찍 떠났대요. 나는 늘 하던 대로 따라 나왔는데…… 나흘 동안 깜깜했어요. 그냥 아무것도 없었어요. 해가 다른 데로 가고 있었어요.'],
      ['seon','세온','거기서 누가 나를 불렀어요. 내 이름으로요. 아주 옛날 사람이 부르는 것처럼 발음이 달랐어요. 지금은 어떻게 달랐는지 생각이 안 나요.'],
      ['miru','미루','세온.'],
      ['seon','세온','알아요. 그건 알아요. 미루가 부르는 거잖아요.']],hint:'렌즈의 불이 돈다 · 돌지 않는 그림자 하나 (계단 입구)'},
    {id:'ina',when:{map:'p3c1lamp',at:{c:4,r:14,label:'돌지 않는 그림자'}},scene:[
      ['miru','미루','에코?'],
      ['seon','세온','이나!'],
      ['ina','이나','(열두 살 그대로였다. 머리만 하얗게 세어 있었다.) 녹스가 보냈어. 장로랑 아우르가. 해가 어디로 가는지 물어보러 가자고. (제 그림자를 내려다보며) 우리 둘 다 같이.']],finish:true}],
  finish:{xp:60000,coin:18000,items:[['hp3',6],['inkvial',10]],sub:'해가 이틀 늦게 떴다. 그리고 녹스의 사자가 왔다.',info:'3부 「공허」 시작'},
  things(cam){if(M.id==='p3c1lamp'){const X=20*TS-cam.x,Y=15*TS-cam.y;StoryArt.lens(X,Y,34,45);
      const a=S.time*0.8;g.fillStyle='rgba(255,230,160,0.10)';g.beginPath();g.moveTo(X,Y-17);g.lineTo(X+Math.cos(a)*300,Y-17+Math.sin(a)*40-30);g.lineTo(X+Math.cos(a+0.15)*300,Y-17+Math.sin(a+0.15)*40);g.fill();
      if(chs('p3c1').b.back&&!chs('p3c1').b.ina){g.fillStyle='rgba(0,0,0,0.55)';g.fillRect(Math.round(4*TS-cam.x),Math.round(Y-26),10,26);}}},
  lights(cam){if(M.id==='p3c1lamp')light(20*TS-cam.x,13*TS-cam.y,90,'rgba(255,220,160,A)');}
});
