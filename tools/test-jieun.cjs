/* 3탄 「지은 해」 기능 검사: 입장 조건 · 저장 · 아이템 · 가마 · 던전 · 1·2탄 저장 보호.
   쓰는 법: node tools/test-jieun.cjs  (playwright 필요, 서버 필요 없음) */
const path=require('path'),fs=require('fs');const {chromium}=require('playwright');
const URL='file://'+path.resolve(__dirname,'../jieun/index.html');let bad=0;
const ok=(n,v,x)=>{if(!v)bad++;console.log((v?'OK ':'XX ')+n+(x!==undefined?'  '+JSON.stringify(x):''));};
(async()=>{const b=await chromium.launch();const errs=[];
const open=async sun2=>{const c=await b.newContext({viewport:{width:1280,height:720}});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));if(sun2)await p.addInitScript(v=>{if(!localStorage.getItem('borrowed-sun-geonnen-1'))localStorage.setItem('borrowed-sun-geonnen-1',v);},JSON.stringify(sun2));await p.goto(URL);await p.waitForTimeout(400);return p;};
const txt=p=>p.evaluate(()=>document.querySelector('#title').innerText);
/* 입장 조건 */
{let p=await open();ok('2탄 저장이 없으면 잠김',!(await txt(p)).includes('새로 시작'));
 const wrong=await p.evaluate(()=>{try{unlockFromText(JSON.stringify({format:SUN2_FORMAT,slots:{[SUN2_SAVE]:JSON.stringify({ch:{g3c11:{done:true}}})}}));return false;}catch(e){return e.message;}});ok('덜 끝낸 2탄 파일은 거절',!!wrong,wrong);
 ok('끝낸 2탄 파일로 열림',await p.evaluate(()=>{unlockFromText(JSON.stringify({format:SUN2_FORMAT,slots:{[SUN2_SAVE]:JSON.stringify({clear:true})}}));return j3Unlocked();}));await p.context().close();
 p=await open({ch:{g3c11:{done:true}}});ok('2탄 3부 11장까지만 했으면 잠김',!(await txt(p)).includes('새로 시작'));await p.context().close();}
