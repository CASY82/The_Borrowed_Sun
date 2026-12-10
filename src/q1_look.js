/* ===== 2탄 M2 · 그림 — 새벽 · 테사 몸, 고임 몹 모양, 2탄 배경 테마 (기획서 v1.5 10-1 · 10-2) =====
   AI 그림 생성 없이 1탄 도트 방식(drawChibi · SHAPES · RAMPS · defTheme)으로 그린다. 2탄 빌드에만 들어간다. */
/* ---------- 사람 ---------- */
defLook('dawn',{hs:'seon',skin:['#fff2de','#f2d0ac','#c89c7a'],hair:['#fff6d6','#f2d08a','#b88c48'],eye:'#d0802a',
  coat:['#a8bcc2','#7a9098','#4e6068'],scarf:['#ffcfa0','#f2a066','#b0663a'],pants:['#6a6c80','#4e5064','#33354a'],boot:['#9a7454','#6a4c34','#3e2a1c']});
LOOK.dawn.kind='seon';/* 미루가 둘러 준 살구빛 목도리(세온 몸 모양) — 등불은 들지 않는다(빈손) */
defLook('tesa',{hs:'bob',skin:['#f6dcc4','#d8b094','#9e7458'],hair:['#3c3848','#26222e','#14121a'],eye:'#2a3a5a',
  coat:['#5a6a9a','#3e4c7a','#28304e'],pants:['#34406a','#262f52','#181e36'],boot:['#3a3040','#28202e','#16121a'],skirt:true,ink:true,noBlush:true});
defLook('pori',{hs:'bob',hair:['#8a5a3a','#643e26','#3c2416'],coat:['#8a7a5a','#6a5c42','#423a2a']});
defLook('gelda',{hs:'nel',hair:['#e8e4dc','#c0bab0','#8a847a'],coat:['#6a5a6a','#4e424e','#302830'],skirt:true,pants:['#5a4a5a','#423642','#2a222a']});
defLook('durnan',{hair:['#6a5040','#4a382c','#2c2018'],coat:['#7a6a52','#5a4e3c','#3a3226']});
defLook('g2scribe',{hs:'bob',hair:['#4a4a5a','#34343e','#202028'],coat:['#3e4c7a','#2c3658','#1c2238']});
Object.assign(NPCNAME,{dawn:'새벽',tesa:'테사',pori:'포리',gelda:'겔다',durnan:'두르난',g2scribe:'되셈회 서기',serafin:'세라핀',nel:'넬',miru:'미루'});
/* 2탄에서는 조작 몸(C.seon)을 새벽으로 그린다. 4장처럼 시점이 바뀌면 S.g2.pov 그림으로 */
{const _fr=frames;frames=function(id){if(id==='seon'&&typeof isSun2!=='undefined'&&isSun2&&S.g2){const pv=S.g2.pov;return _fr(pv&&pv!=='dawn'?pv:'dawn');}return _fr(id);};}
/* 엷음: 새벽 몸이 비친다(알파). 4장 세라핀 시점에서는 그대로 */
{const _dp=drawPlayer;drawPlayer=function(cam){if(!(typeof g2On==='function'&&g2On())||S.g2.pov&&S.g2.pov!=='dawn')return _dp(cam);
  const f=S.g2.fade||0,a=Math.max(0.28,1-f*0.0068);const ga=g.globalAlpha;g.globalAlpha=ga*a;try{_dp(cam);}finally{g.globalAlpha=ga;}
  if(f>=60){const X=P.x+P.w/2-cam.x,Y=P.y-cam.y;for(let i=0;i<5;i++){const t=(S.time*0.8+i/5)%1;g.fillStyle='rgba(255,236,190,'+(0.5*(1-t))+')';g.fillRect(Math.round(X-8+((i*7)%16)),Math.round(Y+P.h-t*26),1,2);}}};}

/* ---------- 몹 모양: 꼬임나방 · 고임(호박빛 덩이) ---------- */
SHAPES.moth=function(kind,fi){const [c,px]=shCan(26,22),cx=13,f=[0,1,2,1][fi%4],lie=kind==='bound',cy=lie?16:10+(kind==='leap'?-1:0);
  if(lie){px(SH_C[1],cx-8,cy,16,3);shEye(px,cx-3,cy-1,kind);shEye(px,cx+1,cy-1,kind);return outlineC(c,'#05060c');}
  const up=f*2;for(const d of [-1,1]){for(let i=0;i<7;i++){const w=7-Math.abs(i-2),x0=d<0?cx-3-w:cx+3;px(i<2?SH_C[0]:SH_C[1],x0,cy-5+i+(i<3?-up+2:0),w,1);}
    px(SH_C[3],d<0?cx-7:cx+5,cy-2-up+2,2,2);px(SH_C[2],d<0?cx-8:cx+3,cy+3,5,3);}
  px(SH_C[1],cx-2,cy-4,4,10);px(SH_C[0],cx-2,cy-4,4,2);px(SH_C[2],cx-1,cy+4,2,3);
  px(SH_C[2],cx-3,cy-8,1,3);px(SH_C[2],cx+2,cy-8,1,3);shEye(px,cx-2,cy-3,kind);px('#ffffff',cx+1,cy-3,1,1);return outlineC(c,'#05060c');};
