/* ===== 새 몸 모양 10종 (기존 도트 방식: 회색 단계로 그리고 RAMPS 색으로 다시 칠함, 흰 눈·검은 테두리는 유지) =====
   정령(wisp) · 골렘(golem) · 태엽 인형(doll) · 가면 그늘(mask) · 새(bird) · 물고기·고래(fish) · 장부(book) · 톱니(gear) · 씨앗(plant) · 등잔귀(lamp) */
const SH_C=['#d6d6de','#a4a4b2','#6e6e80','#44444f'];
function shCan(w,h){const c=mkC(w,h),x=c.getContext('2d');const px=(col,a,b,ww,hh)=>{x.fillStyle=col;x.fillRect(Math.round(a),Math.round(b),Math.max(1,Math.round(ww||1)),Math.max(1,Math.round(hh||1)));};return [c,px];}
function shEye(px,ex,ey,kind,big){const w=big?3:2;if(kind==='bound'){px('#ffffff',ex,ey+1,w,1);return;}if(kind==='tele'){px('#ffffff',ex,ey,w,w+1);px('#141020',ex+Math.floor(w/2),ey+1,1,1);return;}
  px('#ffffff',ex,ey,w,w+1);px('#141020',ex,ey+1,Math.max(1,w-1),w);px('#ffffff',ex,ey+1,1,1);}
