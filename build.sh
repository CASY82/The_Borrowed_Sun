# 두 산출물: 1탄 index.html · 2탄 「건넨 해」 geonnen/index.html (기획서 v1.5 12-3, 빌드 분리 1단계)
set -e
python3 - <<'PY'
SUN1=['p0_art.js','p0b_expansion_art.js','p0c_story_cast.js','p0d_world_art.js','p1_base.js','p1b_key_text.js','p2_data.js','p3_state.js','p3b_keys.js','p4_logic.js','p4b_skills.js','p4c_ch4.js','p4d_ch5.js','p4e_ch6.js','p4f_ch7.js','p4g_ch8.js','p4h_engine.js','p4i_c09.js','p4j_c10.js','p4k_c11.js','p4l_c12.js','p4m_p2c01.js','p4n_p2c02.js','p4o_p2c03.js','p4p_p2c04.js','p4q_p2c05.js','p4r_p2c06.js','p4s_p2c07.js','p4t_p2c08.js','p4u_p2c09.js','p4v_p2c10.js','p4w_p2c11.js','p4x_p2c12.js','p4y_p3c01.js','p4z_p3c02.js','p5a_p3c03.js','p5b_p3c04.js','p5c_p3c05.js','p5d_p3c06.js','p5e_p3c07.js','p5f_p3c08.js','p5g_p3c09.js','p5h_p3c10.js','p5i_p3c11.js','p5j_p3c12.js','p5j9_ctx.js','p5k_post.js','p5l_gear.js','p5m_enhance.js','p5n_quest.js','p5p_fielddata.js','p5o_fields.js','p5q_awaken.js','p5r_region.js','p5s_reg_kd.js','p5t_hub.js','p5u_reg_hr.js','p5v_reg_as.js','p5w_reg_nx.js','p5x_eggs.js','p5y_rolls.js','p5z_shapes.js','p5_world.js','p6_hud.js','p6b_art_effects.js','p6c_story_frames.js','p6d_skill_art.js','p6e_dialogue.js','p6f_rewrite.js','p7_loop.js','p7b_pad.js','p8_gallery.js','p9_audio.js','p9b_guidance_shops.js','p9c_waypoints.js','p9d_villagers.js','p9e_village_art.js','p9f_level_loot.js','p9g_hunt_density.js','p9h_skill_branches.js','p9i_service_art.js','p9j_item_art.js','p9k_balance.js','p9l_aw_paths.js','p9m_quest_cat.js','p9n_loot.js','p9o_quest_arrow.js','p9p_aw_trees.js','p9q_special_items.js','p9l_awakening_identity.js','p9r_merge_win.js','p9s_rare_item_art.js','p9t_scenery_art.js','p9u_bran_archer.js','p9v_awakening_icons.js','p9w_companions.js','p9x_return_road.js','p9y_cd_tuning.js','p9z_bran_bow_fx.js','p9zb_village_gear.js','p9zc_debt_assist.js','p9zd_sound_design.js','p9ze_scrolls.js','p9zf_combo_pulse.js','p9zg_hunt_world.js','p9zh_atlas_map.js','p9zy_atlas_art.js','p9zz_scroll_art.js','p9zi_light_vials.js','p9zj_etc_icons.js','p9zk_quickslot.js','p9zl_title_safe.js','p9zm_gear_curve.js','p9zn_save_transfer.js','p9zo_pets.js','p9zo2_pet_share.js','p9zp_clear_reward.js','p9zq_story_encounters.js','p9zr_quest_tracker_state.js','p9zs_item_lock.js','p9zt_level_evasion.js','p9zzzz_ult_fx.js','p9zzzz2_ult_sound.js','p9_ship_art.js','p9_village_details.js','p9_story_scenes.js','p9_item_catalog.js']+['p9zu_sequel_common.js','p9zv_sequel_link.js','p9zu_raid.js','p9zw_raid_bosses.js','p9zx_beasts.js','p9zy_quest_types.js','p9zy2_quests_sun1.js','p9zy3_quest_more.js','p9zy4_quests_more_sun1.js','p9zz_etc_art.js','p9zz_mailbox.js','p9zzz_item_audit_art.js','p9zzza_bran_passive_art.js','p9zzzb_elements.js','p9zzzc_odd_relics.js','p9zzzd_tide_sets.js','p9zzzz_fboss_hp.js','p9zzzy_buffs.js','p9zzzzzb_bgm.js','p9zzzzzc_bgm_songs.js','p9zzzzzd_bgm_gain.js','p9zzzzze_mob_sfx.js','p9zzzzzf_tower.js','p9zzzzzg_tower_sun1.js','p9zzzzzh_ranged_mobs.js','p9zzzzzi_pixel_mobs.js','p9zzzzzj_title_tip.js','p9zzzzzk_revisit_doors.js','p9zzzzzl_slot_page.js','p9zzzzzm_slot_key_sun1.js','p9zzzzzn_rest_doors.js']
# 2탄 산출물에서 뺄 1탄 전용. 1단계 = 1탄 쪽 연결 파일만 (2단계부터 1탄 9~36장 등을 더한다)
SUN1_ONLY={'p9zzzz_ult_fx.js','p9zzzz2_ult_sound.js','p9_ship_art.js','p9zv_sequel_link.js','p9zu_raid.js','p9zw_raid_bosses.js','p9zy2_quests_sun1.js','p9zy4_quests_more_sun1.js','p9zzzzzg_tower_sun1.js','p9zzzzzm_slot_key_sun1.js','p9zzzzzn_rest_doors.js'}
# 2탄 전용 — q0 은 모든 1탄 덧씌우기 뒤에 와야 save · continueGame · newGame 을 가장 바깥에서 가로챈다
SUN2_Q=['q0_sun2_core.js','q1_look.js','q2_party.js','q3_dawn.js','q3b_dawn_skills.js','qm1_proto.js','q4_g_world.js','q7a_g1c1_2.js','q7b_g1c3_4.js','q7c_g1c5.js','q5_mates.js','q6_m3_world.js','q7d_g1c6_8.js','q7e_g1c9_10.js','q7f_g1c11_12.js','q8_mate_tree.js','q9_dawn_awaken.js','q10_m4_world.js','q11a_g2c1_4.js','q11b_g2c5_8.js','q11c_g2c9_12.js','q12_m5_world.js','q13a_g3c1_4.js','q13b_g3c5_8.js','q13c_g3c9_12.js','q14_atlas2.js','q15a_pace.js','q15b_fields.js','q15c_quests.js','q15d_midboss.js','q16_g2_mobart.js','q16b_g2_items.js','q17_g2_wilds.js','q18_g2_quests.js','q18b_g2_quests_more.js','q4_dawn_art.js','q5_party_art.js','q15_expansion_art.js','q18_atlas_art.js','q19_visual_complete.js','q20_g2_buffs.js','q21_g2_exits.js','q22_g2_main_quests.js','q23_g2_ult_fx.js','q24_g2_skill_fx.js','q25_g2_aw_fx.js','q26_g2_fx_sound.js','q30_g2_bgm.js','q31_pixel_mobs.js','q32_g2_revisit_doors.js']
SUN2=[f for f in SUN1 if f not in SUN1_ONLY]+SUN2_Q
def splice(page,files,out,assets=None):
  src=open(page,encoding='utf-8').read()
  i=src.index('<script>\n')+len('<script>\n');j=src.rindex('</script>')
  js=''.join(open('src/'+f,encoding='utf-8').read()+'\n' for f in files)
  if assets:
    n=js.count("'./assets/")
    assert n>=17,('assets path count',n)
    js=js.replace("'./assets/","'"+assets)
    assert "'./assets/" not in js and '"./assets/' not in js and '`./assets/' not in js
  open(page,'w',encoding='utf-8').write(src[:i]+js+src[j:])
  open(out,'w',encoding='utf-8').write(js)
splice('index.html',SUN1,'/tmp/borrowed_sun_all.js')
splice('geonnen/index.html',SUN2,'/tmp/geonnen_all.js','../assets/')
PY
node --check /tmp/borrowed_sun_all.js
node --check /tmp/geonnen_all.js
echo BUILD_OK
