/* ===== 3부 3장 「마지막 등」 (브란으로 진행) ===== */
defLook('seventh',{hs:'bart',hair:['#e8f4ff','#c8dcec','#a0b8cc'],coat:['#d0e4f4','#b0c8dc','#88a0b8'],skin:['#e8f4ff','#c8dcec','#a0b8cc']});Object.assign(NPCNAME,{seventh:'맑은 몸'});
const P3S=[[30,'일곱'],[62,'일곱'],[94,'일곱'],[124,'일곱'],[150,'일곱']];
addEntry('p3c2hall',{c:70,r:18,to:'p3c3lamp',label:'꺼진 등 앞에서',hidden:()=>!chDone('p3c2')});
chapter({id:'p3c3',num:'3부 「공허」 · 3장',title:'마지막 등',short:'3부 3장',prev:'p3c2',home:'p3c3south',
  party:st=>[{id:'miru',sc:0.82,glow:'255,190,140'},{id:'ina',sc:0.88},{id:'lena'},{id:'goram',sc:1.25,stone:true},{id:'nogi'}],
  maps:[
    {id:'p3c3lamp',name:'침묵의 관 · 꺼진 등 앞',cols:40,rows:18,theme:'eira_hall',bright:0.14,safe:true,ceil:2,ground:15,start:{c:6,r:14}},
    {id:'p3c3south',name:'에이라 · 남쪽 끝으로',cols:180,rows:24,theme:'eira_ice',bright:0.14,ground:21,solids:[[40,18,50,20],[100,17,112,20]],plats:[[70,84,16],[130,146,15]],climbs:[[74,16,20],[134,15,20]],start:{c:4,r:20},
      spawns:[[20,17,'icewisp'],[36,20,'frostkin'],[58,20,'frostkin'],[78,15,'icewisp'],[90,20,'frostkin'],[118,20,'frostkin'],[138,14,'icewisp'],[160,20,'frostkin']]},
    {id:'p3c3cave',name:'썰물 굴',cols:50,rows:16,theme:'eira_hall',bright:0.08,safe:true,ceil:4,ground:13,start:{c:4,r:12},npcs:[{id:'seventh',c:40,r:12,before:'voice'}]}],
  beats:[
    {id:'start',when:{map:'p3c3lamp'},card:true,fn:()=>{P.cur='bran';},scene:[],hint:'단의 얼음 · ↑'},
    {id:'line',when:{map:'p3c3lamp',at:{c:30,r:14,label:'단과 맞닿은 얼음'}},scene:[
      ['ina','이나','여기 얼음 밑에 투명한 줄이 남쪽으로 이어져 있어요! 누군가 천 년 동안 이 줄로 등에 빛을 보내고 있었던 거예요.']],go:{map:'p3c3south',c:4,r:20},hint:'에코를 따라 남쪽으로 · 얼음 위에 선 돌들'},
    ...P3S.map(([c],i)=>({id:'stone'+i,when:{map:'p3c3south',at:{c,r:20,label:'얼음 위의 돌'}},scene:i===0?[
      ['lena','레나','(에이라에는 돌이 없다. 그런데 줄을 따라가자 사람 키만 한 검고 매끄러운 돌이 서 있다. 장갑으로 눈을 쓸어 낸다. 장부원이 생기기 전 글자보다도 조금 더 오래된, 돌에 새기는 손의 글자다. 숫자 하나.) …일곱.'],
      ['lena','레나','등지기들은 녹스에 닿았을 때 서로를 번호로 불렀어. 공허가 이름을 다 먹어서. 일번부터 칠번까지.'],
      ['bran','브란','일곱 사람은 모두 아르타에서 죽었다고 배웠는데. 첫 등대를 세우고, 카논을 세우고.'],
      ['lena','레나','여섯은 그랬겠지. 원년 기록에 죽음이 여섯 번 적혀 있어. 일번부터 육번까지. 칠번은 없어. 나는 서기가 빠뜨린 줄 알았어.'],
      ['seon','세온','(돌 아래 얼음에 손을 대고 고개를 끄덕인다. 줄이 그 아래로 지나간다.)']]
      :i===3?[['lena','레나','(다섯 번째 돌은 획이 덜 각져 있다. 같은 손이 늙은 것이다. 레나는 글씨의 떨림으로 안다.)']]
      :i===4?[['lena','레나','(여섯 번째 돌에는 글자가 둘이다. "일곱", 그리고 그 아래 원년의 글자도 녹스의 글자도 아닌 모르는 글자 하나. 처음 보는 모양을 그릴 때의 손으로 아주 천천히 수첩에 베낀다. 이 글자는 어느 뼈배에 새겨져 있을까.)']]
      :[['lena','레나','(하루 걸음마다 돌이 하나씩 있다. 같은 키, 같은 글자. 일곱. 누군가 일곱 번째 사람이라는 표시를 길에 남겼다.)']]})),
    {id:'end',when:{map:'p3c3south',x:[170,178]},go:{map:'p3c3cave',c:4,r:12},scene:[]},
    {id:'body',when:{map:'p3c3cave',talk:'seventh'},scene:[]},
    {id:'voice',when:{map:'p3c3cave'},scene:[
      ['lena','레나','(길가의 검은 돌을 읽으며) \'일곱\'… 일곱 등지기 중 여섯은 아르타에서 죽었는데, 기록에서 빠진 일곱 번째 사람이 여기 왔었어!'],
      ['echo','일곱째','(굴 끝에 투명하게 앉아 있던 노인이 에코를 통해 말한다) 아이야… 세온. 천 년 전 우리 일곱이 각자 조각을 엮어 널 만들고 녹스에 담보로 걸었지. 미안하다. 난 녹스에 해를 빌려준 자들이 남긴 이 등을 지키려 여기 남았어. 네가 버틸 때 나도 버텼는데, 3년 전 네가 위기였을 때 내 빛도 다해 등이 꺼졌구나.'],
      ['echo','일곱째','공허를 건너 북쪽으로 가거라. 해를 빌려준 자들에게 \'너희는 누구에게 빌렸느냐\'고 물어라. 빚의 사슬은 녹스에서 끝나지 않아. 내 밑에 길을 남겨 두었다… 내 이름도 공허에 먹혀 잊었으니, 네가 찾아 주렴.']],hint:'두 손바닥이 닿아 있던 얼음 · ↑'},
    {id:'compass',when:{map:'p3c3cave',at:{c:40,r:12,label:'두 손바닥 자리'}},fn:()=>{chs('p3c3').flags.comp=1;},scene:[
      ['miru','미루','(칠번이 눈가루가 되어 사라진 얼음 밑을 고람이 깨뜨리자, 북쪽 공허를 정확히 가리키는 거대한 \'뼈 나침반\'이 나타났다.)']],finish:true}],
  finish:{xp:70000,coin:20000,items:[['hp3',6],['inkvial',10]],sub:'"잊었다. 그러니 네가 찾아 주렴." 뼈 나침반은 공허 쪽을 가리켰다.',info:'뼈 나침반을 얻었다'},
  post(dt){const st=chs('p3c3');if(!st.done&&st.b.start&&['p3c3lamp','p3c3south','p3c3cave'].includes(M.id)&&P.cur!=='bran')P.cur='bran';},
  things(cam){
    if(M.id==='p3c3lamp'){const LX=30*TS+8-cam.x,LY=10*TS-cam.y;g.fillStyle='#22303e';g.fillRect(Math.round(LX-14),Math.round(LY+20),28,12);g.fillStyle='rgba(200,220,240,0.35)';g.beginPath();g.arc(Math.round(LX),Math.round(LY+8),12,0,7);g.fill();
      if(chs('p3c3').b.line||chs('p3c3').done){g.strokeStyle='rgba(230,240,255,'+(0.3+0.3*Math.sin(S.time*3))+')';g.beginPath();g.moveTo(Math.round(LX),Math.round(15*TS-cam.y));g.lineTo(-10,Math.round(15*TS-cam.y+3));g.stroke();}}
    if(M.id==='p3c3south'){for(const [c] of P3S){const X=c*TS-cam.x,Y=21*TS-cam.y;if(X<-20||X>W+20)continue;g.fillStyle='#121418';g.fillRect(Math.round(X),Math.round(Y-30),14,30);g.fillStyle='rgba(240,248,255,0.8)';g.fillRect(Math.round(X+9),Math.round(Y-30),5,18);}
      g.strokeStyle='rgba(230,240,255,0.25)';g.beginPath();g.moveTo(-cam.x,21*TS-cam.y+2);g.lineTo(180*TS-cam.x,21*TS-cam.y+2);g.stroke();}
    if(M.id==='p3c3cave'){const st=chs('p3c3');if(!st.b.voice){const X=40*TS+8-cam.x,Y=12*TS-cam.y;g.fillStyle=`rgba(255,220,160,${0.4+0.3*Math.sin(S.time*1.5)})`;g.fillRect(Math.round(X-1),Math.round(Y-2),3,3);}
      else{g.fillStyle='rgba(250,250,255,0.85)';g.beginPath();g.ellipse(Math.round(40*TS+8-cam.x),Math.round(13*TS-cam.y),12,4,0,Math.PI,0);g.fill();}
      if(st.flags.comp||st.done){const X=40*TS+8-cam.x,Y=11*TS-cam.y;g.strokeStyle='#e8e0d0';g.lineWidth=2;g.beginPath();g.arc(Math.round(X),Math.round(Y),14,0,7);g.stroke();g.lineWidth=1;g.fillStyle='#f4ecd8';g.fillRect(Math.round(X-1),Math.round(Y-12),2,20);}}},
  lights(cam){if(M.id==='p3c3south'||M.id==='p3c3lamp'||M.id==='p3c3cave')light(P.x+5-cam.x,P.y-6-cam.y,90,'rgba(255,210,150,A)');}
});
