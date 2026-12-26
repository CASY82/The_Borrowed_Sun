/* ===== 2탄 준비 퀘스트(다음 장 문턱) · 곁이야기 퀘스트 =====
   준비 퀘스트 g2p_<장>: 앞 장을 끝내면 열리고, 끝내야 그 장이 시작된다(q15a 문턱). 주는 사람은 그 레벨의 사냥터 입구에 서 있다.
   곁이야기 g2s_*: 원고 인물들의 작은 부탁. 안 해도 이야기는 간다. 동료(미루·테사·이나·고람·꽃담)는 맵 NPC로 세우지 않는다. */
const G2_PREP=[/* [장, 주는 사람, 사냥터, 이름, 필요('i:재료:수' 또는 'k:수'), 시작 대사, 끝 대사] */
 ['g1c2','nel','g1c2rocks','이름 거는 날 준비','i:g2m_salt:8',['이름 거는 날엔 돌을 소금꽃으로 닦아. 첫 이름이 미끄러지지 말라고.','갯바위에 붙은 소금꽃 여덟 개만. 나방이 많으니 조심하고.'],['됐다. 돌이 하얘졌어. …네 손바닥도 한번 닦아 봐. 걸 데는 없어도.']],
 ['g1c3','nelkid','g1c2rocks','등대 창의 나방','k:25',['나방이 등대 창을 다 가려. 미루 언니가 카논 가기 전에 치우래. 엄마가 그랬어.','스물다섯 마리! 셋이서 세고 있을게.'],['창이 다시 밝아졌어. 카논 가면 꼭대기가 밤에도 밝대. 진짜야?']],
 ['g1c4','tesa','g2f_canal','되셈회 장부 잉크','i:g2m_ink:10',['장부 잉크가 떨어졌어요. 뒷수로 찌꺼기를 걸러 쓰면 돼요. 숫자 대신 이름을 쓸 거라서, 많이 들어요.','찌꺼기 열 개요.'],['고마워요. 이걸로 이름을 적을게요. 숫자가 아니라.']],
 ['g1c5','serafin','g2f_stack','대서고 아래 장부','i:g2m_page:12',['대서고 아래에 장부원 시절 장부가 젖어 있어. 바랜 조각이라도 건져 와.','열두 장. 이름이 남아 있는 것만.'],['…이름이 아직 읽혀. 세지 말고 읽을게.']],
 ['g1c6','gelda','g2f_stack','잉크골 문간 정리','b',['포리가 문간에서 놀아. 대서고 아래 것들이 올라오기 전에 좀 쫓아 줘.','아래 것들한테 우두머리가 있어. 먹물 그늘이라고들 하지. 그놈이 가라앉아야 이 늙은이 마음이 놓이겠어.'],['고맙구먼. 포리한테 네 얘기를 해 줬어. 빛으로 된 아이라고.']],
 ['g1c7','noxlens','g2f_irene','씨앗 들판의 빛 깊이','i:g2m_coral:12',['녹스 서기 열둘이 해를 잽니다. 씨앗 들판 빛 깊이로요. 재는 막대에 산호 가루를 바릅니다.','열두 줌이면 한 철 잽니다.'],['녹스 출발은 작년과 같습니다. 아르타 도착은 89퍼센트, 사흘 늦음. 해의 길이가 란 근처에서 휩니다. …이건 장부에 없던 일입니다.']],
 ['g1c8','yor','g1c2rocks','에이라 배 뱃삯','p:2400',['(손가락이 셋뿐인 손으로 밧줄을 감는다.) 에이라 배요. 편지를 싣고 왔다가 돌아가는 길이오.','에이라까지는 스물사흘. 얼음 바다라 배를 덥힐 기름이 드오. 뱃삯은 광닢 이천사백.'],['(광닢을 세지 않고 주머니에 넣는다.) 레나 씨가 기다리오. 마지막 등 앞에서.']],
 ['g1c9','lena','g2f_coffin','빈 관 덮개','i:g2m_coffice:12',['꽃담이 나간 관이 비어 있어. 덮개가 녹아서… 얼음 조각으로 다시 덮어 두고 싶어.','돌아오면 누울 데가 있어야지. 열두 조각.'],['됐어. 빈 관이지만 닫지는 않았어. 돌아올 거니까.']],
 ['g1c10','lena2','g2f_coffin','얼음 밑 이름','b',['브란 씨가 건넨 사람들 이름을 얼음 밑에 적고 있어. 고임이 그 위에 자꾸 앉아.','빈 관 자리를 채운 큰 얼음 고임이 있어. 그게 이름들 위에 앉아 있어. 걷어 줘.'],['다 건네고 가셨어. …이제 우리가 남는 사람이야.']],
 ['g1c11','kedal','g2f_gold','빈 창고의 금테','i:g2m_goldchip:14',['창고 등잔 천삼백오십아홉 개는 다 내놓았소. 빈 창고 벽에 금테 조각만 남았는데, 그게 자꾸 고임을 불러.','금테 조각 열넷만 떼어 와 주시오. 세지 말고. …세는 버릇은 아직 못 버렸지만.'],['(조각을 받아 든다. 손끝이 아직 호박빛이다.) 딸에게 처음 건넨 날부터 이 색이 안 빠지는군.']],
 ['g1c12','oberlin','g2f_gold','골목 등잔 기름값','p:3600',['주인어른이 등잔을 다 내놓으신 뒤로 금테 골목이 어둡습니다. 미아랑 바름이 밤마다 무서워해요.','골목 등잔에 넣을 기름을 사려는데, 저희 품삯으로는 모자랍니다. 광닢 삼천육백이면 겨울 내내 켭니다.'],['(기름 단지를 들어 보인다.) 골목이 밝아졌습니다. 아가씨는 배를 탄다지요. …잘 다녀오시라고 전해 주십시오.']],
 ['g2c1','g2vend3','g2f_dock','진수대 품삯','p:3900',['고람 영감 배를 띄울 때 진수대 얼음을 깨고 뼈를 댄 품삯이 아직이오. 영감은 "새벽이 갚을 거다" 하고 떠났소.','광닢 삼천구백. …갚으라는 게 아니오. 영감 말버릇이 그래서 그렇지.'],['(광닢을 받아 들고 한참 본다.) 갚은 걸로 치지 않겠소. 건넨 걸로 받지. 원 밖에서 돌아오는 길을 뼈가 기억할 거요.']],
 ['g2c2','ranp','g2f_port','홈통 아래 웅덩이','i:g2m_amber:14',['(입을 둥글게 모았다 편다.) 홈통 아래가 넘쳐요. 그릇으로 퍼서 바다에 부으면… 더 커져요.','둑 껍질 열넷을 걷어 와요. 붓지 말고, 걷어서.'],['(빈 손바닥을 해 쪽으로 든다. 란의 인사.)']],
 ['g2c3','lenskeeper','g2f_port','항구 고임 정리','b',['렌즈가 넘쳐서 항구가 호박빛이에요. 렌즈지기는 렌즈를 떠날 수 없어요.','둑을 넘친 큰 호박 고임이 있어요. 작은 쪽을 받아 주다 보면 그게 올라와요. 그걸 가라앉혀 줘요.'],['항구 바닥이 보여요. 오늘 밤엔 탑 한 층이 더 깰 거예요.']],
 ['g2c4','ranchild','g2f_tower','무너진 탑의 씨앗','i:g2m_brick:15',['동쪽 탑이 무너졌어. 씨앗이 차가워. 벽돌 가루로 덮어 주면 덜 추울까.','열다섯 줌.'],['덮었어. …이름을 몰라서 부를 수가 없어. 그래도 덮었어.']],
 ['g2c5','ranchild','g2f_tower','서른한 층까지','k:50',['꽃담 언니네 탑은 부두에서 일곱째야. 언니 엄마가 서른한 층에 접혀 있대. 거기까지 깨려면 아래층 벌레부터 치워야 해.','쉰 마리.'],['아래층이 조용해. 서른한 층까지 열하루래.']],
 ['g2c6','g2vend4','g2f_seal','도장 흙','i:g2m_sealclay:15',['기록관 벽에 도장을 새로 찍으려면 흙이 있어야 하오. 동그라미 하나, 줄 하나.','열다섯 덩이.'],['찍었소. 끝이 벌어진 동그라미. …처음 받은 자의 도장이오.']],
 ['g2c7','lenskeeper','g2f_seal','기록관 맨 아래 벽','b',['테사 씨가 맨 아래 벽을 옮겨 적는대요. 구덩이에 고인 것부터 치워야 해요.','도장을 먹는 큰 고임이 구덩이 바닥에 있어요. 그게 벽 글자를 지워요.'],['벽이 다 보여요. 벌어진 원 위에 누가 줄을 그었어요. 무서워서.']],
 ['g2c8','ranp','g2f_seal','셈방 등불','g:g2m_sealclay:18:g2vend4',['하제가 판을 긁는 셈방이 어두워요. 흙 등잔을 빚을래요.','흙 열여덟 덩이를 모아서 기록관 앞 뼈 장인에게 가져가 줘요. 등잔 모양은 그 사람이 알아요.'],['불이 켜졌어요. 하제는 셈만 해요. 이름은 안 불러요.'],['(흙을 받아 손바닥으로 굴린다.) 동그라미도 줄도 안 새기고 빚겠소. 등잔은 그냥 등잔이어야지.','다 빚었소. 부탁한 이에게 가서 말하시오.']],
 ['g2c9','ranchild','g2f_dead','고람 아저씨의 끈','i:g2m_cord:16',['고람 아저씨 손등이 회색이야. 매듭을 너무 많이 지었대. 끈이라도 갖다 줄래.','죽은 섬 잿빛 끈 열여섯.'],['(끈을 받아 든다.) 이건 묶는 게 아니래. 놓아두는 거래.']],
 ['g2c10','kkotmom','g2f_oil','묵은 기름 걷기','i:g2m_oldoil:16',['렌즈 탑 홈통에 기름 같은 게 엉겨요. 오래 둔 등잔 기름처럼 탁해요.','열여섯 통.'],['꽃담이 렌즈에 올라갔어요. 올라가는 노래를 불렀대요.']],
 ['g2c11','lenskeeper','g2f_oil','묵은해 아래 홈통','k:60',['…묵은해가 하제를 안고 항구 바닥에 내려앉았어요. 렌즈가 천 년 만에 멈췄어요.','새벽 씨가 그 안으로 들어가기 전에 홈통에 엉긴 것부터 걷어요. 예순.'],['홈통이 비었어요. 미루 씨는 계속 부르고 있어요. 같은 박자로.']],
 ['g2c12','ranp','g2f_oil','돌아가는 배의 기름','i:g2m_oldoil:18',['해가 녹스 쪽으로 갔어요. 돌아가는 배에 기름을 넣어 줄게요. 묵은 건 걸러서.','열여덟 통.'],['(빈 손바닥을 해 쪽으로 든다. 란의 인사.) 돌아가는 길이 따뜻하길.']],
 ['g3c1','nel','g2f_sky','꽃담의 쪽지 두 장','t:lena:g2f_coffin',['돌아왔구나. …꽃담 쪽지 두 장, 아직 네가 갖고 있지? 레나한테 가야 할 거잖아.','에이라 가는 배는 봄에나 있어. 네가 다녀와. 요람 밑 것들은 그동안 내가 볼게.'],['레나가 뭐래? …그래. 붙여 둔대. 마지막 등 옆에.'],['(쪽지 두 장을 받아 든다. 하나는 뼈 조각이다.) "봄은 매해 와요. 이제는." …꽃담 글씨네.','마지막 등 옆에 붙여 둘게. 둘 다. 돌려받을 것도 아닌데, 오래 볼 거야.']],
 ['g3c2','nelkid','g2f_sky','아기해 재','i:g2m_ash:16',['요람에서 떨어진 아기해는 미지근해. 재를 모아서 원 안에 줄 세워 둘래.','열여섯 줌. 기다리게.'],['줄 세웠어. 벌어진 틈 쪽으로. …나 다음 달에 네 손바닥에 이름 걸 거야.']],
 ['g3c3','serafin','g2f_stack','레나에게 갈 편지','t:lena:g2f_coffin',['(잉크가 덜 마른 편지를 접는다.) 레나에게. 길지 않아. 한 줄이야.','에이라까지 가 줄 수 있겠니. 장부청 배는 긴 밤엔 안 떠.'],['…전했구나. 고마워.'],['(편지를 펼친다. 한 줄뿐이다.) "세지 말고 불러." …언니 글씨야.','알았다고 전해 줘. 나도 얼음 밑 이름들, 그렇게 할게.']],
 ['g3c4','dura','g2f_steps','돌빵 굽는 소금','i:g2m_saltx:16',['고람 할아버지 돌빵을 구워야 해요. 노역자의 계단 소금이 제일 좋아요.','열여섯 덩이. …미지근해요, 오늘도.'],['고마워요. 할아버지 손끝 색을 뭐라고 하는지 아직 몰라요.']],
 ['g3c5','hern','g2f_steps','아래불 식히기','b',['(손바닥을 맞댄다. 돌말.) 아래의 불이 돌아눕는다. 계단까지 올라온 불이 소금을 녹여 한 덩이가 됐다.','그 덩이를 눌러라. 삼천 단이 무너지기 전에.'],['(돌말이 묵직하다.) 땅이 위를 본다.']],
 ['g3c6','dura','g2f_steps','색 낱말 셋','i:g2m_saltx:18',['뜨거움, 미지근함, 차가움. 우리 말엔 색 낱말이 셋뿐이에요. 넷째를 찾으면 소금판에 새길래요.','열여덟 덩이.'],['새길 자리는 비워 뒀어요. 돌아오면 이름 붙여 주세요.']],
 ['g3c7','nel','g2f_sky','회색 재기','i:g2m_ash:18',['매일 썰물 때 회색을 손가락으로 재. 장부 맨 뒷장 「오는 것」 칸에 적어. 재 묻은 손가락이 잘 보여.','열여덟 줌.'],['손가락 여섯. …일곱. 「자리 비움」 옆에 「돌아옴」도 적어 뒀어. 지우는 줄은 안 그었어.']],
 ['g3c8','nel','g2f_sky','전령 배 삯','p:8400',['고르딘에서 고람 할아버지가 온대. 헤른 장로가 보낸 돌판을 들고. 카논 전령 배를 타고.','긴 밤엔 전령 배 삯이 비싸. 등대 몫으로는 모자라. 광닢 팔천사백, 보태 줄래?'],['(광닢을 받아 나눔 장부에 적는다.) "새벽이 전령 배에게 건넨다." …이것도 건넴이야.']],
 ['g3c9','nel','g2f_sky','테사가 맡긴 편지','t:serafin:g2f_stack',['테사가 맡기고 갔어. 세라핀 원장님께, 그리고 레나한테. 레나 몫은 에이라 배 편에 보냈어.','원장님 것은 네가 카논에 들러 줘.'],['원장님이 뭐라셔? …부른대. 밤마다.'],['(편지를 펼친다.) "세지 마시고 불러 주세요. 저희도." …다섯 이름이구나. 네 이름도 있네.','밤마다 부를게. 세지 않고.']],
 ['g3c10','nelkid','g2f_echo','숯 원 지키기','k:65',['네 손바닥 숯 원에 내 이름 걸었잖아. 끝 안 닫히게 지켜 줘. 회색 쪽 것들이 자꾸 와.','예순다섯.'],['원 끝이 벌어져 있어. 손가락 한 마디. 그대로야.']],
 ['g3c11','nel','g2f_echo','자리 비움, 돌아올 것','i:g2m_graymem:20',['다섯 이름 옆에 「자리 비움. 돌아올 것.」 적어 뒀어. 지우는 줄은 안 그을 거야.','스무 장 가져와. 장부를 덮어 둘게. 젖지 않게.'],['다녀와. 등은 내가 지킬게.']],
 ['g3c12','nelkid','g2f_echo','첫 등대로','b',['돌아오는 길을 치워 둘래. 첫 등대까지.','먹힌 소리의 손이 길을 막고 있대. 그것만 걷히면 돼. 그다음엔 부르면 돼.'],['다 왔어. 이제 불러.']]];