const p=await open({clear:true,lv:99,mark:'그대로'});ok('2탄을 끝냈으면 열림',(await txt(p)).includes('새로 시작'));
await p.click('text=새로 시작');await p.waitForTimeout(600);
const r=await p.evaluate(()=>{const o={};G.run=false;closeAll();
 localStorage.setItem('borrowed-sun-geonnen-1','x');localStorage.removeItem('borrowed-sun-geonnen-1');localStorage.setItem('borrowed-sun-maple-1','x');localStorage.clear();
 o.guard=JSON.parse(localStorage.getItem('borrowed-sun-geonnen-1')||'{}').mark==='그대로'&&!localStorage.getItem('borrowed-sun-maple-1');
 S.lv=70;S.st.str=300;S.st.dex=200;calc();S.bag.length=0;
 /* 물건 2만 개 */
 o.roll=0;const q={};for(let i=0;i<20000;i++){const it=genItem(1+i%85,['normal','magic','rare','set','unique','craft'][i%6]);q[it.q]=(q[it.q]||0)+1;const m=itemMods(it);if(!it.n||!BASE[it.b]||Object.values(m).some(v=>typeof v==='number'&&!isFinite(v)))o.roll++;if(i%50===0)itemHTML(it);}o.kinds=q;
 for(let i=0;i<UQ.length;i++)itemHTML(mkUnique(i,70));for(let s=0;s<SETS.length;s++)for(let k=0;k<SETS[s].p.length;k++)itemHTML(mkSet(s,k,70));o.uq=[UQ.length,SETS.length,RW.length];
 /* 글돌말 전부 */
 o.rw=[];RW.forEach((w,i)=>{for(const base of w[2]){const it=mkBase(base,0,70);it.q='normal';it.soc=w[1].length;it.in=[];for(const n of w[1]){const k=RN.findIndex(z=>z[0]===n);S.runes[k]=(S.runes[k]||0)+1;socketIn(it,'r'+k);}if(it.rw!==i)o.rw.push(w[0]+'/'+base);itemHTML(it);}});
 /* 입고 벗기 */
 const w=mkUnique(0,70);bagAdd(w);const before=S.bag.length;o.eq=equip(w)!==false&&Object.values(S.eq).includes(w);
 /* 가마 조리법: 재료를 가득 주고 맞는 물건을 넣어 본다 */
 for(const k in S.mat)S.mat[k]=9999;S.gold=1e9;for(let i=0;i<RN.length;i++)S.runes[i]=999;for(const c of 'abcdefghrwbgs')for(let t=0;t<3;t++)if(S.gems[c+t]!==undefined)S.gems[c+t]=99;
 o.rec=[];const sets=[['magic'],['rare'],['normal'],['unique'],['set'],['craft'],['magic','magic','magic'],['rare','rare','rare'],['normal','normal','normal'],['set','set','set'],['unique','unique','unique'],['magic','magic'],['rare','rare']];
 REC.forEach((r,i)=>{let hit=0;for(let n=0;n<30&&!hit;n++)for(const st of sets){KILN.length=0;for(const z of st)KILN.push(genItem([60,38,15][n%3],z));if(r[1](KILN)){for(const k in S.mat)S.mat[k]=9999;kilnDo(i);hit=1;for(const it of KILN)if(!it.n)o.rec.push('빈 결과 '+i);break;}}if(!hit){KILN.length=0;const g=mkBase('body',0,60);g.q='normal';g.soc=1;g.in=['r0'];for(const L of [[g],[0,1,2].map(()=>genItem(60,'rare',{b:'body'})),[0,1,2].map(()=>genItem(60,'magic',{b:Object.keys(BASE).find(b=>BASE[b].sl==='charm')}))]){KILN.length=0;KILN.push(...L);if(r[1](KILN)){kilnDo(i);hit=1;break;}}}if(!hit)o.rec.push('못 해 봄 '+i);});KILN.length=0;
 /* 가마에 올려 둔 채 저장 */
 S.bag.length=0;const kp=genItem(60,'rare');kp.mark=1;KILN.push(kp);saveNow();const sv=JSON.parse(localStorage.getItem(J3_KEY));o.kiln=JSON.stringify(sv).includes('"mark":1');kilnBack();
 o.id=S.st.str;return o;});
