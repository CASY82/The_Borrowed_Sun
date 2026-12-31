/* ===== 스킬마다 하나씩 갖는 고유 연출 =====
   SIG[스킬] = (f, u 진행 0~1, X·Y 발밑 화면 도트, d 보는 쪽 ±1). 스킬을 쓰는 순간 release()가 sig 하나를 띄우고,
   날아가는 것·놓이는 것(PSHOT·PZONE)과 겹쳐 보인다. 몸을 감싸는 것(SIGBODY)은 사람을 따라다닌다. */
const L5=PIX.PAL,ease=u=>1-Math.pow(1-u,2.4),fadeOut=(u,a)=>PIX.keep(u<a?1:(1-u)/(1-a));
const HANDSP=['..33.33..','.3443443.','.34434433','334434434','344444444','344444443','.3444443.','..33333..'];
const LEAFSP=['..3.','.343','3432','.32.'],SPR=PIX.sprite,ITEM=(k,x,y,p,o)=>PIX.sprite(PIX.SP[k],x,y,p,o);
const NOTE=['..333','..3.3','..3..','333..','343..','33...'],HEART=['.3.3.','34343','33333','.333.','..3..'];
const FACE=['...3333333...','.33333333333.','3333333333333','3300333330033','3300033300033','3330333330333','3333330333333','3333330333333','.33333333333.','..3000000033.','..3030303033.','...33333333..'];
const HAWK=['3...........3','33.........33','.333.....333.','..3333.3333..','...3344433...','.....343.....','.....343.....','......3......'];
const pat5=['#a4503c','#5f7a4c','#c9a44c','#54607a','#c98f86','#7a5a48'].map(c=>PIX.ramp(c));
/* 누빔 이불 한 장: 가운데 위가 (x,y) */
function pQuilt(x,y,w,h,wob){const n=Math.max(1,Math.round(w/8)),m=Math.max(1,Math.round(h/7));for(let j=0;j<m;j++)for(let i=0;i<n;i++){const p=pat5[(i*2+j*5)%6],a=x-w/2+i*8,b=y+j*7+Math.sin(i*.9+wob)*1.6;PIX.rect(a,b,8,7,p[2]);PIX.rect(a,b,8,1,p[3]);PIX.rect(a,b,1,7,p[1]);PIX.px(a+4,b+3,p[4]);}}
const swirl=(X,Y,n,r,h,ph,cb)=>{for(let i=0;i<n;i++){const a=ph+i/n*TAU;cb(X+Math.cos(a)*r,Y-h*(i/n)+Math.sin(a)*r*.25,Math.sin(a)>0,i,a);}};
const SIG={
 /* ---------- 전사 · 칼바람 ---------- */
 hammer_swing(f,u,X,Y,d){const q=ease(Math.min(1,u*1.5)),a=(d>0?0:Math.PI)+d*(-2.1+2.7*q);fadeOut(u,.6);pSweep(X,Y-15,44,(d>0?0:Math.PI)-d*2.1,a,16,L5.earth);pSweep(X,Y-15,36,(d>0?0:Math.PI)-d*1.6,a-d*.1,5,L5.sun);if(u<.7)pMaul(X,Y-15,a,.85,L5.steel);},
 w_double(f,u,X,Y,d){const p=L5.steel;fadeOut(u,.5);for(const k of [-1,1]){const q=CL(u*3-(k>0?.7:0),0,1);if(q<=0)continue;const a=k*.72,cx=X+d*30,cy=Y-17,l=30;for(let i=-l;i<l*(q*2-1);i++){const w=3.4*(1-Math.abs(i)/l);for(let o=-w;o<=w;o++)PIX.px(cx+Math.cos(a)*i*d-Math.sin(a)*o,cy+Math.sin(a)*i+Math.cos(a)*o,p[Math.abs(o)<1?4:o<0?3:2]);}}if(u>.4&&u<.7)ITEM('spark',X+d*30,Y-17,p,{s:2});},
 w_gale(f,u,X,Y,d){PIX.keep(1-u);for(let i=0;i<6;i++){const y=Y-4-i*6,l=16+hash2(i,2,2)*26,x=X+d*(6+u*44+hash2(i,1,2)*12);PIX.line(x,y,x+d*l,y-1,i%3?1:2,L5.wind[3-(i%2)]);}for(let i=0;i<5;i++)SPR(LEAFSP,X+d*(u*70*(.5+hash2(i,3,2))),Y-8-hash2(i,4,2)*28-Math.sin(u*6+i)*5,L5.leaf);},
 w_vortex(f,u,X,Y,d){PIX.keep(1-u*.8);swirl(X,Y,26,10+u*26,38,-u*9*d,(x,y,fr,i)=>PIX.rect(x,y,3,1,(i%2?L5.steel:L5.wind)[fr?4:2]));dust(X,Y,6,u,30,L5.earth,3);},
 w_flurry(f,u,X,Y,d){const n=22;for(let i=0;i<n;i++){const t=(u*1.12-i/n)*n*.24;if(t<0||t>1)continue;const a=(hash2(i,1,4)-.5)*2.6,cx=X+d*(26+(hash2(i,2,4)-.5)*36),cy=Y-18+(hash2(i,3,4)-.5)*36,l=(13+hash2(i,4,4)*13)*(t<.4?t/.4:1);PIX.keep(1-t*.7);PIX.line(cx-Math.cos(a)*l,cy-Math.sin(a)*l,cx+Math.cos(a)*l,cy+Math.sin(a)*l,i%4?1:3,L5.steel[i%3?4:3]);if(i%5===0)ITEM('sparkS',cx,cy,L5.sun);}},
 w_eye(f,u,X,Y){const p=L5.wind,k=Math.min(1,u*5,(1-u)*5);PIX.keep(k);PIX.ell(X,Y-52,30*k,11*k,L5.ink[1],0);PIX.ell(X,Y-52,30*k,11*k,p[3],2);PIX.disc(X,Y-52,7*k,L5.sun[3]);PIX.rect(X-1,Y-57,3,11,L5.ink[0]);for(let i=0;i<9;i++){const a=G.t*3+i*.7;PIX.line(X+Math.cos(a)*34,Y-52+Math.sin(a)*13,X+Math.cos(a+.35)*43,Y-52+Math.sin(a+.35)*17,1,p[4]);}},
 /* ---------- 전사 · 모루 ---------- */
 w_smash(f,u,X,Y,d){const q=ease(Math.min(1,u*2.2)),a=-Math.PI/2-d*.9+d*2.3*q;fadeOut(u,.55);pSweep(X+d*4,Y-14,46,-Math.PI/2-d*.7,a,9,L5.steel);if(u<.65)pMaul(X+d*4,Y-14,a,1,L5.steel);if(u>.35){const w=(u-.35)/.65;for(let i=-2;i<3;i++)PIX.rect(X+d*36+i*7-2,Y-(28-Math.abs(i)*8)*(1-w),4,(28-Math.abs(i)*8)*(1-w),L5.sun[i?2:4]);}},
 anvil_drop(f,u,X,Y){fadeOut(u,.55);pAnvil(X,Y+3-(u<.15?(1-u/.15)*60:0),1.25,L5.steel);PIX.keep(1);if(u>.12){const w=(u-.12)/.88;for(const k of [-1,1])for(let i=1;i<5;i++)PIX.rect(X+k*(18+i*8*ease(w))-2,Y-10*(1-w)*(5-i)*.5,5,10*(1-w)*(5-i)*.5+1,L5.earth[3]);if(w<.5)pStar(X,Y-31,20*(1-w*2),L5.sun,.4);chips(X,Y-20,9,w,30,L5.fire,5);}},
 w_quake(f,u,X,Y,d){PIX.keep(1-u);for(let i=0;i<16;i++)PIX.rect(X+d*i*7*ease(u),Y-2-Math.abs(Math.sin(i*.8-u*12))*9*(1-i/18),5,2,L5.earth[2+i%3]);if(u<.4)SPR(['.3333.','344443','344443','.3443.','.3333.'],X+d*12,Y-6,L5.steel,{s:2});},
 bone_hand(f,u,X,Y){const q=ease(Math.min(1,u*2)),p=L5.paper;fadeOut(u,.7);const x=X,y=Y-62+(1-q)*24;SPR(['..3.3.3...','.34343433.','.343434343','.343434343','3344444443','3444444443','.344444443','..3444443.','...34443..','...3333...','....33....','...3443...'],x,y,p,{s:2});for(let i=0;i<7;i++)PIX.rect(x-20+i*7,y+24+u*16+hash2(i,1,1)*8,2,3,p[2]);},
 w_nail(f,u,X,Y,d){const y=Y-34;PIX.keep(1-u);for(let i=0;i<8;i++){const a=i/8*TAU;PIX.ray(X+d*8,y,a,5+u*12,12+u*16,2,L5.steel[3]);}},
 w_crack(f,u,X,Y,d){const q=ease(Math.min(1,u*1.8)),a=-Math.PI/2+d*2.1*q;fadeOut(u,.5);pSweep(X,Y-12,50,-Math.PI/2-d*.4,a,12,L5.hot);PIX.keep(1-u);for(let i=0;i<7;i++)PIX.rect(X+d*(10+i*9),Y-hash2(i,2,3)*50*u-3,3+i%3,3,L5.earth[2+i%2]);},
 w_sky(f,u,X,Y,d){const p=L5.sun;PIX.keep(Math.min(1,u*6,(1-u)*3));for(let i=0;i<5;i++)PIX.line(X+d*(50+i*13)-26*d,Y-160,X+d*(50+i*13)-26*d,Y-60-(i%2)*30,i%2?1:2,p[2+i%3]);PIX.line(X+d*9,Y-26,X+d*13,Y-50,3,L5.steel[3]);pStar(X+d*13,Y-52,12+Math.sin(u*20)*3,p,u*5);},
 /* ---------- 전사 · 달군 쇠 ---------- */
 w_brand(f,u,X,Y,d){const a0=d>0?0:Math.PI,a=a0+d*(-1.7+2.6*ease(Math.min(1,u*1.7)));fadeOut(u,.55);pSweep(X,Y-15,43,a0-d*1.6,a,13,L5.fire);for(let i=0;i<8;i++){const b=a0-d*1.4+d*i*.33;const x=X+Math.cos(b)*41,y=Y-15+Math.sin(b)*41;PIX.rect(x,y+u*u*34,2,4,L5.fire[3]);}if(u<.7){const c=Math.cos(a),s=Math.sin(a);PIX.line(X+c*8,Y-15+s*8,X+c*39,Y-15+s*39,4,L5.fire[2]);PIX.line(X+c*8,Y-15+s*8,X+c*37,Y-15+s*37,2,L5.fire[4]);}},
 w_sparks(f,u,X,Y,d){const x=X+d*17,y=Y-17;if(u<.5){pMaul(x-d*22,y-20,(d>0?0:Math.PI)+d*(-.4+u*1.9),.6,L5.steel);PIX.rect(x-7,y+5,15,5,L5.steel[2]);PIX.rect(x-5,y+3,11,3,L5.fire[3]);}pStar(x,y+2,19*(1-u),L5.fire,u*3);chips(x,y,16,u,40,L5.fire,9,1.6);},
 w_rush(f,u,X,Y,d){PIX.keep(1-u);for(let i=0;i<4;i++)PIX.crescent(X+d*(12-i*13),Y-16,19-i*2,d>0?0:Math.PI,-.5,L5.fire);for(let i=0;i<7;i++)PIX.line(X-d*(10+i*9),Y-4-i*5%30,X-d*(26+i*12),Y-4-i*5%30,1,L5.fire[2+i%2]);},
 w_pour(f,u,X,Y,d){const x=X+d*22,y=Y-44,p=L5.steel;fadeOut(u,.7);PIX.ell(x,y,13,7,p[1],0);PIX.rect(x-13,y-8,27,8,p[2]);PIX.rect(x-13,y-8,27,2,p[3]);PIX.rect(x-11,y-7,23,2,L5.fire[3]);PIX.line(x-d*14,y-6,X+d*3,Y-22,2,L5.earth[2]);const h=44*Math.min(1,u*2.5);for(let j=0;j<h;j++)PIX.rect(x+d*(12+Math.sin(j*.1)*2)-2,y-5+j,4+(j%7<2?1:0),1,L5.fire[j%5?3:4]);},
 w_chain(f,u,X,Y,d){fadeOut(u,.6);for(let i=0;i<10;i++){const a=u*14+i/10*TAU;PIX.oval(X+Math.cos(a)*18,Y-32+Math.sin(a)*7,4,2,a,L5.hot[3],L5.hot[1]);}},
 w_burst(f,u,X,Y){const p=L5.earth;if(u<.35){PIX.ell(X,Y-16,20+u*20,20+u*14,p[1],0);PIX.ell(X-2,Y-18,16+u*18,16+u*12,p[2],0);for(let i=0;i<5;i++)PIX.line(X,Y-16,X+Math.cos(i*1.3)*22,Y-16+Math.sin(i*1.3)*22,1,L5.fire[4]);PIX.rect(X-7,Y-14,14,9,L5.fire[3]);}else{const w=(u-.35)/.65;for(let i=0;i<12;i++){const a=i/12*TAU,r=20+w*62;PIX.rect(X+Math.cos(a)*r-4,Y-20+Math.sin(a)*r*.8+w*w*30,8*(1-w)+2,6*(1-w)+2,p[2+i%2]);}}},
 w_sunset(f,u,X,Y){const p=L5.fire;PIX.keep(Math.min(1,u*5,(1-u)*2.5));for(let j=-24;j<=0;j++){if(j>-14&&j%4===0)continue;const w=Math.sqrt(576-j*j)*1.35;PIX.rect(X-w,Y-40+j+u*16,w*2,1,p[j<-15?4:j<-7?3:2]);}for(let i=0;i<5;i++)PIX.rect(X-44+i*7,Y-38+u*16+i*2,88-i*14,1,p[1]);},
 /* ---------- 궁수 · 화살비 ---------- */
 a_shot(f,u,X,Y,d){PIX.keep(1-u*.7);for(let i=-1;i<2;i++)PIX.line(X+d*(12+u*18),Y-17+i*6,X+d*(34+u*66-Math.abs(i)*14),Y-17+i*6,i?1:3,L5.frost[i?2:4]);for(let i=0;i<3;i++)ITEM('feather',X+d*(8-u*20+i*5),Y-24-u*14+i*8,L5.frost,{fx:d>0});},
 a_multi(f,u,X,Y,d){PIX.keep(1-u*.7);for(const k of [-.3,0,.3]){PIX.ray(X+d*8,Y-17,f.an+k,6+u*26,34+u*58,6,L5.leaf[2]);PIX.ray(X+d*8,Y-17,f.an+k,10+u*26,28+u*54,3,L5.leaf[4]);}for(let i=0;i<7;i++)SPR(LEAFSP,X+d*(12+i*8+u*30),Y-36+hash2(i,1,4)*36+u*8,L5.leaf);},
 a_rapid(f,u,X,Y,d){PIX.keep(1-u*.7);for(let i=0;i<5;i++){const y=Y-29+i*6,o=hash2(i,G.fr>>2,2)*22;PIX.line(X+d*(14+u*30+o),y,X+d*(34+u*44+o),y,i===2?3:2,L5.sun[2+i%2]);}pStar(X+d*15,Y-17,13*(1-u),L5.sun,u*2);ITEM('feather',X-d*u*22,Y-27-Math.sin(u*3)*13,L5.paper,{fx:d>0});},
 a_rain(f,u,X,Y){PIX.keep(1-u);PIX.ell(X,Y-58,22+u*10,5,L5.smoke[3],0);PIX.ell(X-10,Y-62,12,6,L5.smoke[4],0);PIX.ell(X+10,Y-61,11,5,L5.smoke[4],0);},
 a_bounce(f,u,X,Y,d){PIX.keep(1-u*.8);let x=X+d*10,y=Y-18;for(let i=0;i<6;i++){const nx=x+d*18,ny=Y-20+(i%2?13:-17);if(u*9>i){PIX.line(x,y,nx,ny,4,L5.wind[1]);PIX.line(x,y,nx,ny,2,L5.wind[4]);ITEM('spark',nx,ny,L5.wind);}x=nx;y=ny;}},
 a_fan(f,u,X,Y,d){/* 펼친 부채 */const a0=d>0?0:Math.PI,w=1.5*ease(Math.min(1,u*2.4)),R0=48;fadeOut(u,.6);const x=X+d*6,y=Y-14;for(let i=0;i<=12;i++){const a=a0+(i/12*2-1)*w;for(let r=16;r<R0;r+=1)PIX.px(x+Math.cos(a)*r,y+Math.sin(a)*r,L5.earth[2]);}const n=Math.ceil(w*2*R0*1.2);for(let i=0;i<n;i++){const t=i/n*2-1,a=a0+t*w,fo=(Math.floor((t+1)*12)%2);for(let r=24;r<R0;r+=.8)PIX.px(x+Math.cos(a)*r,y+Math.sin(a)*r,r>R0-3?L5.seal[2]:r>36&&r<39?L5.seal[3]:L5.paper[fo?3:2]);}},
 a_stars(f,u,X,Y){PIX.keep(Math.min(1,(1-u)*2));const pts=[[-46,-8],[-26,-22],[-6,-14],[14,-26],[36,-16],[52,-30],[30,-2]];for(let i=0;i<pts.length;i++){const [a,b]=pts[i],k=u*9-i;if(k<0)continue;if(i)PIX.line(X+pts[i-1][0],Y-66+pts[i-1][1],X+a,Y-66+b,1,L5.frost[2]);ITEM(k<1.5?'spark':'sparkS',X+a,Y-66+b,L5.sun);}PIX.line(X,Y-28,X,Y-28-u*60,1,L5.sun[4]);},
 /* ---------- 궁수 · 저격 ---------- */
 a_aim(f,u,X,Y,d){const p=L5.seal,x=X+d*40,y=Y-19,r=26-14*Math.min(1,u*2.5);PIX.keep(1-u*.6);PIX.ring(x,y,r,3,p[2],t=>(t*8|0)%2);PIX.ring(x,y,r*.45,2,p[3]);for(let i=0;i<4;i++)PIX.ray(x,y,i*Math.PI/2,r-3,r+9,5,p[2]);PIX.line(X+d*12,y,x-d*5,y,2,p[3]);PIX.disc(x,y,2,p[4]);},
 a_pierce(f,u,X,Y,d){PIX.keep(1-u*.8);for(let i=0;i<4;i++)for(const o of [0,1])PIX.oval(X+d*(16+i*20+u*24)+o,Y-17,4+i,9+i*5+u*9,0,L5.water[3],L5.water[1]);PIX.ray(X+d*8,Y-17,d>0?0:Math.PI,0,104,6,L5.water[4]);},
 a_mark(f,u,X,Y,d){PIX.keep(1-u*.8);const x=X+d*20,y=Y-34;SPR(['..33333..','.3444443.','344222443','342303243','342333243','344222443','.3444443.','..33333..'],x,y,L5.seal,{s:u<.25?3:2});},
 a_iron(f,u,X,Y,d){fadeOut(u,.4);for(let i=0;i<13;i++){const a=(d>0?0:Math.PI)+(hash2(i,1,2)-.5)*1.7;PIX.ray(X+d*18,Y-17,a,6+u*38,20+u*56,5,L5[i%3?'fire':'steel'][2+i%2]);}const q=1-u,x=X+d*20;PIX.rect(x-10*q,Y-17-13*q,20*q,26*q,L5.steel[1]);PIX.rect(x-10*q,Y-17-13*q,20*q,6*q,L5.steel[4]);PIX.rect(x-10*q,Y-17-7*q,8*q,20*q,L5.steel[3]);},
 a_breath(f,u,X,Y,d){PIX.keep(u<.6?1:(1-u)*2.5);for(let i=0;i<5;i++)PIX.puff(X+d*(11+i*9+u*15),Y-29-i*2-u*10,6+i-u*3,L5.steam);PIX.ring(X,Y-17,36*(1-u)+7,3,L5.frost[3],t=>(t*20|0)%2);PIX.ray(X+d*10,Y-17,d>0?0:Math.PI,0,150*(1-u),7,L5.frost[4]);},
 a_last(f,u,X,Y,d){const p=L5.seal;PIX.keep(u<.5?1:(1-u)*2);SPR(['.33333.','3444443','3004003','3004003','3440443','.34443.','.30303.'],X+d*2,Y-52-u*10,p,{s:2});for(let i=0;i<9;i++)ITEM('petal',X-d*10+(hash2(i,1,3)-.4)*70,Y-46+u*40+hash2(i,2,3)*18,p);},
 a_sun(f,u,X,Y){PIX.keep(Math.min(1,u*5,(1-u)*2));for(let i=0;i<12;i++)PIX.ray(X,Y-18,i/12*TAU+u*2,16+u*8,30+u*20+(i%2)*9,4,L5.sun[2+i%3]);PIX.ring(X,Y-18,15+u*8,2,L5.sun[4]);},
 /* ---------- 궁수 · 덫과 불 ---------- */
 a_fire(f,u,X,Y,d){for(let i=0;i<4;i++)PIX.flame(X+d*(12+i*6),Y-10-i*2,(17-i*3)*(1-u),FR10()+i,L5.fire);},
 a_trap(f,u,X,Y,d){PIX.keep(1-u);for(const k of [-1,1])for(let i=0;i<5;i++){const a=-Math.PI/2+k*(1.3-u*1.1);PIX.ray(X+d*14+k*3,Y-3,a+k*i*.05,6+i*3,10+i*3,4,L5.steel[2+i%3]);}},
 a_frost(f,u,X,Y,d){PIX.keep(1-u);ITEM('flake',X+d*(17+u*8),Y-17,L5.frost);for(let i=0;i<5;i++)ITEM('flakeS',X+d*(10+u*42*hash2(i,1,1)),Y-30+hash2(i,2,1)*28+u*7,L5.frost);},
 a_bomb(f,u,X,Y,d){PIX.keep(1-u*.6);PIX.line(X+d*3,Y-13,X+d*13,Y-5,1,L5.paper[2]);for(let i=0;i<4;i++)PIX.puff(X+d*13+i*4-6,Y-16-u*22-i*3,3+u*3,L5.smoke);ITEM('spark',X+d*(3+10*u),Y-13+8*u,L5.fire);},
 a_cluster(f,u,X,Y,d){PIX.keep(1-u);for(let i=0;i<9;i++){const a=-Math.PI/2+d*.35+(i-4)*.13;PIX.ray(X+d*6,Y-22,a,8+u*20,16+u*42,2,L5.fire[1+i%4]);}},
 a_turret(f,u,X,Y,d){PIX.keep(1-u);for(let i=0;i<7;i++)PIX.rect(X+d*22+(i-3)*8*u,Y-6-Math.sin(u*Math.PI)*(16+i*3),6,2,L5.earth[2+i%3]);if(u<.6)SPR(['.33.','3333','.22.','.22.','.22.'],X+d*20,Y-32+Math.abs(Math.sin(u*12))*10,L5.steel,{s:2});},
 a_sea(f,u,X,Y,d){PIX.keep(Math.min(1,(1-u)*2));PIX.wave(X-60,X+60,Y+2,26*Math.sin(u*Math.PI),G.t*60*-d,L5.fire,30,x=>1-Math.abs(x-X)/64);},
 /* ---------- 마법사 · 불 ---------- */
 ember_flick(f,u,X,Y,d){const x=X+d*13,y=Y-19;PIX.keep(1-u*.6);SPR(HANDSP,x-d*4,y+3,L5.earth,{fx:d<0});PIX.flame(x+d*5,y-1,13*(1-u),FR10(),L5.fire);chips(x+d*6,y,6,u,20,L5.fire,4);},
 coal_furrow(f,u,X,Y,d){fadeOut(u,.5);PIX.line(X+d*6,Y-24,X+d*(12+u*46),Y-1,2,L5.earth[2]);PIX.rect(X+d*(12+u*46)-5,Y-4,11,4,L5.steel[2]);chips(X+d*(12+u*46),Y-2,10,(u*2)%1,22,L5.hot,6);},
 pot_burst(f,u,X,Y,d){PIX.keep(1-u);for(let i=0;i<5;i++)PIX.px(X+d*(6+i*7*u*2),Y-26-i*6*u,L5.fire[3]);PIX.crescent(X+d*9,Y-26,14,-Math.PI/2+d*.6,-.4,L5.earth);},
 roll_sun(f,u,X,Y,d){PIX.keep(1-u);for(let i=0;i<8;i++){const a=i/8*TAU;PIX.puff(X+d*16+Math.cos(a)*(24-u*14),Y-10+Math.sin(a)*(20-u*12),4,L5.earth);}},
 m_jars(f,u,X,Y,d){PIX.keep(1-u);for(let i=0;i<3;i++){const a=u*4+i*TAU/3;PIX.flame(X+Math.cos(a)*20,Y-18+Math.sin(a)*7,12,FR10()+i,L5.fire);PIX.line(X+Math.cos(a)*20,Y-16+Math.sin(a)*7,X+d*24,Y,1,L5.sun[2]);}},
 m_sun(f,u,X,Y){PIX.keep(Math.min(1,u*5,(1-u)*2));for(let i=0;i<14;i++){const q=(u*2+hash2(i,1,1))%1,a=i/14*TAU;PIX.disc(X+Math.cos(a)*(1-q)*52,Y-40+Math.sin(a)*(1-q)*40,3*(1-q)+1,L5.fire[2+i%3]);}PIX.line(X-7,Y-24,X-10,Y-38,3,L5.earth[3]);PIX.line(X+7,Y-24,X+10,Y-38,3,L5.earth[3]);PIX.sun(X,Y-50,5+u*8,FR10(),L5.fire,8);},
 bellows(f,u,X,Y,d){const s=Math.sin(u*Math.PI)*6,x=X+d*14,y=Y-15;fadeOut(u,.7);for(let i=0;i<18;i++){const h=(9-s)*(i/18)+2;PIX.rect(x-d*(18-i),y-h,1,h*2,L5.earth[i%5?2:1]);}PIX.line(x,y,x+d*9,y,3,L5.steel[2]);PIX.puff(x+d*13,y,4+s,L5.steam);},
 /* ---------- 마법사 · 재 ---------- */
 ash_handful(f,u,X,Y,d){const q=ease(u),a0=d>0?0:Math.PI;PIX.keep(u<.45?1:(1-u)/.55);for(let i=0;i<30;i++){const a=a0+(hash2(i,1,5)-.5)*1.05,r=96*q*(.25+.75*hash2(i,2,5)),z=(3+r*.055)*(.6+hash2(i,3,5)*.7);if(i%4)PIX.puff(X+Math.cos(a)*r,Y-15+Math.sin(a)*r*.8,z,L5.ash);else PIX.rect(X+Math.cos(a)*r,Y-15+Math.sin(a)*r*.8,2,2,L5.fire[2]);}if(u<.4)SPR(HANDSP,X+d*(9+u*18),Y-17,L5.earth,{fx:d<0});},
 m_ring(f,u,X,Y){PIX.keep(1-u);for(let i=0;i<8;i++){const a=i/8*TAU+u*3;PIX.glyph(i,X+Math.cos(a)*(20+u*30),Y-24+Math.sin(a)*(9+u*10),L5.ash[i%2?4:3]);}},
 giant_steps(f,u,X,Y,d){const p=L5.ash,x=X+d*26,y=Y-60+ease(Math.min(1,u*2))*30;fadeOut(u,.5);PIX.rect(x-11,y-44,20,56,p[1]);PIX.rect(x-9,y-44,8,56,p[2]);PIX.rect(x-13,y+10,34*1,13,p[1]);PIX.rect(x-13+(d<0?-10:0),y+10,34,6,p[2]);for(let i=0;i<4;i++)PIX.disc(x+d*(21+i%2),y+13+i*2,3,p[3]);PIX.puff(x-4,y-46,14,p);PIX.puff(x+8,y-42,10,p);},
 m_twist(f,u,X,Y,d){PIX.keep(1-u);swirl(X,Y,20,8+u*22,42,u*10*d,(x,y,fr,i)=>PIX.disc(x,y,2,L5.ash[fr?3:1]));},
 m_bury(f,u,X,Y,d){PIX.keep(1-u);for(const k of [-1,1])SPR(HANDSP,X+k*17,Y-40-u*14,L5.ash,{fx:k<0,fy:1});for(let i=0;i<10;i++)PIX.rect(X-22+i*5,Y-32+u*30*hash2(i,1,1),2,3,L5.ash[3]);},
 m_dead(f,u,X,Y){PIX.keep(1-u);PIX.disc(X,Y-52,17,L5.smoke[1]);PIX.ring(X,Y-52,18+u*10,2,L5.fire[2],t=>(t*18|0)%3);for(let i=0;i<7;i++)PIX.puff(X-20+i*7,Y-46-u*18-(i%3)*4,4,L5.ash);},
 m_wave(f,u,X,Y,d){PIX.keep(Math.min(1,(1-u)*2));PIX.wave(X-70,X+70,Y+2,40*Math.sin(Math.min(1,u*1.4)*Math.PI*.6),-d*u*110,L5.ash,40,x=>1-Math.abs(x-X)/72);},
 /* ---------- 마법사 · 얼음 ---------- */
 m_ice(f,u,X,Y,d){PIX.keep(1-u);for(let i=0;i<3;i++){const a=(i-1)*.7+(d>0?0:Math.PI);PIX.shard(X+d*8+Math.cos(a)*(8+u*18),Y-17+Math.sin(a)*(8+u*18),a,5,1.8,L5.frost);}},
 m_spikes(f,u,X,Y,d){PIX.keep(1-u);PIX.line(X+d*8,Y-24,X+d*8,Y,3,L5.earth[2]);for(let i=0;i<10;i++){const x=X+d*(8+i*7*ease(u));PIX.line(x,Y,x+d*4,Y-3-(i%3)*2,1,L5.frost[3]);}pStar(X+d*8,Y-1,13*(1-u),L5.frost,.3);},
 m_nova(f,u,X,Y){PIX.keep(1-u);const r=12+u*34;for(let i=0;i<6;i++){const a=i*Math.PI/3+.52;PIX.line(X,Y-17,X+Math.cos(a)*r,Y-17+Math.sin(a)*r,1,L5.frost[4]);for(const k of [-.5,.5])PIX.line(X+Math.cos(a)*r*.6,Y-17+Math.sin(a)*r*.6,X+Math.cos(a)*r*.6+Math.cos(a+k)*r*.3,Y-17+Math.sin(a)*r*.6+Math.sin(a+k)*r*.3,1,L5.frost[3]);}},
 m_lance(f,u,X,Y,d){PIX.keep(1-u);for(let i=0;i<2;i++)PIX.oval(X+d*(16+i*9),Y-17,3,15+i*3-u*7,0,L5.frost[4],L5.frost[1]);for(let i=0;i<6;i++)PIX.glyph(i,X+d*16+Math.cos(i+u*3)*4,Y-17+Math.sin(i*1.05+u*3)*18,L5.frost[3]);},
 m_blizz(f,u,X,Y){PIX.keep(1-u);for(let i=0;i<14;i++){const a=i*.45+u*9,r=6+i*2.4;ITEM(i%3?'sparkS':'flakeS',X+Math.cos(a)*r,Y-40+Math.sin(a)*r*.6,L5.frost);}},
 m_orb(f,u,X,Y,d){PIX.keep(1-u);for(let i=0;i<9;i++){const q=(u*1.8+i/9)%1,a=i/9*TAU;PIX.shard(X+d*14+Math.cos(a)*(1-q)*34,Y-20+Math.sin(a)*(1-q)*28,a,4*(1-q)+1,1.4,L5.frost);}},
 m_night(f,u,X,Y){PIX.keep(Math.min(1,u*5,(1-u)*2));for(let i=0;i<12;i++){const a=i/12*TAU-Math.PI/2;PIX.line(X+Math.cos(a)*37,Y-20+Math.sin(a)*37,X+Math.cos(a)*42,Y-20+Math.sin(a)*42,i%3?1:3,L5.frost[4]);}const a=-Math.PI/2+u*1.2;PIX.line(X,Y-20,X+Math.cos(a)*30,Y-20+Math.sin(a)*30,2,L5.frost[3]);PIX.line(X,Y-20,X+Math.cos(a*.6)*18,Y-20+Math.sin(a*.6)*18,3,L5.frost[2]);PIX.ring(X,Y-20,45,1,L5.frost[2]);},
 /* ---------- 방어: 전사 ---------- */
 w_guard(f,u,X,Y,d){const p=L5.steel,x=X+d*(22-10*ease(Math.min(1,u*4))),y=Y-20,k=u<.75?1:(1-u)*4;PIX.keep(k);for(let j=-20;j<=22;j++){const w=j<4?14:14*Math.sqrt(Math.max(0,1-Math.pow((j-4)/18,2)));for(let i=-w;i<=w;i++){const e=Math.abs(i)>w-2||j<-18;PIX.px(x+i,y+j,e?p[4]:Math.abs(i)<2||Math.abs(j+3)<2?L5.sun[2]:p[i<0?3:2]);}}const s=u*70-20;for(let j=-16;j<14;j++)if(Math.abs(s-j-10)<16)PIX.rect(x-12+s*.5+j*.3,y+j,3,1,p[4]);if(u<.25)pStar(x+d*10,y,24*(1-u*4),L5.sun,.2);},
 brick_wall(f,u,X,Y,d){PIX.keep(1-u);for(let i=0;i<6;i++){const q=Math.min(1,u*2.2-i*.1);if(q>0)PIX.rect(X+d*(10+q*40)-4,Y-18-Math.sin(q*Math.PI)*(26+i*5),8,5,L5.earth[2+i%2]);}},
 w_thorn(f,u,X,Y){const q=ease(Math.min(1,u*1.6)),p=L5.leaf;fadeOut(u,.7);for(let i=0;i<64*q;i++){const a=i/64*TAU*2,x=X+Math.cos(a)*22,y=Y+1-i*.62+Math.sin(a)*6;PIX.rect(x,y,2,2,p[Math.sin(a)>0?2:1]);if(i%5===0)PIX.ray(x,y,a,2,9,3,L5.paper[i%2?3:2]);}},
 w_stand(f,u,X,Y){const p=L5.sun;PIX.keep(Math.min(1,(1-u)*2.4));const h=70*ease(Math.min(1,u*2.5));for(const k of [-1,1])for(let j=0;j<h;j++)PIX.rect(X+k*(17+Math.sin(j*.18+u*9)*1.5),Y-j,j%9<2?4:2,1,p[j>h-9?4:3]);for(let i=0;i<5;i++)PIX.line(X,Y+1,X+(i-2)*15,Y+3+Math.abs(i-2),1,p[2]);SPR(['3333333.','34444433','34444443','34444433','3333333.','3.......','3.......','3.......','3.......'],X+6,Y-58,L5.seal,{s:3});},
 w_shout(f,u,X,Y,d){PIX.keep(1-u);for(let i=0;i<6;i++)PIX.ray(X+d*6,Y-26,(d>0?0:Math.PI)+(i-2.5)*.28,10+u*24,20+u*50,4,L5.sun[2+i%3]);SPR(['3.','3.','3.','..','3.'],X,Y-54,L5.sun,{s:3});},
 clay_coat(f,u,X,Y){const p=PIX.ramp('#b5764a');if(u<.5)for(let i=0;i<14;i++){const q=Math.min(1,u*2.4+hash2(i,2,2)*.2),a=i/14*TAU;PIX.ball(X+Math.cos(a)*(1-q)*42+Math.cos(a)*8*q,Y-16+Math.sin(a)*(1-q)*32+Math.sin(a)*13*q,4,p);}else{const w=(u-.5)*2;PIX.keep(1-w);PIX.ell(X,Y-16,13,19,p[2],3);for(let i=0;i<5;i++)PIX.line(X-9+i*4,Y-30+i*5,X-4+i*3,Y-24+i*5,1,p[4]);}},
 w_song(f,u,X,Y){const p=L5.fire;PIX.keep(Math.min(1,(1-u)*2));for(let k=0;k<3;k++)for(let x=-52;x<=52;x++)PIX.px(X+x,Y-44+k*5+Math.sin(x*.1+u*9)*4,p[2]);for(let i=0;i<5;i++){const x=(i-2)*21+u*9;SPR(NOTE,X+x,Y-46+Math.sin(x*.1+u*9)*4-(i%2)*5,L5.sun,{s:i%2?1:2});}},
 w_fear(f,u,X,Y){const q=ease(Math.min(1,u*2));PIX.keep(u<.6?1:(1-u)*2.5);SPR(FACE,X,Y-34-q*28,L5.seal,{s:q>.6?4:q>.3?3:2});for(let i=0;i<8;i++)PIX.puff(X-28+i*8,Y-22-q*18+hash2(i,1,1)*8,5,L5.smoke);},
 /* ---------- 방어: 궁수 ---------- */
 a_roll(f,u,X,Y,d){dust(X-d*u*20,Y,8,u,26,L5.earth,2);PIX.keep(1-u);for(let i=0;i<3;i++)PIX.ring(X-d*i*13,Y-12,12-i*2,1,L5.wind[3],t=>(t*6|0)%2);},
 a_smoke(f,u,X,Y,d){PIX.keep(1-u);PIX.disc(X,Y-10,5,L5.earth[2]);chips(X,Y-6,12,u,40,L5.smoke,2,1.8);PIX.ell(X,Y-8,14+u*56,6+u*20,L5.ash[3],3);},
 a_wind(f,u,X,Y,d){PIX.keep(1-u);swirl(X,Y,30,24-u*6,46,u*11*d,(x,y,fr,i)=>PIX.rect(x,y,4,1,L5.wind[fr?4:2]));for(let i=0;i<7;i++){const a=u*9+i;SPR(LEAFSP,X+Math.cos(a)*27,Y-8-i*6+Math.sin(a)*5,L5.leaf);}for(const k of [-1,1])ITEM('feather',X+k*9,Y-3-u*5,L5.paper,{fx:k<0});},
 a_ghost(f,u,X,Y){PIX.keep((1-u)*.8);for(const k of [-1,1]){const x=X+k*u*34;PIX.disc(x,Y-28,5,L5.wind[3]);PIX.rect(x-5,Y-23,11,15,L5.wind[2]);PIX.rect(x-4,Y-8,3,8,L5.wind[2]);PIX.rect(x+2,Y-8,3,8,L5.wind[2]);}},
 a_net(f,u,X,Y,d){PIX.keep(1-u);for(let i=0;i<5;i++)PIX.line(X+d*8,Y-22,X+d*(20+u*20),Y-38+i*8,1,L5.paper[2]);},
 a_kick(f,u,X,Y,d){const x=X+d*(10+ease(u)*28),y=Y-15;fadeOut(u,.5);SPR(['3333....','3444....','3444....','34443333','34444443','33333333','22222222'],x,y,L5.earth,{s:3,fx:d<0});if(u<.4)pStar(x+d*14,y+4,17,L5.sun,.3);},
 a_fence(f,u,X,Y,d){PIX.keep(1-u);for(let i=0;i<5;i++){const q=CL(u*2-i*.12,0,1);PIX.rect(X+d*(14+i*7),Y-46*(1-q)-20,4,18,L5.earth[2+i%2]);}},
 a_hawk(f,u,X,Y,d){const q=u,x=X-d*70+d*140*q,y=Y-88+Math.sin(q*Math.PI)*48;SPR(HAWK,x,y,L5.earth,{s:(u*14|0)%2?2:3,fy:(u*14|0)%2});PIX.keep(1-u);ITEM('eye',X,Y-50,L5.sun,{s:2});},
 /* ---------- 방어: 마법사 ---------- */
 m_veil(f,u,X,Y){const p=L5.fire,n=ease(Math.min(1,u*2.2));fadeOut(u,.7);for(let i=0;i<=40;i++){const a=-Math.PI/2+(i/40*2-1)*Math.PI*.5*n;const x=X+Math.cos(a)*0+Math.sin(a+Math.PI/2)*27,y=Y-Math.cos(a+Math.PI/2)*48;PIX.disc(x,y,2,p[i%4?3:4]);if(i%5===0)PIX.flame(x,y+2,9,FR10()+i,p);}PIX.ell(X,Y,27*n,5,p[2],2);},
 watch_chair(f,u,X,Y,d){PIX.keep(1-u);SPR(['3......','3......','3......','3.....','3333333','3.....3','3.....3','3.....3'].map(s=>s.padEnd(7,'.')),X+d*24,Y-20-Math.sin(u*Math.PI)*16,L5.earth,{s:2,fx:d<0});},
 tuck_in(f,u,X,Y,d){PIX.keep(1-u*.7);pQuilt(X+d*(20+u*40),Y-34-Math.sin(u*Math.PI)*34,52*(.5+u*.5),21,u*9);SPR(['..33.','.33..','333..','333..','.333.','..333'],X+d*50,Y-80,L5.sun,{s:2});},
 m_dream(f,u,X,Y){const p=L5.ink;PIX.keep(1-u*.6);for(let i=0;i<6;i++){const q=(u*1.3+hash2(i,1,2)*.4),r=4+hash2(i,2,2)*7,x=X-28+i*11,y=Y-20-q*40;if(q<.75){PIX.ring(x,y,r,1,p[4]);PIX.rect(x-r*.4,y-r*.5,2,2,p[4]);}else for(let k=0;k<6;k++)PIX.px(x+Math.cos(k*1.05)*(r+4),y+Math.sin(k*1.05)*(r+4),p[3]);}ITEM('eye',X,Y-52,p,{s:u>.35?2:1});},
 m_blink(f,u,X,Y){PIX.keep(1-u);PIX.ell(X,Y-18,12*(1-u)+2,24,L5.sun[3],2);for(let i=0;i<6;i++)PIX.glyph(i+2,X+Math.cos(i+u*7)*21,Y-20+Math.sin(i+u*7)*25,L5.sun[3]);},
 vent(f,u,X,Y){PIX.keep(1-u*.8);for(let i=0;i<7;i++){const a=-Math.PI+i/6*Math.PI,r=14+ease(u)*52;for(let k=0;k<4;k++)PIX.puff(X+Math.cos(a)*(r-k*10),Y-14+Math.sin(a)*(r-k*10)*.85,6-k+u*3,L5.steam);}},
 m_icecoat(f,u,X,Y){const n=Math.min(1,u*2)*5;fadeOut(u,.7);for(let j=0;j<n;j++)for(const k of [-1,1])PIX.spike(X+k*(8+(j%2)*3),Y-j*8,11,3,k*.7,L5.frost);if(u>.4&&u<.7)ITEM('flake',X,Y-46,L5.frost,{s:2});},
 m_bell(f,u,X,Y,d){PIX.keep(1-u);for(let i=0;i<4;i++)PIX.crescent(X+d*(14+i*10),Y-24,12+i*3,d>0?0:Math.PI,-.25,L5.ink);},
 /* ---------- 셋이 함께 쓰는 것 ---------- */
 rub_hands(f,u,X,Y){const k=Math.sin(u*28)*5,y=Y-52;fadeOut(u,.75);SPR(HANDSP,X-8,y+k,L5.earth,{s:2});SPR(HANDSP,X+8,y-k,L5.earth,{s:2,fx:1});PIX.flame(X,y-7,15+Math.sin(u*40)*3,FR10(),L5.fire);for(let i=0;i<8;i++){const a=i/8*TAU;PIX.ray(X,y,a,24+Math.sin(u*20)*2,31,3,L5.sun[2]);}for(let i=0;i<6;i++)SPR(i%2?HEART:PIX.SP.sparkS,X-26+i*10,y+20-u*44*(.6+hash2(i,1,1)),i%2?L5.seal:L5.sun);},
 ash_quilt(f,u,X,Y){const q=ease(Math.min(1,u*2));fadeOut(u,.7);pQuilt(X,Y-54+q*22,58-q*26,14+q*20,u*8);PIX.keep((1-u)*.8);dust(X,Y,8,u,32,L5.ash,4);},
 name_call(f,u,X,Y){PIX.keep(u<.6?1:(1-u)*2.5);for(let i=0;i<9;i++){const q=u*1.2-i*.05;if(q<0)continue;const a=i*.9+q*4,r=8+q*62;PIX.glyph(i,X+Math.cos(a)*r,Y-26+Math.sin(a)*r*.5,L5.sun[i%2?4:3],i%3?1:2);}},
 take_turns(f,u,X,Y){PIX.keep(1-u*.7);const a=u*Math.PI;for(const k of [0,1]){const b=a+k*Math.PI;ITEM('lantern',X+Math.cos(b)*25,Y-46+Math.sin(b)*10,k?L5.sun:L5.frost);}for(const k of [0,1]){const b0=k*Math.PI+.5;for(let i=0;i<14;i++)PIX.rect(X+Math.cos(b0+i*.14+a)*25,Y-46+Math.sin(b0+i*.14+a)*10,2,2,L5.sun[3]);}},
 ring_watch(f,u,X,Y){PIX.keep(1-u);for(let i=0;i<8;i++){const x=X+(i-3.5)*24;if(u*9>i*.6)ITEM('lantern',x,Y-24-Math.sin(u*Math.PI)*8,L5.sun);}}
};
/* 한 번 걸리는 시간(초). 적지 않으면 .45 */
const SIGT={w_double:.36,w_flurry:.95,w_eye:3.6,w_smash:.38,anvil_drop:.5,bone_hand:.8,w_sky:.95,w_brand:.36,hammer_swing:.32,w_pour:.8,w_burst:.55,w_sunset:1.5,a_shot:.25,a_rapid:.2,a_stars:2.4,a_fan:.5,a_last:.8,a_sun:.8,a_sea:.9,a_breath:.5,m_sun:1.05,m_wave:1,m_night:2.4,m_dead:.7,giant_steps:.6,ash_handful:.5,bellows:.22,w_guard:.7,w_thorn:.8,w_stand:1,w_shout:.5,clay_coat:.8,w_song:1.2,w_fear:.9,a_wind:.8,a_ghost:.6,a_hawk:1.1,m_veil:.8,m_dream:.9,m_icecoat:.8,rub_hands:.9,ash_quilt:.8,name_call:.9,take_turns:.8,ring_watch:.7,tuck_in:.5,vent:.45};
/* 땅에 남지 않고 사람을 따라가는 것 */
const SIGBODY=new Set('w_double w_flurry w_eye w_brand w_smash hammer_swing w_guard w_thorn w_stand clay_coat w_song a_wind a_hawk m_veil m_dream m_icecoat rub_hands ash_quilt take_turns a_sun a_fan a_breath m_sun bellows w_sunset'.split(' '));
function sigFx(id,dir,an){if(SIG[id])fxP('sig',G.hero.x,G.hero.y,{id,dir,an:an||0,T:SIGT[id]||.45});}
const SELFSWEEP=new Set(['w_smash','w_brand']);/* 제 자국을 스스로 그리는 베기 */
Object.assign(PFX,{
 /* 팽이 돌기: 날 두 자루가 몸을 싸고 돈다 */
 spin(f,u,X,Y){const R0=f.r*U,b=f.n*2.1+u*2.6,S=L5.steel;for(const k of [0,1]){const a0=b+k*Math.PI;for(let i=0;i<60;i++){const q=i/60,a=a0-2.5+q*2.5,w=1+9*q,sn=Math.sin(a);for(let j=0;j<w;j++)PIX.px(X+Math.cos(a)*(R0-j*.7),Y+2+sn*(R0-j*.7)*.36,S[j<2?4:j<5?3:2]);}const c=Math.cos(a0),n=Math.sin(a0);PIX.line(X+c*8,Y-2+n*3,X+c*R0,Y+2+n*R0*.36,3,S[4]);}for(let i=0;i<3;i++)PIX.ell(X,Y-12-i*9,R0*(.55-i*.1),5-i,L5.wind[3-i%2],1.2);dust(X,Y+12,5,u,R0,L5.earth,f.n%9);},
 sig(f,u,X,Y){const h=G.hero;if(SIGBODY.has(f.id)){X=Math.round(SX(h.x,h.y)+OXo);Y=Math.round(SY(h.x,h.y)+OYo);}SIG[f.id](f,u,X,Y,f.dir||1);},
 /* 여럿이 함께 쓰는 것들도 모두 도트로 */
 ring(f,u,X,Y){const p=PIX.ramp(f.c),r=f.r*U*(.3+ease(u)*.7);PIX.keep(1-u*.7);for(let i=0;i<=60;i++){const a=Math.PI*(1+i/60);if(i%5===4)continue;PIX.rect(X+Math.cos(a)*r,Y+Math.sin(a)*r,2,2,p[i%2?3:2]);}PIX.ell(X,Y,r,Math.max(2,r*.08),p[2],1);},
 boom(f,u,X,Y){const v=parseInt(f.c.slice(1),16),r=v>>16,b=v&255;PFX.burst(Object.assign(f,{ty:r>b+60?'fire':r<b-20?'cold':'ash'}),u,X,Y-8);},
 fist(f,u,X,Y){const p=L5.paper,q=Math.min(1,u*3),y=Y-34*(1-q);PIX.keep(u<.6?1:(1-u)*2.5);SPR(['.3333333..','3444444433','3433434343','3433434343','3444444443','3444444443','.34444433.','..333333..'],X,y-13,p,{s:3});if(u>.3){PIX.ell(X,Y,14+u*24,4,p[3],2);chips(X,Y-3,6,u,24,p,3);}},
 glyph(f,u,X,Y){PIX.keep(1-u);PIX.glyph(f.v,X,Y-44-u*12,L5.sun[4],2);},
 potlob(f,u){const x=LERP(f.x,f.x2,u),y=LERP(f.y,f.y2,u),px=SX(x,y)+OXo,py=SY(x,y)+OYo-12-Math.sin(u*Math.PI)*38,p=L5.earth;PIX.ball(px,py,7,PIX.ramp('#b5653f'));PIX.rect(px-3,py-10,7,3,p[3]);PIX.flame(px,py-9,9,FR10()*2,L5.fire);for(let i=1;i<4;i++)PIX.puff(px-Math.sign(f.x2-f.x)*i*8,py+i*2,4-i*.7,L5.smoke);},
 potburst(f,u,X,Y){const p=PIX.ramp('#b5653f');PFX.burst(Object.assign(f,{ty:'fire'}),u,X,Y-6);for(let i=0;i<10;i++){const a=-Math.PI*(i+.5)/10,r=(16+f.r*U*ease(u));PIX.rect(X+Math.cos(a)*r-3,Y-4+Math.sin(a)*r+u*u*34,7*(1-u)+1,5*(1-u)+1,p[2+i%2]);}},
 flame(f,u,X,Y){const d=Math.cos(f.a)<0?-1:1;for(let i=0;i<15;i++){const a=f.a+(hash2(i,1,f.x*9|0)-.5)*1.5*f.w,r=f.r*U*CL(.12+(.35+.65*hash2(i,2,3))*(.35+u*.65),0,1),z=2+r*.05;PIX.keep(1-u*.6);PIX.disc(X+Math.cos(a)*r,Y-12+Math.sin(a)*r,z,L5.fire[r<f.r*U*.35?4:r<f.r*U*.6?3:r<f.r*U*.85?2:1]);if(i%4===0)PIX.flame(X+Math.cos(a)*r,Y-10+Math.sin(a)*r,z*3,FR10()+i,L5.fire);}},
 /* 맞은 자리: 갈래마다 다른 작은 자국 */
 hitmark(f,u,X,Y){const s=fseed(f);PIX.keep(1-u*.5);if(f.ty==='fire'){PIX.flame(X,Y+6,17*(1-u),FR10()+s,L5.fire);}else if(f.ty==='cold'){for(let i=0;i<4;i++){const a=s+i*1.57;PIX.shard(X+Math.cos(a)*(4+u*13),Y+Math.sin(a)*(4+u*13),a,4*(1-u)+1,1.4,L5.frost);}}else if(f.ty==='ash'){for(let i=0;i<3;i++)PIX.puff(X-7+i*7,Y-u*13+(i%2)*4,5*(1-u*.6),L5.ash);}else{const a=(s%7)*.4-1.2,l=15*(1-u*.4);PIX.line(X-Math.cos(a)*l,Y-Math.sin(a)*l,X+Math.cos(a)*l,Y+Math.sin(a)*l,u<.4?3:1,L5.steel[4]);ITEM('sparkS',X,Y,L5.sun);}}
});
Object.assign(PSHOT,{
 ember(s,X,Y,a){const p=L5.fire;for(let i=1;i<6;i++)PIX.disc(X-Math.cos(a)*i*4,Y-Math.sin(a)*i*4+(i%2),3.4-i*.5,i<3?p[2]:i<5?p[1]:L5.smoke[2]);PIX.ball(X,Y,4.4,p);},
 sunball(s,X,Y){const r=14*Math.sqrt(s.g||1),p=PIX.ramp('#b5653f'),y=Y-4,dr=Math.sign(SX(s.vx,s.vy))||1;PIX.sun(X,y,r*.8,G.t*30*dr,L5.fire,9);PIX.ball(X,y,r,p);for(let i=0;i<5;i++){let a=G.t*5*dr+i*1.257,x=X,q=y;for(let j=1;j<4;j++){const nx=X+Math.cos(a+(j%2)*.35)*r*j*.31,ny=y+Math.sin(a+(j%2)*.35)*r*j*.31;PIX.line(x,q,nx,ny,1,L5.fire[3+j%2]);x=nx;q=ny;}}for(let i=0;i<4;i++)PIX.puff(X-dr*(r+5+i*7),Y+7-((G.t*20+i*3)%7),4-i*.7,L5.earth);}
});
/* 화살은 스킬마다 다른 깃과 꼬리를 단다 */
const ARROWTAIL={
 a_shot(X,Y,c,n){PIX.line(X-c*16,Y-n*16,X-c*34,Y-n*34,1,L5.paper[4]);PIX.line(X-c*20,Y-n*20+2,X-c*30,Y-n*30+2,1,L5.paper[2]);},
 a_multi(X,Y,c,n){for(let i=0;i<3;i++)PIX.px(X-c*(19+i*6),Y-n*(19+i*6)+Math.sin(G.t*30+i)*3,L5.wind[3]);PIX.line(X-c*16,Y-n*16,X-c*28,Y-n*28,2,L5.wind[2]);},
 a_rapid(X,Y,c,n){PIX.line(X-c*14,Y-n*14,X-c*50,Y-n*50,1,L5.sun[3]);PIX.line(X-c*14,Y-n*14,X-c*28,Y-n*28,2,L5.sun[4]);},
 a_fan(X,Y,c,n){ITEM('petal',X-c*19,Y-n*19,L5.seal);PIX.line(X-c*22,Y-n*22,X-c*34,Y-n*34,1,L5.seal[3]);},
 a_aim(X,Y,c,n){PIX.line(X-c*16,Y-n*16,X-c*58,Y-n*58,1,L5.seal[3]);PIX.oval(X-c*8,Y-n*8,2,6,Math.atan2(n,c),L5.seal[4],L5.seal[2]);},
 a_turret(X,Y,c,n){PIX.line(X-c*15,Y-n*15,X-c*26,Y-n*26,3,L5.steel[2]);}};
{const base=PSHOT.arrow;PSHOT.arrow=(s,X,Y,a)=>{const c=Math.cos(a),n=Math.sin(a);PIX.line(X-c*13,Y-n*13,X+c*4,Y+n*4,3,L5.earth[3]);base(s,X,Y,a);PIX.ray(X+c*3,Y+n*3,a,0,10,7,L5.steel[4]);(ARROWTAIL[s.sid]||ARROWTAIL.a_shot)(X,Y,c,n);};}
Object.assign(PZONE,{
 ember0(z,X,Y,k){const n=Math.max(2,Math.round(z.r*3));for(let i=0;i<n;i++){const x=z.x+((i+.5)/n*2-1)*z.r*.9,y=groundY(x,z.y);PIX.rect(SX(x)+OXo-4,y-1,8,2,L5.fire[1+((G.t*6+i|0)%2)]);PIX.flame(SX(x)+OXo,y+1,(8+hash2(i,z.x*9|0,2)*8)*k,FR10()+i*1.7+z.x,L5.fire);}},
 furrow(z,X,Y,k){const d=Math.cos(z.a)<0?-1:1,L=z.len*U*Math.min(1,z.t*4),hot=z.boost>1;for(let i=0;i<L;i+=2){const x=z.x+d*i/U,y=groundY(x,z.y),sx=SX(x)+OXo,b=Math.sin(i*.35)*1.5;PIX.rect(sx,y-3+b*.3,2,2,L5.earth[1]);PIX.rect(sx,y-1,2,3,L5.fire[vnoise(i*.12,G.t*2,6)>.5?(hot?4:3):2]);PIX.rect(sx,y+2,2,1,L5.earth[1]);if(i%16===0){PIX.disc(sx,y-2,3,L5.smoke[0]);PIX.px(sx,y-3,L5.fire[3]);PIX.flame(sx+4,y+1,((hot?18:10)+hash2(i,2,3)*9)*k,FR10()+i,L5.fire);}}},
 foot(z,X,Y,k){const f=Math.cos(z.a)<0?-1:1,p=L5.ash,g=groundY(z.x,z.y);if(z.t<.35){const q=z.t/.35;PIX.keep(1-q*.8);PIX.rect(X-14,g-70,24,58,p[1]);PIX.rect(X-12,g-70,8,58,p[2]);PIX.rect(X-16+(f<0?-10:0),g-14,40,14,p[1]);PIX.rect(X-16+(f<0?-10:0),g-14,40,5,p[2]);dust(X,g,8,q,34,p,2);}PIX.keep(k);PIX.ell(X-f*7,g+2,12,3,L5.smoke[0],0);PIX.ell(X+f*10,g+2,13,4,L5.smoke[0],0);PIX.ell(X+f*10,g+2,10,2,L5.hot[1+((G.t*4|0)%2)],0);for(let i=0;i<4;i++)PIX.disc(X+f*(24+i%2*2),g-1+i*1.6,2,L5.smoke[0]);},
 quilt(z,X,Y,k){const br=Math.sin(G.t*2.4)*1.6;PIX.keep(k);pQuilt(X,Y-19-br,z.r*2*U,21+br,G.t*1.2);const q=(G.t*.5)%1;PIX.keep(k*(1-q));for(let i=0;i<2;i++)SPR(['333','..3','.3.','3..','333'],X+i*13-4+q*8,Y-28-q*22-i*9,L5.ink,{s:i+1});},
 ringwatch(z,X,Y,k){const r=z.r*U;PIX.keep(k);for(let i=0;i<8;i++){const x=z.x+((i+.5)/8*2-1)*z.r*.92,sx=SX(x)+OXo,g=groundY(x,z.y),on=i===Math.floor(G.t*2)%8;PIX.rect(sx-3,g-14,7,14,L5.smoke[1]);PIX.rect(sx-3,g-14,3,14,L5.smoke[2]);PIX.disc(sx,g-17,4,L5.earth[3]);ITEM('lantern',sx+6,g-9+Math.sin(G.t*3+i),on?L5.sun:L5.hot);if(on)pStar(sx+6,g-9,11,L5.sun,G.t);}for(let i=0;i<=50;i++){if((i+(G.t*6|0))%5<2)continue;const a=Math.PI*(1+i/50);PIX.px(X+Math.cos(a)*r,Y+Math.sin(a)*r,L5.sun[3]);}}
});
/* 재의 바다: 앞으로 말려 넘어지는 물마루 */
PZONE.ashwave=(z,X,Y,k)=>{const d=z.sd,p=L5.ash,H=62*k;for(let i=0;i<76;i++){const x=X-d*(i-16),h=i<16?H*Math.sqrt(1-Math.pow((16-i)/16,2)):H*Math.pow(1-(i-16)/60,.6)*(1+Math.sin(i*.35+G.t*9)*.05),g=groundY(z.x-d*(i-16)/U,z.y),hol=i<11?Math.max(0,H*.62*Math.sqrt(1-Math.pow((11-i)/11,2))):0;for(let j=0;j<h;j++){if(j<hol&&j>5)continue;PIX.px(x,g-j,p[j>h-3?4:j>h-8?3:(Math.sin(j*.55-i*.07+Math.sin(i*.16-G.t*6)*1.6)>.5?3:j>h*.45?2:1)]);}}for(let i=0;i<6;i++)PIX.puff(X+d*(12-i*7),Y-H+Math.abs(i-1)*3+Math.sin(G.t*20+i)*2,8-i*.6,p);for(let i=0;i<9;i++)PIX.rect(X-d*(i*7-6),Y-8-hash2(i,G.fr>>2,2)*48*k,2,2,L5.fire[2+i%2]);};
/* 회오리 속 재는 불빛이 아니라 식은 재 빛 */
PSHOT.vortex=(s,X,Y)=>{const ash=s.glow==='ash',k=Math.min(1,s.t*5,(s.life-s.t)*4);PIX.twister(X,Y+12,56*k,s.r*U*.66,G.t*22,ash?L5.ash:L5.steel,ash?L5.smoke:L5.wind);if(ash){for(let i=0;i<9;i++){const a=G.t*8+i*.7,z=i/9;PIX.rect(X+Math.cos(a)*s.r*U*(.2+z*.5),Y+10-z*52*k,2,2,L5.fire[2+i%2]);}for(const d of [-1,1])PIX.puff(X+d*(14+Math.sin(G.t*9+d)*4),Y+8,6,L5.ash);}else{for(let i=0;i<4;i++){const a=G.t*9+i*1.57;PIX.crescent(X+Math.cos(a)*s.r*U*.6,Y-16-i*6,9,a,-.5,L5.steel);}dust(X,Y+12,5,(G.t*2)%1,s.r*U*.6,L5.earth,3);}};
/* 몸에 걸려 있는 동안 */
function pixHero2(h){const X=Math.round(SX(h.x,h.y)+OXo),Y=Math.round(SY(h.x,h.y)+OYo),B=h.bf||{},t=G.t;PIX.keep(1);
 if(h.quilt>0){PIX.keep(.9);pQuilt(X-(h.fl?-2:2),Y-25,18,14,t*3);PIX.keep(1);}
 if(B.clay)for(let i=0;i<3;i++)PIX.rect(X-7+i*5,Y-19+i*4,3,2,PIX.ramp('#b5764a')[3]);
 if(B.hot)for(let i=0;i<4;i++){const q=(t*1.1+i/4)%1;PIX.keep(1-q);SPR(i%2?HEART:PIX.SP.sparkS,X-12+i*8,Y-8-q*32,i%2?L5.seal:L5.sun);}
 if(B.bone){PIX.keep(1);SPR(['.3.3.3.','3434343','3434343','3444443','.34443.','..333..'],X-(h.face||1)*17,Y-34+Math.sin(t*4)*3,L5.paper,{s:h.boneHit>0?3:2});}
 if(B.turns){PIX.keep(1);ITEM('lantern',X,Y-50+Math.sin(t*3)*2,L5.sun);}PIX.keep(1);}
