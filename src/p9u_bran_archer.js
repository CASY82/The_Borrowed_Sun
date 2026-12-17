/* Bran: a light-arrow archer with a short-range bow strike, while keeping chain weapon IDs/save slots. */
function branArrow(mult,spread=0,pierce=1,mark=false){const f=P.face,c=pc();const p={skill:SkillElements.current(),kind:'lightArrow',x:c.x+f*10,y:c.y+spread,vx:f*390,vy:spread*0.5,life:0.86,mult,hit:new Set(),pierce};
 proj.push(p);vfx.push({k:'line',x:c.x+f*22,y:c.y+spread,t:0.12,T:0.12});return p;}
function branBowSkill(sid,ch,s,l,M2,f,c){
 const target=(range=250)=>live().filter(e=>{const dx=(e.x+e.w/2-c.x)*f;return dx>=-4&&dx<range&&Math.abs(e.y+e.h/2-c.y)<65;}).sort((a,b)=>Math.abs(a.x-c.x)-Math.abs(b.x-c.x));
 switch(sid){
  case 'chain':branArrow(M2(140+l*12),0,2);break;
  case 'strike':{const hb={x:f>0?P.x+P.w-4:P.x-34,y:P.y-2,w:38,h:26};P.slashT=.28;
   for(const e of live())if(overlap(hb,e)){hitMob(e,M2(190+l*16),f*180);e.branMarkUntil=S.time+4;}break;}
  case 'bind':{const ts=target(240);if(ts.length){const e=ts[0];hitMob(e,M2(100+l*10),0);stunE(e,1.2);e.branMarkUntil=S.time+5;vfx.push({k:'line',x:e.x+e.w/2,y:e.y+e.h/2,t:.3,T:.3});}else branArrow(M2(100+l*10),0,1);break;}
  case 'whirl':for(const spread of [-18,-6,6,18])branArrow(M2(70+l*8),spread,1);break;
  case 'collect':{const ts=target(260).slice(0,8);for(const [i,e] of ts.entries())later(i*.07,()=>{if(e.gone||M.id!==map)return;hitMob(e,M2(130+l*12)*(1+ch.D/100),0);e.branMarkUntil=S.time+4;vfx.push({k:'line',x:e.x+e.w/2,y:e.y+e.h/2,t:.24,T:.24});});const map=M.id;if(!ts.length)toast('사정거리 안에 적이 없다');break;}
  case 'fore':{const e=target(270)[0];if(!e){toast('조준할 적이 없다');ch.cd[sid]=1;break;}
   hitMob(e,M2(400+l*40)*(e.branMarkUntil>S.time?1.2:1),f*120);e.branMarkUntil=S.time+5;vfx.push({k:'line',x:e.x+e.w/2,y:e.y+e.h/2,t:.4,T:.4});break;}
 }
}
const BRAN_BASE_NAMES={chain:['빛 화살','광으로 만든 화살을 앞으로 쏘아 2명까지 관통 · 피해 '],strike:['활등 타격','가까운 적을 활등으로 쳐 밀치고 빛 표식을 남김 · 피해 '],bind:['속박 화살','앞쪽 적에게 속박 화살을 쏘아 기절·표식 · 피해 '],whirl:['사방 사격','전방에 빛 화살 4발을 퍼뜨림 · 발당 피해 '],collect:['연쇄 조준','전방 최대 8명에게 연속 조준 사격 · 발당 피해 '],fore:['낙일 저격','전방 표식 대상을 저격 · 표식 대상 추가 피해 · 피해 ']};
for(const [id,it] of Object.entries(ITEMS))if(it.who==='bran'&&it.slot==='weapon'&&it.icon==='chain'&&!it.bowFlavor){it.desc=(it.desc?it.desc+' · ':'')+'사슬을 활시위로 삼아 빛의 화살을 만든다.';it.bowFlavor=true;}
for(const s of SKILLS.bran){const base=BRAN_BASE_NAMES[s.id];if(base){s.name=base[0];s.sh=base[0].slice(0,2);const old=s.desc;s.desc=l=>base[1]+old(l).match(/\d+%/)?.[0];}}
for(const [id,name] of Object.entries({guard:'광막 방어',steady:'안정된 자세',intim:'눈부신 경고',iron:'강인한 궁수',collat:'여분의 빛',last:'마지막 한 발',reap:'빛 회수',ledger:'차분한 조준',interest:'축적된 광',heavy:'힘껏 당기기',credit:'광 저장량',settle:'호흡 정리'})){
 const s=SKILLS.bran.find(s=>s.id===id);if(s)s.name=name;
}
// Existing elemental awakening builds stay mechanically distinct; ranged skills now
// read as bow techniques and retain their prerequisite graph, ranks, and save IDs.
const bowPaths={aw1:['포박궁','홍염 화살','철갑 사격'],aw2:['먹물 사격','열석 화살','저울 조준'],aw3:['서리 화살','천둥 화살','연대 사격']};
for(const [stage,names] of Object.entries(bowPaths))names.forEach((name,i)=>{AW_PATHS.bran[stage][i].n=name;for(const s of SKILLS.bran.filter(s=>s.tab===stage&&s.bk==='b'+i)){s.path=name;const d=AWP[s.id];if(d&&s.active&&d.f&&['proj','chain','fan','nearest','multi','rain','screen','summon'].includes(d.f)){s.name=name+' · '+s.name;}}});
const _awCastBow=awCast;awCast=function(ch,s,d,l){if(ch.id==='bran'&&s.branch&&s.branch.startsWith('atk')&&d.f){vfx.push({k:'line',x:pc().x+P.face*90,y:pc().y,t:.23,T:.23});}return _awCastBow(ch,s,d,l);};
(()=>{const ids=['chain','strike','bind','whirl','collect','fore','guard','steady','intim','iron','collat','last','reap','ledger','interest','heavy','credit','settle'];const im=new Image(),cache={},previous=skIcon;let loaded=false;
 im.onload=()=>{loaded=im.naturalWidth>0&&im.naturalHeight>0;};im.onerror=()=>GameArt.errors.push('bran-archer-skills-v1.png');im.src='./assets/bran-archer-skills-v1.png?v=1';
 skIcon=function(s){if(s.tab&&s.tab.startsWith('aw')&&s.id.startsWith('b')&&s.active){const old=previous(s),canvas=mkC(64,64),ctx=canvas.getContext('2d');ctx.drawImage(old,0,0,64,64);ctx.strokeStyle='#fff2a8';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(37,52);ctx.lineTo(55,34);ctx.moveTo(51,34);ctx.lineTo(56,33);ctx.lineTo(55,39);ctx.stroke();return canvas;}if(!loaded||!ids.includes(s.id))return previous(s);if(cache[s.id])return cache[s.id];const cell=ids.indexOf(s.id),w=im.naturalWidth/6,h=im.naturalHeight/3,c=mkC(64,64),ctx=c.getContext('2d');ctx.drawImage(im,cell%6*w,Math.floor(cell/6)*h,w,h,0,0,64,64);return cache[s.id]=c;};
 GameArt.branArcherIcons=ids;
})();
