/* ===== 외전: 옆모습으로 그린 스킬 연출을 비스듬히 내려다본 땅에 맞춘다 =====
   h1 · h1b 의 그림은 그대로 쓰고, 땅에 깔리는 것과 쪽을 타는 것만 여기서 바꾼다.
   땅 위의 원은 화면에서 가로 r×22.6, 세로 r×11.3 인 타원이고, 땅 위의 각 a 는 그 타원의 a+π/4 자리다. */
function groundY(x,y){return Math.round(SY(x,y)+OYo);}
const Q4=Math.PI/4,ringAt=(X,Y,r,a)=>[X+Math.cos(a)*r,Y+Math.sin(a)*r*.5];
/* 원 안의 자리들을 먼 것부터(위에서 아래로) */
const bedAt=(X,Y,r,n,sd)=>{const L=[];for(let i=0;i<n;i++){const a=i*2.4+(sd||0),d=Math.sqrt((i+.5)/n)*r;L.push([...ringAt(X,Y,d,a),d/r,i]);}return L.sort((a,b)=>a[1]-b[1]);};
/* 땅 위의 줄을 따라가며 */
const alongPx=(o,a,len,st,cb)=>{const n=Math.max(1,Math.ceil(len/st)),L=[];for(let i=0;i<=n;i++){const d=i*st;if(d>len)break;const x=o.x+Math.cos(a)*d,y=o.y+Math.sin(a)*d;L.push([SX(x,y)+OXo,SY(x,y)+OYo,d/len,i]);}L.sort((a,b)=>a[1]-b[1]);for(const p of L)cb(...p);};
function pSweepE(x,y,r,a0,a1,th,p){const n=Math.max(6,Math.ceil(Math.abs(a1-a0)*r*1.2));for(let i=0;i<=n;i++){const k=i/n,a=a0+(a1-a0)*k,w=th*Math.sin(Math.min(1,k*1.15)*Math.PI*.62)*(k>.94?(1-k)/.06:1),cs=Math.cos(a),sn=Math.sin(a)*.55;for(let d=0;d<w;d+=.7){const q=d/w,c=p[q<.18?4:q<.45?3:q<.78?2:1];PIX.px(x+cs*(r-d),y+sn*(r-d),c);}}}
const flat=(sy,X,Y,cb)=>{PIX.turn(X,Y,0,sy);cb();PIX.turn();};
const BURST0=PFX.burst;
Object.assign(PFX,{
 slash(f,u,X,Y){const p=palOf(0,f.c),R0=f.r*U,sg=f.flip||1,mid=f.a+Q4+(f.tilt||0)*.6,q=1-Math.pow(1-Math.min(1,u*1.7),2),span=f.thin?1.05:1.35,hd=mid+sg*(-span+2*span*q),tl=mid+sg*(-span+2*span*Math.max(0,q-.75-.2*(1-u)));PIX.keep(u<.55?1:1-(u-.55)/.45);pSweepE(X,Y,R0,tl,hd,f.thin?6:R0*.3,p);if(!f.thin)pSweepE(X,Y,R0*.72,tl+sg*.25,hd-sg*.12,R0*.1,PIX.ramp(f.c2||'#ffffff'));if(u<.6)PIX.sprite(PIX.SP.spark,X+Math.cos(hd)*R0,Y+Math.sin(hd)*R0*.55,p);
   if(f.c2==='#ffe09a')for(let i=0;i<7;i++){const a=LERP(tl,hd,hash2(i,3,9));PIX.flame(X+Math.cos(a)*R0*.95,Y+Math.sin(a)*R0*.52+3,(4+hash2(i,4,9)*8)*(1-u),FR10()+i,PIX.PAL.fire);}},
 burst(f,u,X,Y){if(f.r<1.4)return BURST0(f,u,X,Y);flat(.62,X,Y,()=>BURST0(f,u,X,Y));},
 spotmark(f,u,X,Y){const p=palOf(0,f.c),r=f.r*U,w=Math.min(1,u*6)*r;PIX.keep(u>.85?(1-u)/.15:1);for(let i=0;i<40;i++){if(!(i%2))continue;const [x,y]=ringAt(X,Y,w,i/40*TAU+G.t*.8);PIX.rect(x-1,y,3,1,p[i%4>1?3:2]);}for(let k=0;k<4;k++){const [x,y]=ringAt(X,Y,w,k*Math.PI/2);PIX.line(x,y-1,x,y-6,1,p[3]);}},
 nova(f,u,X,Y){const q=1-Math.pow(1-u,1.9),R0=f.r*U*q,s=fseed(f),mid=(f.a||0)+Q4,half=f.front?1.3:Math.PI,n=f.front?12:26;
   const at=(d,m,cb)=>{const L=[];for(let i=0;i<m;i++){const a=mid-half+(i+.5)/m*half*2;L.push([...ringAt(X,Y,R0*d,a),i,a]);}L.sort((a,b)=>a[1]-b[1]);for(const o of L)cb(...o);};
   if(f.kind==='fire'){at(.55,n>>1,(x,y,i)=>PIX.flame(x,y,20*(1-u),FR10()*1.4+i,PIX.PAL.fire));at(1,n,(x,y,i)=>PIX.flame(x,y,(34+8*hash2(i,s,3))*(1-u),FR10()*1.4+i*2,PIX.PAL.fire));if(u<.3)PIX.ball(X,Y-12,22*(1-u*2),PIX.PAL.fire);}
   else if(f.kind==='ice'){PIX.keep(u<.6?1:2.5-u*2.5);for(const d of [.45,.75,1])at(d,Math.round(n*d),(x,y,i,a)=>PIX.spike(x,y+1,(10+20*d*hash2(i,s,3))*(u<.25?u*4:1),3+d*2,Math.cos(a)*.35,PIX.PAL.frost));at(1.05,10,(x,y,i)=>PIX.sprite(i%2?PIX.SP.flakeS:PIX.SP.sparkS,x,y-18-u*16,PIX.PAL.frost));}
   else if(f.kind==='ash'){PIX.keep(1-u*.75);PIX.ell(X,Y,R0,R0*.5,PIX.PAL.ash[3],3);PIX.ell(X,Y,R0*.8,R0*.4,PIX.PAL.hot[2],1.4);at(.95,n,(x,y,i)=>PIX.puff(x,y-4-hash2(i,s,2)*7,11*(1-u*.5),PIX.PAL.ash));}
   else{PIX.keep(1-u*.7);for(let i=0;i<3;i++){const r=R0*(.55+i*.22);pSweepE(X,Y-8,r,mid-half*.8,mid+half*.8,7-i,i%2?PIX.PAL.wind:PIX.PAL.steel);}at(.8,n,(x,y,i)=>PIX.puff(x,y,5*(1-u),PIX.PAL.earth));if(u<.3&&f.front){const [x,y]=ringAt(X,Y-13,22,mid);pStar(x,y,16,PIX.PAL.sun,.3);}}},
 crackline(f,u){const k0=Math.min(1,u*3);alongPx(f,f.a,f.len*k0,.45,(x,y,d,i)=>{const k=CL(u*3-d,0,1),fade=u>.6?(1-u)/.4:1;PIX.rect(x-3,y-(8+hash2(i,1,2)*13)*fade*k,6,(9+hash2(i,1,2)*13)*fade,PIX.PAL.earth[2+i%2]);if(u<.55)PIX.flame(x,y+2,(14+hash2(i,2,2)*18)*k*fade,FR10()+i,PIX.PAL.fire);});},
 crash(f,u,X,Y){const s=fseed(f),R0=f.r*U,q=1-Math.pow(1-u,2.2),wall=(p,h)=>{const L=[];for(let i=0;i<30;i++)L.push(ringAt(X,Y,R0*q*(i%2?1:.86),i/30*TAU));L.sort((a,b)=>a[1]-b[1]);for(const [x,y] of L)PIX.puff(x,y-h*(1-u)*.4,h*(1-u)*.3+2,p);};
   if(f.kind==='nail'){PIX.keep(u<.7?1:(1-u)/.3);pNail(X,Y+8,52,PIX.PAL.steel);PIX.keep(1);PFX.crackle({r:f.r,c:'#dfe8f0',x:f.x,y:f.y,sd0:s},u,X,Y);return;}
   if(f.kind==='maul'){wall(PIX.PAL.fire,20+R0*.1);if(u<.5)pMaul(X-26,Y-12,-2.4+Math.min(1,u*4)*2.3,1.25,0,1);PFX.crackle({r:f.r*.5,c:'#ffb050',x:f.x,y:f.y,sd0:s},u,X,Y);PIX.keep(1-u);PIX.ell(X,Y,R0*q,R0*q*.5,PIX.PAL.fire[3],3);return;}
   if(f.kind==='sun'){if(u<.35)PIX.disc(X,Y-22,R0*.45*(1-u*1.6),PIX.PAL.fire[4]);PFX.burst({r:f.r*.95,ty:'fire',sd0:s},u,X,Y-12);wall(PIX.PAL.fire,34);PIX.keep(1-u);flat(.5,X,Y,()=>{for(let i=0;i<20;i++)PIX.ray(X,Y,i/20*TAU,R0*q*.6,R0*q*1.1,5,PIX.PAL.sun[3]);});return;}
   wall(PIX.PAL.earth,30);PIX.keep(u<.6?1:(1-u)/.4);pAnvil(X,Y+4,2.6,PIX.PAL.steel);PIX.keep(1);if(u<.4)pStar(X,Y-10,70*(1-u*2),PIX.PAL.sun,.2);chips(X,Y-8,26,u,R0*.9,PIX.PAL.earth,s,1.5);PFX.crackle({r:f.r*.7,c:'#fff0c8',x:f.x,y:f.y,sd0:s},u,X,Y);},
 bigbeam:(base=>(f,u,X,Y)=>{const dx=SX(Math.cos(f.a),Math.sin(f.a)),dy=SY(Math.cos(f.a),Math.sin(f.a));base({a:Math.atan2(dy,dx),len:f.len*hyp(dx,dy)/U,w:f.w*.75,c:f.c,kind:f.kind},u,X,Y);})(PFX.bigbeam),
 chain(f,u,X,Y){const k=(u<.35?u/.35:1-(u-.35)/.65)*f.len,x2=X+SX(Math.cos(f.a)*k,Math.sin(f.a)*k),y2=Y+SY(Math.cos(f.a)*k,Math.sin(f.a)*k),a=scrA(f.a);PIX.chain(X,Y,x2,y2,PIX.PAL.hot,6,i=>i%3===0,PIX.PAL.fire);PIX.ray(x2,y2,a,0,10,8,PIX.PAL.fire[3]);for(const s of [-1,1])PIX.ray(x2,y2,a+Math.PI+s*.7,0,9,3,PIX.PAL.fire[2]);},
 shoutwave(f,u,X,Y){const p=palOf(0,f.c),R0=f.r*U;for(let k=0;k<3;k++){const q=u*1.35-k*.17;if(q<=0||q>1)continue;PIX.keep(1-q);for(let i=0;i<56;i++){if(i%7>4)continue;const [x,y]=ringAt(X,Y-6,R0*q,i/56*TAU);PIX.disc(x,y,2.4,p[k?2:3]);}}},
 ring(f,u,X,Y){const p=PIX.ramp(f.c),r=f.r*U*(.3+ease(u)*.7);PIX.keep(1-u*.7);PIX.ell(X,Y,r,r*.5,p[3],2);PIX.ell(X,Y,r*.9,r*.45,p[2],1);},
 boom(f,u,X,Y){const v=parseInt(f.c.slice(1),16),r=v>>16,b=v&255;PFX.burst(Object.assign(f,{ty:r>b+60?'fire':r<b-20?'cold':'ash'}),u,X,Y-6);},
 flame(f,u,X,Y){const L=[];for(let i=0;i<22;i++){const a=f.a+(hash2(i,1,f.x*9|0)-.5)*1.7*f.w,r=f.r*CL(.12+(.35+.65*hash2(i,2,3))*(.35+u*.65),0,1);L.push([X+SX(Math.cos(a)*r,Math.sin(a)*r),Y-10+SY(Math.cos(a)*r,Math.sin(a)*r),r/f.r,i]);}L.sort((a,b)=>a[1]-b[1]);PIX.keep(1-u*.6);for(const [x,y,d,i] of L){const z=2.5+d*f.r*1.1;PIX.disc(x,y,z,L5.fire[d<.35?4:d<.6?3:d<.85?2:1]);if(i%3===0)PIX.flame(x,y+2,z*3,FR10()+i,L5.fire);}},
 dashfire(f,u,X,Y){const p=f.c?PIX.ramp(f.c):PIX.PAL.fire;for(let i=0;i<3;i++)PIX.flame(X+(i-1)*8,Y+(i%2)*3,(27-i*4)*(1-u),FR10()*1.6+i+f.x,p);}
});
/* 쪽을 타는 고유 연출은 겨눈 쪽으로 돌린다. 1 = 가슴 높이를 가운데로, 2 = 발밑을 가운데로(땅을 달리는 것) */
const SIGTURN={hammer_swing:1,w_double:1,w_gale:1,w_flurry:1,w_brand:1,w_rush:1,w_quake:2,w_crack:0,a_shot:1,a_multi:1,a_rapid:1,a_bounce:1,a_fan:1,a_aim:1,a_pierce:1,a_iron:1,a_breath:1,a_fire:1,a_frost:1,a_cluster:0,a_roll:2,a_net:1,a_kick:1,ember_flick:1,bellows:1,ash_handful:1,coal_furrow:2,m_ice:1,m_lance:1,m_bell:1,m_orb:1,m_spikes:2,a_trap:2};
function sigFx(id,dir,an){if(!SIG[id])return;const s=scrA(an||0),d=Math.cos(s)<-1e-6?-1:1;let r=d>0?s:s-Math.PI;while(r<-Math.PI)r+=TAU;while(r>Math.PI)r-=TAU;fxP('sig',G.hero.x,G.hero.y,{id,dir:d,an:d>0?0:Math.PI,rot:r,T:SIGT[id]||.45});}
PFX.sig=(f,u,X,Y)=>{const h=G.hero;if(SIGBODY.has(f.id)){X=Math.round(SX(h.x,h.y)+OXo);Y=Math.round(SY(h.x,h.y)+OYo);}const k=SIGTURN[f.id];if(k&&Math.abs(f.rot)>.05)PIX.turn(X,Y-(k===1?16:0),f.rot);SIG[f.id](f,u,X,Y,f.dir);PIX.turn();};
/* 놓여 있는 것. 이불·발자국·고랑·고리 지킴은 처음부터 쿼터뷰로 그린 것(h0 drawZone)이 있어 그것을 쓴다 */
for(const k of ['furrow','foot','quilt','ringwatch'])delete PZONE[k];
const fireBed=(z,X,Y,k,h,n)=>{const r=z.r*U*.92;PIX.keep(.5*k);PIX.ell(X,Y,r,r*.5,L5.fire[0],0);PIX.keep(1);for(const [x,y,d,i] of bedAt(X,Y,r,n,z.x)){PIX.rect(x-4,y-1,8,2,L5.fire[1+((G.t*6+i|0)%2)]);PIX.flame(x,y+1,(h+hash2(i,z.x*9|0,2)*h)*(1.1-d*.35)*k,FR10()+i*1.7+z.x,L5.fire);}};
Object.assign(PZONE,{
 firefloor(z,X,Y,k){fireBed(z,X,Y,k,z.big?13:9,Math.round(3+z.r*z.r*(z.big?1.5:2.4)));},
 ember0(z,X,Y,k){fireBed(z,X,Y,k,8,Math.round(3+z.r*z.r*2.6));},
 molten(z,X,Y,k){const w=z.r*U*k,h=w*.5,p=L5.fire;for(let j=-Math.ceil(h);j<=h;j++){const m=w*Math.sqrt(Math.max(0,1-j*j/(h*h||1)));for(let i=-Math.floor(m);i<=m;i++){const e=1-Math.sqrt(i*i/(w*w)+j*j/(h*h||1));PIX.px(X+i,Y+j,e<.08?p[4]:p[vnoise(i*.09+G.t,j*.18,5)>.56?3:e<.2?1:2]);}}for(let i=0;i<7;i++){const q=(G.t*.9+hash2(i,2,7))%1,[x,y]=ringAt(X,Y,w*.8*hash2(i,3,7),hash2(i,1,7)*TAU);if(q<.5)PIX.ell(x,y,1+q*8,.8+q*4,p[3],0);else PIX.rect(x+(q-.5)*8,y-Math.sin((q-.5)*6.28)*12,2,2,p[3]);}},
 rift(z,X,Y,k){alongPx(z,z.a,z.len,.08,(x,y,d,i)=>{const w=2+3*vnoise(i*.3,1,3);PIX.rect(x-1,y-w*.4,3,w+1,L5.fire[vnoise(i*.4,G.t*3,5)>.5?3:2]);PIX.px(x,y-w*.4-1,L5.hot[0]);if(i%8===0)PIX.flame(x,y+1,(9+hash2(i,2,3)*15)*k,FR10()+i,L5.fire);});},
 ashwave(z,X,Y,k){const p=L5.ash,r=z.r*U,n=Math.max(10,Math.round(r*.32)),L=[];for(let i=0;i<n;i++)L.push([...ringAt(X,Y,r,i/n*TAU),i]);L.sort((a,b)=>a[1]-b[1]);PIX.keep(Math.max(.35,k));PIX.ell(X,Y,r*.93,r*.465,L5.hot[2],1.4);for(const [x,y,i] of L){const h=(26+8*Math.sin(i*1.7+G.t*9))*k;if(x<-20||x>VW+20||y<-20||y>VH+60)continue;PIX.puff(x,y-h*.35,9,p);PIX.puff(x,y-h*.8,6.5,p);if(i%4===0)PIX.rect(x,y-h*hash2(i,G.fr>>2,2),2,2,L5.fire[2]);}},
 mysmoke(z,X,Y,k){PIX.keep(.72*k);for(const [x,y,d,i] of bedAt(X,Y,z.r*U,20,G.t*.15))PIX.puff(x,y-7-(i%3)*4,9+hash2(i,3,7)*8,L5.ash);},
 bellzone(z,X,Y,k){const p=L5.ink,r=z.r*U;PIX.keep(k);PIX.ell(X,Y,r,r*.5,p[3],2);for(let i=0;i<3;i++){const q=(G.t*.3+i/3)%1;PIX.ell(X,Y,r*q,r*q*.5,p[3-(q>.6?1:0)],1);}for(let i=0;i<12;i++){const [x,y]=ringAt(X,Y,r,i/12*TAU),[a,b]=ringAt(X,Y,r*.92,i/12*TAU);PIX.line(a,b,x,y,2,p[4]);}const [x,y]=ringAt(X,Y,r*.55,G.t*.5-1.57);PIX.line(X,Y,x,y,1,p[4]);PIX.sprite(['...33...','..3443..','.234432.','.234432.','.234432.','.234432.','23344322','22222222','...11...'],X+Math.sin(G.t*2)*3,Y-60,L5.sun,{s:2});}
});
function pixLayer(front){PIX.open(VW,VH,((-OXo%4)+4)%4,((-OYo%4)+4)%4);PIX.turn();const h=G.hero,PX=q=>Math.round(SX(q.x,q.y)+OXo),PY=q=>Math.round(SY(q.x,q.y)+OYo-(q.z||0)),on=(q,m)=>{const x=PX(q),y=PY(q);m=m||240;return x>-m&&x<VW+m&&y>-m&&y<VH+m;},zk=z=>CL(Math.min(z.t*5,(z.T-z.t)*3),0,1);
 h.fl=Math.cos(scrA(h.a||0))<-.01;h.face=h.fl?-1:1;
 if(!front){for(const z of G.zones.slice().sort((a,b)=>a.x+a.y-b.x-b.y)){const D=PZONE[z.k];if(D&&z.k!=='mysmoke'&&on(z,460)){PIX.keep(1);D(z,PX(z),PY(z),zk(z));}}}
 else{for(const m of G.mobs)if(m.st&&on(m)){PIX.keep(1);pixMob(m);}pixHero(h);pixHero2(h);for(const s of G.shots){const D=PSHOT[s.k];if(D&&on(s)){PIX.keep(1);D(s,PX(s),PY(s),Math.atan2(SY(s.vx,s.vy),SX(s.vx,s.vy)));}}for(const z of G.zones)if(z.k==='mysmoke'&&on(z))PZONE.mysmoke(z,PX(z),PY(z),zk(z));}
 for(const f of G.fx){const D=PFX[f.k];if(!D||!!BACKFX[f.k]===front)continue;if(!on(f)&&!BACKFX[f.k]&&f.k!=='bigbeam')continue;PIX.keep(1);D(f,Math.min(.999,f.t/f.T),PX(f),PY(f));PIX.turn();}
 PIX.keep(1);PIX.flush(CX);}
/* 떨어지는 것의 그림자는 납작한 타원으로 */
{const base=PFX.bigfall;PFX.bigfall=(f,u,X,Y)=>{const r=f.r*U*.6*u+6;PIX.keep(.35+u*.4);PIX.ell(X,Y+1,r,r*.5,PIX.PAL.ink[0],0);PIX.keep(1);base(Object.assign({},f,{r:0}),u,X,Y);};}