const G2_SIDE=[/* [id, 주는 사람, 사냥터, 이름, 필요, 열리는 장, 시작, 끝] */
 ['s01','pori','g2f_canal','포리의 등잔','i:g2m_ink:6','g1c5',['내 등잔엔 고임이 앉았었어. 이제 안 앉아. 그래도 심지가 까매.','잉크 찌꺼기로 닦으면 된대.'],['반짝반짝. 미루 누나 발목엔 아직 멍이 있어?']],
 ['s02','gelda','g2f_stack','겔다의 실','k:30','g1c5',['테사 아가씨가 이 늙은이한테 건넸지. 받은 건 갚는 게 아니라더군. 그럼 나도 누구한테 건네야지.','대서고 아래 것들 서른만 쫓아 줘. 포리 갈 길이야.'],['됐어. 이게 내 건넴이야. 네 손을 빌렸지만.']],
 ['s03','noxlens','g2f_irene','녹스 서기의 셈','i:g2m_coral:8','g1c6',['우리 열둘은 미안해서 웁니다. 아르타에도 사람이 살고 있었다는 걸 몰랐어요.','산호 여덟 줌. 막대를 새로 칠해 다시 재겠습니다. 이번엔 아르타 쪽도.'],['아르타 쪽 눈금도 새겼습니다. …늦었지만.']],
 ['s04','lena','g2f_coffin','등지기 명단','i:g2m_coffice:8','g1c9',['브란 씨를 등지기 명단에 적었어. 꽃담 그림이랑 같이. 얼음판이 하나 더 필요해.','여덟 조각.'],['적었어. 남는 사람 — 레나.']],
 ['s05','mia','g2f_gold','하인 미아의 부탁','k:35','g1c10',['오벌린 아저씨가 혼자 창고를 지켜요. 바름이랑 저는 무서워서… 금테 골목 것들 좀.','서른다섯 마리요.'],['아가씨 손끝 호박빛, 주인어른이랑 똑같아요.']],
 ['s06','ranchild','g2f_tower','고람의 란 이름','i:g2m_brick:10','g2c12',['나 매일 그 할아버지 이름 불러. 란 소리로. 틀리게 불러도 웃어.','벽돌 가루 열 줌. 이름 새길 거야.'],['새겼어. 고람 할아버지가 그랬어. 내 이름이 여기 말로 하나 더 생겼다고.']],
 ['s07','g2vend4','g2f_dead','렌즈지기의 빈 배','k:40','g2c8',['렌즈지기 뼈배 셋 중 둘은 빈 배였소. 관의 사람들 데리러 올 몫.','죽은 섬 그림자 마흔. 빈 배가 지나갈 길을 비워 주시오.'],['길이 났소. 빈 배는 비어서 가는 게 아니오. 태우러 가는 거요.']],
 ['s08','kkotmom','g2f_oil','서른셋 층 아버지','i:g2m_oldoil:10','g2c11',['꽃담 아버지는 서른세 층이에요. 해가 돌아오면 이틀. 그동안 홈통이 막히면 안 돼요.','열 통.'],['다음 해 봄. 이틀이면 돼요.']],
 ['s09','dura','g2f_steps','따뜻하다','i:g2m_saltx:10','g3c3',['할아버지 손끝 색이요. 크론 말에 없대요. 넷째 색 낱말을 미리 소금판에 새겨 둘래요. 이름 칸은 비우고.','열 덩이.'],['새겼어요. 빈칸. …언젠가 들어갈 말.']],
 ['s10','hern','g2f_steps','돌말 듣기','k:45','g3c3',['(손바닥을 맞댄다.) 고람의 돌말이 가볍다. 식은 게 아니라 건넸다고 하더군. 우리 말엔 그런 말이 없다.','계단 마흔다섯을 비워라. 젊은 것들이 내려와 듣게.'],['(돌말이 길다.) 건넨다. …몇 번 감는지 우리는 아직 모른다.']],
 ['s11','nel','g2f_sky','「오는 것」 칸','k:45','g3c4',['녹스에서 등 신호가 와. 켜-꺼-켜-길게 꺼. 대답하려면 덮개를 닦아야 해. 요람 밑이 시끄러워서.','마흔다섯.'],['녹스가 하나 더 붙였어. 받았다는 뜻이야.']],
 ['s12','yor','g2f_echo','그물에 걸린 소리','i:g2m_graymem:10','g3c8',['그물에 거품이 걸려. 터지면 남의 소리가 나. 아이 웃음, 노 젓는 소리…','열 장 걷어 와. 소리가 누구 건지 적어 두려고.'],['적었어. 누구 건지 몰라도, 받은 사람이 있으니 안 잊혀.']]];
