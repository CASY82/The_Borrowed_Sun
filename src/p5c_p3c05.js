/* ===== 3부 5장 「뼈배 만」 (브란으로 진행) ===== */
RAMPS.ribwind={base:'moth',ramp:['#1a1e24','#9aa0a8','#f4f0e8']};
defMob('ribwind',{name:'갈비뼈 사이의 바람',lv:44,hp:6400,atk:214,xp:1750,coin:[340,500],vk:'ribwind',bw:22,bh:16,spd:104,fly:true,drops:[['inkvial',0.1],[G13.ring,0.012],[G13.hook,0.01],[G13.boots,0.012]]});
const SHIPS=[[16,1.0],[34,0.8],[52,1.2],[70,0.9],[90,1.1],[112,0.85],[132,1.0],[150,2.0],[172,0.6]];
addEntry('p3c4fire',{c:40,r:14,to:'p3c5tunnel',label:'먼저 온 사람들의 길 · 서쪽',hidden:()=>!durmaPassed()});
chapter({id:'p3c5',num:'3부 「공허」 · 5장',title:'뼈배 만',short:'3부 5장',prev:'p3c4',home:'p3c5bay',
  party:st=>[{id:'miru',sc:0.82,glow:'255,190,140'},{id:'ina',sc:0.88},{id:'lena'},{id:'goram',sc:1.25,stone:true}],
  maps:[
    {id:'p3c5tunnel',name:'먼저 온 사람들의 길',cols:120,rows:18,theme:'underfire',bright:0.08,safe:true,ceil:3,ground:15,start:{c:4,r:14},npcs:[{id:'ukron',c:110,r:14}],
      // 첫 진행은 우크론의 이동 연출을 유지한다. 완료 세이브는 개별 대화 기록이 없어도 통과한다.
      portals:[{c:4,r:14,to:'p3c4fire',label:'아래불 · 두르마의 방',hidden:()=>!chDone('p3c5')&&!bDone('p3c5','guide')},
        {c:116,r:14,to:'p3c5bay',label:'뼈배 만',hidden:()=>!chDone('p3c5')&&!bDone('p3c5','guide')}]},
    {id:'p3c5bay',name:'뼈배 만',cols:190,rows:22,theme:'eira_ice',bright:0.18,ground:19,start:{c:4,r:18},
      spawns:[[26,15,'ribwind'],[60,14,'ribwind'],[98,15,'ribwind'],[124,14,'ribwind'],[160,13,'ribwind']]}],
  beats:[
    {id:'start',when:{map:'p3c5tunnel'},card:true,fn:()=>{P.cur='bran';},scene:[]},
    {id:'guide',when:{map:'p3c5tunnel',talk:'ukron'},scene:[],go:{map:'p3c5bay',c:4,r:18}},
    {id:'bay',when:{map:'p3c5bay'},scene:[],hint:'가장 가까운 배의 갈비뼈 · '+KT.up},
    {id:'ledger',when:{map:'p3c5bay',at:{c:16,r:18,label:'기울어진 배의 갈비뼈'}},scene:[
      ['lena','레나','이 뼈배들, 갈비뼈 안쪽에 적힌 건 전부 장부야! 언어는 다 다른데 맨 아래 채권자 도장만은 전부 똑같아.']],hint:'만의 동쪽 · 이나가 부른다'},
    {id:'nox',when:{map:'p3c5bay',at:{c:132,r:18,label:'갈비뼈가 반쯤 부러진 배'}},scene:[
      ['ina','이나','(녹스 옛글자가 적힌 배를 읽으며) 이거 읽을 수 있어! 빌린 쪽은 녹스, 그리고 빌려준 쪽 도장 이름은… \'란\'이야!']],hint:'그날 밤 · 고람의 불 옆에서'},
    {id:'fire',when:{map:'p3c5bay',at:{c:100,r:18,label:'뼈 조각 불'}},fn:()=>{chs('p3c5').flags.fire=1;},scene:[],hint:'만의 서쪽 끝 · 절벽 팔꿈치 아래의 가장 작은 배'},
    {id:'seventh',when:{map:'p3c5bay',at:{c:174,r:18,label:'가장 작은 배'}},fn:()=>{chs('p3c5').flags.gold=1;},scene:[
      ['seon','세온','(절벽 아래 작은 하얀 뼈배를 가리키며) 저 배는… 일곱 등지기가 타고 왔던 배예요. 내 것이 저기 있어요!']],finish:true}],
  finish:{xp:78000,coin:22000,items:[['hp3',6],['inkvial',10]],sub:'가장 작은 배에서 일곱 등지기의 번호가 나왔다. 그리고 한 줄 더. 세온. 담보.',info:'다음: 침묵의 관'},
  post(dt){const st=chs('p3c5');if(!st.done&&st.b.start&&(M.id==='p3c5tunnel'||M.id==='p3c5bay')&&P.cur!=='bran')P.cur='bran';},
  things(cam){if(M.id!=='p3c5bay')return;const gy=19*TS-cam.y;
    for(const [c,s] of SHIPS){const X=c*TS-cam.x;if(X<-200||X>W+200)continue;const n=c===172?7:6,w=60*s,h=70*s;g.strokeStyle=c===172?'#f8f4ec':'#d8d0c0';g.lineWidth=Math.max(2,3*s);
      for(let i=0;i<n;i++){const x=X-w/2+i*(w/(n-1));g.beginPath();g.moveTo(Math.round(x),Math.round(gy));g.quadraticCurveTo(Math.round(x-12*s),Math.round(gy-h*0.6),Math.round(x+6*s),Math.round(gy-h));g.stroke();}
      g.lineWidth=Math.max(2,4*s);g.beginPath();g.moveTo(Math.round(X-w/2-10),Math.round(gy-4));g.lineTo(Math.round(X+w/2+10),Math.round(gy-4));g.stroke();g.lineWidth=1;}
    const st=chs('p3c5');if(st.flags.gold||st.done){const X=172*TS-cam.x;for(let i=0;i<8;i++){g.fillStyle=`rgba(255,210,110,${0.5+0.3*Math.sin(S.time*2+i)})`;g.fillRect(Math.round(X+14),Math.round(gy-50+i*6),6,1);}}
    if(st.flags.fire||st.done){const X=100*TS-cam.x,f=Math.floor(S.time*8)%3;StoryArt.fire(X,gy);}
    g.fillStyle='rgba(200,220,240,0.35)';g.fillRect(Math.round(180*TS-cam.x),0,W,H);},
  lights(cam){if(M.id==='p3c5bay'){light(P.x+5-cam.x,P.y-6-cam.y,90,'rgba(255,210,150,A)');const st=chs('p3c5');if(st.flags.fire||st.done)light(100*TS-cam.x,18*TS-cam.y,110,'rgba(255,190,120,A)');if(st.flags.gold||st.done)light(173*TS-cam.x,16*TS-cam.y,80,'rgba(255,210,110,A)');}
    if(M.id==='p3c5tunnel')light(P.x+5-cam.x,P.y-cam.y,70,'rgba(255,120,60,A)');}
});
