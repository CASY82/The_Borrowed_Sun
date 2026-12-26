// 저장된 번호와 그림 순서를 보존하기 위해 기존 목록 뒤에만 추가한다.
const dreamUniques=[],dreamRunes=[];
{
 const coastal='sword bow staff hammer poker shield pot head body gloves belt boots amulet ring'.split(' ');
 function collection(start,slots,lore,rows,dream=false){
  rows.forEach(([name,mods],i)=>{
   const b=slots[i],lv=dream?70:start+i,weapon=BASE[b].sl==='weapon',jewel=b==='ring'||b==='amulet';
   const base=weapon?{wpnP:[2*lv,Math.round(2.5*lv)]}:jewel?{life:[lv,2*lv]}:{defL:[lv,lv*2]};
   if(dream)dreamUniques.push(UQ.length);
   UQ.push([name,b,jewel?0:AFX_LV.filter(x=>x<=lv).length-1,lv,{...base,...mods},{},'',lore,dream]);
  });
 }
 collection(10,coastal,'밀물이 데려온 첫 배의 물건.',[
  ['푸른 물살',{ias:10,addCold:12}],['산호 가지',{dex:6,crit:3}],['등대의 심지',{fcr:12,fireP:10}],
  ['닻 내리는 날',{stunC:5,str:9}],['갈고리 끝',{lifeHit:3,ar:60}],['소라의 방',{block:7,resC:18}],
  ['뱃전의 불씨',{fireP:12,manaReg:15}],['먼바다 두건',{mf:16,dex:7}],['비막이',{resAll:8,life:40}],
  ['매듭손',{ias:9,ar:80}],['북쪽을 짚다',{gold:24,mf:12}],['물 묻은 발',{ms:12,resC:20}],
  ['진주 한 알',{mana:35,skDef:1}],['돌아온 파도',{manaHit:2,addCold:28}]
 ]);
 collection(24,coastal,'물 아래 잠긴 마을의 흔적.',[
  ['소금날',{crit:5,critD:22}],['떠내려온 가지',{ias:15,pierce:3}],['파도 유리',{mana:60,fcr:18}],
  ['집게발',{stunC:8,wpSkP:14}],['흰 가시',{ashP:18,ias:12}],['천년 등딱지',{dr:9,block:10}],
  ['파란 끓음',{addCold:60,cdr:6}],['고래의 이마',{life:85,skDef:1}],['비늘 겹옷',{resAll:14,fhr:20}],
  ['붉은 여울',{crit:4,lifeHit:4}],['다시마 매듭',{lifeReg:5,resA:24}],['갈매기 깃',{ms:18,dex:14}],
  ['돌풍의 눈',{skAtk:1,critD:28}],['바다의 조각',{resC:28,mf:24}]
 ]);
 collection(38,[...coastal.slice(0,6),'head','body'],'눈이 멎은 뒤에도 녹지 않았다.',[
  ['눈꽃 가름',{addCold:85,ias:17}],['고드름 비',{addCold:75,pierce:5}],['얼어붙은 등',{fcr:22,skAtk:2}],
  ['빙하의 무게',{stunC:10,critD:40}],['서릿바늘',{ias:20,crit:6}],['겨울 문',{block:14,resC:36}],
  ['첫눈의 관',{skAll:1,manaP:14}],['흰 숨결',{resAll:18,lifeP:12,ms:10}]
 ]);
 collection(46,coastal,'가마가 식을 때까지 자리를 지켰다.',[
  ['그을린 서약',{fireP:22,lifeHit:7,ias:15}],['용암 줄기',{addFire:110,crit:7,pierce:4}],['가마의 혀',{skAtk:2,fireP:25,fcr:18}],
  ['금빛 모루',{str:24,wpSkP:22,stunC:7}],['불꼬리',{ias:24,fireP:24,manaHit:4}],['닫힌 아궁이',{block:16,resF:42,dr:10}],
  ['쇳물 단지',{fireP:28,skAtk:1,manaReg:32}],['대장장이 눈썹',{skPas:2,crit:5,resF:30}],['작업 앞치마',{life:150,resAll:21,dr:14}],
  ['불집게',{ias:20,addFire:95,str:15}],['검댕 주머니',{ashP:20,lifeP:10,resA:33}],['불씨 자국',{ms:20,fireP:16,fhr:24}],
  ['한낮의 파편',{skAll:1,fireP:24,cdr:7}],['흐르는 쇠',{lifeHit:7,critD:35,resF:25}]
 ]);
 collection(60,[...coastal.slice(0,6),'head','body','gloves','boots'],'재 속에 묻힌 씨가 다시 자랐다.',[
  ['덩굴의 맹세',{lifeHit:10,ias:23,skAtk:2}],['가시덤불',{crit:8,pierce:6,wpSkP:25}],['버드나무 꿈',{ashP:32,skAll:2,fcr:24}],
  ['첫 나이테',{critD:55,stunC:10,ias:18}],['뿌리 송곳',{ashP:30,ias:25,crit:7}],['겹껍질',{block:18,resAll:23,lifeP:12}],
  ['숲의 왕관',{skAll:2,mercP:25,manaP:15}],['천 겹의 숲',{lifeP:18,resAll:26,dr:16}],['잎맥',{ias:20,fcr:20,lifeHit:7}],['움트는 길',{ms:22,mf:35,resAll:16}]
 ]);
 collection(70,['sword','bow','staff','hammer','amulet','ring','head','body'],'악몽의 바닥에서 깨어난 뒤에도 손에 남았다.',[
  ['해를 삼킨 칼',{ias:24,ashP:32,skAtk:2,lifeHit:8}],['핏빛 그믐',{crit:9,critD:45,pierce:6,ias:18}],
  ['빈 밤의 축',{skAll:2,fcr:28,cdr:10,ashP:25}],['달을 부순 손',{wpSkP:32,critD:55,stunC:12,str:22}],
  ['잠들지 않는 별',{skAll:2,manaP:20,cdr:9}],['되감긴 눈',{crit:7,mf:40,manaHit:5}],
  ['흑요석 이마',{skPas:3,resAll:22,critD:40,lifeP:12}],['밤의 허물',{skDef:2,resAll:30,lifeP:20,dr:18}]
 ],true);
 for(const row of [
  ['달',{addCold:135},{manaP:16},{resC:35}],['늪',{ashP:16},{resA:35},{dr:12}],
  ['눈',{crit:5},{mf:22},{block:12}],['식',{allP:12},{lifeP:9},{resAll:14}]
 ]){dreamRunes.push(RN.length);RN.push([row[0],70,...row.slice(1),0]);}
 function word(name,b,letters,mods){
  const seq=Array.from(letters),lv=Math.max(...seq.map(s=>RN.find(r=>r[0]===s)[1]));
  RW.push([name,seq,[b],lv,mods]);
 }
 word('두 번 긋기','sword','손흙',{wpnP:28,ias:10});
 word('바람 타기','bow','손발',{wpnP:40,ar:60});
 word('별 읽기','staff','재숨',{wpnP:32,fcr:14,mana:25});
 word('쇠 달구기','hammer','숯물',{wpnP:35,fireP:10});
 word('낚아채기','poker','손물',{wpnP:30,lifeHit:2});
 word('돌탑','shield','흙흙',{block:8,life:25});
 word('잔불','pot','숯숨',{fireP:14,fcr:8});
 word('서리꽃','head','물발',{mana:35,resC:16});
 word('따뜻한 품','body','밥숨',{life:55,lifeReg:3});
 word('눈사태','shield','물뼈흙',{block:10,defL:55});
 word('불길 걷기','sword','발불손',{wpnP:55,addFire:42});
 word('꼬리별','bow','불발뼈',{wpnP:48,critD:24});
 word('한겨울','staff','배물밤',{wpnP:60,fcr:12,manaReg:20});
 word('잿더미','hammer','재뼈재',{wpnP:60,ashP:14});
 word('파도타기','poker','배발물',{wpnP:65,ias:12});
 word('거북잠','shield','배흙밥',{dr:8,resAll:10});
 word('한솥밥','pot','불밥숯',{fireP:20,life:55});
 word('쪽빛 밤','head','밤물',{skDef:1,mana:50});
 word('생명나무','body','흙밥집',{lifeP:10,lifeReg:6,resAll:12});
 word('멈춘 시계','head','종문',{cdr:7,fcr:15});
 word('불바다','sword','불집해',{wpnP:125,fireP:27,ias:18});
 word('매의 길','bow','발씨종봄',{wpnP:98,crit:7,ias:12});
 word('푸른 벼락','staff','꿈종해',{wpnP:120,skAtk:2,cdr:9});
 word('모루의 노래','hammer','종집봄종',{wpnP:100,stunC:10,wpSkP:20});
 word('무녀의 창','poker','꿈씨재',{wpnP:110,ashP:24,ias:18});
 word('금빛 문','shield','문봄해',{resAll:20,block:14,defL:85});
 word('길잡이 등','pot','꿈집씨',{skAtk:2,ashP:22,fireP:20});
 word('깃털잠','head','꿈발',{ms:12,fcr:18,skAll:1});
 word('살아 있는 성','body','흙문집봄',{defL:105,resAll:20,dr:14});
 word('새해 첫빛','head','해봄',{lifeP:12,allP:12});
 word('일식','sword','달식해',{wpnP:145,ias:22,crit:6});
 word('밤 꿰기','bow','눈달씨식',{wpnP:142,critD:42,ias:20});
 word('자정의 꿈','staff','늪꿈달',{wpnP:150,fcr:15,skAll:2});
 word('악몽 깨기','hammer','식뼈늪종',{wpnP:140,wpSkP:22,stunC:10});
 word('검은 거울','shield','눈늪식',{defL:110,skDef:2,lifeP:12});
 word('꿈의 장막','body','달꿈눈식',{resAll:28,skAll:2,defL:105});
}

// 최고 단계 수치의 출처를 옵션 자체에 기록한다. 한 줄 재가공 시 표식도 함께 사라진다.
function peakAffix(it){
 const magic=it.q==='magic';
 if(magic?it.il<30||R()>=.16:it.q!=='rare'||it.il<54)return;
 const pool=it.af.filter(([k])=>k!=='sock'&&!k.startsWith('sk')&&k!=='unch');
 if(!pool.length)return;
 const a=R.pick(pool),tiers=AFX[a[2]].t;
 let j=tiers.length-1;
 while(j>=0&&(!tiers[j]||AFX_LV[j]>it.il))j--;
 if(j<0)return;
 const max=tiers[j][1];
 a[1]=magic?Math.ceil(max*1.35):max;
 a[3]=j;
 a[4]=magic?'초월':'으뜸';
}
