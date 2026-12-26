/* ===== 몬스터 그림 — 몸 계열 11 × 몬스터 54종 · 우두머리 24 ===== */
const EYE='#1c181e',HOT='#ff8a3a';
function mobModel(P,id,fam,c,an,f){const [a,b,d]=c,s=Math.sin(f*TAU),q=Math.cos(f*TAU),wk=an==='walk',at=an==='atk',k=at?(f<.5?-f*2:1-(f-.5)*2*.4):0;const eyes=(x,z,w,col,sz)=>{P.dot(x,-w,z,col||EYE,sz||2);P.dot(x,w,z,col||EYE,sz||2);};
 const M={
 blob(){const h=7+s*.7+(at?k*2.4:0),r=7.6-s*.35;
   if(id==='ink_blot'){P.ball(0,0,2,9+s,a,.45);P.ball(2,0,6+(at?6:0)+s,5,a,1.1);P.ball(-4,4,3,3,b,.7);P.ball(3,-6,2,2.4,b,.6);eyes(6,8+(at?6:0),2,'#e8e4f0');return;}
   if(id==='white_smoke'||id==='yellow_smoke'||id==='sweet_fog'){for(let i=0;i<7;i++){const A=i/7*TAU+f*TAU*.16;P.ball(Math.cos(A)*8,Math.sin(A)*8,5+Math.sin(A*2+f*TAU)*2,5.5,i%2?a:b,.8);}P.ball(0,0,10+s,7,b,.85);if(id!=='white_smoke')eyes(5,11,2.4,d);else eyes(5,11,2.4,EYE,1);return;}
   if(id==='tar_glass'){P.ball(0,0,4,9.5,a,.6);P.ball(1,0,8+s,6,a,.95);P.ball(-3,-4,10,2.6,b,1.3);P.ball(3,3,11,2,b,1.5);P.ball(4,0,5,2.4,d,.6,1);eyes(6,10,2,HOT);return;}
   P.ball(0,0,h,r,a,.95+s*.04);P.ball(-3.5,3.2,h+3.5,4,b);P.ball(-1,-4.4,h+2,3.4,a);P.ball(-4,-1,2.6,4,d,.7);P.ball(3,4.5,2.4,2.8,d,.7);
   if(id==='cough_lump'){P.ball(5,-1,h-1,2+(at?-k*3:0)+s*.4,d,1,1);P.ball(-2,3,h+6,1.8,d,1,1);}
   eyes(r-.6,h+1.4,2.4);if(id==='ash_dust')P.ball(r-1,0,h-2.6,1.5,EYE,.7);},
 crawler(){const n=id==='glass_walker'?3:3,L=id==='glass_walker'?11:6,z0=id==='glass_walker'?11:6;
   if(id==='bone_gnawer'){for(let i=0;i<5;i++)P.ball(-i*3+5,Math.sin(f*TAU+i)*1.2,3.2+(i===1?1:0),3.3-i*.3,i%2?b:a,.9);P.ball(8,0,3.6,2.7,a);eyes(10,4.4,1.2,EYE,1);P.cap(9,-1.5,2.6,12,-.6,2,.8,.4,d);P.cap(9,1.5,2.6,12,.6,2,.8,.4,d);return;}
   for(const y of [-1,1])for(let i=0;i<n;i++){const ph=Math.sin(f*TAU+i*2.1+(y>0?0:Math.PI)),x=(i-1)*5;P.cap(x,y*4,z0-1,x*1.2+ph,y*(L*.8),z0+2,1.3,1,d);P.cap(x*1.2+ph,y*(L*.8),z0+2,x*1.4+ph*2,y*(L+2),Math.max(0,ph)*1.6+.5,1,.7,d);}
   P.ball(0,0,z0+.5,6.6,a,.72);
   if(id==='ash_crab'){P.ball(-1.5,0,z0+4.5,6,d,.8);P.ball(-3,2,z0+7,2.8,'#c9c4bd',.8);}
   if(id==='salt_beetle'){P.ball(-1.5,0,z0+3,6.2,a,.8);for(const p of [[-3,0,8],[-1,-3,7],[-1,3,7],[-5,2,6]])P.cap(p[0],p[1],z0+3,p[0]-1.5,p[1]*1.3,z0+p[2],1.6,.4,c[0]);}
   if(id==='shard_crab'){for(const p of [[-2,-3,7],[-3,3,8],[0,0,9],[-5,0,6]])P.cap(p[0],p[1],z0+2,p[0]-1,p[1]*1.2,z0+p[2],3,.9,p[1]>0?b:a);P.dot(-1,0,z0+9,'#3f6f94',2);}
   if(id==='coral_husk'){for(const p of [[-2,0,10],[0,-4,8],[1,4,8],[-5,-2,7],[-5,3,7]]){P.cap(p[0],p[1],z0+1,p[0],p[1]*1.4,z0+p[2],1.6,1,b);P.ball(p[0],p[1]*1.4,z0+p[2],1.6,a);}}
   if(id==='glass_walker'){P.ball(-1,0,z0+6,6.2,b,1);P.ball(3,0,z0+6,3.4,'#e8fbff',1,1);P.ball(4.6,0,z0+6,1.5,at?'#fff2b0':d,1,at?1:0);return;}
   const cl=at?4:0;for(const y of [-1,1]){P.cap(5,y*4,z0,9+cl,y*(5-cl*.5),z0+1.5,1.5,1.4,b);P.ball(10.5+cl,y*(4.4-cl*.5),z0+2,2.6,b,.8);}eyes(6.5,z0+3.6,1.6);},
 flyer(){const z=16+s*1.6-(at&&f>.5?8:0),fl=Math.sin(f*TAU*2);
   if(id==='hush_fish'){for(let i=0;i<3;i++){const o=[[0,0,0],[-5,5,3],[-6,-5,-2]][i];const y=o[1]+Math.sin(f*TAU+i)*1.4;P.cap(o[0]+4,y,z+o[2],o[0]-3,y,z+o[2],2.2,1,i?b:a);P.tri([o[0]-3,y,z+o[2]],[o[0]-7,y+1,z+o[2]+3],[o[0]-7,y-1,z+o[2]-3],d);P.dot(o[0]+5,y,z+o[2]+.6,EYE,1);}return;}
   if(id==='lens_splinter'){P.cap(0,-5,z-4,0,4,z+5,4,1,a);P.cap(0,-1,z-6,1,-4,z+6,3,.6,b);P.cap(-2,4,z-3,0,2,z+8,2.4,.4,d);P.dot(2,0,z,'#ffffff',2);return;}
   if(id==='folded_light'){P.tri([5,0,z],[-6,-9,z+5+fl*2],[-3,0,z-2],a,.8);P.tri([5,0,z],[-6,9,z+5+fl*2],[-3,0,z-2],b,.7);P.tri([2,0,z+1],[-8,0,z+7],[-4,0,z-4],d,.6);P.dot(4,0,z+1,'#fff6d0',2);return;}
   const moth=/moth/.test(id),wl=id==='soot_moth'?7:11;P.cap(4,0,z,-5,0,z-1,moth?2.4:3,1.6,moth?d:a);
   for(const y of [-1,1]){const u=fl*6;P.tri([3,y*1.5,z+1],[-3,y*wl,z+3+u],[-5,y*2,z],moth?a:a,.68);P.tri([-1,y*wl*.8,z+2+u*.8],[-3,y*wl*1.12,z+3+u*1.2],[-6,y*wl*.7,z+1+u*.6],b,.4);if(moth){P.tri([-2,y*1.5,z],[-8,y*wl*.7,z-1+u*.5],[-6,y*1,z-2],b,.55);P.dot(-2,y*wl*.6,z+2+u*.6,d,1);}}
   P.ball(6,0,z+1.4,moth?2.2:2.8,moth?d:a);if(!moth)P.cap(8,0,z+1,10.6,0,z+.2,1.1,.5,id==='kiln_bat'?b:d);if(id==='kiln_bat')for(const y of [-1.5,1.5])P.cap(6,y,z+3,5.4,y*1.4,z+6.4,1.2,.4,a);eyes(7.6,z+2,1.2,id==='kiln_bat'?HOT:EYE,1);},
 quad(){const big=id==='sawim_beast'?1.35:id==='moss_boar'?1.15:1,low=id==='red_mole';const z=low?6:9*big,leg=an==='idle'?0:s;
   const T=id==='sawim_beast'?[[6,-1],[6,1],[2,-1],[2,1],[-3,-1],[-3,1],[-7,-1],[-7,1]]:[[5.5,-1],[5.5,1],[-5.5,-1],[-5.5,1]];
   T.forEach((t,i)=>{const h=wk?Math.sin(f*TAU+(i%2?Math.PI:0)+(i>>1)*1.7)*3:0;P.cap(t[0],t[1]*3.2*big,z,t[0]+h*.5,t[1]*3.6*big,z*.5,2.2*big,1.6*big,a);P.cap(t[0]+h*.5,t[1]*3.6*big,z*.5,t[0]+h,t[1]*3.6*big,Math.max(1,h*.4+1),1.6*big,1.3*big,d);});
   P.cap(6*big,0,z+2+(at?k:0),-6*big,0,z+1.5,4.6*big,4.2*big,a);
   const hx=11*big+(at?k*3:0),hz=z+(low?1:5.5*big);P.cap(6*big,0,z+3,hx-1,0,hz,3.2*big,2.8*big,a);P.ball(hx,0,hz,3.7*big,a);P.cap(hx+1,0,hz-.8,hx+4.8*big,0,hz-1.6,2.2*big,1.4*big,low?c[1]:b);
   if(id==='salt_ram'){P.ball(-1,0,z+4,6.4,b,.8);for(const y of [-1,1]){P.cap(hx-1,y*2.4,hz+2.4,hx-3,y*6,hz+3.5,2,1.6,b);P.cap(hx-3,y*6,hz+3.5,hx+2,y*7,hz+.5,1.6,.6,b);}}
   if(id==='moss_boar'){P.ball(-2,0,z+6,6.5,b,.6);P.ball(-3,2,z+8,4,'#7f9a4c',.7);P.ball(1,-3,z+7,3.4,a,.7);for(const y of [-1,1])P.cap(hx+3,y*2,hz-2,hx+5.6,y*2.6,hz+1.5,.9,.4,d);}
   if(id==='frost_wolf'||id==='long_night_dog'||id==='clay_hound'){for(const y of [-1,1])P.cap(hx-1,y*1.9,hz+2.4,hx-1.6,y*2.4,hz+6,1.4,.4,id==='clay_hound'?b:a);P.cap(-8,0,z+3,-13,s*2,z+6+(id==='long_night_dog'?2:0),1.9,.7,b);if(id==='frost_wolf')for(let i=0;i<5;i++)P.cap(4-i*2.6,0,z+5.5,2.6-i*2.6,0,z+10,1.4,.3,d);}
   if(id==='clay_hound'){for(let i=0;i<4;i++)P.dot(3-i*3,3.8,z+3+(i%2)*2,d,1);}
   if(low){for(const y of [-1,1]){P.cap(8,y*4,4,13+(at?3:0),y*5,2,2,1.4,b);for(let i=-1;i<2;i++)P.cap(13+(at?3:0),y*5+i,2,16+(at?3:0),y*5+i*1.4,1,.7,.3,d);}}
   if(id==='sawim_beast'){P.ball(-2,0,z+6,6,d,.8);P.ball(3,3,z+5,3.6,b);}
   eyes(hx+2.4*big,hz+1.2*big,1.6*big,id==='long_night_dog'?'#ffcf5a':id==='sawim_beast'?EYE:EYE,id==='sawim_beast'?2:id==='long_night_dog'?2:1);},
 biped(){const t=id;const bend=t==='knocking_ash'?.9:t==='limping_sawim'?.25:t==='ice_sleeper'?1:.35,z=an==='walk'?Math.abs(s)*1:s*.3,sw=wk?s*4:0,tilt=t==='limping_sawim'?3:0;
   if(t==='ice_sleeper'&&an==='idle'){P.ball(0,0,6,8,a,.85);P.ball(3,-2,10,4.5,b,.9);P.cap(4,4,6,9,3,2,1.8,1.4,b);P.cap(-3,-4,9,-4,-5,14,2,.4,d);P.cap(-4,3,9,-6,4,13,1.8,.4,b);return;}
   if(t==='late_echo'){for(let i=0;i<5;i++)P.cap(-1,Math.sin(f*TAU+i)*1.6,3+i*4,-1,Math.sin(f*TAU+i+1)*1.6,6+i*4,5-i*.4,4.6-i*.4,i%2?b:a);P.ball(1,Math.sin(f*TAU+5)*1.4,26,4.4,b);eyes(5,26,1.6,d);P.cap(0,-5,17,5+(at?6:0),-7,14,1.6,1.2,b);P.cap(0,5,17,5+(at?6:0),7,14,1.6,1.2,b);return;}
   for(const y of [-1,1]){const g=sw*y,sh=t==='limping_sawim'&&y>0?.8:1;P.cap(0,y*2.6,12*sh,g,y*2.8,2,2.6,2.2,t==='hollow_miner'?a:d);P.ball(g+1,y*2.8,1.6,2.4,d,.7);}
   const bx=bend*7,cz=21+z-bend*3;P.cap(0,tilt*.3,11+z,bx,tilt,cz,4.6,4.4,a);P.ball(bx*.6-2.4,tilt*.6,cz-3,3.8,b,.9);
   const hx=bx*1.6+1,hz=cz+7-bend*4;P.ball(hx,tilt*1.3,hz,4.3,t==='chisel_shade'?a:b);
   const ar=(y,ex,ez,hx2,hz2,col,w)=>{P.cap(bx,y*4.6+tilt,cz+1,ex,y*6.4+tilt,ez,1.9,1.6,a);P.cap(ex,y*6.4+tilt,ez,hx2,y*5.2+tilt,hz2,1.6,w||1.3,col||b);P.ball(hx2,y*5.2+tilt,hz2,1.9,col||b,.8);};
   if(t==='empty_palms'){const u=at?6:0;ar(-1,6,cz-6,12+u,cz-4+s);ar(1,6,cz-6,12+u,cz-4-s);P.ball(12.6+u,-5.2,cz-2.6,1.5,HOT,.6,at?1:0);P.ball(12.6+u,5.2,cz-2.6,1.5,HOT,.6,at?1:0);}
   else if(t==='hollow_miner'){ar(-1,4,cz-5,6,cz-8);const u=at?(f<.5?9:-7):0;ar(1,5,cz-3+u*.5,9,cz+u);P.cap(9,5,cz+u,14,5,cz+u+6,.9,.9,'#6a4e38');P.cap(11,5,cz+u+8,17,5,cz+u+4,1.4,.5,'#8a8f98');P.ball(hx,0,hz+3,4.6,d,.6);P.ball(hx+4,0,hz+3,1.8,'#ffcf6a',1,1);}
   else if(t==='turn_singer'){ar(-1,3,cz-5,5,cz-9);ar(1,3,cz-5,5,cz-9);P.ball(hx+3.6,0,hz-1,1.5+Math.abs(s),EYE);P.cap(0,0,10,0,0,3,5,6,d);return;}
   else if(t==='chisel_shade'){ar(-1,4,cz-5,8,cz-7);const u=at?(f<.5?-3:8):0;ar(1,6,cz-3,10+u,cz-2);P.cap(10+u,5,cz-2,18+u,4,cz-4,2,.5,'#c9a27a');}
   else if(t==='me_first'){ar(-1,3,cz-5,4,cz-9);ar(1,2,cz+7,3,cz+14+s);}
   else if(t==='white_sandman'){const u=at?6:0;ar(-1,4,cz-4,8+u,cz-3);ar(1,4,cz-4,8+u,cz-3);P.cap(0,0,8,0,0,1,6,8.5,c[0]);}
   else if(t==='knocking_ash'){ar(-1,3,cz-7,3,cz-13);ar(1,7,cz-2,13+(at?s*3:0),cz);}
   else {const u=at?5:0;ar(-1,3,cz-5,5+u,cz-10+u);ar(1,3,cz-5,5+u,cz-10+u);}
   if(t!=='hollow_miner')eyes(hx+3.8,hz,1.7,t==='ice_sleeper'?'#2f6f94':EYE,2);if(t==='ice_sleeper'){P.cap(bx-2,-3,cz,bx-5,-4,cz+7,1.8,.4,d);P.cap(bx-2,3,cz,bx-5,4,cz+8,1.8,.4,b);}},
 tower(){if(id==='cold_stone'){const u=at?k*2:s*.6;P.box(-6,-6,2,6,6,14+u,a,(F,x,y)=>F&&((x+y*1.7)%7<.7)?-.2:0);P.box(-4.5,-4.5,14+u,4.5,4.5,20+u,c[2]);P.dot(6.4,2,10,b,2,3);P.dot(6.4,-3,10,b,2,3);P.dot(2,6.4,10,b,2,3);P.dot(-3,6.4,10,b,2,3);return;}
   if(id==='brick_lump'){for(let i=0;i<4;i++){const o=(i%2?1.4:-1.2)+(wk?Math.sin(f*TAU+i)*1:0);P.box(-7+o,-6-o*.5,i*6,6+o,6-o*.5,i*6+5.6,i%2?a:b,(F,x,y)=>F===0?0:((x+(y>2.8?3:0))%6<.6||y%2.8<.5)?-.22:0);}P.dot(7,-2,19,EYE,2,4);P.dot(7,3,19,EYE,2,4);P.dot(-2,7,19,EYE,2,4);P.dot(3,7,19,EYE,2,4);return;}
   if(id==='dead_lantern'){P.cap(0,0,0,1,1,17,3.2,2.2,'#6a5440');for(let i=0;i<6;i++){const A=i/6*TAU,r=9+s*.4;P.cap(1,1,15,Math.cos(A)*r,Math.sin(A)*r,22+(i%2)*3,1.4,.8,'#6a5440');P.ball(Math.cos(A)*r,Math.sin(A)*r,24+(i%2)*3,4,i%2?a:b,.75);P.cap(Math.cos(A)*r,Math.sin(A)*r,20,Math.cos(A)*r,Math.sin(A)*r,16,.5,.5,'#4a4038');P.ball(Math.cos(A)*r,Math.sin(A)*r,14+(at?k*2:s*.5),2.3,at?d:'#6a6258',1.1,at?1:0);}P.dot(4,1,12,EYE,2,3);P.dot(1,4,12,EYE,2,3);return;}
   if(id==='palm_reed'){for(let i=0;i<6;i++){const A=i/6*TAU+.4,w=Math.sin(f*TAU+i)*1.8,h=16+(i%3)*5+(at?6:0);const x=Math.cos(A)*5,y=Math.sin(A)*5;P.cap(x*.5,y*.5,0,x+w,y,h*.6,2.2,1.6,i%2?a:c[2]);P.cap(x+w,y,h*.6,x+w*2,y,h,1.6,1.2,i%2?b:a);P.ball(x+w*2,y,h+1.5,2.6,b,.8);for(let j=-1;j<2;j++)P.cap(x+w*2,y,h+2,x+w*2+j*2.2,y-j*2.2,h+6,.9,.6,b);}return;}
   /* scarecrow */P.cap(0,0,0,0,0,30,1.2,1.2,d);P.cap(0,-11,21+s*.5,0,11,21-s*.5,1.3,1.3,d);P.cap(0,0,22,0,0,12,3.6,4.8,a);for(const y of [-9,9])P.cap(0,y*.6,21,0,y,16,2,2.6,a);for(const y of [-11,11])for(let i=0;i<3;i++)P.cap(0,y,21,i-1,y*1.2,16+i,.6,.4,'#dcc77a');P.ball(0,0,28,4.4,b);P.cyl(0,0,31,32,7,6,c[2]);P.cyl(0,0,32,37,4,2.4,c[2]);eyes(4,28,1.6,EYE,2);},
 hand(){const z=an==='idle'?s*1:0;if(id==='net_tangle'){for(let i=-3;i<=3;i++){P.cap(i*2.6,-8,2+z,i*2.4+s,8,3+Math.abs(3-Math.abs(i))*1.6,.8,.8,i%2?a:b);P.cap(-8,i*2.6,2,8,i*2.4,3+Math.abs(3-Math.abs(i))*1.6,.8,.8,i%2?b:a);}P.ball(0,0,6+z,4,a,.8);eyes(4,8,2,'#e8e0c8');return;}
   if(id==='empty_ring'){for(const o of [-6,6])for(let i=0;i<16;i++){const A=i/16*TAU;P.ball(Math.cos(A)*6*Math.cos(f*TAU*.5+o),o+Math.cos(A)*5*Math.sin(f*TAU*.5+o)*.5,14+Math.sin(A)*6+s,1.7,i%4===0?d:a);}for(let i=0;i<4;i++)P.ball(0,-3+i*2,14+s+(i%2),1.2,b);return;}
   if(id==='drifting_oar'){const A=(at?f*TAU:s*.35);P.cap(-10*Math.cos(A),-10*Math.sin(A),10,8*Math.cos(A),8*Math.sin(A),13,1.4,1.4,a);P.cap(8*Math.cos(A),8*Math.sin(A),13,16*Math.cos(A),16*Math.sin(A),14,2,4,b);P.dot(12*Math.cos(A),12*Math.sin(A),16,d,2,3);return;}
   /* 뼈 손 */const u=at?(f<.5?-4:7):0;P.cap(-8+u,0,6,-2+u,0,12+z,3.2,4.6,a);P.ball(1+u,0,14+z,7,a,.95);for(let i=0;i<4;i++){const y=(i-1.5)*3.6;P.cap(3+u,y,18+z,6+u,y*1.2,24+z+(i%3),2,1.7,b);P.cap(6+u,y*1.2,24+z+(i%3),7+u+(at?3:0),y*1.25,29+z+(i%3),1.7,1.2,a);}P.cap(2+u,-6,12,7+u,-11,16+z,2.2,1.5,b);},
 jar(){if(id==='rocking_cradle'){const r=s*3;for(const x of [-6,6])for(let i=-3;i<=3;i++)P.ball(x,i*2.6,2+i*i*.28+(i*r*.12),1.4,d);P.box(-8,-6,6+r*.2,8,6,14+r*.2,a,(F,x,y)=>F===0?(x>1.6&&x<14.4&&y>1.6&&y<10.4?-.55:0):(x%4<.6?-.2:0));P.ball(-7,0,17+r*.2,4.4,b,.9);P.dot(9,-2,11,EYE,2,3);P.dot(9,3,11,EYE,2,3);return;}
   if(id==='seed_talker'){P.ball(0,0,7,9,a,1.1);P.ball(-1,0,15,5,a,1);P.cap(-1,0,18,-3,2+s,25,1.4,.6,'#7f9a5a');P.tri([-3,2+s,25],[-9,6+s,28],[-4,0,20],'#8fae6a',.7);P.ball(8,0,7,1+Math.abs(s)*2+(at?1.6:0),EYE,.9);P.cap(6,-3,11,7.6,-1.6,11,.7,.7,d);P.cap(6,3,11,7.6,1.6,11,.7,.7,d);P.ball(0,0,1,11,b,.4);return;}
   for(const y of [-1,1]){const g=wk?s*y*3.4:0;P.cap(0,y*3,6,g,y*3.4,1,1.8,1.5,'#8a837c');}const sh=at?k*1.2:0;P.ball(sh,0,12+Math.abs(s)*.5,7.4,a,1.06);P.cyl(sh,0,18,21,4.4,5,a);P.cyl(sh,0,20.6,21.4,3.6,3.4,'#2a2426');for(let i=0;i<14;i++){const A=i/14*TAU;P.dot(sh+Math.cos(A)*7.3,Math.sin(A)*7.3,13,b,1,1);P.dot(sh+Math.cos(A)*7.2,Math.sin(A)*7.2,10.4,i%2?c[2]:b,1,1);}},
 orb(){if(id==='flare_mite'){const z=8+Math.abs(s)*4;P.ball(0,0,z,4.6,a,1,1);P.ball(0,0,z+3,2.8,c[2],1.3,1);for(let i=0;i<4;i++){const A=i/4*TAU+f*3;P.cap(Math.cos(A)*3,Math.sin(A)*3,z,Math.cos(A)*8,Math.sin(A)*8,z+3+s,1.4,.4,b,1);}eyes(4.4,z+1,1.4,'#5a2018',2);return;}
   const z=11+s*1.3;P.ball(0,0,z,9.2,a);for(let i=0;i<13;i++){const A=i*1.7+f*.6,u=((i*37)%17)/17*2-1,r=Math.sqrt(1-u*u)*9.3;P.dot(Math.cos(A)*r,Math.sin(A)*r,z+u*9.3,i%3?'#ff6a34':'#ffc05a',1+(i%2),.6);}P.ball(-3,4,z+5,2.6,b,.8);},
 serpent(){const n=9;for(let i=n;i>=0;i--){const x=8-i*3.6,y=Math.sin(f*TAU+i*.8)*3.4,z=4+(i<3?(3-i)*(at?5:2.4):0);P.ball(x,y,z,(4.4-i*.32),i%3===1?b:a,.95);if(id==='root_creeper'&&i%2)P.cap(x,y,z+2,x-1,y+(i%4-1.5)*3,z+7,.9,.4,c[2]);}const z=4+(at?15:7.2);P.ball(10,Math.sin(f*TAU)*3.4,z,4.4,a,.9);P.cap(11,Math.sin(f*TAU)*3.4,z-1,15,Math.sin(f*TAU)*3.4,z-1.5,2.2,1,b);P.dot(13,Math.sin(f*TAU)*3.4-2,z+1.6,HOT,2);P.dot(13,Math.sin(f*TAU)*3.4+2,z+1.6,HOT,2);},
 giant(){const sw=wk?s*6:0;for(const y of [-1,1]){P.cap(0,y*5,26,sw*y*.5+2,y*6,13,2.6,2.2,a);P.cap(sw*y*.5+2,y*6,13,sw*y,y*6,1,2.2,2.6,b);}P.cap(0,0,25,3,0,46,2.6,2.6,a);for(let i=0;i<5;i++)for(const y of [-1,1]){P.cap(1+i*.4,0,30+i*3.6,6+i*.3,y*8,29+i*3.8,1.6,1.2,i%2?a:b);P.cap(6+i*.3,y*8,29+i*3.8,11,y*2.5,27+i*3.8,1.2,.7,a);}for(const y of [-1,1]){const u=at?(f<.5?10:-6):0;P.cap(3,y*7,46,5,y*12,34+u*.5,2,1.7,a);P.cap(5,y*12,34+u*.5,11,y*11,22+u,1.7,1.4,b);P.ball(11.6,y*11,21+u,3,a,.9);}P.ball(6,0,52+s*.6,5.4,a,1.05);P.cap(8,0,49,10,0,48,3,2.4,b);eyes(10.6,53,2,EYE,3);}
 };M[fam]();}
