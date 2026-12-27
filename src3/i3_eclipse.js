function sunHud(B,r){
 B.className=r.st==='done'?'done':'ahead';
 B.querySelector('b').textContent=r.replay?'기억의 결투':'꺼지지 않은 해';
 B.querySelector('em').textContent='목숨 '+(3-r.falls)+'/3';
 B.querySelector('i').style.width=(r.st==='done'?100:r.stage*100/3)+'%';
 B.querySelector('u').style.left='100%';
 B.querySelector('span').textContent=r.st==='done'?'문으로 나가자':r.st==='wait'?'다음 봉인':r.replay?'재도전':(r.stage+1)+' / 3';
}
function sunPanel(p,kiln){
 const s=sunState(),icon=sun=>JArt.tag({sun});
 const src=['필드 정예 0.5%','던전 보스 3%','악몽 시간 내 5%','마지막 이야기 보스 5%'];
 const d=el('details','');d.open=!!G.ui.sunOpen;
 const title=el('summary','',icon(33)+'봉인된 제단 · 꺼지지 않은 해　'+icon(4)+s.stones+'개');
 title.style.cssText='cursor:pointer;color:#ffcf82;padding:10px 0;font-weight:bold';
 title.onclick=()=>G.ui.sunOpen=!d.open;
 d.append(title,el('table','st',SUN_MATS.map((n,i)=>'<tr><td>'+icon(i)+n+'</td><td>'+src[i]+'</td><td>× '+s.parts[i]+'</td></tr>').join('')));
 if(kiln)d.append(el('p','dim','물건 레벨 30 이상 거대 참은 25% 확률로 무작위 직업의 한 탭 +1. 최상급 열석 3개로 다시 뽑을 수 있다.'),btn('금단의 태양석 제작 · 각 1개',forgeSun,'go',s.parts.some(n=>n<1)));
 else{
  d.append(el('p','dim','가마에서 태양석을 만들어 세 봉인을 연다. 입장 시 1개 소모 · 사망 3회, 이탈 또는 새로고침 시 도전 종료.'),
   el('p','',SUN_NAMES.join(' → ')+'<br>완주 시 고유 참 1개(무작위 직업 전체 스킬 +1~3) · 전용 장비 25% · 일식의 관 1%'),
   btn(icon(34)+'태양석 1개로 도전',()=>{closeAll();fade(()=>enterSun());},'go',s.stones<1),
   btn('마지막 보스 재도전 · 무료',()=>{closeAll();fade(()=>enterSun(true));},'',!questDone('m309')));
  if(!questDone('m309'))d.append(el('p','dim','「해 짓는 날」 완료 후 재도전 가능'));
  if(s.wins)d.append(el('p','',icon(35)+'해를 돌려준 자 · '+s.wins+'회 완주'));
  if(s.crown)d.append(btn(icon(5)+'일식의 관 '+(s.wear?'벗기':'쓰기'),()=>{s.wear=!s.wear;saveNow();refreshUI();}));
  for(const it of s.prizes)d.append(btn('<img width="22" height="22" src="'+iconURL(it)+'"> '+it.n+' 받기',()=>{
   const i=s.prizes.indexOf(it);if(i<0)return;
   if(!bagAdd(it))return toast('가방에 자리가 없다');
   s.prizes.splice(i,1);if(it.uq!=null)S.uq[it.uq]=1;saveNow();refreshUI();
  }));
 }
 p.append(d);
}
function sharedPanel(p){
 const d=el('details'),list=readKey(J3_SHARED)||[];
 d.open=!!G.ui.sharing;
 const h=el('summary','','부적 공유 창고 · '+list.length+' / 20');
 h.style.cssText='cursor:pointer;color:#ffcf82;padding:8px 0';
 h.onclick=()=>G.ui.sharing=!d.open;
 d.append(h,el('p','dim','같은 브라우저의 세 캐릭터가 공유한다. 개인 저장 내보내기에는 포함되지 않는다.'));
 const line=(it,get,i)=>{
  const b=btn((get?'꺼내기':'맡기기')+' · '+esc(it.n)+(it.school?' · '+CLASS[it.school].n+' +'+it.plus:''),()=>{
   if(noSave||JSON.stringify(readKey(J3_SHARED)||[])!==JSON.stringify(list)){refreshUI();return;}
   const before=S.bag.slice(),next=list.slice();
   if(get){if(!bagAdd({...it,id:S.id++}))return toast('가방에 자리가 없다');next.splice(i,1);}
   else{if(next.length>=20||!bagDel(it))return;next.push(it);}
   if(!writeKey(J3_SHARED,next)||!saveNow()){
    S.bag=before;writeKey(J3_SHARED,list);toast('저장 공간을 확인하세요');
   }
   refreshUI();
  },'',!get&&list.length>=20);
  d.append(b,el('p','dim',it.af.map(a=>modLine(...a)).join(' · ')));
 };
 list.forEach((it,i)=>line(it,true,i));
 for(const {it} of S.bag)if(BASE[it.b]?.sl==='charm')line(it,false);
 p.append(d);
}
