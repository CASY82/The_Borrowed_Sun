/* 끝까지 해 보기: 1탄 9~36장 / 2탄 전 장을 실제 조작(가까운 것 → 사용, 보이는 문으로만 이동)으로 통과한다. RELOAD=1 이면 박자마다 저장·불러오기.
   특수 놀이(렌즈 박자·이름 부르기 등)는 봇이 못 해 「조건 안 풀림」으로 적고 넘어간다 — 그 부분은 test-g1/g2-chapters 가 본다. node tools/audit-playthrough.cjs [1|2] */
const fs=require('fs');const g2=process.argv[2]==='2';
let src=fs.readFileSync('tools/test-g1-chapters.cjs','utf8');src=src.slice(0,src.indexOf("run('globalThis.G2_NOGATE=true')"));
if(!g2)src=src.replace("load('geonnen/index.html')","load('index.html')");
eval(src+`
const J=x=>JSON.parse(run('JSON.stringify('+x+')'));const bad=[];
run(\`globalThis.__use=(test)=>{const it=nearThings();if(!it||!test(it))return it?it.k+':'+(it.id||it.p&&it.p.to||it.bt&&it.bt.id):'없음';useThing(it);return 'ok';}\`);
run("globalThis.__path=(to)=>{const seen={[M.id]:null},q=[M.id],m0=M,s0=S.map;while(q.length){const id=q.shift();if(id===to)break;M=MAPS[id];S.map=id;for(const p of M.portals){if(p.hidden&&p.hidden())continue;if(p.needBoss&&!S.bossDone)continue;if(MAPS[p.to]&&!(p.to in seen)){seen[p.to]=id;q.push(p.to);}}}M=m0;S.map=s0;if(!(to in seen))return null;const L=[];let x=to;while(x&&x!==M.id){L.unshift(x);x=seen[x];}return L;}");
run("globalThis.__clear=()=>{for(const e of enemies.slice())if(!e.gone&&!e.boss){harvest(e,true);}}");
if(g2){run('globalThis.G2_NOGATE=true;g2NewGame()');}
else run(\`newGame();S.state='play';S.talk=null;S.lv=60;S.tagUnlocked=true;S.lampLit=S.bossDone=true;for(const [k,v] of Object.entries({c4:{met:true},c5:{},c6:{stage:'done'},c7:{goram:true,elder:true,read:true,stairSeen:true,gordinSeen:true},c8:{door:true,night:true,owen:true}}))Object.assign(S[k],{started:true,done:true},v);for(const w of ['seon','bran'])if(typeof AW_TRIAL!=='undefined'){S.quests[AW_TRIAL[w][1]]={st:'done'};}awSt();S.aw.seon[1]=S.aw.bran[1]='done';loadMap('inkgol',null)\`);
run('__adv()');
const god=()=>run("for(const k in C){C[k].hp=C[k].st.hpMax;C[k].L=Lmx(C[k]);}S.lv=Math.max(S.lv,60)");
const list=J(g2?'G2_CH':"CHAPTERS.filter(c=>!c.g2).map(c=>c.id)");
for(const id of list){let guard=0,last='',same=0;
  while(!run("chDone('"+id+"')")){
    if(guard++>400){bad.push(id+' 멈춤 '+last);break;}
    god();
    const nb=J("(()=>{const ch=CHAPTERS.find(c=>c.id==='"+id+"');const st=chs(ch.id);if(st.running||st.bossOn)return {wait:st.running,boss:st.bossOn};const b=ch.beats.find(b=>!st.b[b.id]);return b?{id:b.id,w:b.when||{},boss:!!b.boss}:{none:1}})()");
    if(nb.none||nb.wait||nb.bossOn||(!nb.id)){run("for(const e of enemies.slice())if(!e.gone&&e.gb){e.hp=0;e.mak=0;harvest(e,true);}__tick(30)");if(run('typeof g5Arena')==='function'&&g2)run("for(const e of enemies)if(e.gb){e.mak=0}");continue;}
    same=nb.id===last.split(' ')[0]?same+1:0;last=nb.id+' '+JSON.stringify(nb.w);const w=nb.w;if(process.env.RELOAD&&same===0){const m0=run('M.id'),l0=run('S.lv');run("save();S.state='title';continueGame();");run('__adv();__tick(2)');if(run('M.id')!==m0)bad.push('다시 불러오기 '+id+'.'+nb.id+' '+m0+' → '+run('M.id'));if(run('S.lv')!==l0)bad.push('레벨 바뀜 '+nb.id);if(run('S.state')!=='play')bad.push('상태 '+run('S.state')+' '+nb.id);}
    if(w.map&&run('M.id')!==w.map){const p=J("__path('"+w.map+"')");if(!p){bad.push(id+'.'+nb.id+' '+run('M.id')+' → '+w.map+' 길 없음');run("loadMap('"+w.map+"',null)");continue;}
      for(const to of p){run("__clear();__tick(3)");if(run('M.id')===to)continue;const r=run("(()=>{const p=M.portals.find(p=>!(p.hidden&&p.hidden())&&p.to==='"+to+"');if(!p)return 'none';P.x=p.c*TS+8-P.w/2;P.y=(p.r+1)*TS-P.h;P.vx=P.vy=0;return __use(it=>it.k==='portal'&&it.p===p);})()");
        if(r!=='ok'){bad.push(id+'.'+nb.id+' 문 '+run('M.id')+'→'+to+' 대신 '+r);run("loadMap('"+to+"',null)");}run('__tick(90)');if(run('M.id')!==to&&!run("chDone('"+id+"')"))break;}
      run('__tick(10)');continue;}
    if(same>25){bad.push(id+'.'+nb.id+' 조건 안 풀림 '+JSON.stringify(w)+' at '+run('M.id')+' '+J("[P.x/TS|0,P.y/TS|0,S.state]")+' cond='+run("(()=>{const b=CHAPTERS.find(c=>c.id==='"+id+"').byId['"+nb.id+"'];return b.when&&b.when.cond?String(b.when.cond).slice(0,160):''})()"));run("chs('"+id+"').b['"+nb.id+"']=1;applyBeat(CHAPTERS.find(c=>c.id==='"+id+"'),CHAPTERS.find(c=>c.id==='"+id+"').byId['"+nb.id+"'])");run('__tick(10)');continue;}
    if(w.at||w.talk){const r=run(w.at?"(()=>{P.x="+w.at.c+"*TS+8-P.w/2;P.y=("+w.at.r+"+1)*TS-P.h;return __use(it=>it.k==='beat'&&it.bt.id==='"+nb.id+"');})()":"(()=>{const n=visNPCs().find(n=>n.id==='"+w.talk+"');if(!n)return 'NPC 없음';P.x=n.c*TS+8-P.w/2;P.y=(n.r+1)*TS-P.h;return __use(it=>it.k==='npc'&&it.id===n.id);})()");
      if(r!=='ok'&&same===3)bad.push(id+'.'+nb.id+' 상호작용 대신 '+r);run('__tick(5)');if(same>2)run("__clear();__tick(60)");continue;}
    if(w.x)run("P.x="+((w.x[0]+Math.min(w.x[1],run('M.cols')-3))/2)+"*TS;{let r=2;const c=P.x/TS|0;const rs=[];for(let y=2;y<M.rows;y++)if('#='.includes(M.grid[y][c])&&M.grid[y-1][c]!=='#')rs.push(y);const y=rs[(rs.length-1+"+same+")%rs.length];if(y)P.y=y*TS-P.h;P.vx=P.vy=0;}");
    if(w.y!=null)run("(()=>{for(let r=2;r<="+w.y+";r++)for(let c=2;c<M.cols-2;c++)if(M.grid[r][c]!=='#'&&(M.grid[r+1]||[])[c]!=='.'){P.x=c*TS+3;P.y=(r+1)*TS-P.h;return;}})()");
    if(same>4)run('__clear()');
    if(g2)run("__tick("+(same>6?600:40)+",()=>{__bot('all');for(const e of enemies)if(!e.gone&&e.mak>0&&"+same+">3)e.mak=0;})");else run('__tick('+(same>6?300:30)+')');}
  console.log(id,'끝 @'+run('M.id'));}
console.log(bad.join('\\n'));console.log('문제',bad.length);`);