function shEll(px,cx,cy,rx,ry,cols,y0){for(let Y=-ry;Y<=ry;Y++){const ww=Math.round(rx*Math.sqrt(Math.max(0,1-(Y*Y)/(ry*ry))));const t=(Y+ry)/(2*ry);px(t<0.3?cols[0]:t<0.7?cols[1]:cols[2],cx-ww,cy+Y,ww*2,1);}}
const SHAPES={
  wisp(kind,fi){const [c,px]=shCan(28,30),cx=14,b=[0,-1,-2,-1][fi%4],cy=13+b;for(let i=0;i<6;i++){const r=6-i,yy=cy+5+i*2,sw=Math.round(Math.sin(fi*1.6+i)*1.5);px(SH_C[1+(i>2?1:0)],cx-r+sw,yy,r*2,2);}
    shEll(px,cx,cy,7,7,SH_C);for(let i=0;i<4;i++)px(SH_C[0],cx-5+i*3,cy-8-((i+fi)%2)*2,2,3);px('#ffffff',cx-3,cy-5,2,1);shEye(px,cx-4,cy-1,kind);shEye(px,cx+2,cy-1,kind);return outlineC(c,'#05060c');},
  golem(kind,fi){const [c,px]=shCan(36,34),G=32,cx=18,s=[0,1,0,-1][fi%4],lie=kind==='bound';const by=lie?G-9:G-24;
    if(!lie){px(SH_C[2],cx-8,G-8,6,8+(s>0?0:-1));px(SH_C[2],cx+2,G-8,6,8+(s<0?0:-1));}
    px(SH_C[1],cx-10,by,20,lie?8:16);px(SH_C[0],cx-10,by,20,3);px(SH_C[2],cx-10,by+(lie?6:13),20,3);for(const [a,b2] of [[-6,5],[3,9],[-2,11]])px(SH_C[3],cx+a,by+b2*(lie?0.4:1),3,1);
    if(!lie){for(const d of [-1,1]){px(SH_C[1],cx+d*12-(d<0?3:0),by+3+s*d,4,11);px(SH_C[0],cx+d*12-(d<0?3:0),by+3+s*d,4,2);px(SH_C[2],cx+d*12-(d<0?3:0),by+12+s*d,4,3);}}
    px(SH_C[1],cx-6,by-6,12,7);px(SH_C[0],cx-6,by-6,12,2);shEye(px,cx-4,by-4,kind);shEye(px,cx+2,by-4,kind);px('#ffffff',cx-1,by+5,2,2);return outlineC(c,'#05060c');},
  doll(kind,fi){const [c,px]=shCan(28,34),G=32,cx=14,s=[0,1,0,-1][fi%4],lie=kind==='bound';if(lie){px(SH_C[1],cx-9,G-6,18,5);shEye(px,cx-6,G-6,kind);shEye(px,cx+3,G-6,kind);return outlineC(c,'#05060c');}
    const hop=kind==='leap'?-2:0;px(SH_C[2],cx-4,G-6+hop,3,6);px(SH_C[2],cx+1,G-6+hop,3,6);px(SH_C[1],cx-6,G-17+hop,12,11);px(SH_C[0],cx-6,G-17+hop,12,2);px('#ffffff',cx-1,G-14+hop,2,2);px('#ffffff',cx-1,G-10+hop,2,2);
    for(const d of [-1,1])px(SH_C[1],cx+d*7-(d<0?2:0),G-15+hop+(d*s>0?1:0),3,7);
    px(SH_C[1],cx-6,G-28+hop,12,11);px(SH_C[0],cx-6,G-28+hop,12,3);shEye(px,cx-4,G-24+hop,kind);shEye(px,cx+2,G-24+hop,kind);px(SH_C[3],cx-1,G-19+hop,2,1);
    const k=(fi%2);px(SH_C[3],cx+6,G-13+hop,4,1);px(SH_C[2],cx+9,G-15+hop-k,2,5);px(SH_C[2],cx+8,G-15+hop+k*4,4,1);return outlineC(c,'#05060c');},
  mask(kind,fi){const [c,px]=shCan(30,34),cx=15,b=[0,-1,-2,-1][fi%4],top=4+b;for(let i=0;i<22;i++){const ww=Math.round(5+i*0.42),sw=i>14?Math.round(Math.sin(fi*1.3+i*0.7)*1.5):0;px(i<6?SH_C[2]:SH_C[3],cx-ww+sw,top+6+i,ww*2,1);}
    for(let i=0;i<5;i++)px(SH_C[3],cx-11+i*5,top+27+((i+fi)%2),3,2);shEll(px,cx,top+7,6,6,['#f0f0f4',SH_C[0],SH_C[1]]);
    if(kind==='bound'){px('#141020',cx-4,top+6,3,1);px('#141020',cx+1,top+6,3,1);}else{px('#141020',cx-4,top+5,3,3);px('#141020',cx+1,top+5,3,3);if(kind==='tele'){px('#ffffff',cx-3,top+6,1,1);px('#ffffff',cx+2,top+6,1,1);}}
    px('#141020',cx-2,top+10,4,1);px(SH_C[1],cx-6,top+1,12,1);return outlineC(c,'#05060c');},
  bird(kind,fi){const [c,px]=shCan(34,26),cx=17,cy=14,f=kind==='bound'?0:[0,-4,-6,-3][fi%4];shEll(px,cx,cy,8,5,SH_C);
    if(kind!=='bound')for(const d of [-1,1]){for(let i=0;i<9;i++){const yy=cy-2+f*(i/9);px(i%3===2?SH_C[2]:SH_C[1],cx+d*(4+i),yy,1,5-Math.floor(i/3));}px(SH_C[0],cx+d*5,cy-2+f*0.3,4,1);}
    px(SH_C[1],cx+6,cy-6,6,5);px(SH_C[0],cx+6,cy-6,6,2);px('#ffd890',cx+12,cy-4,3,2);shEye(px,cx+8,cy-5,kind);for(let i=0;i<3;i++)px(SH_C[2],cx-10-i*2,cy-1+i,3,1);px('#ffffff',cx-2,cy-3,3,1);return outlineC(c,'#05060c');},
  fish(kind,fi){const [c,px]=shCan(40,24),cx=20,cy=12,sw=[0,1,0,-1][fi%4];shEll(px,cx,cy,12,6,SH_C);for(let i=0;i<6;i++)px(SH_C[1],cx+12+i,cy-i*0.8-1+sw,1,2+i*0.6);for(let i=0;i<6;i++)px(SH_C[1],cx+12+i,cy+1+sw,1,2+i*0.4);
    px(SH_C[0],cx-2,cy-9,5,3);for(let i=0;i<5;i++)px('#ffffff',cx-6+i*3,cy-2+(i%2),1,1);shEye(px,cx-9,cy-2,kind,true);px(SH_C[3],cx-12,cy+2,4,1);px(SH_C[2],cx-3,cy+4,8,1);return outlineC(c,'#05060c');},
  book(kind,fi){const [c,px]=shCan(32,28),G=26,cx=16,lie=kind==='bound',f=lie?0:[0,1,2,1][fi%4],by=lie?G-6:G-16-(kind==='leap'?3:0);
    px(SH_C[2],cx-1,by,2,lie?5:14);for(const d of [-1,1]){const lift=d>0?f:-f;for(let i=0;i<11;i++)px(i%3?'#e8e8ee':SH_C[0],cx+d*(1+i)-(d<0?1:0),by+1-Math.round(lift*(i/11)),1,lie?4:12);px(SH_C[1],cx+d*12-(d<0?1:0),by+1-lift,1,lie?4:12);}
    for(let r=0;r<4&&!lie;r++)px('#141020',cx-9,by+4+r*2,6,1);if(!lie){px(SH_C[3],cx+3,by+4,6,1);px(SH_C[3],cx+3,by+7,4,1);}
    shEye(px,cx-7,by+(lie?1:-0),kind);shEye(px,cx+4,by+(lie?1:-0),kind);if(!lie){px(SH_C[2],cx-6,G-2,2,2);px(SH_C[2],cx+4,G-2,2,2);}return outlineC(c,'#05060c');},
  gear(kind,fi){const [c,px]=shCan(32,32),G=30,cx=16,cy=G-12,rot=(fi%4)*Math.PI/8;for(let i=0;i<8;i++){const a=rot+i*Math.PI/4;px(SH_C[1],cx+Math.cos(a)*11-2,cy+Math.sin(a)*11-2,4,4);}
    shEll(px,cx,cy,10,10,SH_C);shEll(px,cx,cy,5,5,[SH_C[2],SH_C[2],SH_C[3]]);px(SH_C[0],cx-1,cy-9,2,4);if(kind==='bound'){px('#ffffff',cx-4,cy,3,1);px('#ffffff',cx+1,cy,3,1);}else{shEye(px,cx-4,cy-2,kind);shEye(px,cx+2,cy-2,kind);}
    px('#ffffff',cx+5,cy-7,2,1);return outlineC(c,'#05060c');},
  plant(kind,fi){const [c,px]=shCan(30,32),G=30,cx=15,s=[0,1,0,-1][fi%4],lie=kind==='bound';if(!lie)for(let i=0;i<4;i++)px(SH_C[2],cx-6+i*4,G-4+((i+fi)%2),2,4);
    const top=lie?G-10:G-20;shEll(px,cx,top+7,9,lie?4:8,SH_C);for(let i=0;i<5;i++)px(SH_C[0],cx-6+i*3,top+2+((i)%2)*2,1,1);
    if(!lie){px(SH_C[2],cx+s,top-6,2,6);px(SH_C[1],cx+s-5,top-8,5,3);px(SH_C[1],cx+s+2,top-9,5,3);px(SH_C[0],cx+s-5,top-8,5,1);}
    shEye(px,cx-5,top+5,kind);shEye(px,cx+2,top+5,kind);px(SH_C[3],cx-1,top+10,3,1);return outlineC(c,'#05060c');},
  lamp(kind,fi){const [c,px]=shCan(28,34),G=32,cx=14,s=[0,1,0,-1][fi%4],lie=kind==='bound',top=lie?G-12:G-26-(kind==='leap'?2:0);
    if(!lie){px(SH_C[2],cx-5,G-5,3,5);px(SH_C[2],cx+2,G-5,3,5);}px(SH_C[2],cx-7,top+3,14,2);px(SH_C[1],cx-8,top+5,16,lie?6:15);px(SH_C[0],cx-8,top+5,16,2);for(let i=0;i<3;i++)px(SH_C[2],cx-8,top+9+i*4,16,1);
    px(SH_C[2],cx-6,top+(lie?11:20),12,2);const fl=[0,-1,1,0][fi%4];px('#ffe8b0',cx-2+fl,top-3,4,5);px('#ffffff',cx-1+fl,top-4,2,3);
    shEye(px,cx-5,top+10,kind);shEye(px,cx+2,top+10,kind);if(!lie)px(SH_C[3],cx-2,top+16,4,1);return outlineC(c,'#05060c');}};