RAMPS.g_moth={base:'moth',ramp:['#2a2430','#8a7aa0','#efe2c8']};
RAMPS.g_moth_e={base:'moth',ramp:['#3a2410','#c0884a','#ffe6b0']};
RAMPS.g_drop={base:'norm',ramp:['#4a2606','#d0841e','#ffe0a0']};
RAMPS.g_store={base:'boss',ramp:['#3a1a04','#b8661a','#ffd890']};
RAMPS.g_heart2={base:'boss',ramp:['#2a1002','#a8501a','#ffe8a8']};
RAMPS.g_inkspirit={base:'wisp',ramp:['#0e1430','#3a5aa8','#c8d8ff']};

/* ---------- 배경 테마 ---------- */
defTheme('g_lusen_spring',{sky:['#8c9cb4','#ead8be'],far:['#7c8698','#9aa0aa'],shape:'city',tiles:{top:'#a89880',topLt:'#c8b89c',body:'#5a5046',bodyLt:'#6a5e52',bodyDk:'#3a322a'},accent:'#ffc896',
  part:{kind:'drift',col:'#fff4e0',sp:0.08,size:1},lightCol:'rgba(255,214,160,A)',sun:'#f4efe0'});
defTheme('g_pier',{sky:['#1c2438','#9a8478'],far:['#2a3448','#3a4256'],shape:'waves',tiles:{top:'#7a7a80',topLt:'#9a9aa0',body:'#3a3a42',bodyLt:'#46464e',bodyDk:'#22222a'},accent:'#ffc896',
  part:{kind:'drift',col:'#dfe6f2',sp:0.1,size:1},lightCol:'rgba(255,200,150,A)'});
defTheme('g_rocks',{sky:['#90a8bc','#e6dccc'],far:['#6e8292','#8696a2'],shape:'waves',tiles:{top:'#6a7474',topLt:'#8a9494',body:'#3a4444',bodyLt:'#485252',bodyDk:'#222a2a'},accent:'#ffd0a0',
  part:{kind:'drift',col:'#e8f2f8',sp:0.14,size:1},lightCol:'rgba(255,220,170,A)',sun:'#f2eee2'});
defTheme('g_lusen_shut',{sky:['#0a0c16','#1a1c2a'],far:['#141826','#1c2030'],shape:'city',tiles:{top:'#5a5248',topLt:'#746a5e',body:'#2e2a26',bodyLt:'#3a3530',bodyDk:'#1a1714'},accent:'#e8a860',
  part:{kind:'drift',col:'#d8a060',sp:0.06,size:1},lightCol:'rgba(255,180,110,A)',stars:true});
defTheme('g_inkcanal',{sky:['#0a0e18','#182030'],far:['#121a28','#1a2436'],shape:'city',tiles:{top:'#3e4456',topLt:'#565e74',body:'#1e2230',bodyLt:'#282e3e',bodyDk:'#10121a'},accent:'#8ab0ff',
  part:{kind:'drift',col:'#6a8ad8',sp:0.08,size:1},lightCol:'rgba(170,200,255,A)'});
defTheme('g_goim',{sky:['#180c02','#3a2006'],far:['#2a1604','#3e2408'],shape:'cave',tiles:{top:'#8a6a3a',topLt:'#b88a4a',body:'#3a2a16',bodyLt:'#4a361c',bodyDk:'#1e140a'},accent:'#ffb040',
  part:{kind:'rise',col:'#ffb84a',sp:0.18,size:1},lightCol:'rgba(255,170,70,A)'});
defTheme('g_stack',{sky:['#120e14','#221a1c'],far:['#1a1418','#261e20'],shape:'cave',tiles:{top:'#6a5a4a',topLt:'#8a7860',body:'#2e2620',bodyLt:'#3a3028',bodyDk:'#181410'},accent:'#ffd890',
  part:{kind:'drift',col:'#c8b090',sp:0.04,size:1},lightCol:'rgba(255,220,160,A)'});
defTheme('g_plaza',{sky:['#06080e','#161c2a'],far:['#10141e','#1a2030'],shape:'city',tiles:{top:'#1e1e24',topLt:'#34343c',body:'#121216',bodyLt:'#1a1a20',bodyDk:'#08080a'},accent:'#ffe0a0',
  part:{kind:'drift',col:'#ffe8c0',sp:0.05,size:1},lightCol:'rgba(255,226,170,A)',stars:true});
