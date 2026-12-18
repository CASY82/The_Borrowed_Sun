/* ===== 연계기(…파동·…파문)를 지속형으로 =====
   이름이 파동·파문(진동파·돌풍의 눈 포함)인 연계기. 폭발·별무리는 원래대로 한 번에 터진다.
   한 번 켜면 일정 시간 동안 브란·세온 둘레에 0.5초마다 원소 파동이 퍼진다. 스킬 레벨이 오를수록 오래 지속된다.
   지속: 4초 + 레벨당 0.3초 (20레벨 10초) · 재사용 12초 · 파동 한 번은 원래 일격의 25% */
const PULSE_DUR=l=>4+l*0.3;
for(const who of ['seon','bran'])for(const s of SKILLS[who]){const d=AWP[s.id];if(!d||d.slot!=='combo'||!/파동|파문|진동파|돌풍의 눈/.test(s.name))continue;
  const base=d.m,lv=d.ml,stage=+s.tab[2];d.f='pulse';d.tick=0.5;s.cd=12;s.cdL=+(12*0.012).toFixed(3);
  s.desc=l=>PULSE_DUR(l).toFixed(1).replace('.0','')+'초 동안 둘레에 0.5초마다 '+EL[d.el||s.el].n+' 파동 · 한 번에 '+pc2(Math.round((base+l*lv)*0.25))+' · 레벨이 오를수록 오래 간다';}
const _awCast_pulse=awCast;awCast=function(ch,s,d,l){if(d.f!=='pulse')return _awCast_pulse(ch,s,d,l);
  const dur=PULSE_DUR(l),key='pulse_'+s.id,el=d.el||s.el,rgb=awRgb(el),col=EL[el].c[1],r=d.r||110;
  ch.buf[key]={sid:s.id,t:dur};const n=Math.floor(dur/d.tick);
  const wave=()=>{if(!ch.buf[key]||A()!==ch)return;const c=pc(),m=skMult(ch,s,(d.m+d.ml*l)*0.25);vfx.push({k:'ring',col:rgb,r0:10,r1:r,t:0.35,T:0.35});burst(c.x,c.y,col,6,r*0.6);
    for(const e of live())if(Math.hypot(e.x+e.w/2-c.x,e.y+e.h/2-c.y)<r){const hp=e.hp;hitMob(e,m,0,el);if(e.hp<hp)applyEl(e,el,m,{});}};
  wave();for(let i=1;i<=n;i++)later(i*d.tick,wave);
  toast(s.name+' · '+dur.toFixed(1).replace('.0','')+'초',1.2);};
/* 화면: 지속 중에는 캐릭터 발밑에 원소 고리가 남는다 */
const _drawVFX_pulse=drawVFX;drawVFX=function(cam){_drawVFX_pulse(cam);const ch=A();if(!ch||!ch.buf)return;for(const k in ch.buf){if(!/^pulse_/.test(k)||!(ch.buf[k].t>0))continue;const d=AWP[k.slice(6)];if(!d)continue;
  const c=pc(),r=(d.r||110)*0.9,ph=(S.time*1.6)%1;g.save();g.strokeStyle='rgba('+awRgb(d.el||'fire')+','+(0.5*(1-ph))+')';g.lineWidth=2;g.beginPath();g.ellipse(c.x-cam.x,c.y-cam.y+8,r*ph,r*ph*0.35,0,0,7);g.stroke();
  g.strokeStyle='rgba('+awRgb(d.el||'fire')+',0.35)';g.beginPath();g.ellipse(c.x-cam.x,c.y-cam.y+8,r*0.9,r*0.3,0,0,7);g.stroke();g.restore();break;}};
