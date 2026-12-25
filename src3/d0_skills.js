/* ===== 스킬 30개 · 길동무 6명 · 정복자 보드 (기획서 A 2 · 5 · 6장) ===== */
const TABS={atk:'공격',def:'방어',pas:'패시브'};
/* v: 이름:[처음값, 레벨마다] · syn: {스킬: 점수마다 %} · give: 회복·강화 기술(사윔 짐승이 반응) */
const SK={
 ember_flick:{n:'불씨 튕기기',tab:'atk',req:1,pre:[],ty:'fire',g:[0,0],v:{dmg:[100,9]},cost:[3,.15],cd:0,syn:{coal_furrow:2.5,pot_burst:2.5},aim:'proj',rg:9,d:'손끝으로 불씨 하나를 튕긴다. 5레벨부터 맞은 자리에서 톡 터진다.',s:'불심 {dmg}% 불 피해'},
 hammer_swing:{n:'메질',tab:'atk',req:1,pre:[],ty:'phys',wp:1,g:[2,0],v:{dmg:[100,7]},cost:[2,.1],cd:0,syn:{anvil_drop:2.5,bone_hand:2.5},aim:'melee',rg:1.9,d:'앞을 넓게 휘두른다. 세 번째마다 1.6배로 치고 밀친다.',s:'공격력 {dmg}% 피해'},
 ash_handful:{n:'재 한 줌',tab:'atk',req:6,pre:[],ty:'ash',g:[3,1],v:{dmg:[45,5],rot:[180,18]},cost:[5,.2],cd:0,syn:{giant_steps:2.5,fine_ash:2.5},aim:'cone',rg:4,d:'앞쪽에 재를 뿌려 눈을 가리고 천천히 삭힌다.',s:'불심 {dmg}% · 4초에 {rot}% 재 피해 · 눈가림 3초'},
 coal_furrow:{n:'숯불 고랑',tab:'atk',req:6,pre:['ember_flick'],ty:'fire',g:[0,1],v:{dmg:[28,2.5]},cost:[8,.3],cd:0,syn:{ember_flick:2.5,bellows:2.5},aim:'line',rg:7,d:'마우스 쪽으로 숯 고랑을 판다. 세 줄까지 깔린다.',s:'0.5초마다 불심 {dmg}% · 4초'},
 bellows:{n:'풀무질',tab:'atk',req:12,pre:['coal_furrow'],ty:'fire',g:[0,2],v:{dmg:[32,2.9]},cost:[2.5,.1],cd:0,syn:{coal_furrow:2.5,dry_wood:2.5},aim:'chan',rg:5,d:'누르고 있는 동안 불숨을 분다. 숯불 고랑에 닿으면 고랑이 되살아나 1.5배로 탄다.',s:'0.25초마다 불심 {dmg}%'},
 anvil_drop:{n:'모루 찍기',tab:'atk',req:12,pre:['hammer_swing'],ty:'phys',wp:1,g:[2,2],v:{dmg:[150,12],stun:[.8,.03]},cost:[9,.3],cd:5,syn:{hammer_swing:2.5,callus:2.5},aim:'leap',rg:6,d:'뛰어들어 내려찍는다. 둘레를 어질하게 한다.',s:'공격력 {dmg}% · 어질함 {stun}초'},
 pot_burst:{n:'항아리 던지기',tab:'atk',req:18,pre:['coal_furrow'],ty:'fire',g:[1,3],v:{dmg:[90,8],shard:[25,2]},cost:[10,.3],cd:1,syn:{ember_flick:2.5,dry_wood:2.5},aim:'spot',rg:8,d:'불씨 든 항아리를 던진다. 깨지며 불씨 조각 여덟이 튄다.',s:'폭발 불심 {dmg}% · 조각 {shard}%'},
 giant_steps:{n:'식은 발자국',tab:'atk',req:18,pre:['ash_handful'],ty:'ash',g:[3,3],v:{dmg:[110,11]},cost:[10,.3],cd:1.5,syn:{ash_handful:2.5,old_ash:2.5},aim:'line',rg:8,d:'거인의 발자국 다섯이 차례로 찍힌다. 자국 안은 느리다.',s:'발자국마다 불심 {dmg}%'},
 bone_hand:{n:'뼈손 메질',tab:'atk',req:24,pre:['anvil_drop'],ty:'phys',wp:1,g:[2,4],v:{dmg:[40,3],dur:[10,.3]},cost:[20,.5],cd:14,syn:{hammer_swing:2.5,hammer_habit:2.5},aim:'self',give:1,d:'거인의 뼈 손이 뒤를 따르며 친 자리를 한 번 더 친다.',s:'메아리 공격력 {dmg}% · {dur}초'},
 roll_sun:{n:'흙해 굴리기',tab:'atk',req:30,pre:['bellows','pot_burst'],ty:'fire',g:[0,5],v:{dmg:[45,4.2],boom:[320,30]},cost:[26,.7],cd:6,syn:{bellows:2.5,own_fire:2.5},aim:'proj',rg:10,d:'구운 흙공을 굴린다. 적을 지날수록 커지고 끝에서 터진다.',s:'0.25초마다 불심 {dmg}% · 폭발 {boom}%'},
 ash_quilt:{n:'재 이불',tab:'def',req:1,pre:[],g:[0,0],v:{q:[.2,.01]},cost:[4,.1],cd:10,syn:{bank_ember:1},aim:'self',give:1,d:'쌓인 재를 모두 덮어 12초 동안 피해의 60%를 대신 받는다. 재 20부터.',s:'재 1마다 최대 생기 {q}%'},
 rub_hands:{n:'손 비벼 대기',tab:'def',req:1,pre:[],g:[2,0],v:{heal:[6,.5],hot:[8,.7]},cost:[8,.4],cd:12,syn:{ring_watch:1.5},aim:'self',give:1,d:'두 손을 비벼 뺨에 댄다. 언 몸이 풀리고 길동무도 같이 회복한다.',s:'바로 {heal}% · 4초에 {hot}% 회복'},
 watch_chair:{n:'의자 놓기',tab:'def',req:6,pre:['ash_quilt'],g:[0,1],v:{hp:[60,8],dur:[5,.2]},cost:[10,.3],cd:16,syn:{clay_coat:3},aim:'spot',rg:8,d:'의자를 놓아 적의 눈길을 돌린다.',s:'의자 생기 내 {hp}% · {dur}초'},
 brick_wall:{n:'벽돌 쌓기',tab:'def',req:6,pre:[],g:[3,1],v:{hp:[50,8],dur:[5,.25]},cost:[12,.3],cd:12,syn:{clay_coat:4},aim:'spot',rg:8,d:'폭 다섯 칸 흙벽. 적과 적의 탄을 막고 내 탄은 숨구멍으로 지난다.',s:'벽 생기 내 {hp}% · {dur}초'},
 name_call:{n:'이름 부르기',tab:'def',req:12,pre:['watch_chair'],g:[0,2],v:{weak:[12,.9],slow:[20,1],sleep:[10,1.5]},cost:[12,.3],cd:10,syn:{tuck_in:0},aim:'self',d:'"네 차례는 끝났어." 둘레 적이 약해지고, 사윔은 주저앉아 자기도 한다.',s:'피해 −{weak}% · 느림 {slow}% · 잠 {sleep}% · 6초'},
 vent:{n:'숨구멍',tab:'def',req:12,pre:['brick_wall'],ty:'fire',g:[3,2],v:{dmg:[60,6],dr:[10,1]},cost:[10,.2],cd:10,syn:{steady_breath:0},aim:'self',d:'후 불어 밀치고, 탄을 지우고, 걸린 것을 모두 푼다.',s:'불심 {dmg}% · 2초 피해 −{dr}%'},
 tuck_in:{n:'이불 덮어 주기',tab:'def',req:18,pre:['name_call'],ty:'ash',g:[0,3],v:{sleep:[2,.1],dmg:[120,12]},cost:[16,.4],cd:14,syn:{ash_quilt:2.5},aim:'spot',rg:8,d:'큰 이불을 던져 재운다. 끝날 때 남은 적에게 피해.',s:'잠 {sleep}초 · 불심 {dmg}%'},
 clay_coat:{n:'흙 바르기',tab:'def',req:18,pre:['vent'],ty:'fire',g:[3,3],v:{def:[25,4],dmg:[50,7]},cost:[18,.4],cd:3,syn:{callus:1},aim:'self',give:1,d:'60초 동안 흙을 바른다. 몸에 닿게 때린 적은 덴다.',s:'방어 +{def}% · 덴 피해 불심 {dmg}%'},
 take_turns:{n:'네가 봐',tab:'def',req:24,pre:['rub_hands'],g:[2,4],v:{sh:[25,1.5],dur:[6,.2]},cost:[18,.3],cd:24,syn:{ring_watch:0},aim:'self',give:1,d:'"네가 봐." "내가 볼게." 길동무가 피해를 나누어 진다.',s:'나누는 피해 {sh}% · {dur}초'},
 ring_watch:{n:'돌아가며 지켜 주지',tab:'def',req:30,pre:['tuck_in','take_turns'],g:[1,5],v:{dr:[15,1],mana:[2,.15],dur:[7,.2]},cost:[30,.6],cd:45,syn:{rub_hands:0},aim:'self',give:1,d:'발밑에 자리를 편다. 피해가 줄고 온기가 돌고 2초마다 한 대를 막는다.',s:'피해 −{dr}% · 온기 초당 {mana}% · {dur}초'},
 callus:{n:'굳은살',tab:'pas',req:1,pre:[],g:[0,0],v:{defP:[6,2],drl:[.1,.01]},d:'방어가 늘고 물리 피해를 조금씩 덜 받는다.',s:'방어 +{defP}% · 물리 고정 감소 레벨×{drl}'},
 bank_ember:{n:'불씨 묻는 법',tab:'pas',req:1,pre:[],g:[2,0],v:{manaReg:[10,4],pat:[5,2.5]},d:'온기가 빨리 돌고 토닥이기가 세진다.',s:'온기 회복 +{manaReg}% · 토닥이기 +{pat}%'},
 hammer_habit:{n:'메질 버릇',tab:'pas',req:6,pre:['callus'],g:[0,1],v:{wpSkP:[5,3],arP:[10,4]},d:'무기 기술과 기본 공격이 세진다.',s:'무기 피해 +{wpSkP}% · 명중 +{arP}%'},
 dry_wood:{n:'마른 장작',tab:'pas',req:6,pre:['bank_ember'],g:[2,1],v:{fireP:[5,3],burn:[1,.5]},d:'불 피해와 화상이 세진다.',s:'불 피해 +{fireP}% · 화상 +{burn}%p'},
 steady_breath:{n:'숨 고르기',tab:'pas',req:12,pre:['bank_ember'],g:[1,2],v:{ias:[5,1.3],fcr:[5,1.3]},d:'손과 숨이 빨라진다.',s:'공격·시전 속도 +{ias}%'},
 fine_ash:{n:'고운 재',tab:'pas',req:12,pre:['bank_ember'],g:[3,2],v:{ashP:[5,3],rotT:[2,1]},d:'재 피해가 늘고 오래 삭는다.',s:'재 피해 +{ashP}% · 삭임 시간 +{rotT}%'},
 know_cold:{n:'추위를 아는 몸',tab:'pas',req:18,pre:['callus'],g:[0,3],v:{resAll:[4,1.4],unch:[5,2.5]},d:'모든 저항이 는다. 10레벨마다 저항 상한 +1.',s:'모든 저항 +{resAll}% · 언 몸 시간 −{unch}%'},
 old_ash:{n:'묵은 재',tab:'pas',req:18,pre:['fine_ash'],g:[3,3],v:{ashMax:[2,2],per:[.6,.08]},d:'재를 더 쌓고, 쌓인 재 10마다 재 피해가 는다.',s:'재 최대 +{ashMax} · 재 10마다 재 피해 +{per}%'},
 spread_fire:{n:'옮겨붙는 불',tab:'pas',req:24,pre:['dry_wood'],g:[2,4],v:{sp:[50,4]},d:'화상 걸린 적을 재우면 옆으로 불이 옮는다.',s:'옮는 화상 {sp}%'},
 own_fire:{n:'내가 지은 불',tab:'pas',req:30,pre:['steady_breath'],g:[1,5],v:{allP:[3,1.5],pierce:[1,.6]},d:'모든 피해가 늘고 불·재 저항을 뚫는다.',s:'모든 피해 +{allP}% · 저항 관통 {pierce}%p'}};
