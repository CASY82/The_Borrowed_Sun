/* ===== 2부 7장 「아무도 빌리지 않은 빚」 (브란으로 진행) ===== */
addEntry('p2c6city',{c:2,r:17,to:'p2c7gate',label:'솔타르로 돌아가다',hidden:()=>!chDone('p2c6')});
chapter({id:'p2c7',num:'2부 「긴 밤」 · 7장',title:'아무도 빌리지 않은 빚',short:'2부 7장',prev:'p2c6',home:'p2c7city',
  party:st=>[{id:'miru',sc:0.82},{id:'lena'},{id:'goram',sc:1.25,stone:true},{id:'serafin'}],
  idle:{porter:'(잿빛 손등. 살구꽃 자국을 세다가 멈춘다.)',tclerk:'(고개를 숙인다.)'},
  maps:[
    {id:'p2c7gate',name:'솔타르 성문 · 돌아온 날',cols:110,rows:22,theme:'soltar',bright:0.85,safe:true,ground:18,props:[[6,'ship'],[20,'lamp'],[28,'lamp'],[36,'lamp'],[44,'lamp'],[58,'stall'],[70,'lamp'],[84,'banner'],[100,'banner']],start:{c:6,r:17},
      npcs:[{id:'porter',c:16,r:17},{id:'osa',c:90,r:17},{id:'tclerk',c:94,r:17}],portals:[{c:106,r:17,to:'p2c7city',label:'성문 안으로',need:'osa'}]},
    {id:'p2c7city',name:'솔타르 · 계단의 도시 (세는 길)',cols:120,rows:40,theme:'soltar',bright:0.9,safe:true,ground:37,solids:[[40,30,119,36],[70,22,119,29],[96,14,119,21]],climbs:[[38,29,36,'H'],[68,21,29,'H'],[94,13,21,'H']],
      props:[[8,'house'],[20,'house'],[30,'lamp'],[48,'stall',29],[53,'stall',29],[64,'lamp',29],[76,'lamp',21],[84,'house',21],[100,'pillar',13],[108,'pillar',13]],start:{c:4,r:36},
      npcs:[{id:'porter',c:14,r:36},{id:'porter',c:50,r:29},{id:'porter',c:80,r:21}],portals:[{c:2,r:36,to:'p2c7gate',label:'부두로'},{c:116,r:13,to:'p2c7house',label:'살구등 가문의 집'}]},
    {id:'p2c7house',name:'살구등 가문의 가장 높은 방',cols:50,rows:20,theme:'salgu_house',bright:0.8,safe:true,ceil:2,ground:17,props:[[8,'shelf'],[20,'pillar'],[34,'pillar']],start:{c:4,r:16},
      npcs:[{id:'ira',c:40,r:16,glow:'255,200,120',before:'burn'},{id:'ira',c:40,r:16,after:'burn'}],portals:[{c:2,r:16,to:'p2c7city',label:'계단의 도시로'}]}],
  beats:[
    {id:'start',when:{map:'p2c7gate'},card:true,fn:()=>{P.cur='bran';},scene:[
      ['miru','미루','(성문의 서기는 미루를 알아보지 못했다. 손등이 재처럼 회색으로 변한 사람을 살구등 가문의 아이로 볼 리 없었다. 미루는 이미 예상하고 있었다.)']],hint:'성문의 오사'},
    {id:'osa',when:{map:'p2c7gate',talk:'osa'},scene:[
      ['osa','상회 서기 오사','아가씨. (서기가 내민 몸빛표를 받아 들고 그 자리에서 두 동강으로 찢으며) 이라 님이 어제 동쪽 성벽에서 내려오셨습니다. 그리고 그늘이… 성벽 바로 아래에서 멈췄습니다. 더는 다가오지 않고요.'],
      ['miru','미루','(미루는 그늘이 멈춘 이유를 알 것 같았다. 손안에는 세온이 있었다. 이제 세온은 그렇게밖에 표현할 수 없을 만큼 작아져 있었다.)']],hint:'계단 도시를 오르며 · 이번에는 센다'},
    {id:'count',when:{map:'p2c7city',x:[44,66],cond:()=>P.y/TS<31},scene:[
      ['miru','미루','(계단 도시를 오르며 이번에는 손등의 꽃을 세었다. 한 번 세기 시작하면 멈출 수 없을 거라는 걸 알면서도.) \'등잔 하나 — 몸빛 열엿새.\' …또 올랐어요.']],hint:'언덕 꼭대기의 집'},
    {id:'ira',when:{map:'p2c7house',talk:'ira'},scene:[
      ['ira','이라','농원에 다녀왔더구나. 그리고 검은 해안까지 갔더구나. …그 손을 이리 다오.'],
      ['miru','미루','그 빛은 안 받을 거예요. 할머니가 절대 묻지 말라고 했던 거, 제가 직접 물어봤거든요. 인장한테도, 저장고한테도, 검은 해안한테도요.'],
      ['ira','이라','봄에 두 번째 긴 밤을 계산해 보았다. 솔타르는 넘기지 못한다. 십만 명 모두가 그늘이 되어 버리는 결말. 바로 그때, 그것이 찾아왔다. 장부의 빈 페이지에 내가 쓴 적도 없는 문장이 내 필체로 적혀 있었지.'],
      ['ira','이라','갚지 못해 그늘이 된 사람은 오늘까지 1,375명이다. 1,375명과 십만 명. 살구등 가문의 아이라면, 너라면 어느 쪽을 고르겠느냐.'],
      ['lena','레나','그건 계산이 아니에요. 이걸로 빌린 빛은 진짜 빛이 아니에요. 장부 위에 적힌 숫자일 뿐이죠. 1,375명은 다음 달이면 2,000명, 그다음 달에는 4,000명이 될 거예요. \'만기 없음\'은 영원히 끝낼 수 없다는 뜻이에요.'],
      ['ira','이라','(새까맣게 물든 손바닥을 펴 보이며) 인장을 찍은 손이다. 내 몸빛은 이미 저것의 소유니까. 살구등의 사람은 결코 자기 자신을 계산에서 빼놓지 않는다. 너도 그것 하나는 너무 잘 배웠어.'],
      ['serafin','세라핀','태워 버리면 돼. 계약서도 결국 장부야. 하지만 이건 내 계산이 아니야. 너희 가문의 계산이지.'],
      ['miru','미루','태워요.']],hint:'탁자 위의 계약서 · '+KT.up},
    {id:'burn',when:{map:'p2c7house',at:{c:30,r:16,label:'탁자 위의 계약서'}},fn:()=>{chs('p2c7').flags.dark=1;MAPS.p2c7house.bright=0.06;lvKey=-1;S.shake=5;},scene:[
      ['miru','미루','(불길은 할머니의 인장에서부터 타올랐다. 마지막으로 검은 원이 바닥으로 떨어지고, 그 자리에 구멍이 남았다. 할머니가 힘없이 무릎을 꿇었다.) 할머니!'],
      ['ira','이라','괜찮다. 빌렸던 것이 제자리로 돌아가는 것뿐이다. …잘 봐 두어라, 미루. 계산을 내렸으면 그 결과까지 끝까지 지켜봐야 한다.'],
      ['miru','미루','(솔타르의 불빛이 꺼져 가고 있었다. 서쪽 농원에서 시작된 어둠이 빠르게 번져 왔다.)'],
      ['ira','이라','그래도 반년 동안은 밝았다. 아이들은 해가 사라졌다는 것도 잊고 살았지. 그것도 계산에 들어가는 법이다, 미루.'],
      ['serafin','세라핀','계약서는 태웠지만 표는 타지 않았어. 저 십만 명의 손등에 찍혀 있는 것들은 그대로야.'],
      ['bran','브란','동쪽을 봐.'],
      ['miru','미루','(이제 그것은 멈춰 있지 않았다. 십만 명의 손등에 살구꽃이 찍힌 도시를 향해, 직접 거두러 오고 있었다.)']],finish:true}],
  finish:{xp:34000,coin:11000,items:[['hp3',5],['inkvial',8]],sub:'솔타르가 꺼졌다. 그리고 그늘이 스스로 거두러 오고 있었다.',info:'다음: 한 사람의 빚'},
  post(dt){const st=chs('p2c7');if(!st.done&&st.b.start&&['p2c7gate','p2c7city','p2c7house'].includes(M.id)&&P.cur!=='bran')P.cur='bran';},
  things(cam){if(M.id==='p2c7gate')VillageDetails.queue(cam);
    if(M.id==='p2c7house'){const X=30*TS-cam.x,Y=17*TS-cam.y;StoryArt.table(X+8,Y,42,31);
      if(!chs('p2c7').flags.dark&&!chs('p2c7').done){StoryArt.book(X+6,Y-18,21,12);}
      else{g.fillStyle='#000';g.fillRect(Math.round(X+6),Math.round(Y-1),3,1);}
      if(chs('p2c7').flags.dark||chs('p2c7').done){g.fillStyle='rgba(0,0,0,0.55)';g.fillRect(0,0,W,H*0.5);}}},
  lights(cam){if(M.id==='p2c7gate'||(M.id==='p2c7city')){for(let i=0;i<14;i++){const c=6+i*(M.cols/14);light(c*TS-cam.x,(M.id==='p2c7city'?(c>96?12:c>70?20:c>40?28:34):15)*TS-cam.y,50,'rgba(255,110,60,A)');}}
    if(M.id==='p2c7house'&&(chs('p2c7').flags.dark||chs('p2c7').done))light(26*TS-cam.x,15*TS-cam.y,70,'rgba(255,220,140,A)');}
});
