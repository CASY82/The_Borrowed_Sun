/* Four progression stages, each with attack, defence and skill/support branches.
   Keep authored IDs, ranks, unlock levels, prerequisites and synergies intact. */
const AW_BRANCHES={
 seon:{atk:['s1_lens','s1_prism','s1_rings','s2_give','s2_reed','s2_ontime','s3_hand','s3_three','s3_pillar'],def:['s1_tower','s2_watch','s3_again'],pas:['s1_wick','s1_hone','s2_unlent','s2_equinox','s3_tag','s3_nokeep']},
 bran:{atk:['b1_writ','b1_levy','b1_all','b2_clear','b2_forgive','b3_bond','b3_cosign','b3_sign'],def:['b1_seal','b2_joint','b3_back'],pas:['b1_tag','b1_book','b2_nofee','b2_offset','b2_settle','b3_nextyr','b3_names']}
};
for(const [who,branches] of Object.entries(AW_BRANCHES))for(const [branch,ids] of Object.entries(branches))for(const id of ids){const s=SKILLS[who].find(s=>s.id===id);if(!s)throw Error('Unknown branch skill '+id);s.branch=branch;}
function migrateSkillPoints(ch){if(ch.spVersion===3)return 0;const lv=Math.max(1,S.lv),old=2*(Math.min(lv,99)-1)+Math.max(0,lv-99)+(lv>=100?Math.floor(lv/10)-9:0),extra=3*(lv-1)-old;ch.spFree+=extra;ch.spVersion=3;return extra;}