function g2QNeed(s,field){const p=s.split(':');return p[0]==='i'?{type:'item',item:p[1],n:+p[2]}:{type:'harvest',map:field,n:+p[1]};}
function g2QBlurb(need){return need.type==='item'?ITEMS[need.item].name+' '+need.n+'개':MAPS[need.map].name.split(' · ')[1]+'에서 '+need.n+'마리';}
function g2QProg(need){return need.type==='item'?ITEMS[need.item].name+' '+need.n+'개를 모으자 ('+MAPS[Object.keys(G2_FMAT).find(k=>G2_FMAT[k][0]===need.item)].name+')':MAPS[need.map].name+'에서 '+need.n+'마리를 쓰러뜨리자';}
/* 메인(준비) 퀘스트 유형 — 사용자 요청 2026-12-17 "보스·잡템 모으기·물건 전달·돈 내기 등 다양한 퀘스트로":
   'i:재료:수' 모아 오기 · 'k:수' 처치 · 'b' 사냥터 주인(그 사냥터 몹 60마리 뒤 나온다) · 'p:광닢' 주는 사람에게 돈 내기
   · 't:받는 사람:그 사냥터' 맡은 것을 전하고 돌아오기 · 'g:재료:수:받는 사람' 모아서 같은 사냥터의 다른 사람에게 가져다주기 */
