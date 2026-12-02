python3 - <<'PY'
src=open('index.html',encoding='utf-8').read()
i=src.index('<script>\n')+len('<script>\n');j=src.rindex('</script>')
js=''.join(open('src/'+f,encoding='utf-8').read()+'\n' for f in ['p0_art.js','p0b_expansion_art.js','p0c_story_cast.js','p0d_world_art.js','p1_base.js','p2_data.js','p3_state.js','p3b_keys.js','p4_logic.js','p4b_skills.js','p4c_ch4.js','p4d_ch5.js','p4e_ch6.js','p4f_ch7.js','p4g_ch8.js','p4h_engine.js','p4i_c09.js','p4j_c10.js','p4k_c11.js','p4l_c12.js','p4m_p2c01.js','p4n_p2c02.js','p4o_p2c03.js','p4p_p2c04.js','p4q_p2c05.js','p4r_p2c06.js','p4s_p2c07.js','p4t_p2c08.js','p4u_p2c09.js','p4v_p2c10.js','p4w_p2c11.js','p4x_p2c12.js','p4y_p3c01.js','p4z_p3c02.js','p5a_p3c03.js','p5b_p3c04.js','p5c_p3c05.js','p5d_p3c06.js','p5e_p3c07.js','p5f_p3c08.js','p5g_p3c09.js','p5h_p3c10.js','p5i_p3c11.js','p5j_p3c12.js','p5j9_ctx.js','p5k_post.js','p5l_gear.js','p5m_enhance.js','p5n_quest.js','p5p_fielddata.js','p5o_fields.js','p5q_awaken.js','p5r_region.js','p5s_reg_kd.js','p5t_hub.js','p5u_reg_hr.js','p5v_reg_as.js','p5w_reg_nx.js','p5x_eggs.js','p5y_rolls.js','p5z_shapes.js','p5_world.js','p6_hud.js','p6b_art_effects.js','p6c_story_frames.js','p6d_skill_art.js','p6e_dialogue.js','p6f_rewrite.js','p7_loop.js','p7b_pad.js','p8_gallery.js','p9_audio.js','p9b_guidance_shops.js','p9c_waypoints.js','p9d_villagers.js','p9e_village_art.js','p9f_level_loot.js'])
open('index.html','w',encoding='utf-8').write(src[:i]+js+src[j:])
open('/tmp/borrowed_sun_all.js','w',encoding='utf-8').write(js)
PY
node --check /tmp/borrowed_sun_all.js && echo BUILD_OK
