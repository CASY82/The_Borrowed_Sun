/* ===== 3부 11장 「첫 세계」 (세온으로 진행) ===== */
const ALT=[[12,'하람','일번'],[22,'소리','이번'],[32,'다온','삼번'],[48,'누리','사번'],[58,'가람','오번'],[68,'별이','육번'],[78,'온새','칠번']];
addEntry('p3c10end',{c:76,r:16,to:'p3c11first',label:'돌길을 따라 · 섬의 한가운데로',hidden:()=>!chDone('p3c10')});
chapter({id:'p3c11',num:'3부 「공허」 · 11장',title:'첫 세계',short:'3부 11장',prev:'p3c10',home:'p3c11first',
  party:st=>[{id:'miru',sc:0.82,glow:'255,170,120'},{id:'ina',sc:0.88},{id:'goram',sc:1.25,stone:true}],
  maps:[{id:'p3c11first',name:'처음 · 해가 멈춘 섬',cols:92,rows:20,theme:'firstisle',bright:0.6,safe:true,ground:17,props:[[4,'ruin'],[86,'ruin']],start:{c:3,r:16}}],
  beats:[
    {id:'start',when:{map:'p3c11first'},card:true,fn:()=>{P.cur='seon';},scene:[
      ['goram','고람','(뼈배의 바닥이 단단한 돌에 닿았다. 고람이 가장 먼저 뛰어내렸다. 발밑이 믿음직할 만큼 단단했다.) 다들 내려와도 돼.']],hint:'돌길에 새겨진 것 · '+KT.up},
    {id:'path',when:{map:'p3c11first',at:{c:8,r:16,label:'돌길의 무늬'}},scene:[
      ['goram','고람','미루야. 이것 좀 봐라. 너희가 쓰던 장부문이냐?'],
      ['miru','미루','아니에요. 장부문은 늘 한쪽 방향으로만 흘러요. 빌린 사람에게서 빌려준 사람에게로만. 하지만 이건…… 제자리로 돌아와요.'],
      ['goram','고람','(빈 자리를 둘러싼 돌단은 일곱이었다.) 그자들이 여기까지 왔었구나.']],hint:'빈 자리의 가장자리 · 에코가 멈춘다'},
    {id:'voice',when:{map:'p3c11first',at:{c:40,r:16,label:'빈 자리'}},scene:[
      ['echo','처음의 목소리','돌아가며 쓰자. 우리에게는 해가 있다. 너희에게는 없다. 너희가 쓰고 나면 다음 이에게 건네라. 그러면 언젠가 다시 제자리로 돌아온다.'],
      ['echo','처음의 목소리','누구도 독차지하지 않는다. 누구도 빚을 갚지 않는다. 그저 서로 건네줄 뿐이다.'],
      ['ina','이나','그래서 공허가 된 거예요. 해를 선뜻 건네주었는데 아무도 돌려주지 않아서. 자기가 먼저 잊혀 버렸으니까, 지나가는 이들의 기억을 먹어 치우는 거예요.'],
      ['ina','이나','괜찮아, 에코. 네가 들었으면 그건 사라지지 않고 남은 거야.']],hint:'일곱 개의 단 · 왼쪽 첫 단부터'},
    ...ALT.map(([c,name,num],i)=>({id:'alt'+i,when:{map:'p3c11first',at:{c,r:16,label:num+'의 단'}},fn:()=>{chs('p3c11').flags['n'+i]=1;},scene:i===0?[
      ['miru','미루','(일곱 단의 첫 단에 새겨진 글. 한쪽으로만 가는 줄, 끝이 닫히지 않은 매듭. 처음 배우는 사람의 글씨처럼 거칠다. 미루가 읽는다.) 빌리는 자: 아르타의 일곱. 빌리는 것: 해의 사슬. 돌려드릴 것: 남은 모든 빛. 담보… 이름.'],
      ['miru','미루',['(이름이 있어야 할 자리가 비어 있다. 긁힌 것도, 썼다가 지운 것도 아니다. 그 자리만 아기 볼처럼 매끄럽다.)','그래서 번호로만 불렸구나. 아이를 걸고 빌리는 법을 배운 사람들이 자기 이름까지 걸었던 거야.']],
      ['seon','세온','그럼 그 사람들 이름은…'],
      ['miru','미루','먹혔어. 여기에.'],
      ['echo','에코','(이나의 품을 빠져나와 첫 단의 빈 자리에 몸을 붙인다. 오래 기다린 뒤, 단에 이름을 걸기 직전 스스로를 마지막으로 부르는 사람의 목소리.) '+name+'.'],
      ['miru','미루','(떨리는 손으로 수첩에 쓴다.) '+num+', '+name+'. (공허가 이미 삼킨 기억은 되돌릴 수 없어도, 어딘가에 남은 마지막 소리는 들을 수 있다. 이름은 가장 늦게 먹힌다.)']]
      :i===6?[
      ['echo','에코','(에코가 일곱째 단에서 가장 오래 머문다. 가장 엷다. 천 년 동안 얼음 굴에서 불을 지킨 사람, 칠번. 이름까지 다 써 버릴 듯이 오래. 그리고 끝내 아주 엷게.) 온새.'],
      ['miru','미루','(적는다. 온새, 칠번. 수첩을 덮어 가슴에 대고 누른다.) 찾았어. 일곱 다.'],
      ['miru','미루','(그런데 단의 매끄러운 자리는 여전히 매끄럽다. 이름이 돌아오지 않는다. 첫 단으로 돌아가, 돌 아래쪽에 아주 작게 새겨진 줄을 읽는다.) "걸린 것은 걸린 대로 돌아간다. 이름은 이름으로."'],
      ['miru','미루',['(장부를 아는 사람은 그 뜻을 안다. 모르는 척하고 싶다.)','걸린 이름을 찾아오려면 이름이 하나 들어가야 해. 아직 먹히지 않은, 살아 있는 이름이.']]]
      :[['echo','에코','(다음 단의 매끈한 자리. 아주 엷은 목소리.) '+name+'.'],['miru','미루','(하나도 빠뜨리지 않고 번호와 이름을 나란히 적는다. 이번에는 잃어버린 사람을 되찾으려고.) '+num+', '+name+'.']]})),
    {id:'name',when:{map:'p3c11first',at:{c:40,r:16,label:'해 바로 아래'}},fn:()=>{chs('p3c11').flags.give=1;S.flash=0.6;},scene:[
      ['miru','미루','(일곱 단의 이름 자리는 매끄럽게 비어 있었다.) \'빌리는 자: 아르타의 일곱. 담보…… 이름.\''],
      ['echo','에코','하람. …소리. …다온. 누리. 가람. 별이. ……온새.'],
      ['miru','미루','찾았어. 일곱 분 전부 다. …그런데 여기, \'걸린 것은 걸린 대로 돌아간다. 이름은 이름으로.\''],
      ['seon','세온','이름 하나가 필요한 거죠? 내 이름을 넣으면 돼요.'],
      ['goram','고람','내 이름으로 해라. 나는 살 만큼 살았고, 할 일도 다 했다.'],
      ['seon','세온','아저씨 이름은 안 돼요. 해를 돌려놓으려면, 일곱 분의 이름 대신에 해의 이름이 들어가야 해요.'],
      ['miru','미루','절대 안 돼! 내가 아무리 불러도 넌 못 들어. 등대에서 처음 만난 날까지 다 잊어버릴 거야.'],
      ['seon','세온','그럼 미루가 다시 불러 주면 돼요. 내가 쓰고, 다시 건네면, 언젠가 제자리로 돌아와요.'],
      ['seon','세온','(둥근 빈 자리의 한가운데로 걸어 들어갔다. 작은 두 손을 가슴에 모으고, 마침내 자신의 이름을 세상에 내놓았다.)']],finish:true}],
  finish:{xp:110000,coin:30000,items:[['hp3',6],['inkvial',10]],sub:'하람. 소리. 다온. 누리. 가람. 별이. 온새. 그리고 — 세온은 자신의 이름을 내놓았다.',info:'다음: 돌아가는 장부 (마지막 장)'},
  post(dt){const st=chs('p3c11');if(!st.done&&st.b.start&&M.id==='p3c11first'&&P.cur!=='seon')P.cur='seon';},
  things(cam){if(M.id!=='p3c11first')return;const st=chs('p3c11'),gy=17*TS-cam.y;
    for(let i=0;i<10;i++){const X=(6+i*8)*TS-cam.x;g.strokeStyle='rgba(255,210,150,0.45)';g.beginPath();g.ellipse(Math.round(X),Math.round(gy+4),10,3,0,0,7);g.stroke();g.beginPath();g.moveTo(Math.round(X+10),Math.round(gy+4));g.lineTo(Math.round(X+8*TS-10),Math.round(gy+4));g.stroke();}
    const cx=40*TS-cam.x;g.strokeStyle='rgba(255,200,140,0.6)';g.beginPath();g.ellipse(Math.round(cx),Math.round(gy-2),60,8,0,0,7);g.stroke();
    ALT.forEach(([c],i)=>{const X=c*TS-cam.x;StoryArt.altar(X+2,gy,28,36);if(st.flags['n'+i]||st.done){g.fillStyle='rgba(255,220,140,0.9)';g.fillRect(Math.round(X-2),Math.round(gy-26),8,2);}});
    g.fillStyle='#ffa060';g.beginPath();g.arc(Math.round(cx),Math.round(4*TS-cam.y),16,0,7);g.fill();
    if(st.flags.give||st.done){for(let i=0;i<30;i++){const t=(S.time*0.4+i/30)%1;g.fillStyle=`rgba(255,220,140,${1-t})`;g.fillRect(Math.round(cx+Math.sin(i*2.1)*20),Math.round(gy-10-t*(gy-4*TS+cam.y-10)),2,2);}}},
  lights(cam){if(M.id==='p3c11first'){light(40*TS-cam.x,4*TS-cam.y,260,'rgba(255,180,110,A)');light(P.x+5-cam.x,P.y-cam.y,70,'rgba(255,220,140,A)');}}
});
