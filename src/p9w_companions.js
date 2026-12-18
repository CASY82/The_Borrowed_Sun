/* A fourth awakening tree: visible companions with their own target, lifetime and attack rhythm. */
const SUMMON_ROWS={seon:[
 {name:'등불 정령',attack:'빛 송곳',pair:'둘이 켜는 등',guard:'등불의 품',focus:'심지 조준',ult:'커진 등불',el:'sun',color:'#ffe4a0'},
 {name:'물결 정령',attack:'물결 추격',pair:'쌍둥이 물결',guard:'물의 품',focus:'차가운 물살',ult:'깊은 바다의 정령',el:'water',color:'#8cecff'},
 {name:'태양 정령',attack:'해의 추격',pair:'세 개의 해',guard:'태양의 품',focus:'한낮의 초점',ult:'첫 세계의 수호령',el:'sun',color:'#ffce6c'}],bran:[
 {name:'정찰 독수리',attack:'급강하 명령',pair:'한 쌍의 날개',guard:'엄호 비행',focus:'매의 눈',ult:'금빛 사냥매',el:'wind',color:'#ffe0a0'},
 {name:'폭풍 독수리',attack:'벼락 급강하',pair:'쌍수리',guard:'폭풍 날개',focus:'벼락 표적',ult:'뇌우의 왕수리',el:'shock',color:'#b5cfff'},
 {name:'서약 독수리',attack:'서약의 일격',pair:'세 마리의 맹세',guard:'보증의 날개',focus:'끝까지 추적',ult:'첫 보증인의 흰수리',el:'frost',color:'#ecf7ff'}]};
TABCOL.sum=['#f4e8ff','#a66cce','#48205c'];
const SUMMON_SKILLS={},SUMMON_SHEET={im:null,loaded:false},SUMMON_CACHE={},SUMMON=[];
for(const [who,rows] of Object.entries(SUMMON_ROWS))rows.forEach((d,i)=>{
 const stage='aw'+(i+1),root=who[0]+'sum'+(i+1),ids=['call','strike','pair','guard','focus','ult'].map(k=>root+'_'+k);
 const [call,strike,pair,guard,focus,ult]=ids,cell=(who==='seon'?0:3)+i;
 const desc=[l=>`${24+Math.floor(l/5)}초 동안 ${d.name} 소환 · 가까운 적 자동 공격 · 피해 ${Math.round(90+l*8)}%`,
  l=>`소환체가 표적에 돌진 · 피해 ${Math.round(300+l*22)}% · 재사용 5초`,
  l=>`소환체 ${i===2?3:2}마리까지 · 각 소환체 피해 +${l*2}%`,
  l=>`소환체가 지키는 동안 받는 피해 -${Math.min(15,3+l*0.6).toFixed(1)}% · 재사용 18초`,
  l=>`소환체 공격 피해 +${l*3}% · ${who==='bran'?'표식 대상':'원소 상태 대상'} 우선 추적`,
  l=>`강화된 ${d.ult} 소환 · ${28+Math.floor(l/4)}초 · 공격 피해 ${Math.round(170+l*14)}%`];
 const names=[d.name,d.attack,d.pair,d.guard,d.focus,d.ult],spots=[[0,1],[1,0],[1,2],[2,1],[3,1],[4,1]];
 ids.forEach((id,n)=>{const [row,col]=spots[n],active=[0,1,3,5].includes(n),pre=n===0?[]:n===1||n===2?[call]:n===3?[strike,pair]:n===4?[guard]:[focus];
  const syn=n===0?[[strike,2]]:n===1?[[call,3],[focus,2]]:n===5?[[strike,2],[focus,2]]:[];
  const s=SK({id,tab:stage,branch:'sum',row,col,ic:'orb',sh:names[n].slice(0,3),name:names[n],active,cost:active?[22,16,0,20,0,52][n]:0,cd:active?[32,5,0,18,0,38][n]:0,max:20,pre,syn,drawn:1,el:d.el,col0:EL[d.el].c,desc:desc[n]});
  SKILLS[who].push(s);SUMMON_SKILLS[id]={who,stage,cell,kind:n,el:d.el,color:d.color};});
});
(()=>{const im=SUMMON_SHEET.im=new Image();let tries=0;function load(){im.onload=()=>{SUMMON_SHEET.loaded=im.complete&&im.naturalWidth>0&&im.naturalHeight>0;};
 im.onerror=()=>{if(++tries<3){setTimeout(load,tries*1000);return;}GameArt.errors.push('summon-paths-v1.png');};
 im.src='./assets/summon-paths-v1.png?v=1'+(tries?'&retry='+tries:'');}load();})();
