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
 for(const k in S.mat)S.mat[k]=9999;S.gold=1e9;for(let i=0;i<RN.length;i++)S.runes[i]=99;for(const c of 'abcdefghrwbgs')for(let t=0;t<3;t++)if(S.gems[c+t]!==undefined)S.gems[c+t]=99;
 o.rec=[];const sets=[['magic'],['rare'],['normal'],['unique'],['set'],['craft'],['magic','magic','magic'],['rare','rare','rare'],['normal','normal','normal'],['set','set','set'],['unique','unique','unique'],['magic','magic'],['rare','rare']];
 REC.forEach((r,i)=>{let hit=0;for(let n=0;n<30&&!hit;n++)for(const st of sets){KILN.length=0;for(const z of st)KILN.push(genItem(60,z));if(r[1](KILN)){for(const k in S.mat)S.mat[k]=9999;kilnDo(i);hit=1;for(const it of KILN)if(!it.n)o.rec.push('빈 결과 '+i);break;}}if(!hit){KILN.length=0;const g=mkBase('body',0,60);g.q='normal';g.soc=1;g.in=['r0'];for(const L of [[g],[0,1,2].map(()=>genItem(60,'rare',{b:'body'})),[0,1,2].map(()=>genItem(60,'magic',{b:Object.keys(BASE).find(b=>BASE[b].sl==='charm')}))]){KILN.length=0;KILN.push(...L);if(r[1](KILN)){kilnDo(i);hit=1;break;}}}if(!hit)o.rec.push('못 해 봄 '+i);});KILN.length=0;
 /* 가마에 올려 둔 채 저장 */
 S.bag.length=0;const kp=genItem(60,'rare');kp.mark=1;KILN.push(kp);saveNow();const sv=JSON.parse(localStorage.getItem(J3_KEY));o.kiln=JSON.stringify(sv).includes('"mark":1');kilnBack();
 o.id=S.st.str;return o;});
ok('1·2탄 저장에는 쓰지도 지우지도 못함',r.guard);ok('물건 2만 개 굴리기',!r.roll,r.kinds);ok('유일·세트·글돌말 설명',true,r.uq);ok('글돌말 모두 완성됨',!r.rw.length,r.rw);ok('유일 무기 입기',r.eq);ok('가마 조리법',!r.rec.length,r.rec);ok('가마에 올려 둔 채 저장해도 남음',r.kiln);
/* 던전 전부 들어갔다 나오기 */
const d=await p.evaluate(()=>{const o=[];for(const d of W.dungeons){try{const L=d.floors&&d.floors.length||d.floors||1;for(let f=1;f<=L;f++){enterDungeon(d.id,f);for(let i=0;i<10;i++)tick(.05);if(!isFinite(G.hero.x)||!walkable(G.m,G.hero.x,G.hero.y))o.push(d.id+f);}leaveDungeon();}catch(e){o.push(d.id+' '+e.message);}}return [W.dungeons.length,o];}).catch(e=>[0,[e.message]]);ok('던전 '+d[0]+'곳 드나들기',!d[1].length,d[1]);
/* 내보내기·불러오기, 망가진 저장 */
const s=await p.evaluate(()=>{const o={};const t=JSON.stringify({format:J3_FORMAT,version:1,data:S});importSave(t);o.back=JSON.parse(localStorage.getItem(J3_KEY)).lv===S.lv;try{importSave('{"format":"x"}');o.rej=false;}catch(e){o.rej=true;}const full=JSON.parse(JSON.stringify(S));o.broken=[];for(const k of Object.keys(newSave())){if(k==='v')continue;for(const v of [undefined,null]){const c=JSON.parse(JSON.stringify(full));c[k]=v;try{startGame(c);for(let i=0;i<3;i++)tick(.05);hud(.05);}catch(e){o.broken.push(k+': '+e.message);}}}return o;});
ok('불러오기',s.back);ok('다른 파일 거절',s.rej);ok('칸이 빠진 저장도 열림',!s.broken.length,s.broken.slice(0,8));
ok('페이지 오류 없음',!errs.length,errs.slice(0,5));await b.close();console.log(bad?bad+'개 실패':'모두 통과');process.exit(bad?1:0);})();