const G2_PREP_KIND={i:'모으기',k:'처치',b:'보스',p:'돈 내기',t:'전달',g:'전달'};
function g2FbName(field){const f=G2_FBOSS[field];return f?f[2]:'사냥터 주인';}
function g2PrepDef(ch,npc,field,need,say){const p=need.split(':'),fn=MAPS[field].name,who=x=>NPCNAME[x]||x;
  if(p[0]==='b'){const N={type:'boss',map:field,n:1};return {need:N,blurb:g2FbName(field)+' 처치',prog:fn+'에서 사냥터 주인 「'+g2FbName(field)+'」을 쓰러뜨리자 (그 사냥터 몹 '+G2_FB_KILLS+'마리마다 나온다)'};}
  if(p[0]==='p'){const coin=+p[1],N={type:'pay',npc,coin,at:field,n:1};return {need:N,blurb:'광닢 '+coin,prog:who(npc)+'에게 광닢 '+coin+'을 내자 ('+fn+')'};}
  if(p[0]==='t'){const to=p[1],at=p[2],N={type:'talk',npc:to,at,n:1};const steps=[{need:N,prog:MAPS[at].name+'의 '+who(to)+'에게 전하자',say}];return {need:N,steps,blurb:who(to)+'에게 전하기',prog:steps[0].prog,qx:true};}
  if(p[0]==='g'){const item=p[1],n=+p[2],to=p[3],I={type:'item',item,n,keep:true},D={type:'deliver',item,n,to,at:field};
    const steps=[{need:I,prog:ITEMS[item].name+' '+n+'개를 모으자 ('+fn+')'},{need:D,prog:who(to)+'에게 '+ITEMS[item].name+' '+n+'개를 가져다주자 ('+fn+')',say}];
    return {need:I,steps,blurb:ITEMS[item].name+' '+n+'개 → '+who(to),prog:steps[0].prog};}
  const N=g2QNeed(need,field);return {need:N,blurb:g2QBlurb(N),prog:g2QProg(N)};}
