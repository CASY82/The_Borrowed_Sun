/* 화면 글자 넘침 검사: 창마다 버튼을 눌러 다니며 글자가 자기 상자·화면 밖으로 나가거나 겹치는지. 걸린 화면은 OUT 폴더에 그림으로 남긴다.
   node tools/audit-ui-text.cjs [1|2] [창,창] · SEC=창마다 초 */
const {chromium}=require('playwright');const fs=require('fs');
const g2=process.argv[2]==='2';const OUT=process.env.OUT||require('os').tmpdir()+'/ui'+(g2?2:1);fs.mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1100,height:760}});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
p.on('dialog',d=>d.dismiss());
await p.goto('file://'+require('path').resolve(__dirname,'../'+(g2?'geonnen/':'')+'index.html'));await p.waitForFunction(()=>window.__bs&&window.GameArt);await p.evaluate(()=>GameArt.ready);
if(g2)await p.evaluate(()=>localStorage.setItem('borrowed-sun-geonnen-1_legacy',JSON.stringify({v:1,unlock:{at:'2026-12-10',src:'local',sig:null}})));
await p.evaluate(()=>document.fonts&&document.fonts.ready);
await p.evaluate(g2=>{
 requestAnimationFrame=()=>0;
 const T=[],R=[];window.__T=T;let on=false,z=0;
 const ft=u.fillText.bind(u),st=u.strokeText.bind(u);
 u.fillText=function(t,x,y,m){if(on&&String(t).trim()){const w=u.measureText(t).width,sz=parseFloat((u.font.match(/([\d.]+)px/)||[])[1]||12),tr=u.getTransform(),a=u.textAlign;let x0=x-(a==='center'?w/2:a==='right'||a==='end'?w:0);const X0=tr.a*x0+tr.e,Y=tr.d*y+tr.f;T.push({t:String(t),x0:X0,x1:X0+w*tr.a,y0:Y-sz*tr.d*.8,y1:Y+sz*tr.d*.15,s:sz*tr.a,z:z++,al:u.globalAlpha});}return ft(t,x,y,...(m==null?[]:[m]));};
 const orr=rr;rr=function(x,y,w,h,r,f,s){if(on){const tr=u.getTransform();if(tr.a>0&&(f||s))R.push({x:tr.a*x+tr.e,y:tr.d*y+tr.f,w:w*tr.a,h:h*tr.d,z:z++,f:!!f&&!/,0?\.[0-3]\d*\)/.test(String(f))});}return orr(x,y,w,h,r,f,s);};
 if(!window.__world)drawWorldLabels=()=>{};window.__scan=function(tag){T.length=0;R.length=0;z=0;on=true;try{renderHUD();}catch(e){on=false;return [{k:'오류',t:e.message,tag}];}on=false;const out=[];
  for(const a of T){if(a.al<.1)continue;const m=(a.x0+a.x1)/2,cy=(a.y0+a.y1)/2;
   /* 나중에 그린 큰 상자에 가려진 글자는 건너뛴다 */
   if(R.some(q=>q.z>a.z&&q.f&&q.x<=a.x0+2&&q.x+q.w>=a.x1-2&&q.y<=a.y0+2&&q.y+q.h>=a.y1-2))continue;a.vis=1;
   if(a.x1<-2||a.x0>962||a.y1<0||a.y0>540)continue;
   if(a.x0<-1||a.x1>961||a.y1>541||a.y0<-2)out.push({k:'화면밖',t:a.t,d:Math.round(Math.max(-a.x0,a.x1-960,a.y1-540)),tag});
   let box=null;for(const q of R){if(q.z>a.z||q.h<a.s*.9)continue;const px=a.x0+3;if((px>=q.x&&px<=q.x+q.w||m>=q.x&&m<=q.x+q.w)&&cy>=q.y&&cy<=q.y+q.h&&(!box||q.z>box.z&&(q.f||q.w*q.h<box.w*box.h)))box=q;}
   if(box){const d=Math.max(box.x-a.x0,a.x1-(box.x+box.w)),dy=Math.max(box.y-a.y0-2,a.y1-(box.y+box.h)-1);if(d>1.5&&box.w>a.s*1.5)out.push({k:'상자밖',t:a.t,d:Math.round(d),box:[box.x,box.y,box.w,box.h].map(Math.round).join(),tag});if(dy>2)out.push({k:'위아래',t:a.t,d:Math.round(dy),box:[box.x,box.y,box.w,box.h].map(Math.round).join(),tag});}}
  const V=T.filter(a=>a.vis);for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){const a=V[i],c=V[j];if(a.t===c.t&&Math.abs(a.x0-c.x0)<4&&Math.abs(a.y0-c.y0)<4)continue;const ox=Math.min(a.x1,c.x1)-Math.max(a.x0,c.x0),oy=Math.min(a.y1,c.y1)-Math.max(a.y0,c.y0);if(ox>3&&oy>Math.min(a.s,c.s)*.3&&!(R.some(q=>q.f&&q.z>a.z&&q.z<c.z&&q.x<=c.x0&&q.y<=c.y0+3&&q.x+q.w>=c.x1)))out.push({k:'겹침',t:a.t+' ⟷ '+c.t,d:Math.round(ox),tag});}
  return out;};
},g2);
const res=new Map();const add=async(L,shot)=>{let nw=false;for(const o of L){const key=o.k+'|'+o.t.replace(/\d+/g,'#')+'|'+(o.box||'');if(!res.has(key)){res.set(key,o);nw=true;}}if(nw&&shot){await p.evaluate(()=>{});const f=OUT+'/'+shot.replace(/[^\w가-힣-]/g,'_').slice(0,70)+'.png';const d=await p.evaluate(()=>{const c=document.createElement('canvas');c.width=960;c.height=540;const x=c.getContext('2d');x.fillStyle='#456';x.fillRect(0,0,960,540);x.drawImage(hudC,0,0,960,540);return c.toDataURL('image/png');});fs.writeFileSync(f,Buffer.from(d.split(',')[1],'base64'));}};
const setup=()=>p.evaluate(g2=>{ if(g2){g2NewGame();for(const id of G2_CH){const s=chs(id);s.started=s.done=true;for(const b of g2ChDef(id).beats)s.b[b.id]=1;}S.lv=250;S.g2.rost=Object.keys(MATES).slice(0,9);S.g2.fvis={};for(const f of G2AT_F)S.g2.fvis[f[0]]=1;loadMap('g1c2rocks',null);}
  else{newGame();S.lv=250;S.tagUnlocked=S.lampLit=S.bossDone=true;for(const [k,v] of Object.entries({c4:{met:true},c5:{},c6:{stage:'done'},c7:{goram:true,elder:true,read:true,stairSeen:true,gordinSeen:true},c8:{door:true,night:true,owen:true}}))Object.assign(S[k],{started:true,done:true},v);for(const ch of CHAPTERS)if(!ch.g2){const s=chs(ch.id);s.started=s.done=true;for(const b of ch.beats)s.b[b.id]=1;}awSt();for(const w of ['seon','bran'])for(const n of [1,2,3])S.aw[w][n]='done';for(const v of VILLAGE_IDS){S.visitedVillages=S.visitedVillages||{};S.visitedVillages[v]=true;}loadMap('town',null);}
  S.state='play';S.talk=null;S.coins=987654321;let i=0;S.inv.equip=[];for(const id in ITEMS){const it=ITEMS[id];if(it.type==='equip'&&it.name&&it.name.length>=9&&S.inv.equip.length<48&&!/^@/.test(id))S.inv.equip.push(id);if(it.type==='use')S.inv.use[id]=99;if(it.type==='etc'&&i++<80)S.inv.etc[id]=999;}
  for(const id in C)calc(C[id]);for(const id in C){C[id].hp=C[id].st.hpMax;C[id].spFree=999;C[id].apFree=99;}
  let k=0;for(const q in QUESTS){if(k%3===0)S.quests[q]={st:'on',n:1,step:0};else if(k%3===1)S.quests[q]={st:'done',n:1,cnt:1};k++;}
 },g2);
