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
    {id:'start',when:{map:'p2c7gate'},card:true,fn:()=>{P.cur='bran';},scene:[],hint:'성문의 오사'},
    {id:'osa',when:{map:'p2c7gate',talk:'osa'},scene:[],hint:'계단 도시를 오르며 · 이번에는 센다'},
    {id:'count',when:{map:'p2c7city',x:[44,66],cond:()=>P.y/TS<31},scene:[],hint:'언덕 꼭대기의 집'},
    {id:'ira',when:{map:'p2c7house',talk:'ira'},scene:[
      ['ira','이라','농원에도 가고 검은 해안에도 다녀왔더구나. 미루, 난 솔타르 십만 명을 얼어 죽지 않게 살려야 했어. 해가 없는데 그 방법밖에 없었단다.'],
      ['miru','미루','사람들 손등에 살구꽃 인장을 찍어서 겹빚한테 넘기는 게 살리는 거예요?! 할머니가 늘 말씀하셨잖아요. 셈이 맞으면 끝이라고. 이건 처음부터 없는 빛을 빚으로 만든 가짜 셈이에요! …세라핀 언니, 태워요!']],hint:'탁자 위의 계약서 · ↑'},
    {id:'burn',when:{map:'p2c7house',at:{c:30,r:16,label:'탁자 위의 계약서'}},fn:()=>{chs('p2c7').flags.dark=1;MAPS.p2c7house.bright=0.06;lvKey=-1;S.shake=5;},scene:[
      ['miru','미루','(이라가 막지 않는 사이 세라핀이 계약서를 불태웠다. 그러자 이라의 눈부시던 살구빛이 순식간에 꺼지고 늙은 잿빛으로 변했다. 동시에 성벽 밖에서 기다리던 겹빚이 솔타르를 향해 밀려들기 시작했다.)'],
      ['bran','브란','큰일이야! 할머니가 장부에 적어 주는 동안만 얌전히 기다리던 겹빚이, 계약이 깨지자 직접 사람들을 거두러 오고 있어!']],finish:true}],
  finish:{xp:34000,coin:11000,items:[['hp3',5],['inkvial',8]],sub:'솔타르가 꺼졌다. 그리고 그늘이 스스로 거두러 오고 있었다.',info:'다음: 한 사람의 빚'},
  post(dt){const st=chs('p2c7');if(!st.done&&st.b.start&&['p2c7gate','p2c7city','p2c7house'].includes(M.id)&&P.cur!=='bran')P.cur='bran';},
  things(cam){if(M.id==='p2c7gate')VillageDetails.queue(cam);
    if(M.id==='p2c7house'){const X=30*TS-cam.x,Y=17*TS-cam.y;g.fillStyle='#3a2a1a';g.fillRect(Math.round(X-10),Math.round(Y-14),36,3);g.fillRect(Math.round(X-8),Math.round(Y-11),3,11);g.fillRect(Math.round(X+20),Math.round(Y-11),3,11);
      if(!chs('p2c7').flags.dark&&!chs('p2c7').done){g.fillStyle='#f0e8d0';g.fillRect(Math.round(X-4),Math.round(Y-17),10,3);g.fillRect(Math.round(X+8),Math.round(Y-17),10,3);g.fillStyle='#000';g.fillRect(Math.round(X+14),Math.round(Y-17),3,3);}
      else{g.fillStyle='#000';g.fillRect(Math.round(X+6),Math.round(Y-1),3,1);}
      if(chs('p2c7').flags.dark||chs('p2c7').done){g.fillStyle='rgba(0,0,0,0.55)';g.fillRect(0,0,W,H*0.5);}}},
  lights(cam){if(M.id==='p2c7gate'||(M.id==='p2c7city')){for(let i=0;i<14;i++){const c=6+i*(M.cols/14);light(c*TS-cam.x,(M.id==='p2c7city'?(c>96?12:c>70?20:c>40?28:34):15)*TS-cam.y,50,'rgba(255,110,60,A)');}}
    if(M.id==='p2c7house'&&(chs('p2c7').flags.dark||chs('p2c7').done))light(26*TS-cam.x,15*TS-cam.y,70,'rgba(255,220,140,A)');}
});
