/* ===== 3부 2장 「북쪽 항로」 (브란으로 진행) ===== */
defTheme('northsea',{sky:['#0a1220','#3a4a60'],far:['#14203a','#1c2a44'],shape:'waves',tiles:{top:'#8a6a44',topLt:'#a8865a',body:'#4a3620',bodyLt:'#5a4228',bodyDk:'#2a1e10'},accent:'#ffd08a',part:{kind:'drift',col:'#c8d8f0',sp:0.08,size:1},lightCol:'rgba(255,200,130,A)',stars:true});
defTheme('eira_ice',{sky:['#06101c','#2a4058'],far:['#1a3048','#24405a'],shape:'ice',tiles:{top:'#c8e0f0',topLt:'#f0faff',body:'#4a6a88',bodyLt:'#5a7a98',bodyDk:'#2a4058'},accent:'#a8e0ff',part:{kind:'fall',col:'#ffffff',sp:0.1,size:1},lightCol:'rgba(255,220,170,A)',stars:true});
RAMPS.icewisp={base:'moth',ramp:['#1a2a3a','#7aa8d0','#f0faff']};RAMPS.frostkin={base:'norm',ramp:['#0e1a28','#5a88b0','#e0f4ff']};
defLook('captain',{hs:'braids',hair:['#e8d8b8','#c8b898','#988868'],coat:['#8a5a3a','#6a4428','#402816'],skin:['#e8c8a0','#c8a07a','#8a6a4e']});
defLook('eirafolk',{hs:'bart',hair:['#e8e8e8','#c0c0c0','#909090'],coat:['#c8c0b0','#a8a090','#787060']});
Object.assign(NPCNAME,{captain:'「미안한 셈」의 선장',eirafolk:'빙원 사람'});
const G13=gearSet(13,42,['빙원 갈고리','얼음 닻 사슬','모피 두건','빙원 모피','설피','셈노래 반지'],['#e8f4ff','#7aa0c0','#24384c']);
defMob('icewisp',{name:'빙원 도깨비불',lv:42,hp:5800,atk:196,xp:1500,coin:[320,460],vk:'icewisp',bw:22,bh:16,spd:100,fly:true,drops:[['inkvial',0.1],[G13.ring,0.01],[G13.boots,0.012],[G13.hook,0.008]]});
defMob('frostkin',{name:'서리 녹틸',lv:43,hp:7200,atk:208,xp:1650,coin:[330,480],vk:'frostkin',s:1.45,spd:40,drops:[['heatst',0.5],[G13.coat,0.012],[G13.hat,0.012],[G13.chain,0.008]]});
addEntry('p3c1lamp',{c:36,r:14,to:'p3c2ship',label:'「미안한 셈」에 오르다',hidden:()=>!chDone('p3c1')});
chapter({id:'p3c2',num:'3부 「공허」 · 2장',title:'북쪽 항로',short:'3부 2장',prev:'p3c1',home:'p3c2ice',
  party:st=>[{id:'miru',sc:0.82,glow:'255,190,140'},{id:'ina',sc:0.88},{id:'lena'},{id:'goram',sc:1.25,stone:true}].concat(st.b.nogi?[{id:'nogi'}]:[]),
  maps:[
    {id:'p3c2ship',name:'「미안한 셈」 · 북쪽 항로',cols:70,rows:20,theme:'northsea',bright:0.2,safe:true,ground:16,solids:[[2,8,3,15],[66,8,67,15]],start:{c:10,r:15},props:[[34,'pillar'],[50,'pillar']],
      npcs:[{id:'captain',c:56,r:15}]},
    {id:'p3c2ice',name:'에이라 · 빙원',cols:180,rows:24,theme:'eira_ice',bright:0.12,ground:21,solids:[[30,18,40,20],[86,17,96,20],[140,18,152,20]],plats:[[48,62,16],[104,120,15],[124,134,12]],climbs:[[52,16,20],[108,15,20],[126,12,14]],start:{c:4,r:20},
      props:[[10,'bone'],[22,'rock'],[70,'bone'],[160,'rock']],npcs:[{id:'nogi',c:12,r:20,before:'nogi'},{id:'eirafolk',c:16,r:20},{id:'eirafolk',c:8,r:20}],portals:[{c:176,r:20,to:'p3c2hall',label:'얼음 언덕의 구멍',need:'nogi'}],
      spawns:[[30,17,'icewisp'],[44,20,'frostkin'],[58,15,'icewisp'],[74,20,'frostkin'],[92,16,'frostkin'],[112,14,'icewisp'],[130,11,'icewisp'],[146,17,'frostkin'],[164,20,'frostkin']]},
    {id:'p3c2hall',name:'에이라 · 침묵의 관',cols:80,rows:22,theme:'eira_hall',bright:0.12,safe:true,ceil:2,ground:19,start:{c:4,r:18}}],
  beats:[
    {id:'start',when:{map:'p3c2ship'},card:true,fn:()=>{P.cur='bran';},scene:[],hint:'뱃전 · 심연 쪽을 보는 이나'},
    {id:'abyss',when:{map:'p3c2ship',x:[20,30]},scene:[],hint:'엿새째 밤 · 돛대 옆 기름등'},
    {id:'shadow',when:{map:'p3c2ship',at:{c:34,r:15,label:'돛대 옆 기름등'}},scene:[
      ['echo','에코','(북쪽을 가리키며 3년 만에 입을 연다) 누가… 이름을… 불러.'],
      ['seon','세온','나도 들었어요! 녹스에서 오던 그 검은 곳에서 들렸던 목소리예요!']],hint:'여드레째 아침 · 이물에서 에이라를 보자'},
    {id:'cliff',when:{map:'p3c2ship',x:[58,64]},scene:[
      ['miru','미루','(여드레 만에 닿은 에이라의 서쪽 만에는 거대한 갈비뼈 모양의 \'뼈배\'들이 얼음에 박혀 있었다. 등지기 녹이를 따라 들어간 \'침묵의 관\'에는 녹스처럼 씨앗 모양으로 얼음관에 잠든 수천 명의 사람들과, 방 끝에 검게 꺼져 버린 둥근 렌즈 모양의 \'마지막 등\'이 놓여 있었다.)']],go:{map:'p3c2ice',c:4,r:20},hint:'말뚝의 늙은 남자'},
    {id:'nogi',when:{map:'p3c2ice',talk:'nogi'},scene:[],hint:'사흘 길 · 얼음 언덕의 구멍 (동쪽 끝)'},
    {id:'hall',when:{map:'p3c2hall'},scene:[],hint:'방의 끝 · 낮은 단'},
    {id:'lamp',when:{map:'p3c2hall',at:{c:74,r:18,label:'꺼진 등'}},scene:[
      ['nogi','녹이','3년 전 불이 꺼진 뒤로 얼음 관들에 매일 금이 가고 있습니다. …보시다시피 불은 없습니다.']],finish:true}],
  finish:{xp:65000,coin:19000,items:[['hp3',6],['inkvial',10]],sub:'천 년 동안 서 있던 불꽃의 자리가 검게 비어 있었다.',info:'다음: 마지막 등'},
  post(dt){const st=chs('p3c2');if(!st.done&&st.b.start&&['p3c2ship','p3c2ice','p3c2hall'].includes(M.id)&&P.cur!=='bran')P.cur='bran';},
  things(cam){
    if(M.id==='p3c2ship'){g.fillStyle='rgba(8,14,26,0.9)';for(let x=0;x<W;x+=2){const y=H-14+Math.sin((x+cam.x*0.6)*0.05+S.time*1.2)*3;g.fillRect(x,Math.round(y),2,20);}
      if(chs('p3c2').b.abyss||chs('p3c2').done){}
      if(chs('p3c2').b.cliff||chs('p3c2').done){g.fillStyle='rgba(200,220,240,0.55)';g.fillRect(0,Math.round(H*0.55),W,6);for(let i=0;i<10;i++){const X=W*0.6+i*14;g.strokeStyle='rgba(230,230,220,0.6)';g.beginPath();g.arc(Math.round(X),Math.round(H*0.55),18,Math.PI,Math.PI*1.6);g.stroke();}}
      const X=34*TS+8-cam.x,Y=11*TS-cam.y;g.fillStyle='#ffb060';g.fillRect(Math.round(X-1),Math.round(Y),3,4);}
    if(M.id==='p3c2ice'){for(let i=0;i<6;i++){const X=(160+i*3)*TS-cam.x;if(X>W+40)continue;g.strokeStyle='rgba(230,230,220,0.7)';g.lineWidth=2;g.beginPath();g.arc(Math.round(X),Math.round(21*TS-cam.y),26,Math.PI,Math.PI*1.65);g.stroke();g.lineWidth=1;}
      const X=176*TS-cam.x,Y=21*TS-cam.y;g.fillStyle='#0a1420';g.beginPath();g.ellipse(Math.round(X),Math.round(Y),14,18,0,Math.PI,0);g.fill();}
    if(M.id==='p3c2hall'){for(let row=0;row<3;row++)for(let i=0;i<22;i++){const X=(6+i*3)*TS-cam.x,Y=(19-row*5)*TS-cam.y;if(X<-30||X>W+30)continue;g.fillStyle='rgba(170,200,230,0.32)';g.fillRect(Math.round(X),Math.round(Y-12),36,12);g.fillStyle='rgba(50,70,90,0.55)';g.fillRect(Math.round(X+8),Math.round(Y-9),18,6);g.fillStyle='#6a7a8a';g.fillRect(Math.round(X+17),Math.round(Y-20),1,6);
        if(h2(i,row)<0.2){g.strokeStyle='rgba(255,255,255,0.7)';g.beginPath();g.moveTo(Math.round(X+4),Math.round(Y-12));g.lineTo(Math.round(X+12),Math.round(Y-4));g.lineTo(Math.round(X+20),Math.round(Y-10));g.stroke();}}
      const LX=74*TS+8-cam.x,LY=16*TS-cam.y;g.fillStyle='#22303e';g.fillRect(Math.round(LX-10),Math.round(LY+6),20,4);g.fillStyle='rgba(200,220,240,0.35)';g.beginPath();g.arc(Math.round(LX),Math.round(LY),8,0,7);g.fill();g.fillStyle='#000';g.fillRect(Math.round(LX-1),Math.round(LY-3),3,6);
      g.fillStyle='#000';g.fillRect(Math.round(77*TS-cam.x),Math.round(19*TS-cam.y),W,H);}},
  lights(cam){if(M.id==='p3c2ship')light(34*TS+8-cam.x,11*TS-cam.y,70,'rgba(255,200,130,A)');if(M.id==='p3c2hall'||M.id==='p3c2ice')light(P.x+5-cam.x,P.y-6-cam.y,90,'rgba(255,210,150,A)');}
});