const wins=['inv','equip','stat','skill','quest','atlas','keys','enhance','shop','waypoints','pet','mail','tower','twbook','twrec','twshop',...(g2?['g2mates','g2ready']:[])];
const only=process.argv[3]&&process.argv[3].split(',');
for(const w of wins){if(only&&!only.includes(w))continue;await setup();
 await p.evaluate(w=>{S.win=w;if(w==='inv')S.winTab='equip';if(w==='waypoints'){S.waypointFrom=S.map;}},w);
 await add(await p.evaluate(w=>__scan(w),w),w+'-0');
 /* 버튼 눌러 다니기: 창을 벗어나거나 지우는 버튼은 상태 저장본으로 되돌린다 */
 const t0=Date.now();const seen=new Set();let queue=[[]];let steps=0;
 while(queue.length&&Date.now()-t0<(+process.env.SEC||22)*1000){const pathx=queue.shift();
  const r=await p.evaluate(([w,pathx])=>{const outs=[];const sig=()=>S.hits.map(h=>[h.x,h.y,h.w,h.h].map(Math.round)).join(';')+T0();const T0=()=>__T.filter(a=>a.vis).map(a=>a.t.replace(/[\d,.]+/g,'#')).join('|');
    const base=()=>{S.win=w;S.state='play';S.talk=null;mouse.x=mouse.y=-1;for(const k of ['atlasTab','qTab','skTab','winTab','scPick','qsMenu','waypointPage'])if(k==='scPick'||k==='qsMenu')S[k]=null;__scan(w);for(const i of pathx){const h=S.hits[i];if(h&&h.fn)try{h.fn();}catch(e){outs.push({k:'오류',t:e.message,tag:w+pathx});}__scan(w);}};
    base();const n=S.hits.length;const nexts=[];const cur=T0();let shotNeeded=0;
    for(let i=0;i<Math.min(n,220);i++){base();const h=S.hits[i];if(!h||h.w>600&&h.h>300)continue;mouse.x=h.x+h.w/2;mouse.y=h.y+h.h/2;let o=__scan(w+' ['+pathx+'] 올림'+i);outs.push(...o.map(a=>({...a,mx:mouse.x,my:mouse.y,path:pathx,i})));mouse.x=mouse.y=-1;if(!h.fn||/×/.test(''))continue;try{h.fn();}catch(e){outs.push({k:'오류',t:e.message,tag:w+' 클릭'+i});}
      if(S.state!=='play'&&S.state!=='pause'&&S.state!=='talk'){S.state='play';continue;}o=__scan(w+' ['+pathx+'] 클릭'+i);outs.push(...o.map(a=>({...a,path:[...pathx,i]})));if(S.win===w&&T0()!==cur)nexts.push([i,T0()]);}
    return {outs,nexts};},[w,pathx]);
  for(const o of r.outs){const key=o.k+'|'+o.t.replace(/\d+/g,'#')+'|'+(o.box||'');if(res.has(key))continue;
    await p.evaluate(([w,o])=>{S.win=w;S.state='play';S.talk=null;S.scPick=null;S.qsMenu=null;mouse.x=mouse.y=-1;__scan(w);for(const i of o.path||[]){const h=S.hits[i];if(h&&h.fn)try{h.fn();}catch(e){}__scan(w);}if(o.mx!=null){mouse.x=o.mx;mouse.y=o.my;__scan(w);}},[w,o]);
    await add([o],w+'-'+(steps++));}
  if(pathx.length<2)for(const [i,s] of r.nexts){const k=s.slice(0,1500);if(!seen.has(k)){seen.add(k);queue.push([...pathx,i]);}}}
}
const L=[...res.values()].map(({mx,my,path,i,...o})=>o);fs.writeFileSync(OUT+'/res'+(only?'-'+only[0]:'')+'.json',JSON.stringify(L,null,0));
for(const k of ['오류','화면밖','상자밖','위아래','겹침']){const q=L.filter(o=>o.k===k);console.log('==',k,q.length);for(const o of q.sort((a,b)=>b.d-a.d).slice(0,45))console.log(' ',o.d,o.t.slice(0,110),'|',o.box||'','|',o.tag);}
console.log('pageerr',[...new Set(errs)].slice(0,8));await b.close();})();
