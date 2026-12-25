/* ===== 3부 7장 「먼저 온 사람들」 (브란으로 진행) ===== */
defLook('ranw',{hs:'nel',hair:['#ffffff','#e8e8f0','#c0c0cc'],coat:['#d8d0e8','#b8b0c8','#888098'],skin:['#f4eef8','#d8d0e0','#a098a8']});Object.assign(NPCNAME,{ranw:'란의 여자'});
addEntry('p3c6hall',{c:76,r:18,to:'p3c7hall',label:'눈을 뜬 사람 곁으로',hidden:()=>!chDone('p3c6')});
chapter({id:'p3c7',num:'3부 「공허」 · 7장',title:'먼저 온 사람들',short:'3부 7장',prev:'p3c6',home:'p3c7hall',
  party:st=>[{id:'miru',sc:0.82,glow:'255,190,140'},{id:'ina',sc:0.88},{id:'lena'}],
  maps:[{id:'p3c7hall',name:'침묵의 관 · 켜진 등 곁',cols:60,rows:20,theme:'eira_hall',bright:0.25,safe:true,ceil:2,ground:17,start:{c:6,r:16},
    npcs:[{id:'ranw',c:44,r:16},{id:'goram',c:20,r:16,sc:1.25,after:'story'}]}],
  beats:[
    {id:'start',when:{map:'p3c7hall'},card:true,fn:()=>{P.cur='bran';},scene:[
      ['ina','이나','(이나는 그 눈빛을 알고 있었다. 아주 오랫동안 잠들어 있던 사람의 눈이었다. 등은 여전히 켜져 있었다. 작지만 흔들림 없는 불빛이었다.)']],hint:'관 안의 여자에게 · 이나가 말을 옮긴다'},
    {id:'wake',when:{map:'p3c7hall',talk:'ranw'},scene:[
      ['ranw','란의 여자','(이나의 그림자를 응시하며) 거두러 왔느냐.'],
      ['ina','이나','아니요. 이건 제 그림자예요.'],
      ['ranw','란의 여자','녹스의 아이로구나. (브란의 장부문을 보고) 너희도 적는구나. 우리가 잊으려고 도망쳐 온 것을.'],
      ['ranw','란의 여자','작은 해. 작은 해가 등을 켰구나. 그래서 그렇게 따뜻했구나.']],hint:'모피를 덮어 주고 · 이야기를 듣자'},
    {id:'story',when:{map:'p3c7hall',talk:'ranw'},scene:[
      ['ranw','란의 여자','란은 눈부시게 밝은 섬이었다. 하지만 란의 해도 온전히 란의 것이 아니었지. 어느 해부터 해가 줄어들기 시작했다. 처음에는 사흘, 그다음에는 엿새.'],
      ['ranw','란의 여자','그 후 란 사람들은 두 가지 길을 택했다. 빌려준 빛을 되찾아 오거나, 도망치거나. 나는 도망쳤다. 해가 없으면 아무도 빚을 거두러 오지 않는다. 하지만 해가 없으면 사람은 살 수 없었다.']],hint:'사흘째 · 고람이 뼈배 만에서 온다'},
    {id:'goram',when:{map:'p3c7hall',talk:'goram'},scene:[
      ['goram','고람','그 배는 도대체 무엇으로 만든 것이냐.'],
      ['ranw','란의 여자','공허 속에 사는 것의 뼈다. 그것들은 이름이 없어서 공허가 먹어 치우지 못한다. 하지만 배에 탄 사람은 먹힌다. 처음에는 가장 오래된 기억부터. 그리고 맨 마지막에 이름이.'],
      ['ranw','란의 여자','버티는 방법은 있다. 서로의 이름을 계속 불러 주는 거야. 너희는 이미 그렇게 하고 있구나. (에코를 보며) 저것은 먹히지 않는다. 오직 남에게서 들은 목소리만 품고 있으니까.'],
      ['bran','브란','나침반만으로는 길을 찾을 수 없어.'],
      ['ranw','란의 여자','해를 따라가라. 만기가 다가오면 해는 원래 주인에게 돌아가기 시작하지.']],hint:'그날 밤 · 등 앞의 세온'},
    {id:'night',when:{map:'p3c7hall',at:{c:52,r:16,label:'등 앞'}},scene:[
      ['seon','세온','추분이 오면 해가 떠나요. 내가 해를 따라가고, 배가 나를 따라오면 돼요.'],
      ['miru','미루','공허에 들어가면 먹힌다고 했잖아. 너, 제일 처음 기억이 뭔데?'],
      ['seon','세온','미루요. 등대에서 처음 눈을 떴을 때, 미루가 나를 내려다보고 있었어요.'],
      ['miru','미루','그럼 그게 제일 먼저 먹히잖아.'],
      ['seon','세온','그럼 미루가 다시 채워 넣어 주면 되죠. 매일 밤 해 줬잖아요.'],
      ['echo','에코','오늘도 걸게요.'],
      ['miru','미루','나도 간다. 나 없이 가면 네 이름은 누가 불러 줄 건데.']],finish:true}],
  finish:{xp:86000,coin:24000,items:[['hp3',6],['inkvial',10]],sub:'"나 없이 가면 네 이름 누가 불러." 세온이 공허를 건너기로 했다.',info:'다음: 뼈배를 띄우다'},
  post(dt){const st=chs('p3c7');if(!st.done&&st.b.start&&M.id==='p3c7hall'&&P.cur!=='bran')P.cur='bran';},
  things(cam){if(M.id!=='p3c7hall')return;for(let i=0;i<16;i++){const X=(4+i*3)*TS-cam.x,Y=17*TS-cam.y;StoryArt.ice(X+18,Y,40,20,.92);}
    const LX=54*TS+8-cam.x,LY=14*TS-cam.y;StoryArt.light(LX,LY+10,20,38);},
  lights(cam){if(M.id==='p3c7hall')light(54*TS+8-cam.x,14*TS-cam.y,240,'rgba(255,220,140,A)');}
});
