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
    {id:'start',when:{map:'p3c3lamp'},card:true,fn:()=>{P.cur='bran';},scene:[
      ['seon','세온','얼음보다 차가워요. 아우르가 그랬어요. 거둔 빛은 차갑다고. 딱 그래요. 이 안에 들어간 빛은 다 차가워져요. 아저씨 등불도요.'],
      ['lena','레나','그럼 이 등은 제 불로 켜져 있던 게 아니야? 적어도 천 년은?']],hint:'단의 얼음 · '+KT.up},
    {id:'line',when:{map:'p3c3lamp',at:{c:30,r:14,label:'단과 맞닿은 얼음'}},scene:[
      ['seon','세온','여기 있어요. 줄이에요. 저쪽 끝에서 누가 계속 빛을 보내 준 거예요. 천 년 동안. 지금은 아무것도 안 와요. 줄만 남았어요.'],
      ['nogi','녹이','아버지가 딱 한 번 말했습니다. 혹시 꺼지거든 남쪽 끝으로 가 보라고. 등지기의 첫 할아버지가 거기 계신다고. 갔는데 정말 아무것도 없으면…… 제가 갈 데가 없어지니까. 그래서 안 갔습니다.'],
      ['ina','이나','에코가 가자고 해.']],go:{map:'p3c3south',c:4,r:20},hint:'에코를 따라 남쪽으로 · 얼음 위에 선 돌들'},
    ...P3S.map(([c],i)=>({id:'stone'+i,when:{map:'p3c3south',at:{c,r:20,label:'얼음 위의 돌'}},scene:i===0?[
      ['lena','레나','(에이라에는 돌이 없다. 그런데 줄을 따라가자 사람 키만 한 검고 매끄러운 돌이 서 있다. 장갑으로 눈을 쓸어 낸다. 장부원이 생기기 전 글자보다도 조금 더 오래된, 돌에 새기는 손의 글자다. 숫자 하나.) …일곱.'],
      ['lena','레나','등지기들은 녹스에 닿았을 때 서로를 번호로 불렀어. 공허가 이름을 다 먹어서. 일번부터 칠번까지.'],
      ['bran','브란','일곱 사람은 모두 아르타에서 죽었다고 배웠는데. 첫 등대를 세우고, 카논을 세우고.'],
      ['lena','레나','여섯은 그랬겠지. 원년 기록에 죽음이 여섯 번 적혀 있어. 일번부터 육번까지. 칠번은 없어. 나는 서기가 빠뜨린 줄 알았어.'],
      ['seon','세온','(돌 아래 얼음에 손을 대고 고개를 끄덕인다. 줄이 그 아래로 지나간다.)']]
      :i===3?[['lena','레나','(다섯 번째 돌은 획이 덜 각져 있다. 같은 손이 늙은 것이다. 레나는 글씨의 떨림으로 안다.)']]
      :i===4?[['lena','레나','(여섯 번째 돌에는 글자가 둘이다. "일곱", 그리고 그 아래 원년의 글자도 녹스의 글자도 아닌 모르는 글자 하나. 처음 보는 모양을 그릴 때의 손으로 아주 천천히 수첩에 베낀다. 이 글자는 어느 뼈배에 새겨져 있을까.)']]
      :[['lena','레나','(하루 걸음마다 돌이 하나씩 있다. 같은 키, 같은 글자. 일곱. 누군가 일곱 번째 사람이라는 표시를 길에 남겼다.)']]})),
    {id:'end',when:{map:'p3c3south',x:[170,178]},go:{map:'p3c3cave',c:4,r:12},scene:[
      ['lena','레나','\'일곱.\' 등지기들은 서로 번호로 불렀어. 원년의 기록에 죽음이 여섯 번 적혀 있어. 칠번은 없어. 나는 베끼다가 빠뜨린 줄 알았어.'],
      ['bran','브란','일곱 다 아르타에서 죽었다고 배웠는데.']]},
    {id:'body',when:{map:'p3c3cave',talk:'seventh'},scene:[
      ['miru','미루','(굴의 막장에 누가 앉아 있었다. 다리를 접고 고개를 숙이고, 두 손바닥을 앞의 얼음에 대고 있었다. 몸은 얼음처럼 맑게 비쳤다.)'],
      ['seon','세온','이분이 켜 주고 있었어요. 자기 빛으로.'],
      ['goram','고람','천 년을? 사람 빛은 기껏해야 몇십 년인데.'],
      ['seon','세온','혼자가 아니에요. 가슴에 있는 거, 나랑 같은 거예요. 같은 데서 떼어 낸 거예요. 이쪽이 먼저고요.']]},
    {id:'voice',when:{map:'p3c3cave'},scene:[
      ['echo','일곱째','아이야. 오늘도 부른다. 우리는 너한테 이름을 못 지어 주었다. 이름을 다 잃은 사람들이 무슨 이름을 짓겠느냐. 그래서 바라는 것을 불렀다. 아침이 오는 때를…… 우리 말로 세온이라고 했다.'],
      ['echo','일곱째','미안하다. 우리가 너를 걸었구나. 녹스의 파수꾼에게. 배가 고팠고, 걸 것이 그것밖에 없었다.'],
      ['echo','일곱째','녹스의 해도 빌린 해다. 그 표가 저 등이다. 우리가 닿았을 때 등은 꺼져 가고 있었다. 그래서 내 것을 넣었다. 네가 버티는 동안 나도 버텼다.'],
      ['echo','일곱째','그 아이가 제 것을 다 내어 준 밤이 있었다. 하나도 남기지 않고. 그 뒤로 보름을 더 버텼다. 그러고는 꺼졌다. 미안하다. 내가 조금 모자랐다.'],
      ['echo','일곱째','북쪽으로 가거라. 공허를 건너서, 해를 빌려준 사람들에게로. 가서 물어보아라. 당신들은 또 누구에게서 빌렸느냐고. 천 년 동안 그걸 못 물은 게 제일 아까웠다. 길은…… 내 발밑이 안다.'],
      ['seon','세온','이름은요? 번호 말고요. 진짜 이름이요.'],
      ['echo','일곱째','공허가 먹었다. 다 늙어서 한 글자가 생각났는데…… 그게 앞인지 뒤인지 모르겠더구나. 네가 찾아 주렴.']],hint:'두 손바닥이 닿아 있던 얼음 · '+KT.up},
    {id:'compass',when:{map:'p3c3cave',at:{c:40,r:12,label:'두 손바닥 자리'}},fn:()=>{chs('p3c3').flags.comp=1;},scene:[
      ['seon','세온','(작은 해가 꺼지고, 맑은 몸은 하얀 눈가루가 되었다. 세온은 눈가루 위에 오래 서 있었다.) 길은 이 밑에 있대요.'],
      ['goram','고람','(망치로 얼음을 한 번, 그리고 한 번 더 두드렸다.) …뼈다.'],
      ['miru','미루','(둥근 테의 한가운데 허공에 길고 가는 뼈바늘 하나가 떠 있었다. 바늘은 북쪽을, 끝없는 공허 너머를 가리키고 있었다.)']],finish:true}],
  finish:{xp:70000,coin:20000,items:[['hp3',6],['inkvial',10]],sub:'"네가 찾아 주렴." 뼈 나침반은 공허 쪽을 가리켰다.',info:'뼈 나침반을 얻었다'},
  post(dt){const st=chs('p3c3');if(!st.done&&st.b.start&&['p3c3lamp','p3c3south','p3c3cave'].includes(M.id)&&P.cur!=='bran')P.cur='bran';},
  things(cam){
    if(M.id==='p3c3lamp'){const LX=30*TS+8-cam.x,LY=10*TS-cam.y;StoryArt.dark(LX,LY+32,28,52);
      if(chs('p3c3').b.line||chs('p3c3').done){g.strokeStyle='rgba(230,240,255,'+(0.3+0.3*Math.sin(S.time*3))+')';g.beginPath();g.moveTo(Math.round(LX),Math.round(15*TS-cam.y));g.lineTo(-10,Math.round(15*TS-cam.y+3));g.stroke();}}
    if(M.id==='p3c3south'){for(const [c] of P3S){const X=c*TS-cam.x,Y=21*TS-cam.y;if(X<-20||X>W+20)continue;StoryArt.stone(X+7,Y,26,32);}
      g.strokeStyle='rgba(230,240,255,0.25)';g.beginPath();g.moveTo(-cam.x,21*TS-cam.y+2);g.lineTo(180*TS-cam.x,21*TS-cam.y+2);g.stroke();}
    if(M.id==='p3c3cave'){const st=chs('p3c3');if(!st.b.voice){const X=40*TS+8-cam.x,Y=12*TS-cam.y;g.fillStyle=`rgba(255,220,160,${0.4+0.3*Math.sin(S.time*1.5)})`;g.fillRect(Math.round(X-1),Math.round(Y-2),3,3);}
      else{g.fillStyle='rgba(250,250,255,0.85)';g.beginPath();g.ellipse(Math.round(40*TS+8-cam.x),Math.round(13*TS-cam.y),12,4,0,Math.PI,0);g.fill();}
      if(st.flags.comp||st.done){const X=40*TS+8-cam.x,Y=11*TS-cam.y;g.strokeStyle='#e8e0d0';g.lineWidth=2;g.beginPath();g.arc(Math.round(X),Math.round(Y),14,0,7);g.stroke();g.lineWidth=1;g.fillStyle='#f4ecd8';g.fillRect(Math.round(X-1),Math.round(Y-12),2,20);}}},
  lights(cam){if(M.id==='p3c3south'||M.id==='p3c3lamp'||M.id==='p3c3cave')light(P.x+5-cam.x,P.y-6-cam.y,90,'rgba(255,210,150,A)');}
});
