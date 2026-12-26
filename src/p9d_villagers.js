/* Civilian identity is independent of art: no quest IDs are reused for scenery. */
const CIVILIAN_ROLES=[
 ['생선 장수','파도가 잔잔한 날엔 작은 물고기도 많이 올라와요. 오늘 저녁엔 따뜻한 수프를 끓이려고요.'],
 ['짐꾼','무거운 짐은 둘이 들면 되지요. 쉬어 갈 때는 꼭 매듭부터 살펴봐요.'],
 ['등불 수리공','불빛이 흔들리면 심지부터 살펴봐. 오래된 등도 손질하면 다시 쓸 수 있지.'],
 ['제빵사','빵이 식기 전에 집에 가야 해요. 가장 작은 빵은 이웃 아이 몫으로 남겨 뒀어요.'],
 ['광부','일을 마치면 장갑의 먼지를 털어요. 집 안까지 돌가루를 가져갈 순 없잖아요.'],
 ['소금 운반꾼','젖은 소금 자루는 두 배로 무거워요. 비가 오기 전에 처마 밑으로 옮겨야겠어요.'],
 ['약초상','같은 잎도 말리는 그늘에 따라 향이 달라져요. 서두르지 않는 게 비결이죠.'],
 ['목수','삐걱거리는 문을 고치러 왔어요. 나무는 결을 따라 다뤄야 오래 버텨 줘요.'],
 ['기록사','오늘 있었던 작은 일도 적어 둬요. 큰 사건만 기록하면 사람이 살았다는 걸 잊게 되니까요.'],
 ['심부름꾼','편지를 가져왔어요! 주소는 외웠지만, 내용은 절대로 들여다보지 않았어요.'],
 ['악사','길에서 들은 노래를 조금씩 바꿔 불러요. 같은 노래도 마을마다 끝 구절이 다르거든요.'],
 ['정원사','이 작은 화분에도 새잎이 났어요. 내일은 옆집 창가에도 하나 놓아 주려고요.']
];
const CIVILIANS={},CIVILIAN_NAMES=['오나','테오','베른','로티','도라','하심','메브','루벤','리엔','토비','오든','피아'];
function makeCivilian(map,role,spot,suffix){const id='resident_'+map+'_'+suffix,[job,line]=CIVILIAN_ROLES[role];
 CIVILIANS[id]={role,line,map};NPCNAME[id]=CIVILIAN_NAMES[role]+' · '+job;
 LOOK[id]={...LOOK.bart,coat:role%2?['#52677c','#3c4e62','#283340']:['#96704c','#725238','#483522']};
 return {...spot,id,civilian:true};
}
// Keep the actual quest giver in place; turn background copies into independent residents.
const CIVILIAN_REPLACEMENTS=[['salgu','vend',66,3],['gordin','kron',40,4],['gordin','kron',56,5],['rail','kron',72,7],['inkgol','scribe',36,8],['inkgol','scribe',86,9],['p2c5hall','lscribe',24,8],['p2c5hall','lscribe',36,9],['p2c5hall','lscribe',50,2],['p2c7city','porter',50,5],['p2c7city','porter',80,7],['p3c8bay','ukron',52,4]];
for(const [map,oldId,c,role] of CIVILIAN_REPLACEMENTS){const m=MAPS[map],i=m.npcs.findIndex(n=>n.id===oldId&&n.c===c);if(i<0)throw Error('Missing background resident: '+map+':'+c);const old=m.npcs[i],n=makeCivilian(map,role,{...old,sc:1},'replace'+c);m.npcs[i]=n;
 if(m.shop?.npc===oldId&&m.shop.c===c)m.shop.npc=n.id;
}
const VILLAGE_RESIDENT_ROLES={town:[0,2,9],burrow:[6,11],salgu:[3,6,11],gordin:[4,7],inkgol:[8,2],c10irene:[6,10],c11ern:[7,9],p2c3city:[3,8],p2c7city:[1,10],p2c5hall:[2,10],p3c1kanon:[8,9],p3c4stair:[4,5],p3c6camp:[1,6],p3c8bay:[0,10],kd_town:[3,11],hr_town:[4,7],as_town:[6,11],nx_town:[2,10]};
for(const [map,roles] of Object.entries(VILLAGE_RESIDENT_ROLES)){const m=MAPS[map];roles.forEach((role,i)=>{let spot=null;
 const occupied=[...m.npcs,...m.portals,...m.torches,...(m.waypoint?[m.waypoint]:[]),...(m.marks2||[]),...(m.picks||[])];
 for(let c=6;c<m.cols-5&&!spot;c+=2)for(let r=m.rows-2;r>=3;r--){if(m.grid[r+1]?.[c]!=='#'||m.grid[r][c]!=='.'||m.grid[r-1][c]!=='.'||nearRope(m,c,r))continue;
 if(occupied.some(n=>Math.abs(n.c-c)<5&&Math.abs(n.r-r)<5))continue;spot={c,r};break;}
 if(spot)m.npcs.push(makeCivilian(map,role,spot,'new'+i));
 });}