ok('1·2탄 저장에는 쓰지도 지우지도 못함',r.guard);ok('물건 2만 개 굴리기',!r.roll,r.kinds);ok('유일·세트·글돌말 설명',true,r.uq);ok('글돌말 모두 완성됨',!r.rw.length,r.rw);ok('유일 무기 입기',r.eq);ok('가마 조리법',!r.rec.length,r.rec);ok('가마에 올려 둔 채 저장해도 남음',r.kiln);
/* 등급·새김·주문서 */
const w=await p.evaluate(()=>{const o={grade:[],en:[],sc:[]};closeAll();KILN.length=0;S.lv=70;S.gold=1e12;const fill=()=>{for(const k in S.mat)S.mat[k]=9999;for(let i=0;i<RN.length;i++)S.runes[i]=999;for(const g of 'rbac')for(let t=0;t<3;t++)S.gems[g+t]=99;};fill();
 for(const b in BASE)if(![1,4,9].includes(BASE[b].n.length)||new Set(BASE[b].n).size!==BASE[b].n.length)o.grade.push('이름 '+b);
 /* 노멀 → 엘리트: 모든 갈래·모양·종류. 수치는 오르고 옵션·새김·주문서·소켓은 남는다 */
 for(const b in BASE)if(BASE[b].n.length===9)for(let t=0;t<3;t++)for(const q of ['normal','magic','rare']){let it=genItem(TIER_LV[t],q,{b,t});if(it.rw!=null)continue;it.en=3;it.scN=4;it.scOk=2;it.sc={life:3};const af=JSON.stringify(it.af),soc=it.soc,tag=b+t+q;
  for(let g=1;g<3;g++){const v=(it.lo||0)+(it.df||0),i=REC.findIndex(r=>r[0].endsWith('→ '+GRN[g])&&r[1]([it]));if(i<0){o.grade.push('조리법 없음 '+tag);break;}KILN.length=0;KILN.push(it);renderPanel('kiln');fill();kilnDo(i);it=KILN[0];if(it.t!==t+3*g||gradeOf(it)!==g||(it.lo||0)+(it.df||0)<=v||it.rq<TIER_LV[it.t]||JSON.stringify(it.af)!==af||it.soc!==soc||it.en!==3||it.scN!==4||q!=='rare'&&!it.n.includes(BASE[b].n[it.t]))o.grade.push(tag+g);}
  if(REC.some(r=>/→/.test(r[0])&&r[1]([it])))o.grade.push('엘리트 위 '+tag);}
 UQ.forEach((u,i)=>{const it=mkUnique(i,70),g=gradeOf(it);if(it.rq!==u[3]||BASE[u[1]].n.length===9&&TIER_LV[it.t]!==AFX_LV[u[2]])o.grade.push('고유 '+u[0]);if(g!=null&&g<2){setTier(it,it.t+3);const t=it.t;KILN.length=0;KILN.push(it);fill();kilnDo(REC.findIndex(r=>r[0]==='고유·세트 값 다시'));if(KILN[0].t!==t)o.grade.push('값 다시에서 등급 잃음 '+u[0]);}});
 /* 다시 구워도 새김·주문서 유지 */
 {const it=genItem(60,'magic',{b:'body'});it.en=7;it.scN=5;it.scOk=5;it.sc={life:9};KILN.length=0;KILN.push(it);fill();kilnDo(0);const n=KILN[0];o.keep=n!==it&&n.en===7&&n.sc.life===9;}KILN.length=0;
 /* 새김: 한도, 안전선, 하락 없음 규칙 */
 for(const [t,cap] of [[0,5],[4,10],[8,15]]){const it=genItem(64,'rare',{b:'poker',t});let lo=it.lo*enM(it),low=0,five=0,ten=0,n=0;while((it.en||0)<cap&&n++<5000){fill();enhanceTry(it);if(it.en>=5)five=1;if(it.en>=10)ten=1;if(five&&it.en<5||ten&&it.en<10)low++;}enhanceTry(it);if(it.en!==cap||low||it.lo*enM(it)<=lo)o.en.push([t,it.en,low]);}
 {let ok=0;for(let i=0;i<4000;i++){const it={b:'poker',t:8,rq:64,q:'rare',en:5,af:[],n:''};fill();enhanceTry(it);if(it.en===6)ok++;}o.rate=ok/4000;if(Math.abs(o.rate-.65)>.04)o.en.push('성공률');}
 for(const b of ['ring','amulet']){const it=genItem(60,'rare',{b}),a=itemMods(it).M.life||0;it.en=10;if((itemMods(it).M.life||0)<=a)o.en.push(b);}
 /* 주문서 */
 for(const id of SCID)for(const b of ['poker','body','ring']){const it=genItem(60,'rare',{b});giveScroll(id,20);for(let i=0;i<20;i++)scrollApply(it,id);const v=scVal(it,id)*(it.scOk||0);if(it.scN!==10||Math.abs(((it.sc||{})[scOf(id).k]||0)-v)>.02||scOf(id).p===100&&it.scOk!==10)o.sc.push(id+b);itemHTML(it);delete S.scr[id];}
 {const u=mkUnique(23,70);giveScroll('atkF_30',30);for(let i=0;i<30;i++)scrollApply(u,'atkF_30');const left=S.scr.atkF_30;if(u.scN!==20||left!==10)o.sc.push('고유 20칸');giveScroll('re',1);const f=u.scN,ok=u.scOk;giveScroll('re',40);for(let i=0;i<40;i++)scrollApply(u,'re');if(u.scN!==ok||ok<20&&S.scr.re<1)o.sc.push('되셈');}
 {const it=genItem(60,'rare',{b:'boots'}),h=S.eq.boots;it.rq=1;it.st=0;S.eq.boots=it;calc();const a=[P.lo,P.em,P.life,P.def,P.crit,P.M.skD];it.sc={atkF:5,life:50,def0:30,crit:2,skD:9};calc();const z=[P.lo,P.em,P.life,P.def,P.crit,P.M.skD];if(!z.every((v,i)=>v>a[i]))o.sc.push('능력치에 안 듦');if(h)S.eq.boots=h;else delete S.eq.boots;}
 {const m=genItem(60,'magic',{b:'ring'});m.en=2;S.bag.length=0;bagAdd(m);bagAdd(genItem(60,'magic',{b:'ring'}));sellJunk();if(S.bag.length!==1||S.bag[0].it!==m)o.sc.push('새긴 것까지 팔림');S.bag.length=0;}
 const seen=new Set();for(const id of Object.keys(WDROP))for(let i=0;i<3000;i++){lootWork(G.hero.x,G.hero.y,60,isNaN(id)?id:+id,1);for(const d of G.drops.splice(0)){dropName(d);dropCol(d);seen.add(d.scr||d.mat);}}o.drop=seen.size;{const n=S.scr.crit_60||0;takeDrop({scr:'crit_60'});if(S.scr.crit_60!==n+1)o.sc.push('줍기');}
 for(const n of ['ench','bag','kiln'])openPanel(n);openShop(Object.keys(NPC)[0],'shop');closeAll();
 /* 예전 저장(7단계) 옮기기 */
 const sv=newSave();sv.v=1;const old=(b,t)=>({id:1,b,t,il:60,q:'rare',n:'옛것',af:[],rq:AFX_LV[t],st:0,df:50});sv.eq={head:old('head',6),belt:old('belt',4),ring1:{...old('ring',3),df:0}};sv.bag=[{it:old('body',5),x:0,y:0}];sv.stash=[[{it:old('boots',3),x:0,y:0}]];sv.merc.eq={pori:{head:old('head',4)}};sv.kilnHold=[old('gloves',6)];delete sv.scr;delete sv.mat.whet;const f=fixSave(JSON.parse(JSON.stringify(sv)));const g=fixSave(JSON.parse(JSON.stringify(f)));
 o.mig=[f,g].map(s=>[s.eq.head.t,s.eq.belt.t,s.eq.ring1.t,s.bag[0].it.t,s.stash[0][0].it.t,s.merc.eq.pori.head.t,s.kilnHold[0].t,s.v,s.mat.whet,typeof s.scr].join());return o;});
