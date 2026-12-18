/* ===== 2탄 「건넨 해」 맵별 배경음 =====
   1탄 곡 엔진(p9zzzzzb_bgm)에 2탄 지역 곡을 더한다. 2탄 주제 동기 「건넨 해」 = 5 6 1' 2' 3' (위로 건네 올리는 선율),
   1탄 동기 5 1' 7 5 에 대답하는 꼴이다. 2탄 B단락 끝에서 1탄 동기를 한 번 불러 온다.
   1탄에서 갔던 곳(이렌·속바다·공허·녹스 회상 등)은 일부러 1탄 곡을 그대로 써서 「다시 왔다」는 느낌을 준다. */
BGM.sun2=true;
const BGM2_MOTIF={
 A:"5:4 6:2 1':2 2':4 3':4 | 2':8 7:4 5:4 | 1':4 7:2 6:2 3:8 | 4:4 6:4 1':8 | 5:4 6:2 1':2 2':4 3':4 | 5':8 4':4 2':4 | 1':4 6:4 4:4 6:4 | 5:16",
 B:"3':6 2':2 1':8 | 6:4 1':4 4':8 | 3':4 2':4 1':4 5:4 | 7:8 2':8 | 1':4 3':4 6':8 | 4':4 3':4 1':8 | 5:4 1':4 7:4 5:4 | 1':12 -:4"};