for(const [ch,npc,field,name,need,start,done,say] of G2_PREP){const D=g2PrepDef(ch,npc,field,need,say),prev=g2PrevCh(ch),pot=(G2_FIELDS15.find(f=>f[0]===field)||[])[6]||'hp2';
  QUESTS['g2p_'+ch]=Object.assign({kind:'main',name,npc,field,preCh:prev,open:()=>!chs(ch).started,start,done,forCh:ch,prepKind:G2_PREP_KIND[need[0]],
    reward:{xp:{k:need[0]==='p'?0.45:0.3},coin:need[0]==='p'?0:()=>S.lv*50,items:[[pot,need[0]==='p'?5:3]]},onDone:()=>{if(g2GateOk(ch))later(0.4,()=>{S.g2.readyFor=ch;S.win='g2ready';});else toast('준비 퀘스트 끝 · 레벨 '+g2GateLv(ch)+'이 되면 다음 장',3);}},D);
  if(!D.steps)delete QUESTS['g2p_'+ch].steps;}
for(const [id,npc,field,name,need,pre,start,done] of G2_SIDE){const N=g2QNeed(need,field),pot=(G2_FIELDS15.find(f=>f[0]===field)||[])[6]||'hp2';
  QUESTS['g2s_'+id]={kind:'side',name,npc,field,preCh:pre,need:N,blurb:g2QBlurb(N),start,prog:g2QProg(N),done,reward:{xp:{k:0.4},coin:()=>S.lv*60,items:[[pot,4]]}};}
