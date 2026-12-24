/* 1탄 4~8장을 가이던스 화살(mainTarget)만 따라가며 끝까지 통과하는지. node tools/audit-early.cjs */
const fs=require('fs');let src=fs.readFileSync('tools/test-g1-chapters.cjs','utf8');src=src.slice(0,src.indexOf("run('globalThis.G2_NOGATE=true')")).replace("load('geonnen/index.html')","load('index.html')");
const drv=fs.readFileSync('tools/audit-playthrough.cjs','utf8');const pathDef=drv.match(/run\("globalThis\.__path[^\n]*\n/)[0];
eval(src+pathDef+`
run("newGame();S.state='play';S.talk=null;globalThis.__log=[];S.tagUnlocked=S.lampLit=S.bossDone=true;for(const q of ['q1','q2','q3','q4','q5','q6','q7'])S.quests[q]={st:'done'};");
run("{const _t=toast;toast=function(m,t){__log.push(m);if(__log.length>400)__log.shift();return _t(m,t);}}");
let last='',same=0;const trail=[];
for(let i=0;i<900&&!run("chDone('c8')");i++){
 run("for(const k in C){C[k].hp=C[k].st.hpMax;C[k].L=Lmx(C[k]);C[k].D=0;C[k].down=false;}S.lv=Math.max(S.lv,30);S.H=100");
 let t=null;try{t=JSON.parse(run("JSON.stringify((()=>{const t=mainTarget();if(!t)return null;const here=t.maps.includes(M.id);const m=here?M.id:t.maps.find(x=>__path(x));const p=here&&t.pt?t.pt(M.id):null;return {maps:t.maps,label:t.label,here,m,p};})())"));}catch(e){console.log('mainTarget 오류',e.message);break;}
 const key=run('M.id')+'|'+run('S.state')+'|'+(t&&t.label);if(key!==last){trail.push(key);last=key;same=0;}else same++;
 if(same>90){console.log('멈춤',key,JSON.stringify(t),run("JSON.stringify({c4:S.c4,c5:S.c5,c6:S.c6,c7:S.c7,c8:S.c8,x:P.x/TS|0,y:P.y/TS|0,q:S.quests,t:__log.slice(-5)})").slice(0,1500));break;}
 if(!t){run('__tick(60)');continue;}
 if(!t.here){const p=t.m&&JSON.parse(run("JSON.stringify(__path('"+t.m+"'))"));if(!p||!p.length){run('__tick(60)');if(same===20)console.log('길 없음',key);continue;}
   run("(()=>{const p=M.portals.find(p=>!(p.hidden&&p.hidden())&&p.to==='"+p[0]+"');P.x=p.c*TS+8-P.w/2;P.y=(p.r+1)*TS-P.h;const it=nearThings();if(it&&it.k==='portal')useThing(it);})()");run('__tick(90)');continue;}
 if(t.p)run("P.x="+t.p.x+"-P.w/2;P.y="+t.p.y+"+12-P.h;P.vx=P.vy=0");
 run("for(const e of enemies.slice())if(!e.gone&&(!e.boss||"+same+">8)){if(e.d&&e.d.kd){e.state='loose';hitMob(e,1,40);}else harvest(e,true);}");
 run("(()=>{const it=nearThings();if(it&&it.k!=='portal'&&it.k!=='waypoint'&&it.k!=='mailbox')useThing(it);})()");
 run("keys.right="+(same%6>3)+";keys.left="+(same%12>9)+";keys.repay="+(same%2===0)+";pressed.repay="+(same%2===0)+";pressed.claim=true;keys.up=S.c5.phase==='pour';if(keys.up){P.x=22*TS;P.y=11*TS-P.h;}__tick(60)");
}
console.log(trail.join('\\n'));console.log('c8 끝:',run("chDone('c8')"));`.replace('SKN=0;',''));