BGM.def({
 title2:{n:'타이틀 · 건넨 해',key:64,bpm:76,A:'1 5 6 4 1 5 4 5',B:'6 4 1 5 6 4 5 1',melA:BGM2_MOTIF.A,melB:BGM2_MOTIF.B,lead:'flute',lead2:'strings',ctrAlt:1,ctrI:'celesta',ctrO:1,acc:'harp',ap:'arp8',accO:0,pad:'pstr',bass:'bround',bp:'half',room:2.6,wet:.35,fx:['waves','birds']},
 credits2:{n:'2탄 엔딩',key:64,bpm:66,A:'1 5 6 4 1 5 4 5',B:'6 4 1 5 6 4 5 1',melA:BGM2_MOTIF.A,melB:BGM2_MOTIF.B,form:'ABAB',lead:'strings',lead2:'voice',ctrAlt:1,ctrI:'flute',ctrO:1,acc:'harp',ap:'arp8',accO:0,pad:'pchoir',bass:'bround',bp:'half',room:3.2,wet:.45,fx:['waves']},
 interlude2:{n:'2탄 장 카드',key:64,bpm:62,A:'1 5 6 4 1 5 4 5',melA:"5:4 6:2 1':2 2':4 3':4 | 2':8 7:4 5:4 | 1':4 7:2 6:2 3:8 | 4:4 6:4 1':8 | -:16 | -:16 | -:16 | -:16",form:'A',lead:'celesta',pad:'pglass',bass:null,room:3,wet:.45},

 /* ---------- 1부 「늦은 해」 ---------- */
 g_firsttower:{n:'루센 첫 등대(2탄) — 사흘 늦은 봄. 건넨 해 동기를 오르골로',key:65,bpm:72,A:'1 5 6 4 1 5 4 5',B:'6 4 1 5 6 4 5 1',melA:BGM2_MOTIF.A,gen:'calm',lead:'musicbox',lead2:'flute',acc:'harp',ap:'arp8',accO:0,pad:'pwarm',bass:'bround',bp:'half',room:2,fx:['wind']},
 g_pier:{n:'루센 방파제(2탄) — 늦게 온 봄 바다. 오카리나와 기타',key:57,bpm:84,A:'1 4 6 5 1 4 5 1',B:'4 5 3 6 4 5 1 5',gen:'calm',lead:'ocarina',lead2:'flute',acc:'pluck',ap:'strum',pad:'pwarm',bass:'bupright',bp:'half',drT:'soft',fx:['waves','gulls']},
 g_lusen_shut:{n:'덧창 닫힌 골목 — 문 닫은 사람들. 낮은 피치카토',key:62,bpm:84,mode:'min',A:'1 1 6 7 1 1 4 5',B:'6 7 1 1 6 7 5 5',gen:'sparse',lead:'pizz',lead2:'reed',acc:'pizz',ap:'bell',pad:'pdark',bass:'bupright',bp:'half',dr:'eerie',dr3:'heart',fx:['wind']},
 g_lusen_spring:{n:'루센 배급소 광장 · 봄 언덕 — 봄이 왔다. 휘파람 민요',key:65,bpm:92,A:'1 4 5 1 6 4 5 1',B:'4 5 3 6 2 5 1 1',
  melA:"1 3 5:4 6 5 3:4 | 4:4 6 4 1':8 | 7 5 2:4 5 7 2':4 | 1':8 5:8 | 6 1' 6 4 3:4 1:4 | 2 4 6 4 1':8 | 7:4 2':4 5:4 7:4 | 1':12 -:4",
  gen:'lively',form:'AABA',lead:'whistle',lead2:'ocarina',acc:'pluck',ap:'alberti',pad:'pwarm',bass:'bupright',bp:'half',drT:'folk',dr:'folk',fx:['birds','crowd']},
 g_rocks:{n:'루센 갯바위 — 바위 사이 사냥. 도리아 리드',key:64,bpm:104,mode:'dor',A:'1 4 1 4 7 4 1 1',B:'3 4 5 5 3 4 7 7',gen:'lively',lead:'reed',lead2:'whistle',acc:'pluck',ap:'arp8',pad:null,bass:'bpluck',bp:'half',dr:'folk',dr3:'drive',fx:['waves','gulls']},
 g_inkcanal:{n:'잉크골 금테 창고 · 뒷수로 — 먹물 창고. 16분 하프',key:60,bpm:100,mode:'min',A:'1 7 6 5 1 7 6 7',B:'4 5 1 1 4 5 5 5',gen:'lively',lead:'pluck',lead2:'reed',acc:'harp',ap:'arp16',accO:0,pad:'pdark',bass:'bpluck',bp:'half',dr:'soft',dr3:'drive',fx:['drip']},
 g_plaza:{n:'카논 환광대 · 공동 등잔대 — 모두의 등. 금관과 종',key:65,bpm:88,A:'1 5 6 3 4 1 4 5',B:'4 5 3 6 2 5 1 1',gen:'march',lead:'brass',lead2:'bell',acc:'harp',ap:'up4',pad:'pstr',bass:'bround',bp:'half',drT:'soft',dr:'march',fx:['crowd']},
 g_stack:{n:'되셈회의 방 · 장부청 대서고 아래 — 다시 세는 사람들. 째깍이는 반복',key:58,bpm:92,mode:'min',A:'1 1 4 4 6 6 5 5',B:'4 5 1 6 4 5 5 5',gen:'march',lead:'strings',lead2:'celesta',acc:'pizz',ap:'arp8',pad:'pdark',bass:'bupright',bp:'half',drT:'clock',dr:'clock',dr3:'clockfast',fx:['paper']},
 g_goim:{n:'잉크골 지하 · 창고 심장 — 고임: 고여서 썩는 빛. 무겁게 머무는 울림',key:62,bpm:60,mode:'phr',A:'1 1 2 2 1 1 7 7',B:'6 6 2 2 6 6 7 7',gen:'sparse',lead:'voice',lead2:'glass',acc:null,pad:'pdark',padN:2,bass:'bdrone',bp:'drone',dr:'heart',room:4,wet:.5,echo:.35,fx:['hum','drip']},
 g_irene:{n:'이렌 잠긴 돔(2탄) — 다시 잠긴 돔. 리디아 첼레스타',key:66,bpm:72,mode:'lyd',A:'1 2 1 2 6 5 2 1',B:'4 3 2 1 4 3 2 5',gen:'calm',lead:'celesta',lead2:'glass',acc:'harp',ap:'arp8',accO:0,pad:'pglass',bass:'bround',bp:'drone',dr:'soft',fx:['bubbles'],room:3.2,wet:.45,echo:.25},
 g_iresea:{n:'이렌 앞바다 웅덩이 · 산호 얕은 바다 — 밝은 바다. 믹솔리디아 마림바',key:57,bpm:108,mode:'mix',A:'1 7 4 1 1 7 4 5',B:'4 4 1 1 7 7 5 5',gen:'lively',lead:'marimba',lead2:'flute',acc:'kalimba',ap:'arp8',accO:0,pad:'pwarm',bass:'bpluck',bp:'oct',dr:'folk',dr3:'drive',fx:['waves','bubbles']},
 g_eira_hall:{n:'에이라 침묵의 관 · 마지막 등(2탄) — 마지막 등의 보증인. 합창과 종',key:61,bpm:58,mode:'min',A:'1 6 4 5 1 6 4 1',B:'6 7 1 1 4 5 1 1',gen:'sparse',lead:'voice',lead2:'bell',acc:'celesta',ap:'bell',accO:0,pad:'pchoir',bass:'bdrone',bp:'drone',room:4.6,wet:.55,fx:['ice']},
 g_eira_ice:{n:'에이라 빙원 · 뼈배 만(2탄) — 얼음길. 서리와 단조 플루트',key:59,bpm:84,mode:'min',A:'1 6 7 1 4 6 5 5',B:'6 7 1 1 6 4 5 5',gen:'calm',lead:'flute',lead2:'bell',acc:'celesta',ap:'arp8',accO:0,pad:'pglass',bass:'bround',bp:'whole',dr:'soft',dr3:'march',fx:['wind','ice']},
 g_gold:{n:'금테 거리(밤) · 금테 창고 골목 — 금빛 돈 냄새. 스윙 도리아',key:63,bpm:96,mode:'dor',A:'1 4 1 4 2 5 1 1',B:'4 4 1 1 2 5 1 5',gen:'lively',swing:.33,lead:'reed',lead2:'accordion',acc:'pluck',ap:'strum',pad:null,bass:'bupright',bp:'walk',drT:'swing',dr:'swing',dr3:'drive',fx:['crowd']},
 g_cellar:{n:'케달 저택 창고 — 몰래 들어간 창고. 살금살금 피치카토',key:55,bpm:104,mode:'hm',A:'1 4 1 5 1 4 6 5',B:'6 4 1 5 6 4 5 5',gen:'lively',lead:'pizz',lead2:'celesta',acc:'pizz',ap:'stab',pad:'pdark',bass:'bupright',bp:'tango',dr:'tango',fx:['drip']},
 g_dock:{n:'에이라 뼈배 진수대 · 얼음 끝 — 배를 띄울 준비. 세 박자 호른',key:62,bpm:96,m:3,A:'1 4 5 1 6 4 5 1',B:'4 5 3 6 2 5 1 5',gen:'calm',lead:'horn',lead2:'strings',acc:'harp',ap:'w_arp',accO:0,pad:'pstr',bass:'bround',bp:'waltz',dr:'w_soft',dr3:'waltzf',fx:['wind','ice']},
 g_voidedge:{n:'공허 입구 · 원 밖 · 공허 가장자리 — 원 밖의 점. 로크리아 울림',key:63,bpm:60,mode:'loc',A:'1 2 1 7 1 2 6 7',B:'4 3 2 1 4 3 6 7',gen:'sparse',lead:'glass',lead2:'voice',acc:null,pad:'pdark',bass:'bdrone',bp:'drone',dr:'heart',room:4.5,wet:.55,echo:.45,fx:['hum','deep']},

 /* ---------- 2부 「바깥」 — 란 ---------- */
 g_ranport:{n:'란 항구 · 렌즈가 보이는 바다 — 처음 보는 땅 란. 프리지아 도미넌트 리드',key:64,bpm:92,mode:'phd',A:'1 2 1 7 1 2 7 1',B:'4 4 1 1 6 7 2 1',
  melA:"1:4 2 3 4:4 3:4 | 2:6 1:2 2:8 | 5:4 6 5 4:4 3:4 | 2:12 -:4 | 3 4 5:4 6:4 5:4 | 4:4 3:4 2:8 | 7,:4 1:4 2:4 7,:4 | 1:12 -:4",
  gen:'calm',lead:'reed',lead2:'kalimba',acc:'kalimba',ap:'arp8',accO:0,pad:'pwarm',bass:'bpluck',bp:'sync',drT:'tribal',dr:'tribal',dr3:'drive',fx:['waves','gulls']},
 g_harbor:{n:'란 바닷가 탑 · 렌즈지기 부두(밤) · 항구 바닥 — 밤 항구. 단조 하프와 물',key:57,bpm:80,mode:'min',A:'1 6 3 7 1 6 4 5',B:'4 5 6 6 4 5 7 7',gen:'calm',lead:'harp',lead2:'reed',acc:'pluck',ap:'up4',pad:'pstr',bass:'bround',bp:'half',dr:'soft',dr3:'tribal',fx:['waves']},
 g_rantower:{n:'란 일곱째 탑 · 바닷가 탑 아래층 — 오르는 탑. 빠른 단조',key:61,bpm:112,mode:'min',A:'1 7 6 5 1 7 6 7',B:'4 5 1 1 4 5 5 5',gen:'lively',lead:'strings',lead2:'brass',acc:'harp',ap:'arp16',accO:0,pad:'pdark',bass:'bsaw',bp:'pulse',dr:'drive',dr3:'battle',fx:['wind']},
 g_archive:{n:'란 기록관 · 셈방 · 구덩이 — 남의 나라 기록. 도리아 첼레스타',key:55,bpm:70,mode:'dor',A:'1 4 1 4 7 4 1 1',B:'3 4 7 1 3 4 5 5',gen:'calm',lead:'celesta',lead2:'organ',acc:'harp',ap:'broken',accO:0,pad:'pchoir',bass:'bround',bp:'whole',dr:'eerie',dr3:'clock',room:3.2,wet:.4,fx:['paper']},
 g_lenstop:{n:'란 렌즈 탑 · 꼭대기(열두 음) — 큰 렌즈. 쏟아지는 종소리',key:59,bpm:84,mode:'lyd',A:'1 2 1 2 5 6 2 1',B:'6 5 1 1 6 5 2 5',gen:'calm',lead:'bell',lead2:'celesta',acc:'celesta',ap:'arp16',accO:1,pad:'pglass',bass:'bround',bp:'drone',dr:'soft',dr3:'march',room:3.4,wet:.45,fx:['wind']},
 g_shadow:{n:'란 그림자 쪽 — 에코가 듣는 란. 메아리 가득한 단조',key:65,bpm:66,mode:'min',A:'1 6 1 6 4 4 5 5',B:'6 6 1 1 4 4 5 5',gen:'sparse',lead:'glass',lead2:'voice',acc:'pizz',ap:'bell',pad:'pdark',bass:'bdrone',bp:'drone',dr:'eerie',room:4,wet:.5,echo:.55,echoT:.5,fx:['drip']},
 g_inside:{n:'묵은해 속 · 하제의 기억 — 꿈같은 기억. 어긋난 오르골 왈츠',key:56,bpm:70,m:3,A:'1 3 4 1 6 4 5 1',B:'4 5 6 6 4 5 1 1',gen:'calm',lead:'musicbox',lead2:'glass',acc:'harp',ap:'w_arp',accO:0,pad:'pglass',bass:'bround',bp:'waltz',room:3.6,wet:.5,echo:.3},
 g_ashisle:{n:'죽은 섬 잿빛 해안 · 매듭섬(2탄) — 재와 매듭. 단조 호른',key:59,bpm:76,mode:'min',A:'1 6 7 1 1 6 4 5',B:'6 7 1 1 6 7 5 5',gen:'calm',lead:'horn',lead2:'reed',acc:'pluck',ap:'up4',pad:'pdark',bass:'bround',bp:'whole',dr:'soft',dr3:'tribal',fx:['wind','embers']},
 g_voiddeck:{n:'공허 항로 뼈배 갑판 · 추격 · 귀로 — 공허를 가르는 배. 달리는 단조',key:62,bpm:120,mode:'min',A:'1 7 6 7 1 7 4 5',B:'6 7 1 1 6 7 5 5',gen:'lively',lead:'strings',lead2:'horn',acc:'pizz',ap:'ost',pad:'pdark',bass:'bsaw',bp:'gallop',dr:'drive',dr3:'battle',echo:.2,fx:['wind','hum']},
 g_home:{n:'루센 썰물 동굴 — 집. 따뜻한 오르골과 썰물',key:65,bpm:70,m:3,A:'1 6 4 5 1 6 2 5',B:'4 5 3 6 2 5 1 1',gen:'calm',lead:'musicbox',lead2:'flute',acc:'harp',ap:'waltz',pad:'pwarm',bass:'bround',bp:'waltz',room:2.4,fx:['waves','drip']},

 /* ---------- 3부 「메아리」 ---------- */
 g_cradlesky:{n:'하늘의 요람 아래 해안 · 루센 하늘 입구 — 다시 긴 밤. 하늘 높이 뜬 유리',key:60,bpm:74,mode:'min',A:'1 6 3 7 4 6 5 5',B:'6 7 1 1 6 4 5 5',gen:'calm',lead:'glass',lead2:'flute',acc:'celesta',ap:'arp8',accO:1,pad:'pglass',bass:'bround',bp:'whole',dr:'soft',dr3:'march',room:3.4,wet:.45,fx:['wind','waves']},
 g_saltplain:{n:'노역자의 계단 삼천 단 · 고르딘 소금 협곡 — 걸음마다 무거운 북',key:57,bpm:92,mode:'min',A:'1 1 7 7 6 6 5 5',B:'4 4 1 1 6 7 5 5',gen:'march',lead:'horn',lead2:'strings',acc:'marimba',ap:'up4',pad:'pdark',bass:'bsaw',bp:'half',drT:'tribal',dr:'tribal',dr3:'drive',fx:['wind']},
 g_origin:{n:'환시 하얀 바다의 기둥 · 하얀 땅 언저리 — 하얀 바다. 리디아 반짝임',key:64,bpm:60,mode:'lyd',A:'1 2 1 2 5 5 6 1',B:'6 5 1 2 6 5 2 1',gen:'sparse',lead:'bell',lead2:'voice',acc:'celesta',ap:'up4',accO:1,pad:'pchoir',bass:'bdrone',bp:'drone',room:4.6,wet:.55,fx:['ice']},
 g_grayshore:{n:'메아리(공허 입구) · 루센 회색 물가(밤) — 회색 물. 메아리 단조',key:66,bpm:66,mode:'min',A:'1 6 4 5 1 6 7 1',B:'4 4 1 1 6 7 5 5',gen:'sparse',lead:'flute',lead2:'glass',acc:'harp',ap:'up4',accO:0,pad:'pdark',bass:'bdrone',bp:'drone',dr:'eerie',room:4,wet:.5,echo:.5,echoT:.5,fx:['waves','hum']},
 g_soundboat:{n:'공허 · 소리배 — 이름이 소리로 오른다. 합창과 메아리',key:62,bpm:72,mode:'dor',A:'1 4 1 4 7 4 1 1',B:'3 4 7 1 3 4 5 5',gen:'calm',lead:'voice',lead2:'glass',acc:'celesta',ap:'arp8',accO:1,pad:'pchoir',bass:'bdrone',bp:'drone',dr:'soft',room:4.4,wet:.55,echo:.45,fx:['hum']},
 g_voidfloor:{n:'공허의 바닥 · 공허의 중심(빛의 그릇) — 끝에서 건네는 빛. 건넨 해 주제를 합창으로',key:62,bpm:60,A:'1 5 6 4 1 5 4 5',B:'6 4 1 5 6 4 5 1',melA:BGM2_MOTIF.A,melB:BGM2_MOTIF.B,lead:'voice',lead2:'strings',ctrAlt:1,ctrI:'bell',ctrO:1,acc:'celesta',ap:'up4',accO:1,pad:'pchoir',bass:'bdrone',bp:'drone',room:4.6,wet:.55,fx:['hum']},
 g_reached:{n:'닿은 바다(나흘) — 끝내 닿았다. 따뜻한 세 박자',key:62,bpm:84,m:3,A:'1 4 1 5 6 4 5 1',B:'4 5 3 6 2 5 1 1',gen:'calm',lead:'flute',lead2:'strings',acc:'harp',ap:'w_arp',accO:0,pad:'pstr',bass:'bround',bp:'waltz',fx:['waves','gulls'],room:2.6},
 g_lighthouse_end:{n:'루센 첫 등대(엔딩) — 건넨 해가 돌아온 등대. 두 주제가 만난다',key:64,bpm:70,A:'1 3 4 1 6 4 2 5',B:'6 4 1 5 6 4 5 1',melA:BGM_MOTIF.titleA,melB:BGM2_MOTIF.B,lead:'strings',lead2:'flute',oct2:1,ctrAlt:1,ctrI:'celesta',ctrO:1,acc:'harp',ap:'arp8',accO:0,pad:'pchoir',bass:'bround',bp:'half',room:3,wet:.4,fx:['waves','birds']},

 /* ---------- 2탄 보스곡 ---------- */
 g2boss_p1:{n:'2탄 보스 · 1부 — 고임과의 싸움. 무겁게 끌리는 단조',key:62,bpm:136,mode:'min',A:'1 1 6 7 1 1 4 5',B:'6 7 1 1 6 7 5 5',gen:'boss',lead:'strings',lead2:'horn',acc:'pizz',ap:'ost',pad:'pdark',bass:'bsaw',bp:'pulse',dr:'boss',drT:'boss'},
 g2boss_p2:{n:'2탄 보스 · 2부 — 란의 프리지아 도미넌트',key:64,bpm:140,mode:'phd',A:'1 2 1 7 1 2 6 1',B:'4 4 1 1 6 7 2 1',gen:'boss',lead:'reed',lead2:'brass',acc:'kalimba',ap:'arp16',accO:0,pad:'pchoir',bass:'bsaw',bp:'gallop',dr:'battle',drT:'battle'},
 g2boss_p3:{n:'2탄 보스 · 3부 — 메아리치는 합창',key:59,bpm:144,mode:'hm',A:'1 1 6 5 1 1 4 5',B:'6 7 1 1 4 5 5 5',gen:'boss',lead:'voice',lead2:'organ',acc:'strings',ap:'ost',pad:'pchoir',bass:'bsaw',bp:'oct',dr:'bosshv',drT:'bosshv',echo:.2},
 g2boss_final:{n:'2탄 최종 보스 — 건넨 해 동기를 단조로 비틀어',key:62,bpm:126,mode:'hm',A:'1 5 6 4 1 5 4 5',B:'6 7 1 5 6 7 5 5',
  melA:"5:4 6 1' 2':4 3':4 | 2':8 7:4 5:4 | 1':4 7 6 3:8 | 4:4 6:4 1':8 | 5:4 6 1' 2':4 3':4 | 5':8 4':4 2':4 | 1':4 6:4 4:4 6:4 | 5:16",
  gen:'boss',lead:'organ',lead2:'voice',ctrI:'brass',acc:'strings',ap:'ost',pad:'pchoir',bass:'bsaw',bp:'pulse',dr:'bosshv',drT:'bosshv',room:3},
 g2boss_mid:{n:'2탄 중간보스 — 짧고 날카로운 반복',key:57,bpm:132,mode:'min',A:'1 7 6 7 1 7 6 5',B:'4 5 1 1 4 5 7 7',gen:'boss',lead:'brass',lead2:'strings',acc:'pluck',ap:'stab',pad:'pdark',bass:'bsaw',bp:'gallop',dr:'drive',drT:'drive'},
 g2boss_field:{n:'2탄 사냥터 주인 — 거친 북',key:60,bpm:138,mode:'dor',A:'1 7 1 4 1 7 4 5',B:'3 4 5 5 6 7 1 1',gen:'boss',lead:'horn',lead2:'reed',acc:'kalimba',ap:'arp16',accO:0,pad:'pdark',bass:'bsaw',bp:'pulse',dr:'battle',drT:'battle'}
});
/* 1탄 테마를 쓰지만 2탄 이야기 장면인 맵 */
Object.assign(BGM.MAPSONG,{g1c1tower:'g_firsttower',g3c4lusen:'g_firsttower',g3c6tower:'g_firsttower',g2c12home:'g_home',g2f_sky:'g_cradlesky',g3c1lusen:'g_cradlesky',
 g3c8void:'g_soundboat',g3c9void:'g_soundboat',g3c12sea:'g_reached',g3c12tower:'g_lighthouse_end'});
/* 2탄 보스: 장 보스는 부마다, 중간보스·사냥터 주인은 따로 */
BGM.stateHooks.push(()=>{if(S.state!=='play'&&S.state!=='talk')return null;
 if(S.bossActive){const e=enemies.find(o=>o.boss&&!o.gone),gb=e&&e.gb||{},c=gb.ch||(M&&M.chap)||'';if(!/^g[123]c/.test(c))return null;
  if(gb.beat==='mid')return ['g2boss_mid',3];if(/^g3c1[12]$/.test(c))return ['g2boss_final',3];return ['g2boss_p'+c[1],3];}
 if(enemies.some(o=>o.fboss&&!o.gone))return ['g2boss_field',3];return null;});