const _skIcon_sum=skIcon;skIcon=function(s){const data=SUMMON_SKILLS[s.id],im=SUMMON_SHEET.im;if(!data||!SUMMON_SHEET.loaded)return _skIcon_sum(s);
 if(SUMMON_CACHE[s.id])return SUMMON_CACHE[s.id];const n=data.cell*6+data.kind,w=im.naturalWidth/6,h=im.naturalHeight/6,c=mkC(64,64),ctx=c.getContext('2d');
 ctx.drawImage(im,(n%6)*w+3,Math.floor(n/6)*h+3,w-6,h-6,0,0,64,64);return SUMMON_CACHE[s.id]=c;};
GameArt.summonIcons=Object.keys(SUMMON_SKILLS);
const _drawSkillWin_sum=drawSkillWin;drawSkillWin=function(){if(S.skPage!=='aw')return _drawSkillWin_sum();
 TABS.push(['sum','소환']);try{return _drawSkillWin_sum();}finally{TABS.pop();}};
function summonSpawn(ch,data,l,strong){const row=+data.stage[2]-1,root=ch.id[0]+'sum'+(row+1),pair=rank(ch,root+'_pair');
 for(let k=SUMMON.length-1;k>=0;k--)if(SUMMON[k].who===ch.id)SUMMON.splice(k,1);
 const count=pair?(row===2?3:2):1,n=Math.min(3,count),duration=(strong?28+Math.floor(l/4):24+Math.floor(l/5));
 for(let i=0;i<n;i++)SUMMON.push({who:ch.id,stage:data.stage,row,cell:data.cell,el:data.el,color:data.color,map:M.id,
  x:P.x+P.w/2,y:P.y-28,t:duration,cd:0.3+i*0.2,index:i,strong,base:strong?170+l*14:90+l*8,level:l});
 toast(data.who==='bran'?'독수리 출격':'정령 소환',1.2);
}
const _awEffect_sum=awEffect;awEffect=function(ch,sid,l){const d=SUMMON_SKILLS[sid];if(!d)return _awEffect_sum(ch,sid,l);
 const root=ch.id[0]+'sum'+d.stage[2],companions=SUMMON.filter(c=>c.who===ch.id&&c.map===M.id),s=skDef(ch,sid);
 if(d.kind===0||d.kind===5){summonSpawn(ch,d,l,d.kind===5);return;}
 if(d.kind===1){for(const c of companions){const target=live().filter(e=>Math.hypot(e.x+e.w/2-c.x,e.y+e.h/2-c.y)<250).sort((a,b)=>Math.hypot(a.x-c.x,a.y-c.y)-Math.hypot(b.x-c.x,b.y-c.y))[0];
  if(target){const hp=target.hp;hitMob(target,skMult(ch,s,300+l*22),0,d.el);if(target.hp>=hp)continue;if(ch.id==='bran')target.branMarkUntil=S.time+5;else applyEl(target,d.el,skMult(ch,s,180),{});
   c.x=target.x+target.w/2;c.y=target.y-14;burst(c.x,c.y,d.color,9,60);}}return;}
 if(d.kind===3){if(!companions.length)return;ch.buf.summonGuard={sid,t:6,red:Math.min(15,3+l*0.6)};
  vfx.push({k:'ring',col:ch.id==='bran'?'190,210,255':'255,225,150',r0:8,r1:55,t:0.4,T:0.4});return;}
};
const _useSkill_sum=useSkill;useSkill=function(slot){const ch=A(),sid=ch.keys[slot],d=SUMMON_SKILLS[sid];
 if(d&&(d.kind===1||d.kind===3)&&!SUMMON.some(c=>c.who===ch.id&&c.map===M.id)){toast('먼저 소환체를 불러야 한다');return;}
 return _useSkill_sum(slot);};