/* 맨 아래 바닥 줄: 맵 정의의 ground 는 q10 이전 맵(G01 루센 갯바위 등)엔 옮겨지지 않아서, 예전 기본값 22 로는 넬·넬네 아이가 바닥(25) 위 허공에 떠 말을 걸 수 없었다 */
function g2FloorR(md,c){if(md.ground!=null)return md.ground-1;const G=md.grid;if(G)for(let r=md.rows-2;r>=0;r--)if(G[r+1][c]==='#'&&G[r][c]!=='#')return r;return md.start?md.start.r:22;}
/* 주는 사람을 그 사냥터 입구에 세운다 — 받을 수 있거나, 하는 중이거나, 보상을 받을 때만 보인다 */
function g2QNpcShow(npc,field){for(const q in QUESTS){const Q=QUESTS[q];if(Q.npc!==npc||Q.field!==field||!/^g2[ps]_/.test(q))continue;if(qActive(q)||qAvail(q))return true;}return false;}
{const at={};for(const q in QUESTS){const Q=QUESTS[q];if(!/^g2[ps]_/.test(q))continue;const k=Q.field+'|'+Q.npc;if(at[k])continue;const md=MAPS[Q.field];if(!md)continue;
  const n=md.npcs.length;at[k]=1;let c=12+(n-1)*4;while(md.npcs.some(o=>Math.abs(o.c-c)<3)||nearRope(md,c,g2FloorR(md,c)))c+=3;md.npcs.push({id:Q.npc,c,r:g2FloorR(md,c),show:()=>g2On()&&g2QNpcShow(Q.npc,Q.field)});}}
