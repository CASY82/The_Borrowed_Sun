// 1탄 코어 감사 회귀: 빈 대화 줄 · 회복 없는 소비 아이템 · 장비 곡선 재이동 · 스킬 +레벨 저장 · 키 초기화 · 터치 갚기 · 루프 생존
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});const p=await b.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForTimeout(800);
const r=await p.evaluate(async()=>{const out={};newGame();S.talk=null;S.state='play';
 // 1) 빈 줄만 있는 대화도 열리고 닫힌다
 let ok=true;for(const L of [[''],[],['  ']]){try{talk('nel','넬',L);renderHUD();for(let i=0;i<4;i++){pressed.ok=true;step(1/60);pressed.ok=false;}if(S.state!=='play')ok=false;}catch(e){ok=false;}S.talk=null;S.state='play';}
 out.emptyTalk=ok;
 // 2) 회복 효과가 없는 소비 아이템(사냥 축제 입장권)을 눌러도 예외 없이 안내만
 S.inv.use.hunt_ticket=1;try{usePotion('hunt_ticket');out.ticket=S.inv.use.hunt_ticket===1;}catch(e){out.ticket=false;}
 // 3) 새로 굴린 장비 · 강화한 장비는 불러올 때 곡선 이동을 다시 받지 않는다
 S.lv=90;const gid=Object.keys(ITEMS).find(k=>ITEMS[k].type==='equip'&&ITEMS[k].reqLv>=70&&!ITEMS[k].legend&&!ITEMS[k].mythic&&ITEMS[k].stats&&ITEMS[k].stats.atk);
 S.inv.equip=[];addItem(gid,1);const x0=S.inv.equip[0];S.enOpt={bond:false,glow:false};S.coins=1e9;S.inv.use.whet=99;
 const T={bag:0};let tries=0;while(!ien(S.inv.equip[0])&&tries++<50)enhanceTry(T);
 const before=JSON.stringify(S.inv.equip[0].r);save();continueGame();out.gc=[!!x0.gc,!!S.inv.equip[0].gc,JSON.stringify(S.inv.equip[0].r)===before,ien(S.inv.equip[0])>0];
 // 4) 장비의 스킬 +레벨은 스킬을 쓰는 동안 저장돼도 세이브에 남지 않는다
 const it=Object.keys(ITEMS).find(k=>ITEMS[k].type==='equip'&&ITEMS[k].stats&&ITEMS[k].stats.sklv&&ITEMS[k].who==='seon');
 const ch=C.seon;S.talk=null;S.state='play';P.cur='seon';ch.base.str=999;ch.base.dex=999;ch.eq[ITEMS[it].slot]=it;calc(ch);const sid=ch.keys.A,r0=ch.sk[sid];
 const _sc=skillCost;skillCost=function(...a){save();return _sc(...a);};ch.L=999;ch.cd={};try{useSkill('A');}finally{skillCost=_sc;}
 out.sklv=[ch.sk[sid]===r0,JSON.parse(localStorage.getItem(SAVE_KEY)).ch.seon.sk[sid]===r0];
 // 5) 「처음 설정으로」 뒤에도 M 지도 · V 펫
 resetKeys();out.keys=[KEYMAP.KeyM==='winMap',KEYMAP.KeyV==='winPet'];
 // 6) 터치 패드에 갚기 버튼
 const btn=document.querySelector('#pad [data-k="repay"]');out.pad=!!btn;if(btn){btn.dispatchEvent(new PointerEvent('pointerdown',{pointerId:1,bubbles:true}));out.pad=!!keys.repay;btn.dispatchEvent(new PointerEvent('pointerup',{pointerId:1,bubbles:true}));out.pad=out.pad&&!keys.repay;}
 // 7) step 예외 한 번으로 게임 루프가 멈추지 않는다
 const _st=step;let thrown=false;step=function(dt){if(!thrown){thrown=true;throw Error('audit-test-throw');}return _st(dt);};
 await new Promise(r=>setTimeout(r,300));const t0=S.time;await new Promise(r=>setTimeout(r,400));step=_st;out.loop=S.time>t0;
 return out;});
console.log(JSON.stringify(r));
const errs2=errs.filter(e=>!e.includes('audit-test-throw'));
const ok=r.emptyTalk&&r.ticket&&r.gc.every(Boolean)&&r.sklv.every(Boolean)&&r.keys.every(Boolean)&&r.pad&&r.loop&&!errs2.length;
console.log(ok?'PASS':'FAIL '+errs2.join(' | '));await b.close();process.exit(ok?0:1);})();
