/* ===== 1부 11장 「자매」 ===== */
defTheme('ern',{sky:['#5e666e','#9aa2a8'],far:['#46505a','#56606a'],shape:'waves',tiles:{top:'#6a6a64',topLt:'#8a8a82',body:'#3e3c38',bodyLt:'#4c4a44',bodyDk:'#26241f'},accent:'#e8d8a0',part:{kind:'drift',col:'#e0e8ee',sp:0.2,size:1},lightCol:'rgba(255,220,160,A)',ring:16,grass:'#7a8a6a'});
defTheme('skychain',{sky:['#283444','#6a7a8e'],far:['#3a4658','#4a566a'],shape:'none',tiles:{top:'#2a2a30',topLt:'#4a4a54',body:'#16161a',bodyLt:'#222228',bodyDk:'#0a0a0c'},accent:'#a8b8d0',part:{kind:'drift',col:'#dce6f0',sp:0.25,size:2},lightCol:'rgba(255,210,150,A)',stars:true});
defTheme('eclyard',{sky:['#0a0a14','#3a1e22'],far:['#121218','#1a1a22'],shape:'spires',tiles:{top:'#1e1e24',topLt:'#34343e',body:'#0e0e12',bodyLt:'#18181e',bodyDk:'#050507'},accent:'#ff8a4a',lightCol:'rgba(255,150,100,A)',stars:true,ring:30});
RAMPS.mushn={base:'norm',ramp:['#1a1410','#6a5a3a','#d8c89a']};RAMPS.saltbat={base:'bat',ramp:['#1a1a1e','#7a8088','#e8eef2']};
RAMPS.cloudn={base:'moth',ramp:['#1a1e28','#6a7a92','#e8f0ff']};RAMPS.linkn={base:'norm',ramp:['#08080a','#2a2a34','#7a7a8a']};
const G8=gearSet(8,27,['북쪽 표시 갈고리','소금 굴 사슬','에른곶 털모자','뱃사람 외투','사슬 장화','셈하는 반지'],['#c8d0d8','#6a7480','#2a3038']);
defMob('mushn',{name:'마른 버섯 녹틸',lv:27,hp:2600,atk:118,xp:700,coin:[180,280],vk:'mushn',s:1.2,spd:38,drops:[['heatst',0.4],['inkvial',0.08],[G8.coat,0.012],[G8.hat,0.012]]});
defMob('saltbat',{name:'소금굴 박쥐',lv:27,hp:1900,atk:112,xp:640,coin:[170,260],vk:'saltbat',bw:22,bh:14,spd:100,fly:true,drops:[['inkvial',0.08],[G8.ring,0.01],[G8.boots,0.012]]});
defMob('cloudn',{name:'구름 녹틸',lv:29,hp:2400,atk:128,xp:780,coin:[200,300],vk:'cloudn',bw:22,bh:16,spd:90,fly:true,drops:[['inkvial',0.1],[G8.hook,0.01],[G8.ring,0.01]]});
defMob('linkn',{name:'링 틈의 녹틸',lv:30,hp:3200,atk:136,xp:860,coin:[210,320],vk:'linkn',s:1.3,spd:42,drops:[['heatst',0.5],[G8.chain,0.01],[G8.boots,0.012],[G8.coat,0.01]]});
Object.assign(NPCNAME,{serafin:NPCNAME.serafin||'세라핀'});
addEntry('c10irene',{c:86,r:18,to:'c11road',label:'크론족의 길로',hidden:()=>!chDone('c10')});
/* 사슬 — 링 판을 엇갈려 쌓는다 */
const C11P=[],C11S=[];for(let i=0;i<17;i++){const r=104-i*6,L=i%2?[5,19]:[25,39];C11P.push([L[0],L[1],r]);if(i>0&&i<16)C11S.push([L[0]+4+(i*3)%6,r-1,i%3===0?'linkn':'cloudn']);}
C11P.push([2,42,4]);
function c11days(){const st=chs('c11');if(st.done||st.b.eclipse)return 0;if(M.id==='c11road')return Math.max(37,Math.round(77-(P.x/TS/130)*40));if(M.id==='c11ern')return st.b.night?33:36;
  if(M.id==='c11chain')return st.b.seventh?3:st.b.sixth?4:st.b.link?8:10;if(M.id==='c11yard')return 1;return null;}