const MOB_SIZE={giant:[70,86,20],biped:[54,58,14],tower:[52,56,16],hand:[56,56,18],serpent:[76,52,22],flyer:[56,56,18],quad:[62,50,18],crawler:[56,46,16],blob:[44,40,14],jar:[48,46,14],orb:[42,38,12]};
const MFR={idle:4,walk:6,atk:4};
function mobSprite(def,dir,an,f,sc){const n=MFR[an]||4,k=Math.min(n-1,Math.floor(f*n)),z=MOB_SIZE[def.family],s=sc||1;return art('M'+(def.art||def.id)+s+'|'+dir+an+k,Math.ceil(z[0]*s+6),Math.ceil(z[1]*s+6),z[0]*s/2+3,(z[1]-z[2])*s+3,P=>{P.yaw=dir*Math.PI/4;P.sc=s;mobModel(P,def.id,def.family,def.colors,an,(k+.5)/n);});}
/* 우두머리: 몸 계열 그림을 빌려 크게 · 색을 바꾸거나, 전용 모형 */
const BOSS_ART={b_beodeul:['limping_sawim',2.1],b_crab:['ash_crab',2,['#77706a','#c9603f','#b9b2a8']],b_cold:['cold_stone',2.1,['#6d6a72','#ff9a5a','#464a55']],b_ink:['ink_blot',2.2],b_ice:['ice_sleeper',1.9],b_cradle:['rocking_cradle',2.3],b_chisel:['pushing_hand',1.7,['#5a5558','#8c8480','#c9a27a']],b_hands:['pushing_hand',1.8,['#b98667','#e0b890','#8a5a44']],b_gulp:['sun_crumb',2.4,['#3a2a28','#8a4a34','#ff8a3a']],b_smoke:['yellow_smoke',2.2],b_blacksun:['sun_crumb',3.6],b_half:['sun_crumb',3,['#5a2c20','#c8562e','#ffd070']],b_doze:['sweet_fog',2,['#8f878a','#cfc7c4','#4a4450']],b_lens:['lens_splinter',2.6],b_mureu:['knocking_ash',1.7,['#4c484c','#8a8482','#38353a']],b_cart:['empty_ring',2.2],b_root:['root_creeper',2.1],b_rib:['rib_wader',1.7],b_knew:['white_smoke',2.8,['#5d5856','#8f8b88','#ff8a3a']],
 b_bell:['@bell',1],w_cough:['cough_lump',2.6],w_hill:['palm_reed',2.6],w_sandbar:['late_echo',2.5],w_frost:['scarecrow',2.3,['#b8d0dc','#f1f7fa','#8fa9bd']]};
function bossSprite(b,dir,an,f){const A=BOSS_ART[b.id]||['ash_dust',2.4];if(A[0]==='@bell'){const k=Math.floor(f*4);return art('Bbell'+an+k,80,92,40,78,P=>{const s=Math.sin((k+.5)/4*TAU)*(an==='atk'?3:1);P.cyl(s,0,8,10,20,21,'#8a7a52');P.cyl(s,0,10,34,20,13,'#a08c5a',(F,x,z)=>z<3||Math.abs(z-18)<1.2?-.2:0);P.ball(s,0,36,13,'#a08c5a',.7);P.cyl(s,0,42,48,4,4,'#5a4e3a');P.ball(s,0,8,16,'#1c181e',.35);P.dot(s+17,-4,20,'#d8f0ff',3,3);P.dot(s+17,4,20,'#d8f0ff',3,3);P.dot(s-4,17,20,'#d8f0ff',3,3);P.dot(s+4,17,20,'#d8f0ff',3,3);});}
  const m=MOB[A[0]];return mobSprite(A[2]?Object.assign({},m,{colors:A[2],art:b.id}):m,dir,an,f,A[1]);}
