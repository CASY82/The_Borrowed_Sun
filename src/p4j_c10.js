/* ===== 1부 10장 「등불을 끄면」 ===== */
defTheme('kron_old',{sky:['#06060a','#10100c'],far:['#0e0e10','#16140e'],shape:'cave',tiles:{top:'#3a3630',topLt:'#55504a',body:'#1e1c18',bodyLt:'#2a2620',bodyDk:'#0e0c0a'},accent:'#6a4a3a',part:{kind:'drift',col:'#c8d8d0',sp:0.1,size:1},lightCol:'rgba(255,150,90,A)'});
defTheme('deepsea',{sky:['#020814','#04101e'],far:['#06142a','#081a30'],shape:'waves',tiles:{top:'#c8b890',topLt:'#e8d8b0',body:'#3a3428',bodyLt:'#4a4234',bodyDk:'#1e1a14'},accent:'#8ad0ff',part:{kind:'drift',col:'#6ab0e0',sp:0.15,size:1},lightCol:'rgba(255,230,180,A)'});
defTheme('irene',{sky:['#020206','#06060c'],far:['#08080e','#0c0c14'],shape:'cave',tiles:{top:'#1a1a22',topLt:'#2a2a34',body:'#0e0e14',bodyLt:'#16161e',bodyDk:'#06060a'},accent:'#c8d0ff',lightCol:'rgba(200,210,255,A)'});
RAMPS.tbat={base:'bat',ramp:['#0e1a1a','#3a6a6a','#a8e0d8']};RAMPS.coldn={base:'norm',ramp:['#101014','#3a3a44','#8a8a98']};
RAMPS['npc:echo']={base:'mia',ramp:['#020204','#0a0a12','#16161e']};
const G7=gearSet(7,24,['옛길 갈고리','열석 굳은 사슬','크론 옛 투구','소금기 외투','모래 장화','메아리 반지'],['#a8c8c0','#5a8a80','#1e3a34']);
defMob('tbat',{name:'옛길 박쥐',lv:24,hp:1500,atk:100,xp:560,coin:[160,250],vk:'tbat',bw:22,bh:14,spd:95,fly:true,drops:[['inkvial',0.08],[G7.ring,0.01],[G7.boots,0.012],[G7.hook,0.008]]});
defMob('coldn',{name:'식은 열석 녹틸',lv:25,hp:2100,atk:108,xp:620,coin:[170,260],vk:'coldn',s:1.4,spd:40,drops:[['heatst',0.5],['inkvial',0.08],[G7.coat,0.012],[G7.hat,0.012],[G7.chain,0.008]]});
defLook('ina',{hs:'bob',hair:['#2a2a3a','#1a1a26','#0e0e16'],coat:['#6a7a9a','#4a5a7a','#2a3a52'],skin:['#e8dcd4','#c8b8ac','#8e7e74']});
Object.assign(NPCNAME,{echo:'에코',aur:'아우르'});RAMPS['npc:aur']=RAMPS['npc:echo'];
addEntry('c9canal',{c:116,r:18,to:'c10tun',label:'물 아래 구멍',hidden:()=>!chDone('c9')});
chapter({id:'c10',num:'1부 「만기」 · 10장',title:'등불을 끄면',short:'10장',prev:'c9',home:'inkgol',
  party:st=>[{id:'miru',sc:0.82,glow:'255,190,140'},{id:'lena'},{id:'goram',sc:1.25,stone:true},{id:'echo',sc:0.85}],
  maps:[
    {id:'c10tun',name:'크론족의 옛길',cols:130,rows:24,theme:'kron_old',bright:0.1,ceil:2,ground:21,solids:[[30,19,40,20],[70,18,82,20]],plats:[[10,26,16],[44,62,15],[86,104,15],[56,70,10]],climbs:[[14,16,20],[50,15,20,'H'],[92,15,20],[60,10,14]],
      props:[[8,'rock'],[24,'crystal'],[48,'rock'],[66,'crystal'],[96,'rock'],[112,'crystal']],start:{c:4,r:20},
      spawns:[[20,20,'coldn'],[36,17,'tbat'],[54,14,'coldn'],[64,9,'tbat'],[78,17,'coldn'],[94,14,'tbat'],[100,20,'coldn'],[116,20,'tbat']]},
    {id:'c10sea',name:'속바다 밑바닥',cols:110,rows:20,theme:'deepsea',bright:0.02,ground:17,solids:[[30,16,34,16],[64,16,70,16]],start:{c:4,r:16},extra:{bigLamp:true}},
    {id:'c10irene',name:'이렌',cols:90,rows:22,theme:'irene',bright:0.07,safe:true,ground:19,plats:[[20,36,14],[54,70,14]],climbs:[[22,14,18,'H'],[68,14,18,'H']],props:[[12,'ruin'],[30,'ruin'],[46,'pillar'],[60,'ruin'],[80,'ruin']],start:{c:4,r:18},extra:{noLamp:true}}],
  beats:[
    {id:'start',when:{map:'c10tun'},card:true,scene:[
      ['goram','고람','열석이다. 원년보다도 오래된 크론족의 길이지. 해가 없던 시절에 우리는 열석의 온기를 따라 땅 밑을 걸어 다녔다고 했어. 돌이 이렇게 식은 걸 보니 정말 오랫동안 아무도 안 지나갔군.'],
      ['seon','세온','(작은 녹틸은 등잔불이 닿지 않는 통로 아래쪽에 서 있었다. 일행은 묵묵히 그 뒤를 따랐다. 어차피 다른 길은 없었다.)']],hint:'작은 녹틸을 따라 옛길을 내려가자'},
    {id:'name',when:{map:'c10tun',x:[60,80]},scene:[
      ['miru','미루','저는 미루예요. 살구등의 미루. 이름 없어요?'],
      ['echo','에코','이름 없어요.'],
      ['miru','미루','제 말 따라 한 거예요?'],
      ['echo','에코','제 말 따라 한 거예요.'],
      ['miru','미루','에코. 이름이 없으면 우리가 그렇게 부를게요. 괜찮아요?'],
      ['echo','에코','(한참 동안 가만히 서 있다가) …에코.']]},
    {id:'wall',when:{map:'c10tun',x:[118,128]},scene:[
      ['echo','에코','등불을 끄면.'],
      ['lena','레나','(물의 벽에 내밀었던 등잔을 화들짝 뒤로 당기며) 빌린 빛을 끌어당기고 있어. 빚은 원래 아래로 흐르니까. 그리고 이렌은 이 세상에서 가장 낮은 곳이야.'],
      ['seon','세온','제가 할게요.'],
      ['bran','브란','한가운데서 네 빛이 꺼지면 여기 있는 사람이 다 죽는다.'],
      ['seon','세온','그래도 아저씨도 갈 거잖아요. …바짝 붙어서 걸어요. 절대 멀어지지 마세요.']],
      go:{map:'c10sea',c:4,r:16},cur:'seon',hint:'세온의 빛으로 바다를 밀어내며 걷자 · 광이 다 닳으면 처음부터 · 멈추지 말고'},
    {id:'sea',when:{map:'c10sea',x:[100,109]},scene:[
      ['seon','세온','(불은 힘으로 지키는 게 아니다. 잊지 않는 마음으로 지키는 거지. 하멜이 늘 하던 말이었다. 이윽고 물의 벽 저편으로 무너진 돔이 모습을 드러냈다.)']],go:{map:'c10irene',c:4,r:18}},
    {id:'sleep',when:{map:'c10irene',x:[14,40]},scene:[
      ['seon','세온','(빛을 껐는데도 돔 안은 어둡지 않았다. 검은 산호 사이사이에서 희미한 빛 수천 개가 숨 쉬고 있었다. 미루가 가장 가까운 빛 앞에 주저앉더니 두 손으로 입을 틀어막았다. 사람이었다.)'],
      ['miru','미루','살아 있어요……. 저 사람, 살아 있어요.'],
      ['lena','레나','자고 있는 거야. 모두 다.']],hint:'돔의 서 있는 벽에 새겨진 글자 앞에서 '+KT.up},
    {id:'list',when:{map:'c10irene',at:{c:46,r:18,label:'벽의 글자'}},scene:[
      ['lena','레나','이건 이름 목록이야. 맨 위에는…… \'해를 따라온 자들\'. 이 사람들은 녹스에서 왔어. 천 년 전 해가 이쪽으로 넘어올 때 같이 온 거야.'],
      ['lena','레나','해를 빌려준 쪽 사람들이, 해를 빌려 간 쪽의 바다 밑에서 오백 년 가까이 자고 있었어. 우리는 그걸 두고 \'이렌처럼 된다\'고 했고.']],hint:'에코가 서 있는 돌더미 앞에서 '+KT.up},
    {id:'ina',when:{map:'c10irene',at:{c:76,r:18,label:'돌더미'}},scene:[
      ['seon','세온','(돌더미 아래, 검은 산호에 안긴 채 열두 살쯤 된 여자아이 하나가 잠들어 있었다. 아이에게는 그림자가 없었다. 에코가 머리맡에 서 있었다. 주인의 곁을 지키는 그림자처럼.)'],
      ['echo','에코','주인님.'],
      ['aurg','아우르','(녹틸 수천 마리가 한목소리로) 맡긴 것이… 제 발로 걸어왔구나. 너희의 말로는 빌려준 자, 내 말로는… 기다리는 자. 아우르다.'],
      ['aurg','아우르','나는 말했다. 천 년 뒤에, 빌려 간 해의 빛만 돌려다오. 덧붙일 것은 묻지 않겠다. 내 사람들이 깨어날 만큼이면 되니까. 일곱은 내 말을 들었고, 그대로 적었다.'],
      ['lena','레나','그런 문장은 없어. 정본에도, 사본에도! …누군가 지운 거야. 처음부터 빌린 것만 갚으면 됐어.'],
      ['seon','세온','그럼 저는 뭐예요?'],
      ['aurg','아우르','여덟 번째 조항에 적혀 있다. 만기일이 되면 일식궁에서 두 장부가 맞대어진다. 그때 읽어라. …누군가 오고 있다. 내 장부를 향해. 불을 들고.'],
      ['lena','레나','불씨 장부야. 언니야…….'],
      ['aurg','아우르','두 장부 가운데 하나가 불타면… 약속도 함께 타 버린다.']],finish:true}],
  finish:{xp:13000,coin:4500,items:[['inkvial',8]],sub:'먼 북쪽 하늘에서, 불씨 장부를 진 세라핀은 일식궁을 향해 한 칸 더 올랐다.',info:'에코가 동행한다'},
  post(dt){const st=chs('c10');if(M.id==='c10sea'&&S.state==='play'&&!st.done&&!st.b.sea){P.cur='seon';pressed.tag=false;const ch=C.seon;ch.L=Math.max(0,ch.L-2.4*dt);if(ch.D>0)ch.D=Math.max(0,ch.D-ch.D);
      for(const k of ['claim','sk1','sk2','sk3','sk4'])pressed[k]=false;if(ch.L<=0){S.flash=0.6;toast('빛이 꺼졌다… 물의 벽 앞으로 돌아왔다',2.6);ch.L=60;P.x=4*TS;P.y=17*TS-P.h;}}
    if(M.id==='c10sea'&&S.state==='play')C.seon.out=0;},
  things(cam){if(M.id==='c10sea'){const X=P.x+P.w/2-cam.x,Y=P.y+P.h/2-cam.y,r=26+C.seon.L*0.9;g.strokeStyle='rgba(140,210,255,0.55)';g.lineWidth=2;g.beginPath();g.arc(Math.round(X),Math.round(Y),r,0,7);g.stroke();g.lineWidth=1;
      for(let i=0;i<8;i++){const t=(S.time*0.3+i*0.13)%1;g.fillStyle='rgba(150,210,255,0.6)';g.fillRect(Math.round(X+Math.cos(i)*r*0.8),Math.round(Y+r-t*r*2),1,2);}
      const ex=P.x+P.face*90-cam.x;const E=frames('echo');g.globalAlpha=0.8;draw(g,E.idle0,ex-CGX,Y-20,P.face<0);g.globalAlpha=1;}
    if(M.id==='c10irene'){for(let i=0;i<120;i++){const c=2+h2(i,1)*86,X=c*TS-cam.x,gr=19*TS;const Y=(h2(i,3)<0.25&&c>20&&c<36?14*TS:h2(i,3)<0.45&&c>54&&c<70?14*TS:gr)-cam.y;const a=0.35+0.25*Math.sin(S.time*0.8+i);
      StoryArt.marker(X,Y,12,15,a+.2);}
      const X=76*TS-cam.x,Y=19*TS-cam.y;StoryArt.marker(X,Y,27,34);
      if(chs('c10').b.list){const E=frames('echo');draw(g,E.idle0,X+8-CGX,Y-CGY+1,true);}}},
  lights(cam){if(M.id==='c10irene'){for(let i=0;i<120;i+=3){const c=2+h2(i,1)*86;light(c*TS-cam.x,19*TS-6-cam.y,20,'rgba(190,200,255,A)');}}}
});