for(const k in SK)SK[k].id=k;
const skV=(id,l,k)=>{const a=SK[id].v[k];return a?a[0]+a[1]*(l-1):0;};
/* 길동무 */
const MERC={
 pori:{n:'포리',role:'줍고 돕기',after:'m102',hp:1,w:.85,wt:'poker',line:'편지보다 제가 먼저 왔네요.',sk:[['등잔 휘두르기','앞을 불로 후린다'],['두고 가지 않기','내 생기가 낮으면 이불을 덮어 준다'],['걸음 셋','10초 동안 이동·물약 회복이 는다'],['허리춤의 등잔','기운: 좋은 물건과 돈이 는다']]},
 seori:{n:'서리',role:'멀리서 던지기',after:'m107',hp:.9,w:.8,wt:'poker',line:'멀리 있는 건 제가 볼게요.',sk:[['뼈바늘','꿰뚫는 바늘을 던진다'],['밝은 눈','적 하나가 피해를 더 받는다'],['항아리 셋','불 항아리를 던진다'],['불 켜진 창','기운: 치명 확률이 는다']]},
 dura:{n:'두라',role:'앞에서 막기',after:'m104',hp:1.6,w:1,wt:'hammer',line:'앞은 내가 선다. 뒤는 네가 봐.',sk:[['문틀 치기','앞을 치고 눈길을 끈다'],['버티고 서기','6초 동안 덜 받는다'],['쇠 두드리기','내 무기에 불을 입힌다'],['숨 쉬는 벽','기운: 방어가 늘고 물리 피해가 준다']]},
 ina:{n:'이나',role:'노래로 돕기',after:'m112',hp:1,w:.7,wt:'staff',line:'박자 놓치면 다시 하면 돼.',sk:[['종소리','소리가 셋에게 튄다'],['자장가','둘레를 재운다'],['박자 맞추기','8초 동안 손이 빨라진다'],['되돌아오는 노래','기운: 온기 회복이 는다']]},
 jaetu:{n:'재투',role:'크게 치기',after:'m210',hp:1.35,w:1.15,wt:'gloves',line:'나 잘 기다린다니까. 근데 이번엔 같이 가.',sk:[['폴짝','뛰어내려 불을 낸다'],['후 불기','앞을 태운다'],['나눠 줘도 안 줄어','내 온기를 채운다'],['콩알만 한 불씨','기운: 불·재 피해가 는다']]},
 haje:{n:'하제',role:'약점 짚기',after:'m301',hp:.85,w:1,wt:'staff',line:'세지 말고 봐. 거기야.',sk:[['조각 렌즈','곧은 빛줄기'],['금 긋기','저항을 깎는다'],['세지 말고 봐','다음 세 번이 반드시 치명'],['얇은 판 겹겹이','기운: 모든 저항이 는다']]}};
