/* ===== 2탄 M1 · 새벽 — 제 손으로 싸우며 동료를 돕는 사람 (기획서 v1.5 7-1 · 7-2 · 7-3 · 7-5, 2026-12-22 스킬 다시 설계) =====
   새벽의 몸은 엔진 호환을 위해 C.seon 칸을 쓴다(12-1). 주는 피해 50%(제 장비·기술을 갖추면 동료 두셋 몫 — tools/mparty-ttk.cjs 로 잰다) · HP 80%, D = 받기, R = 건네기, Q·3~5 = 고르기, W F G T = 명령. */
const G2_DAWN={atkMult:0.5,hpMult:0.8};
{const _cl=calc;calc=function(ch){const r=_cl(ch);if(g2On()&&ch===C.seon&&ch.st){ch.st.hpMax=Math.max(1,Math.round(ch.st.hpMax*G2_DAWN.hpMult),40+16*S.lv);/* 새벽 HP 바닥: AP를 안 찍어도 같은 레벨 몹 두세 대는 버틴다 */ch.hp=Math.min(ch.hp,ch.st.hpMax);}return r;};}
{const _hm=hitMob;hitMob=function(e,mult,kb,tag){return _hm(e,g2On()?mult*G2_DAWN.atkMult:mult,kb,tag);};}
/* 2탄 지휘 키 — 비어 있는 기본 키에만 묶는다(저장된 키 지도를 덮지 않음, 4-3) */
const G2_KEYS={Digit3:'mate1',Digit4:'mate2',Digit5:'mate3',KeyW:'cmdOrder',KeyF:'cmdFocus',KeyG:'cmdRally',KeyT:'cmdHold',Tab:'slotPage'};
function g2BindKeys(){for(const code in G2_KEYS){const a=G2_KEYS[code];if(!codesFor(a).length&&!KEYMAP[code])KEYMAP[code]=a;}}
KEY_ACTIONS.push(['지휘 (건넨 해)',[['mate1','동료 칸 1 고르기'],['mate2','동료 칸 2 고르기'],['mate3','동료 칸 3 고르기'],['cmdOrder','지금 써'],['cmdFocus','집중'],['cmdRally','모여 (길게: 곁에 있어)'],['cmdHold','대기']]]);
g2BindKeys();{const _lk=loadKeys;loadKeys=function(){_lk();g2BindKeys();};}
/* 「처음 설정으로」는 1탄 기본 키만 되돌리므로 2탄 지휘 키를 다시 묶는다 · 전투 줄 이름도 2탄 말로 */
{const _rk=resetKeys;resetKeys=function(){_rk();g2BindKeys();saveKeys();};}
for(const [,l] of KEY_ACTIONS)for(const a of l){const n={claim:'받기 (매듭 풀기)',repay:'건네기 (길게: 일으키기)',tag:'동료 고르기'}[a[0]];if(n)a[1]=n;}
let g2RHold=0,g2RTick=0,g2Revive=false,g2GHold=0,g2GLong=false;
{const _up=updatePlayer;updatePlayer=function(dt){if(!g2On())return _up(dt);
  const pr={claim:pressed.claim,repay:pressed.repay,tag:pressed.tag};pressed.claim=pressed.repay=pressed.tag=false;const kr=keys.repay;keys.repay=false;
  if(S.g2.fade>=100)pressed.sk1=pressed.sk2=pressed.sk3=pressed.sk4=false;
  try{_up(dt);}finally{keys.repay=kr;}
  if(S.state!=='play')return;
  /* R: 누르는 순간 — 앞에 꺼진 동료가 있으면 일으키기(길게), 아니면 선택 동료에게 건넴. 길게(0.45초~) 누르고 있으면 0.5초마다 일으키기 */
  if(pr.repay){g2RHold=0;g2RTick=0;g2Revive=mates.some(m=>m.down&&Math.abs(m.x-P.x)<72&&Math.abs(m.y-P.y)<40)||g2HoldNear();if(!g2Revive)g2GiveShort();}
  if(kr){g2RHold+=dt;if(g2Revive||g2RHold>=G2C.hold){g2RTick-=dt;if(g2RTick<=0){g2RTick=G2C.holdTick;if(S.g2.fade<100)g2HoldTick();}}}else{g2RHold=0;g2Revive=false;}
  if(pr.claim)g2Receive();
  if(pr.tag)g2SelectNext();
  for(let i=0;i<3;i++)if(pressed['mate'+(i+1)]&&mates[i]){S.g2.sel=i;g2Banner('고르기 · '+mates[i].d.name);}
  if(pressed.cmdOrder)g2CmdOrder();if(pressed.cmdFocus)g2CmdFocus();if(pressed.cmdHold)g2CmdHold();
  if(keys.cmdRally){g2GHold+=dt;if(!g2GLong&&g2GHold>=G2C.hold){g2GLong=true;g2CmdRally(true);}}else{if(g2GHold>0&&!g2GLong)g2CmdRally(false);g2GHold=0;g2GLong=false;}};}
{const _uc=updateChars;updateChars=function(dt){_uc(dt);if(g2On()&&S.state==='play')g2PartyTick(dt);};}