ok('등급 올리기',!w.grade.length,w.grade.slice(0,8));ok('다시 구워도 새김·주문서가 남음',w.keep);ok('빛 새김 한도·안전선·확률',!w.en.length,w.en.length?w.en:w.rate);ok('주문서',!w.sc.length,w.sc.slice(0,8));ok('새김 재료·주문서 떨어짐',w.drop===25,w.drop);ok('예전 저장 장비 옮기기(두 번 열어도 같음)',w.mig[0]==='8,5,3,6,3,5,8,2,0,object'&&w.mig[0]===w.mig[1],w.mig);
/* 월드맵: 1·2탄 맵을 이은 지역 */
const mp=await p.evaluate(()=>{const o={bad:[]};for(const r of W.regions){const m=getMap(r.id);for(const l of LINKS[r.id]){const b=LINKS[l.to].find(q=>q.to===r.id);if(!b||!(l.x>1&&l.x<m.w-1))o.bad.push('길 '+r.id+'>'+l.to);}if(hopsTo('r_lusen',r.id)>20&&r.om==='in')o.bad.push('못 감 '+r.id);
  const J=JOIN[r.id];if(J){const n=J.plats.filter(q=>!m.plats.some(z=>z.x0===q.x0&&z.x1===q.x1)).length;if(n>1)o.bad.push('오를 수 없는 발판 '+r.id+' '+n);const L=SITES[r.id].slice().sort((a,b)=>a.X-b.X);for(let i=1;i<L.length;i++)if(L[i].X-L[i].hw<L[i-1].X+L[i-1].hw-.5)o.bad.push('겹침 '+L[i-1].id+'/'+L[i].id);}}
 for(const q of [...W.mainQuests,...W.sideQuests])for(const z of q.objectives)if(z.at&&REG[z.at.map]){const m=getMap(z.at.map);for(const x of z.points?z.points.map(a=>a[0]):[z.at.x])if(!(x>1&&x<m.w-1))o.bad.push('퀘스트 자리 '+q.id);}
 for(const k of ['all','in','ash']){const c=mkCanvas(1,1);drawMap(c,k,false);if(c.width<800)o.bad.push('지도 '+k);}
 /* 배치 전 저장 */
 const sv=newSave();delete sv.mapv;sv.lv=30;sv.town='t_kanon';sv.naru={t_lusen:1,t_kanon:1};sv.at={map:'r_kanon',x:250,y:26};sv.corpse={map:'r_lusen',x:350,y:20,gold:9};sv.fog={r_kanon:'1'.repeat(36),r_ribs:'1'.repeat(25)};sv.q={m101:{s:2}};const f=fixSave(JSON.parse(JSON.stringify(sv))),g=fixSave(JSON.parse(JSON.stringify(f)));
 o.mig=[f.at,f.corpse.x<RW0.r_lusen&&f.corpse.gold,f.fog.r_kanon.length===Math.ceil(RW0.r_kanon/8),f.fog.r_ribs.length,f.q.m101.s,g.corpse.x===f.corpse.x,f.mapv].join();return o;});