/* 장 끝 화면에서 Enter → 준비 창(문턱이 있으면) · 준비 퀘스트를 받으면 그 사냥터가 지도에 열린다 */
{const _qa=qAccept;qAccept=function(qid){_qa(qid);const Q=QUESTS[qid];if(g2On()&&Q&&Q.field){S.g2.fvis=S.g2.fvis||{};S.g2.fvis[Q.field]=1;}};}
/* 사냥터 입구의 주는 사람: 장 대사·가게 래퍼(q8 녹스 서기·레나 · q7f/q11a 뼈 장인 가게)가 말을 먼저 가로채면 준비 퀘스트를 영영 못 받는다(1부 7·10장, 2부 1·6장 문턱이 막힘)
   → 그 퀘스트의 사냥터에서는 준비·곁이야기 대화를 먼저 처리한다 */
function g2FieldQTalk(id){const ch=chOf(M.id);if(ch&&ch.g2&&chs(ch.id).started&&!chDone(ch.id))return false;/* G01 갯바위처럼 장 맵이기도 한 곳: 장 진행 중엔 장 대사가 먼저 */
  const L=Object.keys(QUESTS).filter(q=>/^g2[ps]_/.test(q)&&QUESTS[q].npc===id&&QUESTS[q].field===M.id);if(!L.length)return false;
  const required=L.find(k=>QUESTS[k].forCh===g2MainCh()&&(qAvail(k)||qActive(k)));
  if(required){if(qReady(required)){talk(id,NPCNAME[id],[].concat(QUESTS[required].done),[{label:'보상 받기',fn:()=>completeQuest(required)}]);return true;}
    if(qAvail(required)){offerQuest(id,required);return true;}}
  const rdy=L.find(q=>qReady(q));if(rdy){talk(id,NPCNAME[id],[].concat(QUESTS[rdy].done),[{label:'보상 받기',fn:()=>completeQuest(rdy)}]);return true;}
  const av=L.filter(q=>qAvail(q));
  if(av.length>1){talk(id,NPCNAME[id],['무슨 일로 왔어?'],av.slice(0,4).map(k=>({label:'「'+QUESTS[k].name+'」',fn:()=>later(0.05,()=>offerQuest(id,k))})).concat([{label:'그만두기',fn:()=>{}}]));return true;}
  if(av.length){offerQuest(id,av[0]);return true;}
  const on=L.find(q=>qActive(q));if(on){talk(id,NPCNAME[id],[qStep(on).prog||QUESTS[on].prog]);return true;}return false;}
{const _nt=npcTalk;npcTalk=function(id){if(g2On()&&M&&g2FieldQTalk(id))return;_nt(id);};}