/* 정복자 보드: [키들, 점수마다, 한도(0=무한), 글] */
const PBOARD={
 fire:{n:'불',c:'#e8703a',it:[['치명 확률',{crit:.2},30],['치명 피해',{critD:1},30],['저항 관통·명중',{pierce:.3,arP:1},30],['모든 피해',{pdmg:.8},0]]},
 quilt:{n:'이불',c:'#8f9aa8',it:[['모든 저항',{resAll:.5},30],['방어',{defP:2},30],['맞힐 때 생기·자연 회복',{lifeHit:.5,lifeRegP:.02},30],['생기 최대',{lifeP:.8},0]]},
 hand:{n:'손',c:'#d9b45a',it:[['공격·시전 속도',{ias:.5,fcr:.5},30],['재사용 감소',{cdr:.2},30],['온기 회복·재 최대',{manaReg:2,ashMax:.5},30],['네 능력치',{all:2},0]]},
 road:{n:'길',c:'#7fae7a',it:[['이동 속도',{ms:.4},30],['좋은 물건',{mf:1.5},30],['길동무 피해·생기',{mercP:1.5},30],['단추',{gold:2},0]]}};
const PB_ORDER=['fire','quilt','hand','road'];
/* 셈 */
const LV_MAX=70;
const MH=L=>L<=70?Math.round(12+2*L+.28*L*L+.0005*Math.pow(L,3.96)):MH(70)*Math.pow(1.03,L-70);
const MD=L=>L<=70?8+1.45*L+.0145*L*L:MD(70)*Math.pow(1.015,L-70);
const MXP=L=>L<=70?Math.round(6+2.5*L+.42*L*L):MXP(70)*Math.pow(1.035,L-70);
const NEED=L=>Math.round(MXP(L)*(90+9*L)*Math.min(1,.12+.055*L));/* 처음 열여섯 레벨은 빠르게 */
const PNEED=n=>Math.round(541995*(1+.03*(n-1)));
const WPN=t=>5+.75*t+.009*t*t;
