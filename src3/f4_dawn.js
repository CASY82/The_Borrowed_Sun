/* ===== 새벽 — 이야기의 주인공. 플레이어는 함께 떠난 길벗이다 =====
   새벽은 싸우지 않고 마을에서 불씨를 지킨다. 필드와 던전에는 따라오지 않으며, 마을에서 말을 걸 수 있다.
   이야기 창에서 새벽이 하는 말은 모두 이 사람이 하는 말이다. */
const DAWNSAY=['불씨는 잘 있어. 넌 괜찮아?','조금만 앉았다 갈까. 재투도 다리 아플 텐데.','네가 앞에 있으면 뒤를 안 돌아봐도 돼서 좋아.','하나, 둘, 셋……. 안 셌어. 안 셌다니까.','손이 차. 예전에는 안 이랬는데.','다음은 어디야? 네가 길을 더 잘 보잖아.','고마워. 이 말 어제도 했나.'];
const DAWNSAY2=['해가 떴네. 우리가 지은 거야. 아직도 안 믿겨.','이제 내 손은 그냥 손이야. 따뜻한 건 네 손이고.','아침이야. 재투가 제일 먼저 일어났어.'];
/* 해 안의 방으로 올라간 동안(m206 뒤 ~ m208)에는 마을에 없다 */
const dawnAway=()=>questDone('m206')&&!questDone('m208');
/* 서는 자리: 마을마다 하나. 불가에서 가까우면서 사람·누를 것과 겹치지 않는 곳 */
const DAWNGAP=1.9;
function dawnSpot(m,p){const busy=[...actsOf(m).map(o=>o.x),p.sv.fire];for(const id in NPC)if(NPC[id].map===m.key)busy.push(NPC[id].x);const gap=x=>Math.min(...busy.map(b=>Math.abs(b-x)));
 let best=p.sv.fire,bg=-1;for(let i=0;i<=p.r*8;i++)for(const s of [1,-1]){const x=p.sv.fire+s*i*.25;if(Math.abs(x-p.x)>p.r-1.5)continue;const g=gap(x);if(g>=DAWNGAP)return x;if(g>bg){bg=g;best=x;}}return best;}
/* 이 맵의 마을에 서 있다. 마을이 없는 맵과 던전에는 없다 */
function placeDawn(m){const t=m.kind==='world'&&W.towns.find(t=>t.map===m.key);if(!t)return null;const p=nearFree(m,dawnSpot(m,t),t.y);return {kind:'dawn',look:Object.assign({id:'dawn',wp:'lantern'},LOOK.dawn),x:p.x,y:p.y,a:0,an:'idle',af:0};}
/* 맵이 바뀌거나 이야기가 나아갈 때 refreshNpcs가 부른다 */
function refreshDawn(){if(G.dawnM!==G.m){G.dawnM=G.m;G.dawnAt=placeDawn(G.m);}G.dawn=dawnAway()?null:G.dawnAt;}
function updDawn(dt){const d=G.dawn;if(!d)return;d.af=(d.af+dt*.4)%1;if(Math.abs(G.hero.x-d.x)<8)d.a=G.hero.x<d.x?Math.PI:0;}
function drawDawn(){const d=G.dawn;if(!d)return;const c=humanSprite(d.look,0,d.an,d.af);shadow(d.x,d.y,.34);d.box=blit(c,d.x,d.y,0,1,Math.cos(d.a)<0);}
function talkDawn(){talk([['새벽',R.pick(questDone('m310')?DAWNSAY2:DAWNSAY)]]);}
