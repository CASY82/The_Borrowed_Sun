/* ===== 새벽 — 이야기의 주인공. 플레이어는 곁에서 함께 걷는 길벗이다 =====
   새벽은 싸우지 않고 불씨를 지킨다. 맞지도 않고 길을 막지도 않으며, 마을에서는 말을 걸 수 있다.
   이야기 창에서 새벽이 하는 말은 모두 이 사람이 하는 말이다. */
const DAWNSAY=['불씨는 잘 있어. 넌 괜찮아?','조금만 앉았다 갈까. 재투도 다리 아플 텐데.','네가 앞에 있으면 뒤를 안 돌아봐도 돼서 좋아.','하나, 둘, 셋……. 안 셌어. 안 셌다니까.','손이 차. 예전에는 안 이랬는데.','다음은 어디야? 네가 길을 더 잘 보잖아.','고마워. 이 말 어제도 했나.'];
const DAWNSAY2=['해가 떴네. 우리가 지은 거야. 아직도 안 믿겨.','이제 내 손은 그냥 손이야. 따뜻한 건 네 손이고.','아침이야. 재투가 제일 먼저 일어났어.'];
function mkDawn(){const h=G.hero;const d={kind:'dawn',look:Object.assign({id:'dawn',wp:'lantern'},LOOK.dawn),x:h.x+1.6*(h.face||1),y:h.y,a:0,an:'idle',af:0,on:true,vy:0,spd:5};const p=nearFree(G.m,d.x,d.y);if(p){d.x=p.x;d.y=p.y;}return d;}
function updDawn(dt){const h=G.hero;let d=G.dawn;if(!d||d.m!==G.m){d=G.dawn=mkDawn();d.m=G.m;}fall(G.m,d,dt);
 /* 싸울 때는 멀찍이 물러서고, 마을에서는 나란히 선다 */const f=h.face||1,far=h.fight||G.boss?5.2:h.safe?1.5:2.6;d.side=d.side||-1;if(Math.abs(h.mvx||0)>0)d.side=-Math.sign(h.mvx);const tx=CL(h.x+d.side*far,1,G.m.w-1),dx=tx-d.x,ds=Math.abs(dx);
 d.offT=Math.abs(d.y-h.y)>2&&h.on?(d.offT||0)+dt:0;if(ds>14||d.offT>2.5){const p=nearFree(G.m,h.x+d.side*1.6,h.y);if(p){d.x=p.x;d.y=p.y;d.on=false;d.offT=0;d.fade=0;}return;}
 d.fade=Math.min(1,(d.fade==null?1:d.fade)+dt*2.5);if(ds>(d.go?.25:1.1)){d.go=1;const sp=Math.min(P.ms*1.15,2.2+ds*1.6);moveBody(G.m,d,Math.sign(dx)*Math.min(ds,sp*dt),0);d.a=dx<0?Math.PI:0;d.an='walk';d.af=((d.af||0)+dt*sp*.36)%1;}else{d.go=0;d.an='idle';d.af=((d.af||0)+dt*.4)%1;d.a=h.x<d.x?Math.PI:0;}}
function drawDawn(){const d=G.dawn;if(!d||d.m!==G.m)return;const c=humanSprite(d.look,0,d.an,d.af||0);if(d.fade>.9)shadow(d.x,d.y,.34);d.box=blit(c,d.x,d.y,0,d.fade==null?1:d.fade,Math.cos(d.a)<0);}
function talkDawn(){talk([['새벽',R.pick(questDone('m310')?DAWNSAY2:DAWNSAY)]]);}
