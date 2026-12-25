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
    {id:'start',when:{map:'c11road'},card:true,scene:[
      ['lena','레나','(레나는 날짜를 셌다. 그것은 레나가 가장 잘할 수 있는 일이었다. 만기일까지 일흔일곱 날이 남았을 때, 일행은 이렌을 떠났다.)'],
      ['miru','미루','왜 따라오는 거예요?'],
      ['echo','에코','주인님이 기다리는 사람.'],
      ['goram','고람','북쪽이다. 우리 선조들은 길을 돌에 새겨 두었지. 바다까지, 대륙의 끝까지 이어지는 길.']],hint:'고람이 읽은 표시를 따라 북쪽으로 · 화면 위의 숫자는 만기까지 남은 날'},
    {id:'walk',when:{map:'c11road',x:[60,80]},scene:[
      ['seon','세온','(세온은 주로 에코와 나란히 걸었다. 등대가 무엇인지, 바다에서 어떤 일을 하는지 아주 오랜 시간에 걸쳐 들려주었다.)'],
      ['echo','에코','등대가 뭐예요?'],
      ['lena','레나','(보전 장부 구석의 금은 날마다 늘어났다. 일흔 날, 예순 날, 쉰 날, 마흔 날.)']]},
    {id:'out',when:{map:'c11road',x:[128,134]},scene:[
      ['lena','레나','(만기까지 서른여덟 날. 지상으로 나오자 북쪽 하늘 한가운데에 그것이 걸려 있었다. 검은 고리, 일식궁이었다.)']],go:{map:'c11ern',c:3,r:17}},
    {id:'notice',when:{map:'c11ern',at:{c:14,r:17,label:'금빛 인장의 고시'}},scene:[
      ['lena','레나','\'대서기장의 명에 따라, 만기 보전을 위한 특별 환광 집행을 각 고을에서 개시한다.\''],
      ['bran','브란','…가자.'],
      ['lena','레나','(하지만 일행 중 누구도 발을 떼지 않았다.)']],hint:'광장에 사람들이 모여 있다'},
    {id:'square',when:{map:'c11ern',x:[46,54]},scene:[
      ['lena','레나','(\'연고가 적은 자를 우선하여……. 죄목은 빛 횡령.\' 고깃배 스무 척이 전부인 마을에서 다섯 사람이 똑같은 누명을 썼다.)'],
      ['seon','세온','가만히 보고만 있으라고요? 저 애는 겨우 열다섯 살이에요.'],
      ['bran','브란','보르스. 명령서를 보여 다오. …인장은 진짜군. 명령서도 절차상 유효해. (그리고 접은 명령서를 단숨에 반으로 찢어 버렸다.)'],
      ['bran','브란','적힌 것은 사라지지 않는다. 하지만 적힌 내용이 거짓이라면, 그 거짓 역시 영원히 사라지지 않는다. 여기 꿇어앉은 다섯 사람은 아무것도 훔치지 않았다.']],hint:'밤이 되었다 · 마을 동쪽 소금 굴 입구'},
    {id:'night',when:{map:'c11ern',at:{c:96,r:17,label:'소금 굴 입구'}},scene:[
      ['lena','레나','(그날 밤, 소금 굴의 자물쇠는 잠겨 있지 않았다. 보르스가 말없이 등을 돌리고 서 있었다. 레나는 금 옆에 적었다. 남은 날 서른여섯. 그리고 세 사람.)']],hint:'부둣가 반딧 상회 창고에서 배를 구하자'},
    {id:'ship',when:{map:'c11ern',at:{c:110,r:17,label:'반딧 상회 창고'}},scene:[
      ['lena','레나','할머니가 나중에 알게 되면 어떡하려고?'],
      ['miru','미루','어차피 알게 되실 거예요. 할머니는 결국 다 아시거든요. 다만 조금 늦게 아실 뿐이죠.'],
      ['bran','브란','회색 돛 열두 척. 장부원의 함대다. 오르반이야. 어두워지면 사슬 반대편으로 붙는다.']],
      go:{map:'c11chain',c:20,r:108},hint:'사슬('+KT.up+')을 타고 링 판을 하나씩 넘어 오르자'},
    {id:'link',when:{map:'c11chain',y:92},scene:[
      ['lena','레나','천 개야. 고리가 모두 천 개. 한 해에 하나씩이야.'],
      ['miru','미루','그럼 우리 지금 몇 번째 고리에 있는 거예요?'],
      ['lena','레나','일곱 번째.']]},
    {id:'sixth',when:{map:'c11chain',y:58},scene:[
      ['bran','브란','너는 왜 절반에서 멈췄지?'],
      ['lena','레나','언니는 손을 긁어내면서 점점 편안해 보였어. 그런데 나는 아무리 긁어내도 평온해지지 않는다는 걸 깨달았지. 언니가 완전히 놓아 버린 무언가를, 나는 못 놓은 거야.'],
      ['bran','브란','미련이겠지. 기다리는 마음 말이다. 나 역시 십이 년 동안 기다렸다. 언젠가 장부가 아버지를 돌려줄 거라고. …네 언니는 기다리기를 완전히 그만둔 사람이다.']]},
    {id:'seventh',when:{map:'c11chain',y:30},scene:[
      ['seon','세온','언니를 만나면 뭐라고 말할 거예요?'],
      ['lena','레나','모르겠어.'],
      ['seon','세온','저도 하멜 할아버지께 마지막에 아무 말도 못 했어요. 그냥 손만 꼭 잡아 드렸죠. 그런데 그것도 나쁘지 않았어요.']]},
    {id:'top',when:{map:'c11chain',y:4},scene:[
      ['lena','레나','(아홉 번째 날 저녁, 만기일까지 남은 날은 단 하루였다. 넓고 평평한 검은 돌 마당 저편, 닫힌 문 앞 계단에 누군가 앉아 있었다.)']],go:{map:'c11yard',c:3,r:16},hint:'문 앞 계단에 누군가 앉아 있다'},
    {id:'sister',when:{map:'c11yard',talk:'serafin'},scene:[
      ['serafin','세라핀','늦었네, 레나. 아흐레를 기다렸어.'],
      ['lena','레나','언니. 아우르는 원금만 돌려달라고 했어. 그 문장을 누가 지운 거야. 우리는 처음부터 빌린 것만 갚으면 됐었어.'],
      ['serafin','세라핀','그래서? 우리가 빌린 게 대체 뭐지, 레나? 태양이야. 깔끔하게 원금만 갚으면, 태양은 녹스로 돌아가고 우리는 영원한 어둠 속에 남겨지지.'],
      ['serafin','세라핀','천 년 전 그 계약에 우리 중 누구도 서명한 적 없어. 그런데 왜 우리가 목숨을 깎아 가며 그 빚을 갚아야 해?'],
      ['serafin','세라핀','너는 언제나 읽는 쪽이었지. 난 네 그런 모습이 참 좋았어. 이번에도 네가 읽어 줘. 저 문 안에서. 나랑 같이 가자.'],
      ['lena','레나','(레나는 절반쯤 긁힌 왼손을 천천히 주먹 쥐었다. 허공에 떠 있던 언니의 손이 아주 천천히 아래로 내려갔다.)'],
      ['serafin','세라핀','그래. 그럴 줄 알았어.']]},
    {id:'eclipse',when:{map:'c11yard'},fn:()=>{chs('c11').flags.ecl=1;S.shake=6;},scene:[
      ['lena','레나','(동이 트는 줄 알았다. 그런데 태양이 수평선 위로 채 다 오르기도 전에 검은 원반이 해를 삼키기 시작했다. 등 뒤에서 거대한 돌문이 열리는 묵직한 소리가 울렸다.)'],
      ['lena','레나','(언니는 붉게 타오르는 장부를 품에 안은 채 열린 문틈으로 사라지고 있었다. 하늘 위 태양은 이미 절반 가까이 먹혀 있었다.)']],finish:true}],
  finish:{xp:15000,coin:5000,items:[['inkvial',8]],sub:'해가 반쯤 먹혔다. 문은 열렸고, 마지막 링 위로 하얀 빛이 올라섰다.',info:'1부 마지막 장으로'},
  post(dt){},
  hud(){const d=c11days();if(d==null)return;otxt(d>0?'만기까지 '+d+'일':'만기의 날',480,64,15,d>0?'#e8e0c8':'#ff9a6a','#100808','center','800');},
  things(cam){
    if(M.id==='c11ern'){const st=chs('c11');if(!st.b.night){const X=56*TS-cam.x,Y=15*TS-cam.y;
        for(let i=0;i<5;i++){const x=X+10+i*24;StoryArt.person(i,x,Y,24);}
        const W2=frames('warden');for(let i=0;i<3;i++)draw(g,W2.idle0,X+18+i*34-CGX,Y-CGY+1,i===2);}
      if(!st.b.night)for(let i=0;i<40;i++){const x=(40+h2(i,4)*32)*TS-cam.x+h2(i,5)*10,y=18*TS-cam.y,h=14+h2(i,6)*6;StoryArt.person(i,x,y,h+8);}}
    if(M.id==='c11chain'){g.strokeStyle='rgba(20,20,26,0.9)';g.lineWidth=3;for(const [a,b,r] of C11P){if(r<6)continue;const cx=((a+b)/2)*TS-cam.x,cy=r*TS-cam.y;g.beginPath();g.ellipse(Math.round(cx),Math.round(cy+10),(b-a)*TS/2+6,30,0,0,7);g.stroke();}
      g.lineWidth=1;g.fillStyle='#1a1a20';for(let r=5;r<108;r+=2){StoryArt.chain(22*TS+8-cam.x,r*TS+32-cam.y,9,33);}
      for(let i=0;i<12;i++){const x=(4+i*3.2)*TS-cam.x,y=111*TS-cam.y+Math.sin(S.time+i)*2;g.fillStyle='#ffd08a';g.fillRect(Math.round(x),Math.round(y),2,3);}}
    if(M.id==='c11yard'){const st=chs('c11');const sx=W*0.26,sy=46,on=st.flags.ecl||st.done;
      g.fillStyle='#ff9a4a';g.beginPath();g.arc(sx,sy,16,0,7);g.fill();g.fillStyle='#ffe0a0';g.beginPath();g.arc(sx,sy,11,0,7);g.fill();
      if(on){const k=st.done?1:Math.min(1,(S.time-(st.flags.eclT||(st.flags.eclT=S.time)))/6);g.fillStyle='#000';g.beginPath();g.arc(sx+30-k*18,sy-4+k*2,16,0,7);g.fill();
        const O=frames('orban');draw(g,O.idle0,2*TS-cam.x-CGX,17*TS-cam.y-CGY+1,false);}}},
  lights(cam){if(M.id==='c11yard'){light(W*0.26,46,90,'rgba(255,160,90,A)');const st=chs('c11');if(st.flags.ecl||st.done)light(2*TS+8-cam.x,16*TS-cam.y,70,'rgba(240,240,255,A)');}
    if(M.id==='c11chain'){for(let i=0;i<12;i++)light((4+i*3.2)*TS-cam.x,111*TS-cam.y,18,'rgba(255,200,130,A)');}}
});