chapter({id:'c11',num:'1부 「만기」 · 11장',title:'자매',short:'11장',prev:'c10',home:'c11ern',
  party:st=>[{id:'miru',sc:0.82,glow:'255,190,140'},{id:'lena'},{id:'goram',sc:1.25,stone:true},{id:'echo',sc:0.85}],
  maps:[
    {id:'c11road',name:'크론족의 북쪽 길',cols:136,rows:24,theme:'kron_old',bright:0.12,ceil:2,ground:21,solids:[[26,19,34,20],[62,18,72,20],[100,19,108,20]],
      plats:[[8,22,16],[38,56,15],[76,94,15],[46,58,10],[112,126,16],[118,130,11]],climbs:[[12,16,20],[44,15,20,'H'],[50,10,14],[82,15,20],[116,16,20],[124,11,15]],
      props:[[6,'rock'],[20,'crystal'],[40,'rock'],[58,'crystal'],[88,'rock'],[104,'crystal'],[122,'rock']],start:{c:4,r:20},
      spawns:[[18,20,'mushn'],[30,17,'saltbat'],[48,14,'mushn'],[52,9,'saltbat'],[68,17,'mushn'],[84,14,'saltbat'],[96,20,'mushn'],[110,20,'saltbat'],[120,15,'mushn']]},
    {id:'c11ern',name:'에른곶',cols:120,rows:22,theme:'ern',bright:0.6,safe:true,ground:18,plats:[[56,64,15]],
      props:[[6,'rock'],[14,'banner'],[24,'house'],[34,'house'],[44,'stall'],[76,'house'],[86,'house'],[96,'ruin'],[104,'house'],[114,'ship']],start:{c:3,r:17}},
    {id:'c11chain',name:'일식궁의 사슬',cols:44,rows:112,theme:'skychain',bright:0.32,ground:109,plats:C11P,climbs:[[22,4,108]],spawns:C11S,start:{c:20,r:108}},
    {id:'c11yard',name:'일식궁 · 검은 돌 마당',cols:80,rows:20,theme:'eclyard',bright:0.16,safe:true,ground:17,props:[[20,'pillar'],[40,'pillar'],[58,'pillar'],[72,'door']],start:{c:3,r:16},
      npcs:[{id:'serafin',c:68,r:16,before:'eclipse'}]}],
  beats:[
    {id:'start',when:{map:'c11road'},card:true,scene:[],hint:'고람이 읽은 표시를 따라 북쪽으로 · 화면 위의 숫자는 만기까지 남은 날'},
    {id:'walk',when:{map:'c11road',x:[60,80]},scene:[]},
    {id:'out',when:{map:'c11road',x:[128,134]},scene:[],go:{map:'c11ern',c:3,r:17}},
    {id:'notice',when:{map:'c11ern',at:{c:14,r:17,label:'금빛 인장의 고시'}},scene:[],hint:'광장에 사람들이 모여 있다'},
    {id:'square',when:{map:'c11ern',x:[46,54]},scene:[
      ['lena','레나','(지상으로 올라온 에른곶에서는 만기를 앞두고 장부원이 주민 다섯을 묶어 빛을 짜내려 하고 있었다. 그날 밤, 브란과 레나는 추심관 보르스의 묵인 아래 주민들을 몰래 풀어 주었다.)']],hint:'밤이 되었다 · 마을 동쪽 소금 굴 입구'},
    {id:'night',when:{map:'c11ern',at:{c:96,r:17,label:'소금 굴 입구'}},scene:[],hint:'부둣가 반딧 상회 창고에서 배를 구하자'},
    {id:'ship',when:{map:'c11ern',at:{c:110,r:17,label:'반딧 상회 창고'}},scene:[
      ['miru','미루','우리 살구등 상회 배를 빌렸어요! 저 북쪽 하늘에 떠 있는 검은 고리—일식궁에서 내려온 쇠사슬까지 몰래 붙을게요.']],
      go:{map:'c11chain',c:20,r:108},hint:'사슬(↑)을 타고 링 판을 하나씩 넘어 오르자'},
    {id:'link',when:{map:'c11chain',y:92},scene:[
      ['lena','레나','(사슬 고리를 읽으며) 고리가 딱 천 개야. 해를 빌린 해마다 하나씩 감아 놓은 거야. 만기까지 남은 날은 이제 며칠 안 돼.']]},
    {id:'sixth',when:{map:'c11chain',y:58},scene:[
      ['bran','브란','레나, 네 언니를 만나면 설득할 수 있겠어? 세라핀은 이미 기다리기를 포기한 사람이야.']]},
    {id:'seventh',when:{map:'c11chain',y:30},scene:[
      ['seon','세온','할아버지 마지막에도 아무 말 못 하고 손만 잡았어요. 그래도 마음은 전해졌어요. 레나 씨도 꼭 언니한테 닿을 거예요.']]},
    {id:'top',when:{map:'c11chain',y:4},scene:[],go:{map:'c11yard',c:3,r:16},hint:'문 앞 계단에 누군가 앉아 있다'},
    {id:'sister',when:{map:'c11yard',talk:'serafin'},scene:[
      ['serafin','세라핀','(붉게 타는 불씨 장부를 무릎에 올린 채) 늦었네, 레나. 네가 장부를 지키러 올 줄 알았어.'],
      ['lena','레나','언니, 두 장부가 맞대어질 때 불을 넣으면 빚만 없어지는 게 아니라 해 자체가 사라진대! 아르타도 녹스도 다 끝장이야!'],
      ['serafin','세라핀','그게 뭐가 나빠? 천 년 동안 사람들을 쥐어짜는 이 지옥을 또 반복하느니, 차라리 다 같이 끝내는 게 나아.']]},
    {id:'eclipse',when:{map:'c11yard'},fn:()=>{chs('c11').flags.ecl=1;S.shake=6;},scene:[
      ['lena','레나','(그때 구름 아래에서 차광력 1000년 만기의 태양이 떠올랐고, 곧바로 일식궁의 검은 원반이 해를 삼키기 시작했다. 천 년 동안 닫혀 있던 일식궁의 거대한 문이 열렸다.)']],finish:true}],
  finish:{xp:15000,coin:5000,items:[['inkvial',8]],sub:'해가 반쯤 먹혔다. 문은 열렸고, 마지막 링 위로 하얀 빛이 올라섰다.',info:'1부 마지막 장으로'},
  post(dt){},
  hud(){const d=c11days();if(d==null)return;otxt(d>0?'만기까지 '+d+'일':'만기의 날',480,64,15,d>0?'#e8e0c8':'#ff9a6a','#100808','center','800');},
  things(cam){
    if(M.id==='c11ern'){const st=chs('c11');if(!st.b.night){const X=56*TS-cam.x,Y=15*TS-cam.y;
        for(let i=0;i<5;i++){const x=X+10+i*24;g.fillStyle='#4a4038';g.fillRect(x,Y-12,10,12);g.fillStyle='#d8b89a';g.fillRect(x+2,Y-18,6,6);g.fillStyle='#6a5a40';g.fillRect(x+10,Y-6,8,2);}
        const W2=frames('warden');for(let i=0;i<3;i++)draw(g,W2.idle0,X+18+i*34-CGX,Y-CGY+1,i===2);}
      if(!st.b.night)for(let i=0;i<40;i++){const x=(40+h2(i,4)*32)*TS-cam.x+h2(i,5)*10,y=18*TS-cam.y,h=14+h2(i,6)*6;g.fillStyle=['#3a3a40','#4a4038','#2e3438'][i%3];g.fillRect(Math.round(x),Math.round(y-h),8,h);g.fillStyle='#c8a890';g.fillRect(Math.round(x+1),Math.round(y-h-5),6,5);}}
    if(M.id==='c11chain'){g.strokeStyle='rgba(20,20,26,0.9)';g.lineWidth=3;for(const [a,b,r] of C11P){if(r<6)continue;const cx=((a+b)/2)*TS-cam.x,cy=r*TS-cam.y;g.beginPath();g.ellipse(Math.round(cx),Math.round(cy+10),(b-a)*TS/2+6,30,0,0,7);g.stroke();}
      g.lineWidth=1;g.fillStyle='#1a1a20';for(let r=5;r<108;r+=2){g.fillRect(Math.round(22*TS+5-cam.x),Math.round(r*TS-cam.y),6,22);}
      for(let i=0;i<12;i++){const x=(4+i*3.2)*TS-cam.x,y=111*TS-cam.y+Math.sin(S.time+i)*2;g.fillStyle='#ffd08a';g.fillRect(Math.round(x),Math.round(y),2,3);}}
    if(M.id==='c11yard'){const st=chs('c11');const sx=W*0.26,sy=46,on=st.flags.ecl||st.done;
      g.fillStyle='#ff9a4a';g.beginPath();g.arc(sx,sy,16,0,7);g.fill();g.fillStyle='#ffe0a0';g.beginPath();g.arc(sx,sy,11,0,7);g.fill();
      if(on){const k=st.done?1:Math.min(1,(S.time-(st.flags.eclT||(st.flags.eclT=S.time)))/6);g.fillStyle='#000';g.beginPath();g.arc(sx+30-k*18,sy-4+k*2,16,0,7);g.fill();
        const O=frames('orban');draw(g,O.idle0,2*TS-cam.x-CGX,17*TS-cam.y-CGY+1,false);}}},
  lights(cam){if(M.id==='c11yard'){light(W*0.26,46,90,'rgba(255,160,90,A)');const st=chs('c11');if(st.flags.ecl||st.done)light(2*TS+8-cam.x,16*TS-cam.y,70,'rgba(240,240,255,A)');}
    if(M.id==='c11chain'){for(let i=0;i<12;i++)light((4+i*3.2)*TS-cam.x,111*TS-cam.y,18,'rgba(255,200,130,A)');}}
});