ok('월드맵: 길·발판·퀘스트 자리',!mp.bad.length,mp.bad.slice(0,8));ok('배치 전 저장 옮기기',mp.mig===',9,true,25,2,true,1',mp.mig);
/* 던전 전부 들어갔다 나오기 */
const d=await p.evaluate(()=>{const o=[];for(const d of W.dungeons){try{const L=d.floors&&d.floors.length||d.floors||1;for(let f=1;f<=L;f++){enterDungeon(d.id,f);for(let i=0;i<10;i++)tick(.05);if(!isFinite(G.hero.x)||!walkable(G.m,G.hero.x,G.hero.y))o.push(d.id+f);}leaveDungeon();}catch(e){o.push(d.id+' '+e.message);}}return [W.dungeons.length,o];}).catch(e=>[0,[e.message]]);ok('던전 '+d[0]+'곳 드나들기',!d[1].length,d[1]);
/* 길동무 전용 세트 */
const g=await p.evaluate(()=>{const o={bad:[]};const MS=SETS.map((s,i)=>i).filter(i=>SETS[i].merc);S.lv=70;S.par.lv=0;S.merc.eq={};S.merc.down=false;S.merc.have=Object.keys(MERC);S.bag.length=0;calc();
 const put=(c,i,n)=>{S.merc.cur=c;S.merc.eq[c]={};const s=SETS[i],w=s.p.findIndex((p,j)=>j<MSET_W&&p[1]===MERC[c].wt);for(const j of [w,MSET_W,MSET_W+1,MSET_W+2].slice(0,n)){S.bag.length=0;const it=mkSet(i,j,s.req);bagAdd(it);mercEquip(it);if(!Object.values(S.merc.eq[c]).includes(it))o.bad.push(c+' 못 낌 '+it.n);itemHTML(it);}G.merc=null;mkMerc();return G.merc;};
 for(const c in MERC)for(const i of MS){const m=put(c,i,4);if(m.sets[i]!==4)o.bad.push(c+' 네 점 아님 '+SETS[i].n);renderPanel&&(G.ui.merc=1);}
 /* 효과가 듣는가 */const [A1,A2,A3]=MS;let m=put('dura',A1,3);const atk3=m.atk;m=put('dura',A1,2);o.life=m.F&&m.M.lifeP===12;o.allP=atk3>m.atk*1.05;
 m=put('dura',A1,4);m.hp=1;usePotion(mkPotion('life',70));o.share=Math.abs(m.hp-1-m.mhp*.2)<2;m=put('dura',A1,3);m.hp=1;usePotion(mkPotion('life',70));o.share0=m.hp===1;
 const dmg=n=>{const q=put('dura',A2,n);q.hp=q.mhp;q.brace=0;q.guardHit=0;G.hero.bf={};hurtMerc(100,null);return q.mhp-q.hp;};o.mdr=Math.abs(dmg(2)/dmg(1)-.85)<.001;
 const cd=n=>{const q=put('dura',A2,n);q.cds=[9,9,9,9];const z=G.mobs;G.mobs=[];updMerc(1);G.mobs=z;return 9-q.cds[1];};o.mcdr=Math.abs(cd(3)-1/.82)<.01&&Math.abs(cd(2)-1)<.01;
 m=put('dura',A2,4);hurtMerc(1e9,null);o.hold=!m.dead&&Math.abs(m.hp-m.mhp*.4)<1;hurtMerc(1e9,null);o.hold2=m.dead;S.merc.down=false;m=put('dura',A2,3);hurtMerc(1e9,null);o.hold0=m.dead;S.merc.down=false;
 o.crit=put('dura',A3,2).F.mcrit===12;const aura=n=>{const q=put('haje',A3,n);q.x=G.hero.x;q.y=G.hero.y;G.hero.dead=false;updMerc(.01);return G.hero.bf.aura_haje.m.resAll;};G.hero.bf={};const a3=aura(3),a4=aura(4),b3=aura(3);o.aura=[a3,a4,b3];o.auraOk=Math.abs(a4/a3-1.5)<.001&&b3===a3;
 /* 새벽은 못 낌 · 새벽 세트는 길동무에게 세트 효과 없음 · 뽑기에 안 섞임 */const it=mkSet(A1,MSET_W,70);S.bag.length=0;bagAdd(it);o.dawn=equip(it)===false&&S.bag.some(e=>e.it===it);
 S.merc.eq.dura={head:mkSet(1,1,70),body:mkSet(1,2,70)};S.merc.cur='dura';o.old=!Object.keys(mercStats().sets).length;
 o.mix=0;for(let i=0;i<4000;i++){const q=genItem(70,'set');if(q.set&&SETS[q.set[0]].merc)o.mix++;}
 S.merc.have=['pori'];S.merc.cur='pori';o.pool=0;o.top=0;for(let i=0;i<2000;i++){const q=genMercSet(40),s=SETS[q.set[0]];if(!s.merc||s.req>40||q.set[1]<MSET_W&&q.b!=='poker')o.pool++;if(s.req===36)o.top++;}o.none=genMercSet(10)===null;S.merc.have=[];o.none2=genMercSet(70)===null;S.merc={cur:null,have:[],eq:{},down:false,st:1};G.merc=null;return o;});
