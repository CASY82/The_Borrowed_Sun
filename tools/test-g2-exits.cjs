/* 2탄 「다음 목적지」 문: 장을 끝낸 맵 · 준비 중 · 이야기 완결 뒤 어디서든 보이는 문으로 다음 목적지에 갈 수 있어야 한다 (q21) */
const harness=require('fs').readFileSync('tools/test-world-art.cjs','utf8').split('const assert=')[0];
function audit(){
  globalThis.G2_NOGATE=false;g2NewGame();S.state='play';S.talk=null;S.lv=1;const out=[];let used=0;
  const tryExit=(map,tag,expect)=>{loadMap(map,null);S.map=map;S.win=null;S.g2.combatT=0;G2X_CACHE.k=null;
    const ds=visPortals().filter(p=>p.g2exit);if(!ds.length){if(!visPortals().some(p=>!expect||p.to===expect))out.push(tag+' '+map+' 문 없음');return;}
    const d=ds[0];P.x=d.c*TS+8-P.w/2;P.y=(d.r+1)*TS-P.h;const it=nearThings();if(it?.p!==d){out.push(tag+' '+map+' 문에 닿지 않음');return;}
    useThing(it);used++;if(expect&&S.map!==expect&&!(S.win==='g2ready'))out.push(tag+' '+map+' → '+S.map+' (기대 '+expect+') 문:'+d.to+' '+d.label+' win:'+S.win+' boss:'+S.bossActive);};
  for(const id of G2_CH){const ch=g2ChDef(id),st=chs(id);
    if(id!==G2_CH[0]){S.lv=1;const q=g2GateQ(id);if(q&&QUESTS[q].field!==ch.maps[0].id){tryExit(ch.maps[0].id,'준비 '+id,QUESTS[q].field);}
      S.lv=g2GateLv(id);if(q)S.quests[q]={st:'done'};}
    st.started=true;S.g2.lastCh=id;let prev=ch.maps[0].id;
    for(const b of ch.beats){prev=b.go?.map||(b.when&&b.when.map)||prev;st.b[b.id]=1;}
    st.done=true;const nx=g2NextCh(id);
    if(nx){S.lv=1;const q=g2GateQ(nx);tryExit(prev,id+' 끝(준비 전)',q?QUESTS[q].field:null);S.lv=250;if(q)S.quests[q]={st:'done'};const exp=g2ResumeMap(g2ChDef(nx)).id;tryExit(prev,id+' 끝(준비 뒤)',exp);if(q)delete S.quests[q];}
    else tryExit(prev,id+' 완결',null);}
  return [out,used];}
eval(harness.replace("'index.html'","'geonnen/index.html'")+`
const [out,used]=vm.runInContext('('+audit.toString()+')()',c);console.log(out.join('\\n'));console.log('문 사용',used,'· 문제',out.length);
require('node:assert/strict').equal(out.length,0);require('node:assert/strict').ok(used>=70);`);
