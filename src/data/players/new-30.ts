import type { PlayerData } from "@/types/player";

/**
 * 30명 신규 선수 배치 추가 (2026-04-24).
 * GSC 갭 기회 + 현역 WTA 톱10 + 최근 은퇴 전설 포함.
 *
 * 각 레코드는 필수 필드 + 핵심 SEO 필드만 간결하게 작성.
 * 공식 ATP/WTA 랭킹·커리어 하이라이트 기반, 템플릿 치환 없이 개별 작성.
 */
export const NEW_30_PLAYERS: Record<string, PlayerData> = {
  // ==================== WTA 현역 톱 ====================
  "aryna-sabalenka": {
    name: "아리나 사발렌카",
    nameEn: "Aryna Sabalenka",
    country: "Belarus",
    countryFlag: "🇧🇾",
    gender: "female",
    plays: "Right-handed",
    backhand: "Two-handed",
    longBio:
      "벨라루스 출신 파워 테니스의 상징. 2023 호주 오픈과 2024 US 오픈을 제패하며 여자 테니스 최정상에 올랐습니다. 포효하는 듯한 그라운드 스트로크와 강서브가 트레이드마크입니다.",
    detailedProfile: {
      oneLineSummary:
        "호랑이 문신과 함께 코트를 지배하는 여자 테니스 최강의 파워히터.",
      playStyle:
        "<p>전 코트에서 일관되게 공격적입니다. 강한 첫 서브와 양쪽 스트로크로 랠리 초반부터 주도권을 잡습니다. 기복을 줄이면서 메이저 단식 4회 우승(2023·2024 호주 오픈, 2024·2025 US 오픈)까지 도달했습니다.</p>",
      hexagonStats: [
        { name: "포핸드", score: 10 },
        { name: "서브", score: 9.5 },
        { name: "파워", score: 10 },
        { name: "멘탈", score: 8.5 },
        { name: "수비", score: 7.5 },
        { name: "창의성", score: 8 },
      ],
      faq: [
        {
          question: "사발렌카의 2026 시즌 성적은?",
          answer:
            "브리즈번, 인디언웰스, 마이애미에서 우승했고 호주 오픈과 US 오픈에서는 결승에 올랐습니다(WTA 공식 기사 기준, 2026-09-30 확인).",
        },
        {
          question: "사발렌카의 메이저 타이틀은?",
          answer:
            "2023·2024 호주 오픈 2연패와 2024·2025 US 오픈 2연패로 그랜드슬램 단식 4회 우승(2026-09-30 확인).",
        },
      ],
    },
  },
  "coco-gauff": {
    name: "코코 가우프",
    nameEn: "Coco Gauff",
    country: "USA",
    countryFlag: "🇺🇸",
    gender: "female",
    plays: "Right-handed",
    backhand: "Two-handed",
    longBio:
      "15세에 윔블던 예선을 통과해 16강까지 오르며 세계를 놀라게 한 미국 테니스의 얼굴. 2023 US 오픈과 2025 롤랑가로스에서 우승해 메이저 단식 2회 챔피언이 됐습니다.",
    detailedProfile: {
      oneLineSummary:
        "스피드와 수비 범위로 승부하는 차세대 미국 테니스의 간판.",
      playStyle:
        "<p>빠른 발과 넓은 수비 범위가 기본 무기입니다. 백핸드가 안정적이고 리턴에서 랠리를 길게 가져갑니다. 서브는 오랜 과제였고, 2025 US 오픈 직전 생체역학 전문가 개빈 맥밀런을 팀에 합류시켜 서브 동작을 손보기 시작했습니다(WTA 기사 기준).</p>",
      hexagonStats: [
        { name: "스피드", score: 10 },
        { name: "백핸드", score: 9 },
        { name: "수비", score: 9.5 },
        { name: "멘탈", score: 9 },
        { name: "포핸드", score: 7.5 },
        { name: "서브", score: 7.5 },
      ],
      faq: [
        {
          question: "코코 가우프가 주니어에서 주목받은 계기는?",
          answer:
            "2019년 윔블던 예선 와일드카드를 받아 15세에 예선을 통과했고, 1회전에서 비너스 윌리엄스를 꺾은 뒤 16강까지 오른 장면이 결정적이었습니다.",
        },
        {
          question: "2023 US 오픈 우승의 의미는?",
          answer:
            "미국 여자 선수의 홈 메이저 우승으로, 2017 슬로언 스티븐스 이후 6년 만의 미국인 우승이었습니다.",
        },
      ],
    },
  },
  "elena-rybakina": {
    name: "엘레나 리바키나",
    nameEn: "Elena Rybakina",
    country: "Kazakhstan",
    countryFlag: "🇰🇿",
    gender: "female",
    plays: "Right-handed",
    backhand: "Two-handed",
    longBio:
      "카자흐스탄 국적의 장신 서버. 2022 윔블던, 2026 호주 오픈, 2026 US 오픈에서 우승해 메이저 단식 3회 챔피언이 됐고, 2026 US 오픈 우승과 함께 카자흐스탄 선수 최초로 세계 1위에 올랐습니다(2026-09-30 확인).",
    detailedProfile: {
      oneLineSummary: "184cm 장신에서 내리꽂는 서브로 경기를 여는 카자흐스탄의 에이스.",
      playStyle:
        "<p>강한 첫 서브로 쉬운 포인트를 만드는 것이 가장 큰 무기입니다. 표정 변화가 거의 없는 '포커페이스'로 불리며 프레셔 상황에서 루틴을 흩트리지 않는 것이 강점입니다.</p>",
      hexagonStats: [
        { name: "서브", score: 10 },
        { name: "포핸드", score: 9 },
        { name: "멘탈", score: 9.5 },
        { name: "파워", score: 9 },
        { name: "수비", score: 7 },
        { name: "네트", score: 7.5 },
      ],
      faq: [
        {
          question: "리바키나의 국적 논란은 무엇인가요?",
          answer:
            "원래 러시아 출신이지만 2018년 카자흐스탄 테니스 연맹의 지원을 받고 국적을 변경했습니다. 현재는 카자흐스탄 대표로 공식 활동 중입니다.",
        },
        {
          question: "리바키나의 서브 비결은?",
          answer:
            "184cm의 키에서 내리꽂는 각도와 긴 팔에서 나오는 채찍 같은 스윙 가속이 결합된 결과입니다. 순수 스피드보다 각도·코스 정확성이 더 위협적입니다.",
        },
      ],
    },
  },
  "jessica-pegula": {
    name: "제시카 페굴라",
    nameEn: "Jessica Pegula",
    country: "USA",
    countryFlag: "🇺🇸",
    gender: "female",
    plays: "Right-handed",
    backhand: "Two-handed",
    longBio:
      "늦게 꽃핀 미국 테니스의 안정적 베이스라이너. 일관된 그라운드 스트로크로 WTA 톱10에 지속적으로 머무르는 기량을 보여줍니다.",
    detailedProfile: {
      oneLineSummary: "기복 없는 정확도로 투어 최정상을 꾸준히 지키는 선수.",
      playStyle:
        "<p>화려한 위너보다는 '상대가 실수하게 만드는' 플레이. 범실이 적은 편이고, 탑스핀·슬라이스 믹싱으로 상대 리듬을 끊어놓습니다.</p>",
      hexagonStats: [
        { name: "일관성", score: 10 },
        { name: "백핸드", score: 9 },
        { name: "포핸드", score: 8.5 },
        { name: "멘탈", score: 9 },
        { name: "스피드", score: 8 },
        { name: "서브", score: 7.5 },
      ],
      faq: [
        {
          question: "제시카 페굴라의 가족 배경은?",
          answer:
            "부모가 NFL 버팔로 빌스 구단주로, 스포츠 엘리트 가정 출신입니다. 본인은 부모의 영향보다는 오랜 투어 경험으로 실력을 쌓아왔습니다.",
        },
      ],
    },
  },
  "ons-jabeur": {
    name: "온스 자베르",
    nameEn: "Ons Jabeur",
    country: "Tunisia",
    countryFlag: "🇹🇳",
    gender: "female",
    plays: "Right-handed",
    backhand: "Two-handed",
    longBio:
      "튀니지 출신, 오픈 시대 아프리카·아랍권 여자 선수 최초의 메이저 단식 결승 진출자(2022 윔블던). 창의적인 샷 셀렉션과 드롭샷으로 '테니스의 셰프'라는 별명을 얻었습니다.",
    detailedProfile: {
      oneLineSummary:
        "드롭샷과 슬라이스로 경기를 요리하는 아프리카의 첫 메이저 결승 진출자.",
      playStyle:
        "<p>투어에서 가장 창의적인 선수 중 하나. 드롭샷, 하프발리, 앵글 샷 등 변칙 샷을 자주 섞습니다. 파워형 상대를 상대로 리듬을 깨트리는 능력이 탁월합니다.</p>",
      hexagonStats: [
        { name: "창의성", score: 10 },
        { name: "드롭샷", score: 10 },
        { name: "슬라이스", score: 9.5 },
        { name: "네트", score: 9 },
        { name: "파워", score: 7 },
        { name: "멘탈", score: 8 },
      ],
      faq: [
        {
          question: "자베르의 '테니스 셰프' 별명은 어떻게 생겼나요?",
          answer:
            "경기 중 다양한 샷을 '요리하듯' 조합하는 플레이 스타일에서 비롯됐습니다. 본인도 이 별명을 긍정적으로 받아들이고 있습니다.",
        },
      ],
    },
  },
  "zheng-qinwen": {
    name: "정친원",
    nameEn: "Zheng Qinwen",
    country: "China",
    countryFlag: "🇨🇳",
    gender: "female",
    plays: "Right-handed",
    backhand: "Two-handed",
    longBio:
      "2024 파리 올림픽 여자 단식 금메달리스트. 중국 테니스의 새로운 간판으로 부상했습니다.",
    detailedProfile: {
      oneLineSummary:
        "중국 테니스 역사상 첫 올림픽 단식 금메달을 딴 차세대 에이스.",
      playStyle:
        "<p>178cm 장신에서 뿜어져 나오는 파워형 플레이. 첫 서브 퍼센티지가 높고, 포핸드 다운더라인이 주 무기입니다. 클레이·하드 양쪽 코트에서 고른 성적을 냅니다.</p>",
      hexagonStats: [
        { name: "파워", score: 9.5 },
        { name: "서브", score: 9 },
        { name: "포핸드", score: 9 },
        { name: "멘탈", score: 9 },
        { name: "수비", score: 8 },
        { name: "네트", score: 7 },
      ],
      faq: [
        {
          question: "2024 파리 올림픽 결승 결과는?",
          answer:
            "2024년 8월 3일, 도나 베키치(크로아티아)를 상대로 승리하며 중국 테니스 단식 첫 올림픽 금메달을 땄습니다.",
        },
      ],
    },
  },
  "jasmine-paolini": {
    name: "자스민 파올리니",
    nameEn: "Jasmine Paolini",
    country: "Italy",
    countryFlag: "🇮🇹",
    gender: "female",
    plays: "Right-handed",
    backhand: "Two-handed",
    longBio:
      "163cm 단신이라는 신체적 한계를 집중력과 풋워크로 극복한 이탈리아 선수. 2024 롤랑가로스·윔블던 준우승으로 단숨에 톱10에 올랐습니다.",
    detailedProfile: {
      oneLineSummary:
        "163cm 작은 신체로 메이저 결승에 두 번 오른 집중력의 대명사.",
      playStyle:
        "<p>키가 작아 서브 임팩트가 투어 평균 이하지만, 풋워크와 예측력으로 이를 보완합니다. 리턴 포지션이 매우 공격적이고, 랠리 중 테이크백을 짧게 가져가 타점을 빠르게 잡습니다.</p>",
      hexagonStats: [
        { name: "풋워크", score: 10 },
        { name: "수비", score: 9.5 },
        { name: "멘탈", score: 9 },
        { name: "백핸드", score: 8.5 },
        { name: "포핸드", score: 8 },
        { name: "서브", score: 6.5 },
      ],
      faq: [
        {
          question: "파올리니가 2024년에 주목받은 이유는?",
          answer:
            "2024 롤랑가로스와 윔블던에서 연속으로 단식 결승에 올랐고, 이 결과로 처음 톱10에 진입했습니다.",
        },
      ],
    },
  },
  "emma-navarro": {
    name: "엠마 나바로",
    nameEn: "Emma Navarro",
    country: "USA",
    countryFlag: "🇺🇸",
    gender: "female",
    plays: "Right-handed",
    backhand: "Two-handed",
    longBio:
      "2001년 5월 18일생 미국 선수. 2024 US 오픈에서 첫 메이저 4강에 올랐고, 대회 직후인 2024년 9월 9일 WTA 단식 개인 최고 8위를 기록했습니다. WTA 투어 단식 우승은 2024 호바트, 2025 메리다, 2026 스트라스부르 세 번이며 결승에서 3전 전승입니다(WTA 공식 기사 기준, 2026-09-30 확인).",
    detailedProfile: {
      oneLineSummary:
        "랠리에서 지지 않는 '꺾이지 않는 마음'의 미국 라이징 스타.",
      playStyle:
        "<p>빠른 발과 코트 커버로 긴 랠리를 버티는 베이스라인 플레이가 기본입니다. 2024 US 오픈 4강에서는 사발렌카에게 두 번째 세트 3-5로 뒤진 상황에서 패싱 샷과 리턴으로 5-5를 만들어 타이브레이크까지 끌고 갔습니다. 2026 스트라스부르 결승에서는 상대 코너를 번갈아 찌르는 배치로 첫 세트를 6-0으로 가져갔습니다.</p><p>동호인이 참고할 점은 무리한 한 방보다 좌우 깊이를 바꿔 상대의 범실을 끌어내는 운영입니다. 능력치 차트는 편집팀의 주관적 평가입니다.</p>",
      hexagonStats: [
        { name: "수비", score: 9 },
        { name: "체력", score: 9.5 },
        { name: "멘탈", score: 9 },
        { name: "일관성", score: 9 },
        { name: "파워", score: 7 },
        { name: "창의성", score: 7 },
      ],
      faq: [
        {
          question: "나바로의 2024 시즌 하이라이트는?",
          answer: "13번 시드로 출전한 2024 US 오픈에서 첫 메이저 4강에 올랐고(4강에서 사발렌카에게 3-6, 6-7(2) 패), 대회 뒤 WTA 톱10에 처음 진입했습니다.",
        },
        {
          question: "나바로는 WTA 투어에서 몇 번 우승했나요?",
          answer: "세 번입니다. 2024 호바트(첫 우승), 2025 메리다, 2026 스트라스부르(첫 클레이 코트 우승)이며 결승 전적은 3승 0패입니다.",
        },
      ],
      signatureMatch: {
        title: "2026 스트라스부르 결승 vs 빅토리아 음보코",
        date: "2026. 05. 23",
        description: "세계 39위였던 나바로가 9위 음보코를 6-0, 5-7, 6-2로 꺾고 첫 클레이 코트 우승이자 투어 세 번째 타이틀을 따낸 경기입니다. 두 번째 세트에서 챔피언십 포인트를 놓치고도 마지막 세트를 다시 가져왔습니다.",
        sourceUrl: "https://www.wtatennis.com/news/4508488/emma-navarro-upsets-victoria-mboko-for-first-title-in-15-months-at-strasbourg",
      },
    },
  },
  "mirra-andreeva": {
    name: "미라 안드레예바",
    nameEn: "Mirra Andreeva",
    country: "Russia",
    countryFlag: "🇷🇺",
    gender: "female",
    plays: "Right-handed",
    backhand: "Two-handed",
    longBio:
      "2007년생. 2025년 2월 17세에 톱10에 진입했고, 2026 롤랑가로스 결승에서 마야 흐발린스카를 6-3, 6-2로 꺾고 첫 메이저 단식 우승을 차지했습니다(2026-09-30 확인).",
    detailedProfile: {
      oneLineSummary: "만 17세에 톱10에 오른 2007년생 천재.",
      playStyle:
        "<p>나이답지 않은 평정심과 경기 읽기가 특징. 베이스라인 양쪽 모두 안정적이고, 큰 경기에서 흔들리지 않는 것이 또래 선수 대비 차별점입니다.</p>",
      hexagonStats: [
        { name: "멘탈", score: 9.5 },
        { name: "백핸드", score: 9 },
        { name: "포핸드", score: 8.5 },
        { name: "일관성", score: 9 },
        { name: "수비", score: 8.5 },
        { name: "파워", score: 7.5 },
      ],
      faq: [
        {
          question: "안드레예바는 언제부터 주목받기 시작했나요?",
          answer:
            "2023년 윔블던에서 16세에 4라운드까지 오르며 주목받았고, 2025년 두바이와 인디언웰스 WTA 1000 연속 우승으로 톱10에 자리 잡았습니다.",
        },
      ],
    },
  },
  "paula-badosa": {
    name: "파울라 바도사",
    nameEn: "Paula Badosa",
    country: "Spain",
    countryFlag: "🇪🇸",
    gender: "female",
    plays: "Right-handed",
    backhand: "Two-handed",
    longBio:
      "스페인 국적의 WTA 선수입니다. 2021년 인디언웰스에서 우승하고 2022년 4월 단식 최고 2위에 올랐습니다. 2023년 허리 부상으로 시즌을 접은 뒤 2024년 워싱턴 우승과 2025년 호주오픈 4강으로 돌아왔습니다.",
    detailedProfile: {"oneLineSummary":"2021 인디언웰스 우승, 2022년 세계 2위, 허리 부상 뒤 2025 호주오픈 4강까지 온 스페인 선수.","whyNotable":"<p>파울라 바도사는 스페인 국적의 WTA 선수입니다. <a href=\"https://www.wtatennis.com/players/320124/paula-badosa\" target=\"_blank\" rel=\"noopener noreferrer\">WTA 공식 선수 프로필</a>에 따르면 1997년 11월 15일 미국 뉴욕에서 태어났고, 키는 1.80m, 오른손잡이입니다. 이 페이지는 그의 커리어를 날짜가 붙은 세 구간으로 나눠 봅니다. 2021~2022년 정상권 진입, 2023~2024년 허리 부상과 복귀, 2025~2026년의 기복입니다.</p><ul><li>2021년 10월 17일 인디언웰스 단식 우승. <a href=\"https://www.wtatennis.com/news/2295206/badosa-overcomes-azarenka-in-three-hour-thriller-to-win-indian-wells-title\" target=\"_blank\" rel=\"noopener noreferrer\">WTA 결승 기사</a>는 그를 이 대회 여자 단식에서 우승한 첫 스페인 선수로 소개했습니다. 그전까지는 콘치타 마르티네스가 1992년과 1996년 결승에서 진 것이 스페인 선수의 최고 성적이었습니다.</li><li>2022년 4월 25일 단식 최고 순위 2위(WTA 공식 프로필).</li><li>2025년 1월 호주오픈 4강. <a href=\"https://www.wtatennis.com/news/4201828/badosa-hands-gauff-first-loss-of-2025-in-australian-open-quarterfinals\" target=\"_blank\" rel=\"noopener noreferrer\">WTA 8강 기사</a>에 따르면 본인의 첫 그랜드슬램 4강입니다.</li></ul><p>순위는 매주 바뀝니다. 2026년 12월 12일에 확인한 WTA 공식 프로필은 그의 단식 순위를 56위로 표기했습니다. 경기를 보기 전에는 프로필에서 최신 순위를 다시 확인하세요. 이 페이지의 외부 출처 링크는 새 창에서 열립니다.</p>","playStyle":"<p>WTA 공식 자료에서 바도사의 경기 방식을 수치로 분석한 글은 찾지 못했습니다. 그래서 이 페이지는 “어떤 샷이 투어 최고”라는 식의 평가를 하지 않고, 공식 기록으로 확인되는 사실과 경기를 볼 때 확인할 질문을 나눠 적습니다.</p><p>확인되는 사실부터 보면, 2024년 복귀 과정에서 결과가 몰린 곳은 북미 하드코트 시즌이었습니다. <a href=\"https://www.wtatennis.com/news/4104839/badosa-bests-wang-yafan-at-us-open-to-make-second-major-quarterfinal\" target=\"_blank\" rel=\"noopener noreferrer\">WTA의 2024년 9월 1일 기사</a>는 워싱턴 우승과 신시내티 4강을 거쳐 윔블던 이후 16경기에서 14승을 거뒀다고 정리했습니다. 이 기록은 그 시기의 결과이며, 다른 코트나 다른 시즌의 결과를 예측하는 근거는 아닙니다.</p><p>본인 설명도 참고할 만합니다. <a href=\"https://www.wtatennis.com/news/4429344\" target=\"_blank\" rel=\"noopener noreferrer\">2026년 1월 7일 WTA 인터뷰 기사</a>에서 바도사는 “나는 늘 설렘을 안고 경기하지만, (결과에) 신경을 쓰기 때문에 긴장도 많이 한다”고 말했습니다. 선수 본인의 자기 설명일 뿐, 정신력에 점수를 매긴 평가가 아닙니다.</p><h3>경기를 볼 때 확인할 질문</h3><ul><li>랠리 초반 세 번째 타구 안에 코트 안쪽으로 먼저 들어오는 쪽은 누구인가?</li><li>긴 랠리가 이어진 게임 다음에 첫 타구의 깊이나 템포가 달라지는가?</li><li>타이브레이크처럼 점수 압박이 큰 상황에서 랠리 길이가 짧아지는가, 길어지는가?</li></ul><p>이 질문은 관찰 기준의 예시입니다. 하이라이트 영상에 해당 장면이 없으면 “확인하지 못함”으로 남겨 두세요.</p>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"바도사 연도별 주요 기록\" tabindex=\"0\"><table><caption>바도사 연도별 주요 기록(2026년 12월 12일 확인)</caption><thead><tr><th scope=\"col\">연도</th><th scope=\"col\">기록</th><th scope=\"col\">근거</th></tr></thead><tbody><tr><th scope=\"row\">2015년</th><td>롤랑가로스 주니어 여자 단식 우승</td><td>WTA 공식 프로필</td></tr><tr><th scope=\"row\">2021년</th><td>인디언웰스 우승(결승 아자렌카 상대 7-6(5), 2-6, 7-6(2)), 같은 해 베오그라드 우승</td><td>WTA 결승 기사·공식 프로필</td></tr><tr><th scope=\"row\">2022년</th><td>1월 시드니 우승, 4월 25일 단식 최고 2위</td><td>WTA 공식 프로필</td></tr><tr><th scope=\"row\">2023년</th><td>윔블던 2회전 경기 도중 허리 부상으로 기권, 8월 26일 시즌 종료 발표</td><td>WTA 2023년 8월 26일 기사</td></tr><tr><th scope=\"row\">2024년</th><td>5월 140위까지 하락, 워싱턴 우승과 US오픈 8강, 연말 12위(2023년 연말 66위)</td><td>WTA 2024년 9월·11월 기사</td></tr><tr><th scope=\"row\">2025년</th><td>호주오픈 4강, 윔블던 이후 허리 문제로 두 경기만 출전</td><td>WTA 2025년 1월·2026년 1월 기사</td></tr><tr><th scope=\"row\">2026년</th><td>WTA 125 바스타드 우승, WTA 250 이아시 준우승(결승 2세트 도중 기권)</td><td>WTA 2026년 7월 20일 기사</td></tr></tbody></table></div><p>근거 자료: <a href=\"https://www.wtatennis.com/players/320124/paula-badosa\" target=\"_blank\" rel=\"noopener noreferrer\">WTA 공식 선수 프로필</a>, <a href=\"https://www.wtatennis.com/news/2295206/badosa-overcomes-azarenka-in-three-hour-thriller-to-win-indian-wells-title\" target=\"_blank\" rel=\"noopener noreferrer\">2021 인디언웰스 결승 기사</a>, <a href=\"https://www.wtatennis.com/news/3654203/andreescu-badosa-withdraw-from-us-open\" target=\"_blank\" rel=\"noopener noreferrer\">2023 시즌 종료 기사</a>, <a href=\"https://www.wtatennis.com/news/4104839/badosa-bests-wang-yafan-at-us-open-to-make-second-major-quarterfinal\" target=\"_blank\" rel=\"noopener noreferrer\">2024 US오픈 기사</a>, <a href=\"https://wtatennis.com/news/4166962/by-the-numbers-the-2024-year-end-rankings\" target=\"_blank\" rel=\"noopener noreferrer\">2024 연말 순위 기사</a>, <a href=\"https://www.wtatennis.com/news/4201828/badosa-hands-gauff-first-loss-of-2025-in-australian-open-quarterfinals\" target=\"_blank\" rel=\"noopener noreferrer\">2025 호주오픈 8강 기사</a>, <a href=\"https://www.wtatennis.com/news/4429344\" target=\"_blank\" rel=\"noopener noreferrer\">2026년 1월 인터뷰 기사</a>, <a href=\"https://www.wtatennis.com/news/4539118/sherif-claims-second-wta-title-after-badosa-retires-in-iasi-final\" target=\"_blank\" rel=\"noopener noreferrer\">2026 이아시 결승 기사</a>. 표는 대표 기록을 고른 것이며 전체 경력 목록이 아닙니다.</p><h3>2023~2024년: 부상과 복귀를 날짜로 읽기</h3><p>2023년 바도사는 윔블던 2회전 도중 허리 부상으로 기권했고, 8월 “통증 때문에 앞으로 나아갈 수 없다”며 그해 시즌을 끝낸다고 밝혔습니다(<a href=\"https://www.wtatennis.com/news/3654203/andreescu-badosa-withdraw-from-us-open\" target=\"_blank\" rel=\"noopener noreferrer\">WTA 기사</a>). 2024년 5월에는 140위까지 내려갔지만, 그해 여름 워싱턴에서 2022년 1월 이후 첫 타이틀을 땄고 US오픈 8강에 올랐습니다. WTA는 2024년 연말 순위를 정리하며 그가 66위에서 12위로 올랐다고 기록했고, 2024년 12월 23일 기사에서는 그를 ‘올해의 컴백 선수’로 소개했습니다(<a href=\"https://www.wtatennis.com/news/4190373/from-rising-stars-to-returning-champs-naomi-osaka-and-2025-top-10-hopefuls\" target=\"_blank\" rel=\"noopener noreferrer\">WTA 기사</a>).</p><p>이 페이지는 부상의 진단명이나 치료 과정을 다루지 않습니다. 공식 기사에 적힌 이탈 시점과 복귀 결과만 옮겼습니다.</p>","signatureMatch":{"title":"2021 인디언웰스 결승 vs 빅토리아 아자렌카","date":"2021년 10월 17일","description":"바도사가 7-6(5), 2-6, 7-6(2)로 이긴 결승입니다. WTA 기사에 따르면 경기 시간은 3시간 4분이었고, 21번 시드였던 바도사는 이 대회 여자 단식에서 우승한 첫 스페인 선수가 됐습니다. 두 세트가 타이브레이크로 끝났으므로, 영상을 볼 때는 결과보다 두 타이브레이크의 랠리 길이와 실수로 끝난 포인트의 비율을 직접 세어 보는 것을 권합니다. 이 비율은 이 페이지가 계산한 통계가 아니라 독자가 직접 기록할 항목입니다.","sourceUrl":"https://www.wtatennis.com/news/2295206/badosa-overcomes-azarenka-in-three-hour-thriller-to-win-indian-wells-title"},"fanAppeal":"<p>바도사의 이야기에서 팬들이 자주 주목하는 부분은 정상권 진입과 긴 공백, 복귀가 모두 공식 기록으로 남아 있다는 점입니다. 2022년 세계 2위, 2023년 시즌 조기 종료, 2024년 5월 140위, 같은 해 연말 12위, 2025년 첫 그랜드슬램 4강이 3년 안에 이어집니다.</p><p>2025년 호주오픈 8강 승리 뒤 그는 “1년 전 이곳에 왔을 때는 허리 때문에 은퇴해야 할지도 몰랐다”고 말했습니다(<a href=\"https://www.wtatennis.com/news/4201828/badosa-hands-gauff-first-loss-of-2025-in-australian-open-quarterfinals\" target=\"_blank\" rel=\"noopener noreferrer\">WTA 기사</a>). 그래서 바도사 경기를 볼 때는 한 경기의 결과보다 시즌 안에서 몇 경기를 연속으로 치르는지도 함께 보는 것이 그의 커리어 흐름을 이해하는 데 도움이 됩니다.</p><h3>관전 기록표 예시</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"바도사 관전 기록표\" tabindex=\"0\"><table><caption>바도사 경기 관전 기록표(빈 칸은 직접 채우기)</caption><thead><tr><th scope=\"col\">항목</th><th scope=\"col\">기록 방법</th><th scope=\"col\">예시 메모</th></tr></thead><tbody><tr><th scope=\"row\">대회·날짜</th><td>공식 대진표에서 라운드와 날짜 확인</td><td>“2026년 ○○ 2회전”</td></tr><tr><th scope=\"row\">이전 경기 일정</th><td>직전 경기와의 간격을 날짜로 기록</td><td>“전날 3세트 경기”</td></tr><tr><th scope=\"row\">긴 랠리 뒤 게임</th><td>긴 랠리 다음 게임의 첫 두 포인트 결과</td><td>“득점·실점”</td></tr><tr><th scope=\"row\">압박 상황</th><td>타이브레이크·세트 포인트의 랠리 길이</td><td>“짧게 끝남/길어짐”</td></tr></tbody></table></div><p>예시 메모는 기록 형식을 보여 주기 위한 것이며 실제 경기 분석 결과가 아닙니다.</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 12일. 아래 내용은 2026년 시즌 기록입니다.</strong></p><p><a href=\"https://www.wtatennis.com/news/4429344\" target=\"_blank\" rel=\"noopener noreferrer\">WTA의 2026년 1월 7일 기사</a>에 따르면 바도사는 2025년 내내 허리 문제를 겪었고 윔블던 이후 두 경기만 치렀습니다. 2026년에는 커리어에서 가장 긴 비시즌 준비를 거쳐 시즌을 시작했다고 이 기사는 전합니다.</p><p>2026년 7월에는 WTA 125 바스타드에서 우승한 뒤 WTA 250 이아시 결승에 올랐습니다. <a href=\"https://www.wtatennis.com/news/4539118/sherif-claims-second-wta-title-after-badosa-retires-in-iasi-final\" target=\"_blank\" rel=\"noopener noreferrer\">WTA 2026년 7월 20일 기사</a>에 따르면 결승에서 1세트를 4-6으로 내주고 2세트 0-4에서 기권했으며, 그 주 순위는 93위였습니다. 이 기사에는 기권 사유가 나오지 않으므로 이 페이지도 사유를 추정하지 않습니다.</p><p><a href=\"https://www.wtatennis.com/players/320124/paula-badosa\" target=\"_blank\" rel=\"noopener noreferrer\">WTA 공식 선수 프로필</a>은 2026년 12월 12일 확인 기준으로 단식 56위를 표기하고, 상파울루 WTA 250 4강도 시즌 기록에 올려 두었습니다. 2027년 시즌 출전과 몸 상태는 아직 공식 자료로 확인되지 않았으므로, 새 시즌이 시작되면 프로필의 최근 경기 목록을 먼저 확인하세요.</p>","faq":[{"question":"바도사의 최고 순위는 몇 위인가요?","answer":"WTA 공식 프로필에 따르면 단식 최고 순위는 2022년 4월 25일의 2위입니다. 2026년 12월 12일에 확인한 단식 순위는 56위였으며, 순위는 매주 바뀌므로 WTA 공식 프로필에서 최신 값을 확인하세요."},{"question":"바도사의 부상 이력은 어떻게 되나요?","answer":"WTA 기사에 따르면 2023년 윔블던 2회전 도중 허리 부상으로 기권했고, 그해 8월 남은 시즌을 쉬겠다고 발표했습니다. 2024년 5월 140위까지 내려간 뒤 그해 연말 12위로 돌아왔습니다. 2025년에도 허리 문제로 윔블던 이후 두 경기만 치렀습니다. 이 페이지는 진단명이나 치료 내용은 다루지 않습니다."},{"question":"그랜드슬램 최고 성적은 무엇인가요?","answer":"성인 단식 최고 성적은 2025년 호주오픈 4강입니다. 8강에서 코코 고프를 7-5, 6-4로 이겼고, WTA는 이를 그의 첫 그랜드슬램 4강으로 기록했습니다. 주니어 시절에는 2015년 롤랑가로스 주니어 여자 단식에서 우승했습니다."},{"question":"바도사의 대표적인 우승은 무엇인가요?","answer":"2021년 10월 인디언웰스 결승에서 빅토리아 아자렌카를 7-6(5), 2-6, 7-6(2)로 이긴 우승이 대표적입니다. WTA 공식 프로필은 이 밖에 2021년 베오그라드, 2022년 시드니, 2024년 워싱턴 우승과 2026년 WTA 125 바스타드 우승을 기록합니다."}]},
  },
  "madison-keys": {
    name: "매디슨 키스",
    nameEn: "Madison Keys",
    country: "USA",
    countryFlag: "🇺🇸",
    gender: "female",
    plays: "Right-handed",
    backhand: "Two-handed",
    longBio:
      "2025 호주 오픈 우승으로 커리어 첫 메이저 타이틀을 차지한 미국 베테랑. 2017 US 오픈 결승 이후 8년 만의 메이저 결승 진출이자 최초 우승이었습니다.",
    detailedProfile: {
      oneLineSummary: "8년 만에 메이저 문턱을 넘어선 '늦된 챔피언'.",
      playStyle:
        "<p>강한 포핸드와 서브가 무기이고, 오랫동안 범실 관리가 과제였습니다. 2025 호주 오픈 결승에서는 세계 1위 사발렌카를 6-3, 2-6, 7-5로 꺾었습니다.</p>",
      hexagonStats: [
        { name: "포핸드", score: 10 },
        { name: "서브", score: 9.5 },
        { name: "파워", score: 10 },
        { name: "멘탈", score: 8 },
        { name: "수비", score: 7 },
        { name: "일관성", score: 7.5 },
      ],
      faq: [
        {
          question: "키스의 2025 호주 오픈 우승은 어떤 의미인가요?",
          answer:
            "29세에 거둔 첫 메이저 우승으로, WTA 기준 호주 오픈 최고령 첫 우승자이자 오픈 시대에 첫 두 메이저 결승 사이 간격이 가장 긴 선수(2017 US 오픈 결승 이후)가 됐습니다.",
        },
      ],
    },
  },
  "naomi-osaka": {
    name: "오사카 나오미",
    nameEn: "Naomi Osaka",
    country: "Japan",
    countryFlag: "🇯🇵",
    gender: "female",
    plays: "Right-handed",
    backhand: "Two-handed",
    longBio:
      "메이저 4회 우승자. 2023년 출산 후 2024년 투어 복귀, 아시아 여자 테니스의 얼굴입니다.",
    detailedProfile: {
      oneLineSummary:
        "메이저 4회 우승 후 모성과 복귀로 다시 무대에 선 일본계 스타.",
      playStyle:
        "<p>190cm 가까운 장신에서 내리꽂는 서브와 폭발적인 포핸드가 무기. 복귀 후에는 랠리 패턴의 변형을 늘리고 서비스 게임 성공률을 높이는 방향으로 조정 중입니다.</p>",
      hexagonStats: [
        { name: "서브", score: 10 },
        { name: "포핸드", score: 9.5 },
        { name: "파워", score: 9.5 },
        { name: "멘탈", score: 7.5 },
        { name: "수비", score: 7.5 },
        { name: "창의성", score: 7 },
      ],
      faq: [
        {
          question: "오사카의 메이저 우승 기록은?",
          answer:
            "2018·2020 US 오픈, 2019·2021 호주 오픈 총 4회 우승(2026년 4월 기준).",
        },
      ],
    },
  },
  "victoria-azarenka": {
    name: "빅토리아 아자렌카",
    nameEn: "Victoria Azarenka",
    country: "Belarus",
    countryFlag: "🇧🇾",
    gender: "female",
    plays: "Right-handed",
    backhand: "Two-handed",
    longBio:
      "2012·2013 호주 오픈 2연패 챔피언이자 전 세계 1위. 출산과 긴 공백 뒤에도 투어에 복귀한 여자 테니스의 베테랑입니다.",
    detailedProfile: {
      oneLineSummary: "출산 후 복귀에 성공한 2012·2013 호주 오픈 챔피언.",
      playStyle:
        "<p>공격적 베이스라이너. 백핸드 다운더라인이 주 무기이고, 랠리 중 상대 템포를 흐트리는 드롭샷을 자주 섞습니다.</p>",
      hexagonStats: [
        { name: "백핸드", score: 9.5 },
        { name: "리턴", score: 9 },
        { name: "멘탈", score: 9 },
        { name: "포핸드", score: 8.5 },
        { name: "수비", score: 8 },
        { name: "서브", score: 8 },
      ],
      faq: [
        {
          question: "아자렌카의 복귀 스토리는?",
          answer:
            "2016년 출산 후 긴 부모 양육권 분쟁으로 1년 이상 투어를 이탈했지만, 2020 US 오픈 결승 진출로 다시 정상권 복귀를 알렸습니다.",
        },
      ],
    },
  },
  "danielle-collins": {
    name: "다니엘 콜린스",
    nameEn: "Danielle Collins",
    country: "USA",
    countryFlag: "🇺🇸",
    gender: "female",
    plays: "Right-handed",
    backhand: "Two-handed",
    longBio:
      "공격적인 베이스라인 스타일의 미국 선수. 2022 호주 오픈 결승 진출자, 2024년 마이애미·찰스턴 우승으로 커리어 후반기 전성기를 맞았습니다.",
    detailedProfile: {
      oneLineSummary: "2024년 마이애미·찰스턴 연속 우승으로 재도약한 베테랑.",
      playStyle:
        "<p>공격적 테이크백과 빠른 풋워크가 인상적입니다. 포핸드 크로스로 랠리를 지배하고, 중요한 포인트에서 과감한 선택을 주저하지 않습니다.</p>",
      hexagonStats: [
        { name: "포핸드", score: 9 },
        { name: "백핸드", score: 9 },
        { name: "파워", score: 9 },
        { name: "멘탈", score: 8.5 },
        { name: "수비", score: 7 },
        { name: "서브", score: 7.5 },
      ],
      faq: [
        {
          question: "콜린스의 은퇴 소식은?",
          answer:
            "2024년 시즌 중 '올해를 끝으로 은퇴한다'고 발표했지만, 연말에 번복하고 계속 활동 중입니다.",
        },
      ],
    },
  },
  "barbora-krejcikova": {
    name: "바르보라 크레이치코바",
    nameEn: "Barbora Krejcikova",
    country: "Czech Republic",
    countryFlag: "🇨🇿",
    gender: "female",
    plays: "Right-handed",
    backhand: "Two-handed",
    longBio:
      "복식과 단식 모두에서 메이저 챔피언에 오른 보기 드문 선수. 2021 롤랑가로스, 2024 윔블던 단식 우승자입니다.",
    detailedProfile: {
      oneLineSummary: "단식·복식 양대 메이저 챔피언을 모두 달성한 복합형 선수.",
      playStyle:
        "<p>다양한 샷 셀렉션이 강점. 드롭샷·슬라이스·발리를 단식에서도 자주 활용하며, 이는 복식 경력의 영향입니다. 상대의 템포를 깨는 플레이가 주특기입니다.</p>",
      hexagonStats: [
        { name: "창의성", score: 9.5 },
        { name: "네트", score: 9 },
        { name: "백핸드", score: 9 },
        { name: "수비", score: 8.5 },
        { name: "포핸드", score: 8 },
        { name: "파워", score: 7.5 },
      ],
      faq: [
        {
          question: "크레이치코바의 복식 메이저 타이틀은?",
          answer:
            "여자 복식 그랜드슬램 7회 우승과 혼합 복식 메이저 3회 우승으로 단·복식 통합 성적이 매우 뛰어납니다.",
        },
      ],
    },
  },
  "karolina-muchova": {
    name: "카롤리나 무호바",
    nameEn: "Karolina Muchova",
    country: "Czech Republic",
    countryFlag: "🇨🇿",
    gender: "female",
    plays: "Right-handed",
    backhand: "Two-handed",
    longBio:
      "체코의 WTA 선수입니다. 2023년 롤랑가로스와 2026년 윔블던에서 준우승했고, 2026년 2월 도하에서 첫 WTA 1000 타이틀을 땄습니다. 2023년 US오픈 4강 뒤 오른쪽 손목 수술로 약 10개월을 쉬었다가 2024년 6월 복귀했습니다.",
    detailedProfile: {"oneLineSummary":"2023 롤랑가로스·2026 윔블던 준우승, 2026 도하 WTA 1000 우승을 거둔 체코 선수.","whyNotable":"<p>카롤리나 무호바(Karolína Muchová)는 체코 국적의 WTA 선수입니다. 국내에서는 ‘무초바’로도 표기되며 같은 선수입니다. <a href=\"https://www.wtatennis.com/players/322191/karolina-muchova\" target=\"_blank\" rel=\"noopener noreferrer\">WTA 공식 선수 프로필</a>에 따르면 1996년 8월 21일 체코 올로모우츠에서 태어났고, 키는 1.80m, 오른손잡이입니다.</p><p>무호바를 볼 이유는 큰 대회 결과에서 분명히 드러납니다.</p><ul><li>2023년 6월 롤랑가로스 준우승. 시드 없이 출전해 4강에서 당시 세계 2위 아리나 사발렌카를 이겼습니다(<a href=\"https://www.wtatennis.com/news/3532701/muchova-topples-sabalenka-at-french-open-makes-first-grand-slam-final\" target=\"_blank\" rel=\"noopener noreferrer\">WTA 기사</a>).</li><li>2023년과 2024년 US오픈 연속 4강.</li><li>2026년 2월 도하에서 첫 WTA 1000 우승, 2019년 서울 이후 첫 타이틀(<a href=\"https://www.wtatennis.com/news/4450588/muchova-reigns-in-doha-for-first-wta-1000-first-title-since-2019\" target=\"_blank\" rel=\"noopener noreferrer\">WTA 기사</a>).</li><li>2026년 7월 윔블던 준우승, 두 번째 메이저 결승(<a href=\"https://www.wtatennis.com/news/4533700/at-21-linda-noskova-caps-brilliant-fortnight-to-become-youngest-wimbledon-champion-in-15-years-defeats-karolina-muchova\" target=\"_blank\" rel=\"noopener noreferrer\">WTA 기사</a>).</li></ul><p>2026년 12월 확인한 WTA 공식 프로필은 그의 단식 순위를 8위, 커리어 최고 순위를 6위로 표기합니다. 순위는 매주 바뀌므로 경기를 보기 전에 프로필에서 다시 확인하세요. 이 페이지의 외부 출처 링크는 새 창에서 열립니다.</p>","playStyle":"<p>WTA 공식 자료가 무호바의 경기를 설명할 때 반복하는 말은 변화와 감각입니다. 2026년 2월 도하 우승 뒤 <a href=\"https://www.wtatennis.com/news/4450898/how-craft-and-consistency-fueled-karolina-muchovas-dominant-week-in-doha\" target=\"_blank\" rel=\"noopener noreferrer\">WTA 특집 기사</a>는 그가 속임 동작과 변화, 터치로 상대를 흔들었다고 요약했습니다. 결승 상대 빅토리아 음보코는 같은 기사에서 “올라운드 게임, 완성된 게임”이라고 평가하며 “슬라이스로 변화를 줘서 당황했다”고 말했습니다.</p><p>숫자로 확인되는 부분은 네트 플레이입니다. <a href=\"https://www.wtatennis.com/news/4599632/road-to-the-wta-finals-karolina-muchovas-artistic-vision-finds-its-winning-formula\" target=\"_blank\" rel=\"noopener noreferrer\">WTA의 2026년 10월 28일 기사</a>는 그가 2026년 네트 포인트의 72%를 따냈고, 이는 WTA 파이널스 출전 선수 가운데 가장 높은 수치라고 썼습니다. 이 수치는 네트에 나왔을 때 이긴 비율이며, 얼마나 자주 네트에 나오는지를 보여 주지는 않습니다.</p><p>본인 설명도 같은 기사에 있습니다. 무호바는 “드롭샷이나 트위너를 포인트 시작 전에 계획하지 않는다. 손끝의 느낌”이라고 말했습니다.</p><h3>경기를 볼 때 확인할 질문</h3><ul><li>네트로 나가기 직전 타구는 무엇인가? 슬라이스인가, 깊은 드라이브인가?</li><li>드롭샷은 어떤 점수 상황에서 나오는가? 앞서 있을 때인가, 쫓길 때인가?</li><li>같은 패턴으로 두세 포인트를 잃은 뒤 랠리 방식을 바꾸는가?</li></ul><p>동호회 경기에 옮겨 볼 점이 있다면, 네트에 나간 횟수보다 나가기 직전 공이 상대를 얼마나 불편하게 만들었는지를 함께 기록해 보는 것입니다. 이는 관찰 방법의 제안이며 무호바의 기술을 분석한 결과가 아닙니다.</p>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"무호바 연도별 주요 기록\" tabindex=\"0\"><table><caption>무호바 연도별 주요 기록(2026년 12월 12일 확인)</caption><thead><tr><th scope=\"col\">시기</th><th scope=\"col\">기록</th><th scope=\"col\">근거</th></tr></thead><tbody><tr><th scope=\"row\">2019년</th><td>서울 대회 우승, 커리어 첫 단식 타이틀</td><td>WTA 공식 프로필·도하 기사</td></tr><tr><th scope=\"row\">2021년</th><td>호주오픈 4강(제니퍼 브레이디에게 패)</td><td>WTA 공식 프로필</td></tr><tr><th scope=\"row\">2023년 6월</th><td>롤랑가로스 4강에서 사발렌카에게 7-6(5), 6-7(5), 7-5 승리, 결승에서 이가 시비옹테크에게 2-6, 7-5, 4-6 패</td><td>WTA 기사·롤랑가로스 공식 기사</td></tr><tr><th scope=\"row\">2023년 9월</th><td>US오픈 4강(코코 고프에게 패), 2023년을 당시 커리어 최고 8위로 마감</td><td>WTA 2024년 2월 20일 기사</td></tr><tr><th scope=\"row\">2024년 2월~6월</th><td>오른쪽 손목 수술 뒤 6월 이스트본에서 복귀</td><td>WTA 2024년 2월·6월 기사</td></tr><tr><th scope=\"row\">2024년 9월</th><td>US오픈 2년 연속 4강(당시 52위, 복귀 후 6번째 대회)</td><td>WTA 2024년 9월 4일 기사</td></tr><tr><th scope=\"row\">2026년 2월</th><td>도하 WTA 1000 우승(결승 빅토리아 음보코 상대 6-4, 7-5)</td><td>WTA 2026년 2월 14일 기사</td></tr><tr><th scope=\"row\">2026년 6월</th><td>바트홈부르크 우승, 첫 잔디코트 단식 타이틀(결승 상대 오사카 나오미 기권)</td><td>WTA 2026년 6월 27일 기사</td></tr><tr><th scope=\"row\">2026년 7월</th><td>윔블던 준우승(결승 린다 노스코바에게 2-6, 7-5, 3-6 패)</td><td>WTA 2026년 7월 11일 기사</td></tr></tbody></table></div><p>근거 자료: <a href=\"https://www.wtatennis.com/players/322191/karolina-muchova\" target=\"_blank\" rel=\"noopener noreferrer\">WTA 공식 선수 프로필</a>, <a href=\"https://www.wtatennis.com/news/3532701/muchova-topples-sabalenka-at-french-open-makes-first-grand-slam-final\" target=\"_blank\" rel=\"noopener noreferrer\">2023 롤랑가로스 4강 기사</a>, <a href=\"https://www.rolandgarros.com/fr-fr/article/iga-swiatek-victoire-karolina-muchova-titre-finale-2023\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 결승 기사(프랑스어)</a>, <a href=\"https://www.wtatennis.com/news/3904514/world-no10-muchova-undergoes-wrist-surgery\" target=\"_blank\" rel=\"noopener noreferrer\">2024 손목 수술 기사</a>, <a href=\"https://www.wtatennis.com/news/4041521/muchova-set-to-return-at-eastbourne-wimbledon\" target=\"_blank\" rel=\"noopener noreferrer\">2024 복귀 기사</a>, <a href=\"https://www.wtatennis.com/news/4107220/muchova-holds-off-haddad-maia-to-reach-second-straight-us-open-semifinal\" target=\"_blank\" rel=\"noopener noreferrer\">2024 US오픈 기사</a>, <a href=\"https://www.wtatennis.com/news/4450588/muchova-reigns-in-doha-for-first-wta-1000-first-title-since-2019\" target=\"_blank\" rel=\"noopener noreferrer\">2026 도하 결승 기사</a>, <a href=\"https://www.wtatennis.com/news/4527496/muchova-secures-first-grass-court-title-in-bad-homburg\" target=\"_blank\" rel=\"noopener noreferrer\">2026 바트홈부르크 기사</a>, <a href=\"https://www.wtatennis.com/news/4533700/at-21-linda-noskova-caps-brilliant-fortnight-to-become-youngest-wimbledon-champion-in-15-years-defeats-karolina-muchova\" target=\"_blank\" rel=\"noopener noreferrer\">2026 윔블던 결승 기사</a>. 표는 대표 기록을 고른 것이며 전체 경력 목록이 아닙니다.</p><h3>손목 수술과 복귀: 공식 기사에 적힌 기간</h3><p>WTA는 2024년 2월 20일 무호바가 손목 수술을 받았다고 전했습니다. 마지막 경기는 2023년 US오픈 4강이었습니다(<a href=\"https://www.wtatennis.com/news/3904514/world-no10-muchova-undergoes-wrist-surgery\" target=\"_blank\" rel=\"noopener noreferrer\">WTA 기사</a>). 2024년 6월 19일 기사는 그가 이스트본 대회로 복귀하며 약 10개월의 공백을 끝낸다고 썼고, 무호바 본인은 수술로 오른쪽 손목의 느슨해진 힘줄을 고쳤다고 설명했습니다(<a href=\"https://www.wtatennis.com/news/4041521/muchova-set-to-return-at-eastbourne-wimbledon\" target=\"_blank\" rel=\"noopener noreferrer\">WTA 기사</a>). 같은 해 9월 US오픈 기사는 이 공백을 약 9개월로 표현했습니다. 기사마다 기준 시점이 달라 이 페이지는 ‘9~10개월’로 적습니다.</p><p>이 페이지는 부상의 진단이나 치료 방법을 다루지 않습니다. 공식 기사에 적힌 시점과 결과만 옮겼습니다.</p>","signatureMatch":{"title":"2023 롤랑가로스 4강 vs 아리나 사발렌카","date":"2023년 6월 8일","description":"무호바가 7-6(5), 6-7(5), 7-5로 이긴 4강입니다. WTA 기사에 따르면 당시 43위로 시드가 없던 무호바는 3세트 2-5에서 매치 포인트 하나를 포핸드 위너로 막았고, 이어 5-3에서 서브권을 잡은 사발렌카가 경기를 끝내지 못했습니다. 경기 시간은 3시간 13분이었고, 무호바는 브레이크 기회 다섯 번을 모두 브레이크로 연결했습니다(WTA 기사 기준 5/5). 영상을 볼 때는 2-5 이후 다섯 게임에서 무호바가 네트에 나온 횟수와 그 결과를 직접 세어 보세요. 이 횟수는 이 페이지가 계산한 값이 아니라 독자가 기록할 항목입니다.","sourceUrl":"https://www.wtatennis.com/news/3532701/muchova-topples-sabalenka-at-french-open-makes-first-grand-slam-final"},"fanAppeal":"<p>한국 팬에게는 접점이 하나 더 있습니다. 무호바의 커리어 첫 단식 타이틀은 2019년 서울에서 나왔습니다. WTA의 2026년 도하 특집 기사는 그 서울 결승에서 그가 두 게임만 내줬다고 기록했습니다.</p><p>2026년 시즌에는 단식 외에도 기록이 있습니다. WTA 공식 프로필은 그가 <a href=\"/players/jakub-mensik\">야쿠프 멘시크</a>와 짝을 이뤄 2026년 US오픈 혼합복식에서 우승했다고 적고 있습니다. 2026년 윔블던 결승 상대 <a href=\"/players/linda-noskova\">린다 노스코바</a>도 같은 체코 선수였습니다.</p><p>WTA 파이널스는 2023년 출전 자격을 얻고도 손목 부상으로 나서지 못했고(<a href=\"https://www.wtatennis.com/news/4599632/road-to-the-wta-finals-karolina-muchovas-artistic-vision-finds-its-winning-formula\" target=\"_blank\" rel=\"noopener noreferrer\">WTA 기사</a>), 2026년 11월 처음 출전했습니다. 조별리그에서 사발렌카와 엘리나 스비톨리나에게 진 뒤 마지막 경기는 위장 문제로 기권했습니다(<a href=\"https://wtatennis.com/news/4608852/diana-shnaider-to-replace-muchova-in-fage-wta-finals-group-stage-match-against-andreeva\" target=\"_blank\" rel=\"noopener noreferrer\">WTA 2026년 11월 13일 기사</a>).</p><h3>관전 기록표 예시</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"무호바 관전 기록표\" tabindex=\"0\"><table><caption>무호바 경기 관전 기록표(빈 칸은 직접 채우기)</caption><thead><tr><th scope=\"col\">항목</th><th scope=\"col\">기록 방법</th><th scope=\"col\">예시 메모</th></tr></thead><tbody><tr><th scope=\"row\">네트 접근</th><td>게임마다 네트에 나온 횟수와 득실</td><td>“3회 중 2득점”</td></tr><tr><th scope=\"row\">직전 타구</th><td>네트에 나가기 직전 공의 종류</td><td>“백핸드 슬라이스”</td></tr><tr><th scope=\"row\">드롭샷</th><td>드롭샷이 나온 점수 상황</td><td>“30-30, 듀스”</td></tr><tr><th scope=\"row\">패턴 변화</th><td>같은 실점이 반복된 뒤 바뀐 점</td><td>“랠리를 길게 가져감”</td></tr></tbody></table></div><p>예시 메모는 기록 형식을 보여 주기 위한 것이며 실제 경기 분석 결과가 아닙니다.</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 12일. 아래 내용은 2026년 시즌 기록입니다.</strong></p><p>2026년은 무호바의 단식 타이틀 3개 가운데 2개가 나온 시즌입니다. 2월 도하 WTA 1000 우승 뒤 <a href=\"https://www.wtatennis.com/news/4450588/muchova-reigns-in-doha-for-first-wta-1000-first-title-since-2019\" target=\"_blank\" rel=\"noopener noreferrer\">WTA 기사</a>는 그가 11위로 오를 것으로 예상했습니다. 6월 바트홈부르크에서는 첫 잔디코트 타이틀을 땄고(<a href=\"https://www.wtatennis.com/news/4527496/muchova-secures-first-grass-court-title-in-bad-homburg\" target=\"_blank\" rel=\"noopener noreferrer\">WTA 기사</a>), 7월 윔블던에서는 준우승했습니다. <a href=\"https://www.wtatennis.com/news/4533700/at-21-linda-noskova-caps-brilliant-fortnight-to-become-youngest-wimbledon-champion-in-15-years-defeats-karolina-muchova\" target=\"_blank\" rel=\"noopener noreferrer\">윔블던 결승 기사</a>는 그가 커리어 최고인 6위에 오를 것으로 예상했습니다.</p><p>WTA 공식 프로필은 슈투트가르트 결승 진출도 2026년 기록에 올려 두었습니다. 시즌 마지막 WTA 파이널스에서는 조별리그 두 경기를 진 뒤 위장 문제로 마지막 경기를 기권했습니다.</p><p>2026년 12월 확인한 <a href=\"https://www.wtatennis.com/players/322191/karolina-muchova\" target=\"_blank\" rel=\"noopener noreferrer\">WTA 공식 선수 프로필</a>은 단식 8위, 커리어 최고 6위를 표기합니다. 2027년 시즌의 출전 일정과 몸 상태는 아직 공식 자료로 확인되지 않았습니다. 새 시즌이 시작되면 프로필의 최근 경기 목록부터 확인하세요.</p>","faq":[{"question":"무호바와 무초바, 어느 쪽이 같은 선수인가요?","answer":"둘 다 체코의 카롤리나 무호바(Karolína Muchová)를 가리킵니다. 이 페이지는 ‘무호바’로 통일해 적고, ‘무초바’로 검색해도 같은 선수 프로필로 안내합니다."},{"question":"무호바의 부상 이력은 어떻게 되나요?","answer":"WTA 기사에 따르면 2023년 US오픈 4강이 수술 전 마지막 경기였고, 2024년 2월 오른쪽 손목 수술을 받았습니다. 2024년 6월 이스트본 대회로 복귀했으며, WTA는 공백 기간을 기사에 따라 약 9개월 또는 약 10개월로 적었습니다. 이 페이지는 진단이나 치료 내용은 다루지 않습니다."},{"question":"2024년 복귀 뒤 순위는 어떻게 바뀌었나요?","answer":"2024년 9월 US오픈에서 2년 연속 4강에 올랐을 때 순위는 52위였습니다. 2026년 2월 도하 우승 뒤 WTA는 11위 진입을 예상했고, 2026년 7월 윔블던 준우승 뒤에는 커리어 최고 6위를 예상했습니다. 2026년 12월 확인한 WTA 공식 프로필은 단식 8위로 표기합니다."},{"question":"그랜드슬램 최고 성적은 무엇인가요?","answer":"단식 준우승 두 번입니다. 2023년 롤랑가로스 결승에서 이가 시비옹테크에게 2-6, 7-5, 4-6으로, 2026년 윔블던 결승에서 린다 노스코바에게 2-6, 7-5, 3-6으로 졌습니다. 2026년 US오픈에서는 야쿠프 멘시크와 혼합복식에서 우승했습니다."}]},
  },
  "donna-vekic": {
    name: "도나 베키치",
    nameEn: "Donna Vekic",
    country: "Croatia",
    countryFlag: "🇭🇷",
    gender: "female",
    plays: "Right-handed",
    backhand: "Two-handed",
    longBio:
      "2024 파리 올림픽 여자 단식 은메달리스트. 크로아티아 여자 테니스의 얼굴로 자리 잡았습니다.",
    detailedProfile: {
      oneLineSummary:
        "2024 파리 올림픽 은메달로 커리어 정점을 찍은 크로아티아의 대표 선수.",
      playStyle:
        "<p>장신(183cm)에서 나오는 큰 서브와 공격적인 베이스라인 스트로크가 무기. 범실 비율을 줄이는 것이 오랜 과제였고 2024년 시즌 동안 크게 개선했습니다.</p>",
      hexagonStats: [
        { name: "서브", score: 9 },
        { name: "포핸드", score: 8.5 },
        { name: "백핸드", score: 8.5 },
        { name: "파워", score: 9 },
        { name: "멘탈", score: 8 },
        { name: "수비", score: 7 },
      ],
      faq: [
        {
          question: "베키치의 올림픽 결승 상대는?",
          answer:
            "2024 파리 올림픽 결승에서 정친원(중국)에게 패하며 은메달을 차지했습니다.",
        },
      ],
    },
  },
  "daria-kasatkina": {
    name: "다리아 카사트키나",
    nameEn: "Daria Kasatkina",
    country: "Russia",
    countryFlag: "🇷🇺",
    gender: "female",
    plays: "Right-handed",
    backhand: "Two-handed",
    longBio:
      "러시아 출신 수비형 선수. 투어 최고의 드롭샷 구사자 중 한 명으로 꼽히며, 긴 랠리에서 상대를 지치게 하는 스타일입니다.",
    detailedProfile: {
      oneLineSummary: "드롭샷과 수비력으로 긴 랠리를 지배하는 선수.",
      playStyle:
        "<p>전형적인 수비형 베이스라이너. 공을 깊게 컨트롤하는 능력이 뛰어나고, 타이밍을 놓치지 않는 드롭샷이 가장 큰 무기입니다. 파워가 부족한 약점을 코트 커버리지로 보완합니다.</p>",
      hexagonStats: [
        { name: "수비", score: 10 },
        { name: "드롭샷", score: 9.5 },
        { name: "창의성", score: 9 },
        { name: "일관성", score: 9 },
        { name: "멘탈", score: 8 },
        { name: "파워", score: 6.5 },
      ],
      faq: [
        {
          question: "카사트키나의 사회 활동은?",
          answer:
            "LGBTQ+ 인권 옹호 활동으로 널리 알려져 있으며, 관련 이슈로 러시아 투어 활동에 제약을 받은 바 있습니다.",
        },
      ],
    },
  },
  "beatriz-haddad-maia": {
    name: "베아트리스 아다드 마이아",
    nameEn: "Beatriz Haddad Maia",
    country: "Brazil",
    countryFlag: "🇧🇷",
    gender: "female",
    plays: "Left-handed",
    backhand: "Two-handed",
    longBio:
      "오픈 시대 브라질 여자 선수 최초로 단식 톱10(개인 최고 10위, 2023년)에 오른 선수. 왼손잡이라는 희소성과 강력한 서브로 투어에서 차별화된 존재감을 보입니다.",
    detailedProfile: {
      oneLineSummary: "브라질 테니스 최고 기록을 보유한 왼손잡이 빅서버.",
      playStyle:
        "<p>왼손잡이 서브의 각도가 큰 이점입니다. 상대의 백핸드 쪽으로 휘어지는 슬라이스 서브가 주 무기이고, 랠리에서는 포핸드로 각도를 만들어 코트를 넓게 사용합니다.</p>",
      hexagonStats: [
        { name: "서브", score: 9.5 },
        { name: "포핸드", score: 9 },
        { name: "파워", score: 9 },
        { name: "멘탈", score: 8 },
        { name: "수비", score: 7.5 },
        { name: "네트", score: 7 },
      ],
      faq: [
        {
          question: "왼손잡이 선수의 이점은?",
          answer:
            "투어 선수 대부분이 오른손잡이라 왼손잡이 연습 상대가 적고, 반대로 실전에서는 상대가 왼손잡이 패턴에 익숙하지 않아 우위를 점할 수 있습니다.",
        },
      ],
    },
  },
  "amanda-anisimova": {
    name: "아만다 아니시모바",
    nameEn: "Amanda Anisimova",
    country: "USA",
    countryFlag: "🇺🇸",
    gender: "female",
    plays: "Right-handed",
    backhand: "Two-handed",
    longBio:
      "17세에 2019 롤랑가로스 4강에 올랐던 미국 선수. 긴 공백 뒤 복귀해 2025년 윔블던과 US 오픈에서 연속으로 메이저 결승에 올랐고, 2026년 1월 개인 최고 세계 3위를 기록했습니다(USTA 기준, 2026-09-30 확인).",
    detailedProfile: {
      oneLineSummary: "번아웃 후 복귀에 성공한 미국 차세대 파워히터.",
      playStyle:
        "<p>매우 빠른 타점의 포핸드와 백핸드 모두 공격적. 라이징 볼 타격이 강점이고 수비 범위는 평균 수준입니다.</p>",
      hexagonStats: [
        { name: "포핸드", score: 9 },
        { name: "백핸드", score: 9 },
        { name: "파워", score: 9 },
        { name: "멘탈", score: 8 },
        { name: "수비", score: 7 },
        { name: "서브", score: 8 },
      ],
      faq: [
        {
          question: "아니시모바의 공백기 이유는?",
          answer:
            "2023년 시즌 중간 '정신 건강' 사유로 투어 무기한 이탈을 발표했고 약 8개월 공백 후 복귀했습니다.",
        },
      ],
    },
  },

  // ==================== ATP 전설·최근 은퇴 ====================
  "rafael-nadal": {
    name: "라파엘 나달",
    nameEn: "Rafael Nadal",
    country: "Spain",
    countryFlag: "🇪🇸",
    gender: "male",
    plays: "Left-handed",
    backhand: "Two-handed",
    longBio:
      "역사상 가장 위대한 클레이 코트 선수. 롤랑가로스 14회 우승, 메이저 22회 우승. 2024년 11월 데이비스컵을 끝으로 은퇴했습니다.",
    detailedProfile: {
      oneLineSummary: "클레이 코트의 신, 롤랑가로스 14회 우승자.",
      playStyle:
        "<p>회전량이 많은 왼손 탑스핀 포핸드가 상징이었습니다. 왼손잡이 포핸드가 오른손잡이 선수의 백핸드 쪽으로 꽂히는 각도는 특히 클레이에서 절대적 위력을 발휘했습니다.</p>",
      hexagonStats: [
        { name: "클레이", score: 10 },
        { name: "탑스핀", score: 10 },
        { name: "멘탈", score: 10 },
        { name: "체력", score: 10 },
        { name: "수비", score: 9.5 },
        { name: "드롭샷", score: 8.5 },
      ],
      faq: [
        {
          question: "나달의 은퇴 일자는?",
          answer:
            "2024년 11월 19일, 스페인 말라가에서 열린 데이비스컵 8강 경기를 끝으로 공식 은퇴했습니다.",
        },
        {
          question: "나달의 대표 기록은?",
          answer:
            "그랜드슬램 22회 우승(조코비치 24, 페더러 20), 롤랑가로스 14회 우승(역대 1위), ATP 단식 92회 우승.",
        },
      ],
    },
  },
  "roger-federer": {
    name: "로저 페더러",
    nameEn: "Roger Federer",
    country: "Switzerland",
    countryFlag: "🇨🇭",
    gender: "male",
    plays: "Right-handed",
    backhand: "One-handed",
    longBio:
      "우아함과 완성도의 상징. 메이저 20회 우승, 세계 랭킹 1위 237주 연속 보유. 2022년 공식 은퇴했습니다.",
    detailedProfile: {
      oneLineSummary:
        "테니스의 예술, 원핸드 백핸드의 아름다움을 재정의한 전설.",
      playStyle:
        "<p>원핸드 백핸드와 공격적인 네트 플레이를 현대 테니스에서도 통하게 만든 주역. 효율적인 스윙과 움직임 덕분에 37세였던 2019 윔블던까지 메이저 결승에 올랐습니다.</p>",
      hexagonStats: [
        { name: "기술", score: 10 },
        { name: "서브", score: 9.5 },
        { name: "백핸드(원핸드)", score: 10 },
        { name: "네트", score: 10 },
        { name: "멘탈", score: 9.5 },
        { name: "체력", score: 9 },
      ],
      faq: [
        {
          question: "페더러의 은퇴 일자는?",
          answer:
            "2022년 9월 23일 런던 레이버컵을 끝으로 은퇴. 나달과 마지막 복식을 함께 치른 것으로 화제가 됐습니다.",
        },
      ],
    },
  },
  "andy-murray": {
    name: "앤디 머리",
    nameEn: "Andy Murray",
    country: "United Kingdom",
    countryFlag: "🇬🇧",
    gender: "male",
    plays: "Right-handed",
    backhand: "Two-handed",
    longBio:
      "빅3 시대에 메이저 3회(2012·2016 윔블던, 2013 US 오픈)를 우승하며 '빅4'의 일원으로 꼽혔습니다. 2024년 파리 올림픽 복식을 끝으로 공식 은퇴했습니다.",
    detailedProfile: {
      oneLineSummary: "빅3 시대에 메이저 3회 우승으로 빅4를 만든 영국의 영웅.",
      playStyle:
        "<p>투어 최고 수준의 리턴과 수비형 베이스라인 플레이. 경기 중 소리치고 자책하는 감정적 스타일로도 유명하지만 중요 포인트에서의 집중력은 투어 최상위급이었습니다.</p>",
      hexagonStats: [
        { name: "리턴", score: 10 },
        { name: "수비", score: 10 },
        { name: "백핸드", score: 9.5 },
        { name: "멘탈", score: 9 },
        { name: "서브", score: 8.5 },
        { name: "네트", score: 8.5 },
      ],
      faq: [
        {
          question: "머리의 은퇴 경기는?",
          answer:
            "2024년 8월 1일 파리 올림픽 남자 복식 8강. 댄 에반스와 짝을 이뤄 테일러 프리츠·토미 폴에게 2-6, 4-6으로 진 경기가 커리어 마지막 경기였습니다(ATP 기사 기준).",
        },
      ],
    },
  },
  "dominic-thiem": {
    name: "도미니크 팀",
    nameEn: "Dominic Thiem",
    country: "Austria",
    countryFlag: "🇦🇹",
    gender: "male",
    plays: "Right-handed",
    backhand: "One-handed",
    longBio:
      "2020 US 오픈 우승자. 1995 롤랑가로스의 토마스 무스터에 이어 오스트리아 남자 선수 두 번째 메이저 단식 챔피언이자 원핸드 백핸드 세대의 대표 주자. 손목 부상으로 2024년 10월 은퇴했습니다.",
    detailedProfile: {
      oneLineSummary: "원핸드 백핸드로 US 오픈 정상에 오른 오스트리아의 영웅.",
      playStyle:
        "<p>묵직한 원핸드 백핸드 슬라이스와 탑스핀 전환이 특징. 클레이 특화형이지만 2020 US 오픈 우승으로 하드 코트 적응력도 증명했습니다.</p>",
      hexagonStats: [
        { name: "백핸드(원핸드)", score: 10 },
        { name: "포핸드", score: 9 },
        { name: "체력", score: 9.5 },
        { name: "클레이", score: 9.5 },
        { name: "멘탈", score: 8.5 },
        { name: "서브", score: 8 },
      ],
      faq: [
        {
          question: "팀의 은퇴 사유는?",
          answer:
            "2021년부터 지속된 오른손목 부상으로 예전 기량 회복이 어려워졌고, 2024년 10월 빈 오픈을 끝으로 공식 은퇴했습니다.",
        },
      ],
    },
  },
  "mackenzie-mcdonald": {
    name: "맥켄지 맥도날드",
    nameEn: "Mackenzie McDonald",
    country: "USA",
    countryFlag: "🇺🇸",
    gender: "male",
    plays: "Right-handed",
    backhand: "Two-handed",
    longBio:
      "UCLA 출신 미국 테니스 선수. 2023 호주 오픈에서 라파엘 나달을 상대로 2라운드 승리를 거두며 주목을 받았습니다.",
    detailedProfile: {
      oneLineSummary: "2023 호주 오픈에서 나달을 꺾은 UCLA 출신 파이터.",
      playStyle:
        "<p>170cm대 중반의 단신을 풋워크와 빠른 리턴 타점으로 보완합니다. 상대가 실수하게 유도하는 고각도 공격이 특기입니다.</p>",
      hexagonStats: [
        { name: "풋워크", score: 9 },
        { name: "리턴", score: 9 },
        { name: "일관성", score: 8.5 },
        { name: "멘탈", score: 8 },
        { name: "수비", score: 8.5 },
        { name: "파워", score: 7 },
      ],
      faq: [
        {
          question: "2023 호주 오픈 vs 나달 결과는?",
          answer:
            "2023년 1월 18일 2라운드에서 6-4, 6-4, 7-5로 나달을 꺾으며 커리어 최고 기록을 냈습니다.",
        },
      ],
    },
  },
  "lleyton-hewitt": {
    name: "레이튼 휴이트",
    nameEn: "Lleyton Hewitt",
    country: "Australia",
    countryFlag: "🇦🇺",
    gender: "male",
    plays: "Right-handed",
    backhand: "Two-handed",
    longBio:
      "2001 US 오픈·2002 윔블던 우승자. 20세 8개월 나이로 세계 1위에 올라 이 기록은 2022년 알카라스가 깨기까지 20년 이상 유지됐습니다.",
    detailedProfile: {
      oneLineSummary: "알카라스가 깨기 전까지 최연소 세계 1위 기록 보유자.",
      playStyle:
        "<p>신장(180cm) 대비 파워가 평범했지만 투어 최고 수준의 풋워크와 싸움꾼 기질로 메이저 2회 우승까지 도달. 'Come on!' 세러머니의 원조이기도 합니다.</p>",
      hexagonStats: [
        { name: "풋워크", score: 10 },
        { name: "멘탈", score: 10 },
        { name: "리턴", score: 9.5 },
        { name: "수비", score: 9.5 },
        { name: "체력", score: 9 },
        { name: "서브", score: 7.5 },
      ],
      faq: [
        {
          question: "휴이트의 현역 이후 활동은?",
          answer:
            "현재 호주 데이비스컵 감독으로 활동 중이며, 아들 크루즈 휴이트가 차세대 호주 테니스 유망주로 성장하고 있습니다.",
        },
      ],
    },
  },
  "stan-wawrinka": {
    name: "스탄 바브린카",
    nameEn: "Stan Wawrinka",
    country: "Switzerland",
    countryFlag: "🇨🇭",
    gender: "male",
    plays: "Right-handed",
    backhand: "One-handed",
    longBio:
      "원핸드 백핸드의 대표주자. 메이저 3회(2014 호주·2015 롤랑가로스·2016 US 오픈) 우승으로 페더러와 함께 스위스 테니스의 황금기를 이끌었습니다.",
    detailedProfile: {
      oneLineSummary: "빅3를 결승에서 꺾고 메이저 3개를 차지한 '빅3 킬러'.",
      playStyle:
        "<p>원핸드 백핸드의 파워가 역대 최고 수준으로 평가받습니다. 클레이·하드 모두에서 메이저를 딴 것처럼 코트 적응력도 뛰어났습니다.</p>",
      hexagonStats: [
        { name: "백핸드(원핸드)", score: 10 },
        { name: "파워", score: 9.5 },
        { name: "멘탈", score: 9 },
        { name: "포핸드", score: 8.5 },
        { name: "서브", score: 8.5 },
        { name: "수비", score: 7.5 },
      ],
      faq: [
        {
          question: "바브린카의 '빅3 킬러' 별명은?",
          answer:
            "그의 3번의 메이저 결승 상대는 각각 나달(2014 호주), 조코비치(2015 롤랑·2016 US 오픈)로, 모두 세계 1위를 결승에서 꺾고 우승한 드문 기록입니다.",
        },
      ],
    },
  },
  "richard-gasquet": {
    name: "리샤르 가스케",
    nameEn: "Richard Gasquet",
    country: "France",
    countryFlag: "🇫🇷",
    gender: "male",
    plays: "Right-handed",
    backhand: "One-handed",
    longBio:
      "프랑스 테니스의 베테랑. 원핸드 백핸드 '테니스 아티스트'로 불렸으며, 2025년 5월 29일 롤랑가로스 2회전에서 야닉 시너에게 진 경기를 끝으로 은퇴했습니다.",
    detailedProfile: {
      oneLineSummary:
        "투어에서 가장 아름다운 원핸드 백핸드로 불렸던 프랑스의 예술가.",
      playStyle:
        "<p>메이저 4강 3회를 찍은 정상급 기량. 원핸드 백핸드의 스윙 아치가 교과서로 불릴 만큼 아름다웠고, 드롭샷과 슬라이스의 다양성이 강점이었습니다.</p>",
      hexagonStats: [
        { name: "백핸드(원핸드)", score: 10 },
        { name: "기술", score: 9.5 },
        { name: "슬라이스", score: 9 },
        { name: "창의성", score: 9 },
        { name: "포핸드", score: 7.5 },
        { name: "멘탈", score: 7.5 },
      ],
      faq: [
        {
          question: "가스케의 은퇴 계획은?",
          answer:
            "2025 롤랑가로스 2회전에서 시너에게 3-6, 0-6, 4-6으로 진 경기가 마지막이었고, 대회 측이 기념 트로피로 은퇴를 기렸습니다(ATP 기사 기준).",
        },
      ],
    },
  },
  "fabio-fognini": {
    name: "파비오 포니니",
    nameEn: "Fabio Fognini",
    country: "Italy",
    countryFlag: "🇮🇹",
    gender: "male",
    plays: "Right-handed",
    backhand: "Two-handed",
    longBio:
      "이탈리아 테니스의 베테랑. 2019 몬테카를로 마스터스 우승이 커리어 하이라이트이며, 2025 윔블던 1회전에서 알카라스와 5세트 접전을 벌인 뒤 은퇴를 발표했습니다.",
    detailedProfile: {
      oneLineSummary:
        "변화무쌍한 플레이와 감정 기복으로 유명한 이탈리아의 개성파.",
      playStyle:
        "<p>클레이 코트에서 드롭샷·앵글 샷 등 예측 불가능한 샷을 많이 구사합니다. 컨디션에 따라 톱10 선수를 꺾기도, 하위 랭커에게 지기도 하는 기복형.</p>",
      hexagonStats: [
        { name: "창의성", score: 9.5 },
        { name: "드롭샷", score: 9 },
        { name: "클레이", score: 9 },
        { name: "파워", score: 7.5 },
        { name: "일관성", score: 6.5 },
        { name: "멘탈", score: 6.5 },
      ],
      faq: [
        {
          question: "포니니의 대표 우승 대회는?",
          answer:
            "2019 몬테카를로 마스터스. 당시 결승에서 두샨 라요비치를 꺾고 마스터스 1000 첫 우승을 차지했습니다.",
        },
      ],
    },
  },
  "diego-schwartzman": {
    name: "디에고 슈바르츠만",
    nameEn: "Diego Schwartzman",
    country: "Argentina",
    countryFlag: "🇦🇷",
    gender: "male",
    plays: "Right-handed",
    backhand: "Two-handed",
    longBio:
      "170cm 단신으로 ATP 최고 8위까지 올랐던 아르헨티나 선수. 2025년 2월 부에노스아이레스 아르헨티나 오픈에서 커리어를 마쳤습니다.",
    detailedProfile: {
      oneLineSummary: "170cm 단신으로 톱10에 오른 '작은 거인'.",
      playStyle:
        "<p>신장이 170cm로 남자 투어에서 작은 편이지만 빠른 풋워크와 리턴 능력으로 약점을 상쇄했습니다. 클레이에서 특히 위협적이었고, 2020 롤랑가로스에서는 4강까지 올랐습니다.</p>",
      hexagonStats: [
        { name: "풋워크", score: 10 },
        { name: "리턴", score: 10 },
        { name: "수비", score: 9.5 },
        { name: "일관성", score: 9 },
        { name: "클레이", score: 9 },
        { name: "서브", score: 6.5 },
      ],
      faq: [
        {
          question: "슈바르츠만의 은퇴 시점은?",
          answer: "2025년 2월 13일 아르헨티나 오픈 2회전에서 페드로 마르티네스에게 2-6, 2-6으로 진 경기가 마지막이었습니다(ATP 기사 기준).",
        },
      ],
    },
  },
  "martin-landaluce": {
    name: "마르틴 란달루세",
    nameEn: "Martin Landaluce",
    country: "Spain",
    countryFlag: "🇪🇸",
    gender: "male",
    plays: "Right-handed",
    backhand: "Two-handed",
    longBio:
      "스페인 테니스가 기대하는 차세대 선수. 주니어 무대에서 두각을 보인 뒤 프로 투어 적응 과정을 밟고 있으며, 강한 포핸드와 공격적인 베이스라인 전개가 장점입니다.",
    detailedProfile: {
      oneLineSummary:
        "스페인 차세대 라인에서 주목받는 공격형 베이스라이너.",
      playStyle:
        "<p>란달루세는 높은 타점의 포핸드로 먼저 주도권을 잡고, 백핸드 크로스 랠리에서 버틴 뒤 짧은 공을 공격하는 패턴을 선호합니다. 아직 투어 경험을 쌓는 단계라 경기 운영의 기복은 있지만, 볼 스피드와 코트 커버 범위는 성장성이 큽니다.</p>",
      hexagonStats: [
        { name: "포핸드", score: 8.5 },
        { name: "파워", score: 8 },
        { name: "풋워크", score: 8 },
        { name: "백핸드", score: 7.5 },
        { name: "서브", score: 7 },
        { name: "경험", score: 6.5 },
      ],
      faq: [
        {
          question: "마르틴 란달루세는 어떤 유형의 선수인가요?",
          answer:
            "포핸드로 랠리 주도권을 잡는 스페인식 공격형 베이스라이너입니다. 성장 단계의 선수라 경험 축적에 따라 경기 운영 완성도가 더 올라갈 수 있습니다.",
        },
        {
          question: "란달루세를 주목해야 하는 이유는?",
          answer:
            "스페인 주니어 계보를 잇는 유망주로 평가받고, 강한 그라운드스트로크와 신체 조건을 바탕으로 프로 투어 경쟁력을 키우고 있기 때문입니다.",
        },
      ],
    },
  },
};
