/* 외전에서만 공유 데이터의 표시 문구를 정리한다. 이름, 식별자, 수치와 대사는 유지한다. */
(()=>{
  function describe(t){
    if(typeof t!=='string')return t;
    return t.replaceAll('생기 최대','최대 생명력').replaceAll('온기 최대','최대 마나')
      .replaceAll('생기가','생명력이').replaceAll('생기를','생명력을').replaceAll('생기와','생명력과')
      .replace(/생기(?!는|며|면|고|지)/g,'생명력').replaceAll('온기','마나').replaceAll('불심','주문력')
      .replaceAll('손힘','힘').replaceAll('손끝이 피해를 올린다','민첩에 비례해 활 피해 증가').replace(/손끝(?= [+-])/g,'민첩').replaceAll('몸 +','활력 +').replaceAll('숨 +','지능 +')
      .replace(/치명(?!타)/g,'치명타').replaceAll('어질함과 잠','기절과 수면').replaceAll('어질함','기절').replaceAll('어질한','기절한')
      .replaceAll('어질하게','기절하게').replaceAll('언 몸에 안 걸린다','냉각 면역').replaceAll('언 몸','냉각')
      .replaceAll('추위','냉기').replaceAll('불 피해','화염 피해').replaceAll('불 저항','화염 저항')
      .replaceAll('맞힐 때마다','적중할 때마다').replaceAll('맞힐 때','적중 시').replaceAll('재울 때마다','처치할 때마다')
      .replaceAll('재울 때','처치 시').replaceAll('적을 재우면','적을 처치하면').replaceAll('재사용 −','재사용 대기시간 −').replaceAll('방어 +','방어력 +')
      .replaceAll('좋은 물건','희귀 아이템 발견 보너스').replaceAll('명중 +','명중치 +')
      .replaceAll('의자 생명력 내','의자 생명력은 내 최대 생명력의').replaceAll('벽 생명력 내','벽 생명력은 내 최대 생명력의')
      .replaceAll('마나가 돌고','마나가 회복되고').replaceAll('마나가 빨리 돌고','마나 회복 속도가 증가하고')
      .replaceAll('마나로 갚는다','마나로 흡수한다').replaceAll('반드시 치명타로 들어간다','항상 치명타가 발생한다');
  }
  for(const k in MODT)MODT[k]=describe(MODT[k]);
  Object.assign(MODT,{
    wpnP:'무기 공격력·주문력 +{v}%',atkF:'무기 공격력·주문력 +{v}',wpSkP:'무기 스킬 피해 +{v}%',
    lifeHit:'적중 시 생명력 +{v}',manaHit:'적중 시 마나 +{v}',lifeKill:'처치 시 생명력 +{v}',manaKill:'처치 시 마나 +{v}',
    lifeReg:'초당 생명력 회복 +{v}',gold:'단추 획득량 +{v}%',block:'방패 막기 확률 +{v}%',ashMax:'최대 재 +{v}',
    dr:'받는 물리 피해 −{v}',exeP:'생명력 35% 미만인 적에게 주는 피해 +{v}%',farP:'5칸 밖의 적에게 주는 피해 +{v}%',
    dodge:'회피 확률 +{v}%',crowd:'주변 적 1명당 피해 +{v}%',unch:'냉각 지속시간 −{v}%',chillT:'냉각 지속시간 +{v}%'
  });
  QN.craft='제작';
  Object.assign(SLOTS,{off:'보조 장비',head:'투구',body:'갑옷'});
  for(const s of Object.values(SK)){s.d=describe(s.d);s.s=describe(s.s);}
  for(const c of Object.values(CLASS))if(c.d)c.d=describe(c.d);
  for(const b of Object.values(BASE))if(b.imp)b.imp=describe(b.imp);
  for(const p of Object.values(POTX))p[1]=describe(p[1]);
  for(const rows of [UQ,RW])for(const r of rows)if(r[6])r[6]=describe(r[6]);
  for(const s of SETS)for(const b of Object.values(s.b))if(b[1])b[1]=describe(b[1]);
  for(const [k,a] of Object.entries(SCS))a[0]=({dex:'민첩',def0:'방어력',cdr:'재사용 대기시간 감소',crit:'치명타 확률'})[k]||describe(a[0]);
})();