ok('길동무 여섯 모두 세트 셋을 네 점씩 낌',!g.bad.length,g.bad);ok('한솥밥: 생기 · 피해 · 물약 나누기',g.life&&g.allP&&g.share&&g.share0);ok('뒤는 네가 봐: 받는 피해 · 재사용 · 버티기',g.mdr&&g.mcdr&&g.hold&&g.hold2&&g.hold0);ok('이번엔 같이 가: 치명 · 기운 1.5배(벗으면 돌아옴)',g.crit&&g.auraOk,g.aura);
ok('길동무 세트는 새벽이 못 끼고, 새벽 세트는 길동무에게 세트 효과 없음',g.dawn&&g.old);ok('길동무 세트 뽑기: 새벽 세트 뽑기에 안 섞이고, 만난 길동무 무기만, 레벨에 맞게',!g.mix&&!g.pool&&g.top>1200&&g.none&&g.none2,[g.mix,g.pool,g.top]);
/* 내보내기·불러오기, 망가진 저장 */
const s=await p.evaluate(()=>{const o={};const t=JSON.stringify({format:J3_FORMAT,version:1,data:S});importSave(t);o.back=JSON.parse(localStorage.getItem(J3_KEY)).lv===S.lv;try{importSave('{"format":"x"}');o.rej=false;}catch(e){o.rej=true;}const full=JSON.parse(JSON.stringify(S));o.broken=[];for(const k of Object.keys(newSave())){if(k==='v')continue;for(const v of [undefined,null]){const c=JSON.parse(JSON.stringify(full));c[k]=v;try{startGame(c);for(let i=0;i<3;i++)tick(.05);hud(.05);}catch(e){o.broken.push(k+': '+e.message);}}}return o;});
ok('불러오기',s.back);ok('다른 파일 거절',s.rej);ok('칸이 빠진 저장도 열림',!s.broken.length,s.broken.slice(0,8));
ok('페이지 오류 없음',!errs.length,errs.slice(0,5));await b.close();console.log(bad?bad+'개 실패':'모두 통과');process.exit(bad?1:0);})();