const _npcTalk_civilian=npcTalk;npcTalk=function(id){const resident=CIVILIANS[id];if(!resident)return _npcTalk_civilian(id);
 const lines=[resident.line],options=M.shop?.npc===id?[{label:'구매 · 판매',fn:()=>{S.shopList=villageStock();S.shopTab='buy';S.tradePages={};S.win='shop';}},{label:'그만두기',fn:()=>{}}]:undefined;
 talk(id,NPCNAME[id],lines,options);
};
function npcQuestMarker(n){if(n.civilian||CIVILIANS[n.id])return null;const owner=visNPCs().find(o=>o.id===n.id&&!o.civilian);return owner===n?npcQuestState(n.id):null;}
window.GameArt=(()=>{const old=window.GameArt,im=new Image(),bounds={},ids=Object.keys(CIVILIANS),heights={...old.heights};
 ids.forEach(id=>heights[id]=[9,11].includes(CIVILIANS[id].role)?30:CIVILIANS[id].role===4?34:38);
 const ready=new Promise(resolve=>{im.onload=resolve;im.onerror=()=>{old.errors.push('villagers-v1.png');resolve();};im.src='./assets/villagers-v1.png';});
 function rect(role){if(bounds[role])return bounds[role];const x=Math.round(role%4*im.width/4),y=Math.round(Math.floor(role/4)*im.height/3),w=Math.round((role%4+1)*im.width/4)-x,h=Math.round((Math.floor(role/4)+1)*im.height/3)-y;
 const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;const ctx=canvas.getContext('2d');ctx.drawImage(im,x,y,w,h,0,0,w,h);let l=w,t=h,r=-1,b=-1;
 try{const data=ctx.getImageData(0,0,w,h).data;for(let yy=0;yy<h;yy++)for(let xx=0;xx<w;xx++)if(data[(yy*w+xx)*4+3]>48){l=Math.min(l,xx);t=Math.min(t,yy);r=Math.max(r,xx);b=Math.max(b,yy);}}catch(_){}
 return bounds[role]=r>=0?[x+l,y+t,r-l+1,b-t+1]:[x,y,w,h];}
 return {...old,ready:Promise.all([old.ready,ready]),heights,civilianIds:ids,has(id){return CIVILIANS[id]?!!im.naturalWidth:old.has(id);},draw(ctx,id,x,y,key='idle',time=0,face=1,height){
 if(!CIVILIANS[id]||!im.naturalWidth)return old.draw(ctx,id,x,y,key,time,face,height);const r=rect(CIVILIANS[id].role),h=height||heights[id],w=r[2]/r[3]*h;
 ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.scale(face,1);ctx.imageSmoothingEnabled=false;ctx.drawImage(im,...r,-w/2,-h+Math.sin(time*2)*.25,w,h);ctx.restore();
 }};
})();
const _frames_civilian=frames,civilianFrames={};frames=function(id){if(!CIVILIANS[id]||!GameArt.has(id))return _frames_civilian(id);if(civilianFrames[id])return civilianFrames[id];const out={};for(let i=0;i<4;i++){const canvas=mkC(CW,CH);GameArt.draw(canvas.getContext('2d'),id,CGX,CGY,'idle',i*.3);out['idle'+i]=canvas;}return civilianFrames[id]=out;};
