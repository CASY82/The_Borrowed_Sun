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
      ['miru','미루','(여섯 번째 봄이었다. 어느덧 스물두 살이 된 미루는 춘분마다 어김없이 루센을 찾았다. 해가 녹스에서 돌아오면 세온도 함께 돌아왔다. 솔타르에서는 이제 서로 누구를 걸었는지만 적는 매듭장부를 썼다.)']],hint:'(세온은 아직 녹스에 있다) 동쪽 창 · 새벽을 기다리자'},
    {id:'dawn1',when:{map:'p3c1lamp',at:{c:32,r:14,label:'동쪽 창'}},scene:[
      ['miru','미루','(수평선은 금빛을 잠시 머금었다가 다시 엷어졌다.) 오늘이 춘분인데. (등대에 남은 낡은 수첩에 짧게 적는다) \'춘분. 뜨지 않음.\'']],hint:'다음 날 새벽 · 다시 창가에서'},
    {id:'dawn3',when:{map:'p3c1lamp',at:{c:32,r:14,label:'동쪽 창 (사흘째)'}},fn:()=>{chs('p3c1').flags.sun=1;},scene:[
      ['seon','세온','미루. 며칠 늦었어요?'],
      ['miru','미루','이틀.']],go:{map:'p3c1kanon',c:6,r:16}},
    {id:'letters',when:{map:'p3c1kanon'},fn:()=>{P.cur='bran';},scene:[
      ['bran','브란','(카논의 대장부실에는 지붕이 없었다. 탁자에는 사흘 동안 도착한 편지 열여섯 통이 쌓여 있었다. \'해가 늦게 떴다.\' 브란은 장부에 천천히 적어 내려갔다. \'사흘.\')']],hint:'문간의 레나'},
    {id:'records',when:{map:'p3c1kanon',talk:'lena'},scene:[
      ['lena','레나','사흘 따위는 아무것도 아니야.'],
      ['bran','브란','사흘이 아무것도 아니라면 왜 그렇게 숨이 턱에 차도록 뛰어온 거지?'],
      ['lena','레나','녹스의 해를 재던 옛 기록이 딱 한 장 남아 있어. 첫해, 사흘. 둘째 해, 엿새. 셋째 해, 열이틀. 줄어드는 방식이…… 정확히 이렇게 시작해.'],
      ['lena','레나','에이라의 마지막 등이 꺼진 게 바로 여섯 해 전 가을이야. 등이 꺼진 순간부터 해가 원래 주인에게 돌아가기 시작한 거야.'],
      ['bran','브란','도대체 누구지? 녹스에 해를 빌려준 자들이.'],
      ['lena','레나','이름을 공허가 삼켜 버렸대. 하지만 표식은 에이라에 있었어. 서기에게 가장 무서운 건 읽지 못한 장부거든.'],
      ['bran','브란','(장부의 새 페이지에) \'이름 모름. 약속의 내용: 모름. 지켜졌는가: 모름.\' …\'물어볼 것.\'']],go:{map:'p3c1lamp',c:20,r:14},fn:()=>{P.cur='seon';}},
    {id:'back',when:{map:'p3c1lamp'},fn:()=>{P.cur='seon';},scene:[
      ['seon','세온','해가 녹스를 떠나는 건 분명히 봤어요. 그런데 녹스에서도 이틀 일찍 떠났대요. 그 나흘 동안은… 그냥 어두웠어요. 끝이 보이지 않을 만큼 새까만 공간이었죠.'],
      ['seon','세온','그 새까만 곳에서 누군가 나를 불렀어요. 내 이름으로요. 그런데 그 소리가 도무지 기억나지 않아요.'],
      ['miru','미루','세온.'],
      ['seon','세온','알아요. 그 이름은 분명히 알아요.']],hint:'렌즈의 불이 돈다 · 돌지 않는 그림자 하나 (계단 입구)'},
    {id:'ina',when:{map:'p3c1lamp',at:{c:4,r:14,label:'돌지 않는 그림자'}},scene:[
      ['miru','미루','에코?'],
      ['seon','세온','이나!'],
      ['ina','이나','녹스가 보냈어. 장로랑 아우르가. 해가 어디로 가는지 직접 물어보러 가자고. (발끝의 그림자를 내려다보며) 우리 둘이 같이.']],finish:true}],
  finish:{xp:60000,coin:18000,items:[['hp3',6],['inkvial',10]],sub:'해가 이틀 늦게 떴다. 그리고 녹스의 사자가 왔다.',info:'3부 「공허」 시작'},
  things(cam){if(M.id==='p3c1lamp'){const X=20*TS-cam.x,Y=15*TS-cam.y;StoryArt.lens(X,Y,34,45);
      const a=S.time*0.8;g.fillStyle='rgba(255,230,160,0.10)';g.beginPath();g.moveTo(X,Y-17);g.lineTo(X+Math.cos(a)*300,Y-17+Math.sin(a)*40-30);g.lineTo(X+Math.cos(a+0.15)*300,Y-17+Math.sin(a+0.15)*40);g.fill();
      if(chs('p3c1').b.back&&!chs('p3c1').b.ina){g.fillStyle='rgba(0,0,0,0.55)';g.fillRect(Math.round(4*TS-cam.x),Math.round(Y-26),10,26);}}},
  lights(cam){if(M.id==='p3c1lamp')light(20*TS-cam.x,13*TS-cam.y,90,'rgba(255,220,160,A)');}
});
