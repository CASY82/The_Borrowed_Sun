/* ===== 3부 7장 「먼저 온 사람들」 (브란으로 진행) ===== */
defLook('ranw',{hs:'nel',hair:['#ffffff','#e8e8f0','#c0c0cc'],coat:['#d8d0e8','#b8b0c8','#888098'],skin:['#f4eef8','#d8d0e0','#a098a8']});Object.assign(NPCNAME,{ranw:'란의 여자'});
addEntry('p3c6hall',{c:76,r:18,to:'p3c7hall',label:'눈을 뜬 사람 곁으로',hidden:()=>!chDone('p3c6')});
chapter({id:'p3c7',num:'3부 「공허」 · 7장',title:'먼저 온 사람들',short:'3부 7장',prev:'p3c6',home:'p3c7hall',
  party:st=>[{id:'miru',sc:0.82,glow:'255,190,140'},{id:'ina',sc:0.88},{id:'lena'}],
  maps:[{id:'p3c7hall',name:'침묵의 관 · 켜진 등 곁',cols:60,rows:20,theme:'eira_hall',bright:0.25,safe:true,ceil:2,ground:17,start:{c:6,r:16},
    npcs:[{id:'ranw',c:44,r:16},{id:'goram',c:20,r:16,sc:1.25,after:'story'}]}],
  beats:[
    {id:'start',when:{map:'p3c7hall'},card:true,fn:()=>{P.cur='bran';},scene:[],hint:'관 안의 여자에게 · 이나가 말을 옮긴다'},
    {id:'wake',when:{map:'p3c7hall',talk:'ranw'},scene:[
      ['ranw','란의 여자','(이나의 그림자 에코를 보며 옛말로) 작은 해가 등을 켰구나… 내 이름은 공허가 먹어서 없어. 뼈배는 빛을 빌린 세계들이 공허를 건너려 만든 배야.']],hint:'모피를 덮어 주고 · 이야기를 듣자'},
    {id:'story',when:{map:'p3c7hall',talk:'ranw'},scene:[],hint:'사흘째 · 고람이 뼈배 만에서 온다'},
    {id:'goram',when:{map:'p3c7hall',talk:'goram'},scene:[],hint:'그날 밤 · 등 앞의 세온'},
    {id:'night',when:{map:'p3c7hall',at:{c:52,r:16,label:'등 앞'}},scene:[
      ['seon','세온','(손가락 두 마디 크기로 줄어든 채) 저, 공허를 건너가 볼게요. 녹스에서 오던 길에 해가 가려던 곳… 거기 가서 직접 물어볼래요.'],
      ['miru','미루','그럼 나도 가요! 내가 없으면 공허에서 세온 이름을 불러 줄 사람이 없잖아요.']],finish:true}],
  finish:{xp:86000,coin:24000,items:[['hp3',6],['inkvial',10]],sub:'"나 없이 가면 네 이름 누가 불러." 세온이 공허를 건너기로 했다.',info:'다음: 뼈배를 띄우다'},
  post(dt){const st=chs('p3c7');if(!st.done&&st.b.start&&M.id==='p3c7hall'&&P.cur!=='bran')P.cur='bran';},
  things(cam){if(M.id!=='p3c7hall')return;for(let i=0;i<16;i++){const X=(4+i*3)*TS-cam.x,Y=17*TS-cam.y;g.fillStyle='rgba(230,210,160,0.3)';g.fillRect(Math.round(X),Math.round(Y-12),36,12);g.fillStyle='rgba(50,70,90,0.5)';g.fillRect(Math.round(X+8),Math.round(Y-9),18,6);}
    const LX=54*TS+8-cam.x,LY=14*TS-cam.y;g.fillStyle='#22303e';g.fillRect(Math.round(LX-10),Math.round(LY+6),20,4);g.fillStyle='rgba(200,220,240,0.35)';g.beginPath();g.arc(Math.round(LX),Math.round(LY),8,0,7);g.fill();g.fillStyle='#ffd070';g.fillRect(Math.round(LX-1),Math.round(LY-3),3,6);},
  lights(cam){if(M.id==='p3c7hall')light(54*TS+8-cam.x,14*TS-cam.y,240,'rgba(255,220,140,A)');}
});