function shapeFrame(base,kind,fi,s){const c=SHAPES[base](kind,fi);if(!s||Math.abs(s-1)<0.05)return c;const w=Math.round(c.width*s),h=Math.round(c.height*s),o=mkC(w,h),x=o.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(c,0,0,w,h);return o;}
const _blobFrame_sh=blobFrame;blobFrame=function(vk,kind,fi,s){if(SHAPES[vk])return shapeFrame(vk,kind,fi,s);const R=RAMPS[vk];if(R&&SHAPES[R.base])return rampCanvas(shapeFrame(R.base,kind,fi,s),R.ramp);return _blobFrame_sh(vk,kind,fi,s);};
/* 이름으로 몸 모양 고르기: 색을 다시 칠하는(RAMPS) 몹만 바꾼다. 날지 않는 몹에게 나는 몸은 주지 않는다 */
const SHAPE_RULES=[[/도깨비불|불씨|불꽃|혼불|빛 알갱이/,'wisp',true],[/고래|물결|물고기|해구 녹틸|해파리/,'fish',true],[/학|뻐꾸기|깃털|둥지|새\b|까마귀/,'bird',true],
  [/등잔귀|연등/,'lamp',false],[/인형/,'doll',false],[/가면|커튼|그림자|그늘 배우|소리 파는/,'mask',null],[/장부|낱장|대본|원장|책/,'book',null],[/톱니|초침|주판|모래시계|시계/,'gear',false],
  [/씨앗|버섯|새싹/,'plant',false],[/지기|지키는|소품 상자|골렘|돌덩이|석상/,'golem',false]];
