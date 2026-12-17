/* 발판 도달 검사: 맵마다 시작점·문 자리에서 걸어서(점프·2단 점프·사다리·발판 내려가기) 닿는 칸을 넓게 잡고,
   문·NPC·장 박자 자리 중 어느 입구에서도 닿지 않는 것을 찾는다. node tools/audit-reach.cjs [1|2] */
const which=process.argv[2]||'2';
const harness=require('fs').readFileSync('tools/test-world-art.cjs','utf8').split('const assert=')[0];
function audit(){
  const out=[];const JUP=4,DJUP=__DJ__,JX=__JX__;
  for(const id in MAPS){const m=MAPS[id];if(!m.grid)continue;const G=m.grid,R=m.rows,Cn=m.cols;
    const t=(c,r)=>r<0||r>=R||c<0||c>=Cn?'#':G[r][c];
    const solid=(c,r)=>t(c,r)==='#';const cl=(c,r)=>t(c,r)==='|'||t(c,r)==='H';
    const floor=(c,r)=>!solid(c,r)&&!solid(c,r-1)&&(solid(c,r+1)||t(c,r+1)==='='||(cl(c,r+1)&&!cl(c,r)));
    const stand=(c,r)=>floor(c,r)||(cl(c,r)&&!solid(c,r));
    const fall=(c,r)=>{while(r<R-1&&!floor(c,r)&&!cl(c,r)){if(solid(c,r+1))break;r++;}return stand(c,r)?r:null;};
    const seen=new Set(),q=[];const key=(c,r)=>c+','+r;
    const push=(c,r)=>{if(r==null||c<1||c>=Cn-1)return;const k=key(c,r);if(seen.has(k)||!stand(c,r))return;seen.add(k);q.push([c,r]);};
    const reachFrom=(c0,r0)=>{seen.clear();q.length=0;let r=fall(c0,r0);if(r==null)r=r0;if(!stand(c0,r)){for(let rr=r0;rr>=0&&rr>r0-3;rr--)if(stand(c0,rr)){r=rr;break;}}push(c0,r);
      while(q.length){const [c,r]=q.pop();
        for(const d of [-1,1]){const nc=c+d;if(!solid(nc,r)&&!solid(nc,r-1)){const fr=fall(nc,r);if(fr!=null)push(nc,fr);else push(nc,r);}}
        if(cl(c,r)||cl(c,r+1)){for(const d of [-1,1])if(cl(c,r+d)||(d<0&&cl(c,r)&&floor(c,r-1)))push(c,r+d);}
        if(t(c,r+1)==='='){const fr=fall(c,r+1);if(fr!=null)push(c,fr);}
        if(cl(c,r)){for(const d of [-1,1])for(let k=1;k<=2;k++){const nc=c+d*k;if(solid(nc,r))break;const fr=fall(nc,r);if(fr!=null)push(nc,fr);}}
        if(!floor(c,r))continue;
        const up=cl(c,r)?2:DJUP;
        for(let dy=1;dy<=up;dy++){if(solid(c,r-dy)||solid(c,r-dy-1))break;
          for(const d of [-1,1])for(let dx=0;dx<=JX;dx++){const nc=c+d*dx;if(solid(nc,r-dy)||solid(nc,r-dy-1))break;
            for(let ry=r-dy;ry<=r+12;ry++){if(solid(nc,ry))break;if(floor(nc,ry)||cl(nc,ry)){if(ry<=r-dy+ (dx?2:0)||true){push(nc,ry);}break;}}}}
      }
      return new Set(seen);};
    const near=(S1,c,r)=>{for(const dc of [-1,0,1])for(const dr of [-1,0,1])if(S1.has(key(c+dc,r+dr)))return true;return false;};
    const srcs=[];if(m.start)srcs.push(['start',m.start.c,m.start.r]);for(const p of m.portals||[])srcs.push(['문→'+p.to,p.c,p.r]);
    if(!srcs.length)continue;
    const sets=srcs.map(s=>[s[0],reachFrom(s[1],s[2])]);if(globalThis.__dbg)out.push(id+" sizes "+sets.map(x=>x[1].size).join("/"));
    const tg=[];for(const p of m.portals||[])tg.push(['문 '+p.to+(p.label?'('+p.label+')':''),p.c,p.r]);
    for(const n of m.npcs||[])tg.push(['NPC '+n.id,n.c,n.r]);
    const ch=m.chap&&CHAPTERS.find(x=>x.id===m.chap);
    for(const C2 of CHAPTERS)for(const b of C2.beats||[]){const w=b.when||{};if(w.map===id&&w.at&&w.at.c!=null)tg.push(['박자 '+C2.id+'.'+b.id,w.at.c,w.at.r]);}
    for(const [nm,c,r] of tg){const ok=sets.filter(([s,S1])=>near(S1,c,r)).map(x=>x[0]);
      if(ok.length<sets.length)out.push(id+' | '+nm+' @'+c+','+r+' | 못 닿는 입구: '+sets.filter(([s,S1])=>!near(S1,c,r)).map(x=>x[0]).join(', ')+(ok.length?'':'  ← 어디서도 못 닿음'));}
  }
  return out;
}
globalThis.__x=1;eval(harness.replace("'index.html'",which==='2'?"'geonnen/index.html'":"'index.html'")+`
const r=vm.runInContext('globalThis.__dbg='+(process.env.DBG?1:0)+';('+audit.toString().replace('__DJ__',process.env.DJ||7).replace('__JX__',process.env.JX||6)+')()',c);console.log(r.join('\\n'));console.log('총',r.length);`);