const _hurtPlayer_sum=hurtPlayer;hurtPlayer=function(dmg,x,unavoidable,inner){const b=A().buf.summonGuard;if(b&&b.t>0)dmg*=1-b.red/100;return _hurtPlayer_sum(dmg,x,unavoidable,inner);};
const _updateTQ_sum=updateTQ;updateTQ=function(dt){_updateTQ_sum(dt);if(S.state!=='play')return;
 for(let i=SUMMON.length-1;i>=0;i--){const c=SUMMON[i];c.t-=dt;if(c.t<=0||c.map!==M.id){SUMMON.splice(i,1);continue;}
  const ch=C[c.who];if(!ch||ch.down)continue;
  const targets=live().filter(e=>Math.hypot(e.x+e.w/2-c.x,e.y+e.h/2-c.y)<260);
  if(rank(ch,c.who[0]+'sum'+c.stage[2]+'_focus'))targets.sort((a,b)=>Number(c.who==='bran'?b.branMarkUntil>S.time:b.burnT>0||b.chillT>0)-Number(c.who==='bran'?a.branMarkUntil>S.time:a.burnT>0||a.chillT>0));
  const target=targets[0],px=P.x+P.w/2+(c.index-1)*22,py=P.y-24-Math.sin(S.time*4+c.index)*6;
  const gx=target?target.x+target.w/2-(c.who==='bran'?30:22):px,gy=target?target.y-18:py;
  c.x+=(gx-c.x)*Math.min(1,dt*5);c.y+=(gy-c.y)*Math.min(1,dt*5);c.cd-=dt;
  if(!target||c.cd>0||c.who!==P.cur)continue;
  const root=c.who[0]+'sum'+c.stage[2],s=skDef(ch,root+(c.strong?'_ult':'_call'));
  const m=skMult(ch,s,c.base)*(1+(rank(ch,root+'_pair')*2+rank(ch,root+'_focus')*3)/100);
  const hp=target.hp;SkillElements.scope(SkillElements.spec(ch,s),()=>hitMob(target,m,0,c.el));c.cd=c.strong?0.7:1.1;if(target.hp>=hp)continue;if(c.who==='bran')target.branMarkUntil=S.time+4;else applyEl(target,c.el,m,{});
  vfx.push({k:'line',x:target.x+target.w/2,y:target.y+target.h/2,t:0.18,T:0.18});
 }
};
const _drawFollowers_sum=drawFollowers;drawFollowers=function(cam){_drawFollowers_sum(cam);if(!SUMMON_SHEET.loaded)return;
 const im=SUMMON_SHEET.im,w=im.naturalWidth/6,h=im.naturalHeight/6;
 g.save();g.globalCompositeOperation='screen';for(const c of SUMMON){if(c.map!==M.id)continue;const cell=c.cell*6;
  const size=c.strong?42:30;g.drawImage(im,(cell%6)*w+6,Math.floor(cell/6)*h+6,w-12,h-12,Math.round(c.x-cam.x-size/2),Math.round(c.y-cam.y-size/2),size,size);}
 g.restore();};
const _loadMap_sum=loadMap;loadMap=function(id,from){SUMMON.length=0;return _loadMap_sum(id,from);};
const _resetSkills_sum=resetSkills;resetSkills=function(){SUMMON.length=0;return _resetSkills_sum();};
const _reset_sum=reset;reset=function(){SUMMON.length=0;return _reset_sum();};
