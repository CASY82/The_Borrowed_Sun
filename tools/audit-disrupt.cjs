/* 방해 플레이: 이야기를 깨는 동안 아무 때나 새로고침·쓰러짐·사냥 세계 왕복·여러 키를 섞어도 끝까지 가는지. node tools/audit-disrupt.cjs <1|2> <씨앗> */
const fs=require('fs');let seed=+process.argv[3]||1;const rnd=()=>{seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};Math.random=rnd;
let s=fs.readFileSync(__dirname+'/audit-playthrough.cjs','utf8');
s=s.replace("god();","god();__dis(id);");
const LOG=[];globalThis.LOG=LOG;
s=s.replace("const list=J(","let __n=0;const __dis=(id)=>{if(rnd()>.33)return;const kinds=(g2?['refresh','refresh','die','win','keys','saveload','escdur']:0)||['refresh','refresh','die','hunt','win','keys','tag','wp','saveload','escdur'];const k=kinds[rnd()*kinds.length|0],b0=run('[M.id,S.state].join()');try{\n"
+"if(k==='refresh'){run('continueGame()');run('__tick(3)');}\n"
+"else if(k==='saveload'){run('save();continueGame()');run('__tick(3)');}\n"
+"else if(k==='die'){run(\"if(S.state==='play'){for(const id in C){C[id].hp=1;C[id].buf={};}for(let i=0;i<3&&S.state==='play';i++){P.inv=0;P.dashT=0;hurtPlayer(1e6,P.x,true);}if(S.state==='dead'){for(let i=0;i<160;i++)step(1/60);pressed.ok=true;step(1/60);pressed.ok=false;}}\");run('__tick(3)');}\n"
+"else if(k==='hunt'&&!g2){run(\"if(S.state==='play'&&S.modeAsked&&!S.bossActive&&!S.fadeTo){S.win=null;goMap('hub1');for(let i=0;i<60;i++)step(1/60);if(M.id==='hub1'){travelWorldPrompt();if(S.talk){chooseTalk(0);}for(let i=0;i<60;i++)step(1/60);}}\");}\n"
+"else if(k==='win'){run(\"for(const w of ['winInv','winQuest','winSkill','winMail','winMap','winStat','winEq']){pressed[w]=true;step(1/60);for(const q in pressed)pressed[q]=false;renderHUD();}S.win=null;\");}\n"
+"else if(k==='keys'){run(\"{const K=[...new Set(Object.values(KEYMAP))].filter(k=>k!=='travelWorld');for(let i=0;i<40;i++){const k=K[Math.floor(Math.random()*K.length)];press(k);step(1/60);for(const q in pressed)pressed[q]=false;if(Math.random()<.7)release(k);}for(const k in keys)keys[k]=false;S.win=null;S.keyCap=null;if(S.state==='pause')S.state='play';if(S.state==='recall'||S.state==='credits')__log='상태 '+S.state;}\");run('__tick(5)');}\n"
+"else if(k==='tag'){run(\"pressed.tag=true;step(1/60);pressed.tag=false\");}\n"
+"else if(k==='wp'){run(\"{if(S.state==='play'&&!S.fadeTo&&!S.bossActive){const L=VILLAGE_IDS.filter(v=>S.visitedVillages&&S.visitedVillages[v]&&MAPS[v]);if(L.length){goMap(L[Math.floor(Math.random()*L.length)]);}}}\");run('__tick(40)');}\n"
+"else if(k==='escdur'){run(\"S.win=null;if(S.state==='talk')skipTalk();\");}\n"
+"}catch(e){bad.push('예외 '+k+' '+id+' '+b0+' '+e.message+' '+(e.stack||'').split(String.fromCharCode(10)).slice(1,4).join('|').slice(0,200));}__n++;const st=run('S.state');if(!['play','talk','chcard','chend','dawn'].includes(st)){bad.push('상태 이상 '+st+' '+k+' '+id+' '+b0);run(\"S.state='play'\");}globalThis.__last=k+'@'+b0;run('__adv()');run(\"S.lv=Math.max(S.lv,60)\");};\nconst list=J(");
s=s.replace(/bad\.push\(id\+/g,"bad.push('['+globalThis.__last+'] '+id+").replace("console.log(id,'끝 @'+run('M.id'));","").replace("const g2=process.argv[2]==='2'","const g2=process.argv[2]==='2'");
process.chdir(require('path').resolve(__dirname,'..'));eval(s);