function applyShapes(){const n={};for(const id in MOBS){const m=MOBS[id],R=RAMPS[m.vk];if(!R||m.vk==='kd_boss')continue;const name=m.name.replace(/^짙은 /,'');
    for(const [re,sh,fly] of SHAPE_RULES){if(!re.test(name))continue;if(fly===true&&!m.fly)continue;if(fly===false&&m.fly)continue;R.base=sh;n[sh]=(n[sh]||0)+1;break;}}return n;}
/* 이름만으로는 안 갈리는 확장 몹은 직접 지정 (기존 1~3부 스토리 몹의 모양은 그대로) */
const SHAPE_SET={doll:['f13a'],gear:['f17a','f13b','as_b','f16c'],mask:['f16b','f16boss','f24boss','nx_boss','awguard','f18boss'],golem:['f14boss','kd_f','f14a','f08a'],
  book:['f22c','f25a','f12c','f07c','f22a','f18b'],lamp:['f09c','hr_f'],wisp:['f03b','f23b','f25b'],bird:['f10b','f21b'],fish:['f20b','f10boss','f20boss']};
function applyShapeSet(){for(const sh in SHAPE_SET)for(const id of SHAPE_SET[sh])for(const k of [id,id+'_e']){const m=MOBS[k];if(m&&RAMPS[m.vk])RAMPS[m.vk].base=sh;}}
const SHAPE_COUNT=applyShapes();applyShapeSet();
