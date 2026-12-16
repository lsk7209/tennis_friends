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
    careerStatus: "은퇴 (2022 레이버컵)",
    name: "로저 페더러",
    nameEn: "Roger Federer",
    country: "Switzerland",
    countryFlag: "🇨🇭",
    gender: "male",
    plays: "Right-handed",
    backhand: "One-handed",
    longBio:
      "스위스의 전 ATP 선수입니다(1981년 8월 8일 바젤 출생). 그랜드슬램 단식 20회 우승, 투어 단식 103회 우승, 세계 랭킹 1위 통산 310주(연속 237주)를 기록했습니다. 2022년 9월 23일 런던 레이버컵 복식 경기를 끝으로 은퇴했고, 2026년 국제테니스 명예의 전당에 헌액됐습니다.",
    detailedProfile: {"oneLineSummary":"그랜드슬램 20회 우승, 세계 랭킹 1위 310주를 기록하고 2022년 9월 레이버컵을 끝으로 은퇴한 스위스 선수.","whyNotable":"<p>로저 페더러(Roger Federer)는 스위스 국적의 전 ATP 선수입니다. <a href=\"https://olympics.com/en/athletes/roger-federer\" target=\"_blank\" rel=\"noopener noreferrer\">올림픽 공식 사이트 선수 페이지</a>에 따르면 1981년 8월 8일 스위스 바젤에서 태어났고, <a href=\"https://lavercup.com/player/roger-federer\" target=\"_blank\" rel=\"noopener noreferrer\">레이버컵 공식 선수 프로필</a>은 키 185cm, 오른손잡이, 1998년 프로 전향으로 적고 있습니다. 2022년 9월에 은퇴했으므로 이 페이지는 현재 순위를 다루지 않습니다. 이 페이지의 외부 출처 링크는 새 창에서 열립니다.</p><p><a href=\"https://www.atptour.com/-/media/sites/atp-tour/press/press-releases/federer-announces-retirement-september-2022.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">ATP의 2022년 9월 15일 은퇴 보도자료</a>가 정리한 핵심 기록은 다음과 같습니다.</p><ul><li>그랜드슬램 단식 20회 우승</li><li>투어 레벨 103회 우승, 투어 레벨 1,251승</li><li>세계 랭킹 1위 310주, 그중 연속 237주</li><li>연말 세계 1위 5회(2004~2007년, 2009년)</li><li>ATP 파이널스 6회, ATP 마스터스 1000 28회 우승</li></ul><p><a href=\"https://www.olympics.com/ioc/news/tennis-legend-roger-federer-announces-retirement\" target=\"_blank\" rel=\"noopener noreferrer\">IOC의 2022년 9월 15일 기사</a>는 여기에 2008 베이징 올림픽 남자 복식 금메달(스탄 바브린카와 함께), 2012 런던 올림픽 단식 은메달, 2014 데이비스컵 우승을 더해 기록합니다. 아래 표는 그랜드슬램 우승 연도를 대회별로 모은 것입니다.</p><div class=\"table-wrapper\" role=\"region\" aria-label=\"페더러 그랜드슬램 우승 연도\" tabindex=\"0\"><table><caption>페더러의 그랜드슬램 우승 연도(ATP 2022년 9월 21일 기사 기준)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">우승 연도</th><th scope=\"col\">횟수</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>2004, 2006, 2007, 2010, 2017, 2018</td><td>6회</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>2009</td><td>1회</td></tr><tr><th scope=\"row\">윔블던</th><td>2003, 2004, 2005, 2006, 2007, 2009, 2012, 2017</td><td>8회</td></tr><tr><th scope=\"row\">US오픈</th><td>2004, 2005, 2006, 2007, 2008</td><td>5회</td></tr><tr><th scope=\"row\">합계</th><td>단식 결승 31회 진출(IOC 기사)</td><td>20회</td></tr></tbody></table></div><p>표의 연도는 <a href=\"https://www.atptour.com/en/news/federer-retirement-grand-slams\" target=\"_blank\" rel=\"noopener noreferrer\">ATP의 그랜드슬램 회고 기사</a>를 따랐습니다. 같은 날 나온 IOC 기사는 호주오픈 우승 연도 하나를 2005년으로 적고 있어, 대회별 연도는 ATP 기사를 기준으로 삼았습니다. 결승 31회는 IOC 기사의 수치입니다.</p>","playStyle":"<p>이 페이지는 페더러의 기술에 점수를 매기지 않고, 공식 기사에 남은 표현을 누가 언제 썼는지 밝혀 옮깁니다.</p><ul><li><a href=\"https://www.atptour.com/en/news/roger-federer-hall-of-fame-2026-tribute\" target=\"_blank\" rel=\"noopener noreferrer\">ATP의 2026년 8월 29일 명예의 전당 헌액 기념 기사</a>는 그의 무기로 ‘치명적인 포핸드’, ‘과소평가된 원핸드 백핸드’, ‘테니스 역사상 최고 수준의 서비스 가운데 하나’, ‘매끄러운 네트 플레이’와 섬세한 터치를 꼽았습니다. ATP 기사 필자의 평가이며 수치 분석은 아닙니다.</li><li><a href=\"https://ausopen.com/articles/news/power-change\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 사이트의 2022년 8월 18일 기사</a>는 ‘위풍당당한 원핸드 백핸드가 여전히 그의 가장 두드러진 특징’이라고 썼습니다. 같은 기사는 2017·2018년 메이저 우승의 배경으로 2014~2015년 스테판 에드베리와 함께하며 생긴, 더 공격적인 마음가짐을 들었습니다.</li></ul><p>정리하면 공식 자료가 반복해서 짚는 특징은 원핸드 백핸드, 포핸드, 네트 플레이 세 가지입니다. 어느 샷이 ‘역대 최고’인지는 이 페이지가 판단하지 않습니다.</p><h3>경기 영상을 볼 때 확인할 질문(편집부 정리)</h3><ul><li>어깨 높이로 튀는 백핸드 쪽 공을 슬라이스로 낮게 보내는가, 드라이브로 치는가?</li><li>네트로 나가기 직전 타구는 어느 방향이었는가? 상대 백핸드 쪽인가, 몸쪽인가?</li><li>점수 압박이 큰 게임(브레이크 포인트, 타이브레이크)에서 랠리 길이가 짧아지는가?</li></ul><p>이 질문은 관찰 기준의 예시입니다. 영상에서 장면을 찾지 못하면 ‘확인하지 못함’으로 남겨 두세요.</p>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"페더러 연도별 주요 기록\" tabindex=\"0\"><table><caption>페더러 연도별 주요 기록(2026-12-16 확인)</caption><thead><tr><th scope=\"col\">연도</th><th scope=\"col\">기록</th><th scope=\"col\">근거</th></tr></thead><tbody><tr><th scope=\"row\">1998년</th><td>프로 전향</td><td>레이버컵 공식 프로필</td></tr><tr><th scope=\"row\">2003년</th><td>윔블던 우승, 첫 그랜드슬램 타이틀(결승 상대 마크 필리포시스)</td><td>ATP 그랜드슬램 회고 기사</td></tr><tr><th scope=\"row\">2004년</th><td>호주오픈 우승 뒤 처음 세계 1위, 그해 그랜드슬램 3회 우승</td><td>ATP 회고 기사·IOC 기사</td></tr><tr><th scope=\"row\">2008년</th><td>베이징 올림픽 남자 복식 금메달(스탄 바브린카와)</td><td>IOC 기사·ITF 기사</td></tr><tr><th scope=\"row\">2009년</th><td>롤랑가로스 우승(결승 상대 로빈 쇠데를링)으로 커리어 그랜드슬램 달성</td><td>ATP 회고 기사</td></tr><tr><th scope=\"row\">2012년</th><td>윔블던 우승(결승 상대 앤디 머리), 런던 올림픽 단식 은메달(결승에서 머리에게 패)</td><td>ATP 회고 기사·ITF 기사</td></tr><tr><th scope=\"row\">2014년</th><td>스위스 대표로 데이비스컵 우승</td><td>IOC 기사·명예의 전당</td></tr><tr><th scope=\"row\">2016년</th><td>2월 왼쪽 무릎 관절경 수술, 윔블던 4강까지 뛴 뒤 남은 시즌 결장 발표</td><td>ATP 2017 호주오픈 결승 기사·윔블던 공식 기록</td></tr><tr><th scope=\"row\">2017년</th><td>호주오픈 우승(18번째 메이저), 윔블던 우승</td><td>ATP 기사</td></tr><tr><th scope=\"row\">2018년</th><td>호주오픈 우승, 20번째이자 마지막 그랜드슬램 타이틀</td><td>ATP 회고 기사</td></tr><tr><th scope=\"row\">2019년</th><td>윔블던 결승에서 노바크 조코비치에게 패(챔피언십 포인트 2개를 놓침)</td><td>ITF 기사</td></tr><tr><th scope=\"row\">2021년</th><td>윔블던 8강, 그랜드슬램 마지막 경기</td><td>IOC 기사</td></tr><tr><th scope=\"row\">2022년</th><td>9월 15일 은퇴 발표, 9월 23일 레이버컵 복식을 끝으로 은퇴</td><td>ATP 보도자료·올림픽 공식 사이트</td></tr><tr><th scope=\"row\">2026년</th><td>국제테니스 명예의 전당 헌액(8월 27~29일 헌액 행사)</td><td>국제테니스 명예의 전당</td></tr></tbody></table></div><p>근거 자료: <a href=\"https://lavercup.com/player/roger-federer\" target=\"_blank\" rel=\"noopener noreferrer\">레이버컵 선수 프로필</a>, <a href=\"https://www.atptour.com/en/news/federer-retirement-grand-slams\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 그랜드슬램 회고 기사</a>, <a href=\"https://www.olympics.com/ioc/news/tennis-legend-roger-federer-announces-retirement\" target=\"_blank\" rel=\"noopener noreferrer\">IOC 은퇴 기사</a>, <a href=\"https://www.world.tennis/en/news-and-media/articles/own-the-podium-roger-federer-olympic-doubles-champion-and-singles-silver-medalist/\" target=\"_blank\" rel=\"noopener noreferrer\">ITF 올림픽 기사</a>, <a href=\"https://www.atptour.com/en/news/federer-beats-nadal-australian-open-2017-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2017 호주오픈 결승 기사</a>, <a href=\"https://www.world.tennis/en/news-and-media/articles/djokovic-beats-federer-in-epic-wimbledon-final/\" target=\"_blank\" rel=\"noopener noreferrer\">ITF 2019 윔블던 결승 기사</a>, <a href=\"https://www.atptour.com/-/media/sites/atp-tour/press/press-releases/federer-announces-retirement-september-2022.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 은퇴 보도자료</a>, <a href=\"https://tennisfame.com/class-of-2026\" target=\"_blank\" rel=\"noopener noreferrer\">국제테니스 명예의 전당 2026년 헌액자 안내</a>. 표는 대표 기록을 고른 것이며 전체 경력 목록이 아닙니다.</p><h3>2016~2018년: 무릎 수술 뒤 돌아온 시기</h3><p><a href=\"https://www.atptour.com/en/news/federer-beats-nadal-australian-open-2017-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP의 2017년 1월 29일 기사</a>에 따르면 페더러는 2016년 2월 왼쪽 무릎 관절경 수술을 받았고, 그해 윔블던 4강까지 뛴 뒤 남은 시즌을 쉬겠다고 발표했습니다. 6개월 부상 공백 뒤 처음 나선 투어 레벨 대회였던 2017년 호주오픈에서 세계 17위로 우승했고, 당시 나이는 35세 174일이었습니다. 이듬해 2018년 호주오픈에서 20번째 그랜드슬램 타이틀을 땄습니다. 이 페이지는 수술 내용이나 회복 과정을 의학적으로 평가하지 않습니다.</p><h3>2019년 윔블던 결승</h3><p><a href=\"https://www.world.tennis/en/news-and-media/articles/djokovic-beats-federer-in-epic-wimbledon-final/\" target=\"_blank\" rel=\"noopener noreferrer\">ITF 기사</a>에 따르면 페더러는 2019년 윔블던 결승에서 조코비치에게 6-7(5), 6-1, 6-7(4), 6-4, 12-13(3-7)으로 졌습니다. 경기 시간은 4시간 57분이었고, 5세트 8-7에서 챔피언십 포인트 2개를 잡고도 살리지 못했습니다. 당시 나이는 37세 340일이었습니다.</p>","signatureMatch":{"title":"2017 호주오픈 결승 vs 라파엘 나달","date":"2017년 1월 29일","description":"페더러가 라파엘 나달을 6-4, 3-6, 6-1, 3-6, 6-3으로 이긴 결승입니다. ATP 기사에 따르면 경기 시간은 3시간 37분이었고, 페더러는 5세트에서 먼저 브레이크를 내준 뒤 마지막 다섯 게임을 연달아 따냈습니다. 6개월 부상 공백 뒤 처음 나선 투어 레벨 대회였고, 당시 세계 17위였으며 18번째 그랜드슬램 우승이었습니다. 영상을 볼 때는 5세트 마지막 다섯 게임에서 백핸드로 끝난 포인트가 몇 개인지 직접 세어 보세요. 이 수치는 이 페이지가 계산한 통계가 아니라 독자가 기록할 항목입니다.","sourceUrl":"https://www.atptour.com/en/news/federer-beats-nadal-australian-open-2017-final"},"fanAppeal":"<p><a href=\"https://tennisfame.com/class-of-2026\" target=\"_blank\" rel=\"noopener noreferrer\">국제테니스 명예의 전당의 2026년 헌액자 안내</a>는 페더러가 스테판 에드베리 스포츠맨십상을 13번 받았고, ATP 팬 선정 인기 선수로 19년 연속 뽑혔다고 적습니다. 같은 안내는 그가 로드 레이버를 기리기 위해 레이버컵을 만들었다고 소개합니다.</p><p><a href=\"https://lavercup.com/player/roger-federer\" target=\"_blank\" rel=\"noopener noreferrer\">레이버컵 공식 프로필</a>에 따르면 페더러는 2017년 프라하, 2018년 시카고, 2019년 제네바, 2022년 런던 등 네 대회에 출전해 단식 6승 0패, 복식 2승 4패를 기록했습니다.</p><h3>관전 기록표 예시</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"페더러 경기 관전 기록표\" tabindex=\"0\"><table><caption>페더러 경기 관전 기록표(빈 칸은 직접 채우기)</caption><thead><tr><th scope=\"col\">항목</th><th scope=\"col\">기록 방법</th><th scope=\"col\">예시 메모</th></tr></thead><tbody><tr><th scope=\"row\">경기·날짜</th><td>공식 기록에서 대회, 라운드, 날짜 확인</td><td>“2017 호주오픈 결승”</td></tr><tr><th scope=\"row\">백핸드 처리</th><td>백핸드 쪽 높은 공을 슬라이스·드라이브 중 무엇으로 쳤는지 표시</td><td>“슬라이스 3, 드라이브 5”</td></tr><tr><th scope=\"row\">네트 접근</th><td>네트로 나간 포인트와 직전 타구 방향</td><td>“백핸드 쪽 깊게 → 득점”</td></tr><tr><th scope=\"row\">압박 상황</th><td>브레이크 포인트·타이브레이크의 랠리 길이</td><td>“짧게 끝남/길어짐”</td></tr></tbody></table></div><p>예시 메모는 기록 형식을 보여 주기 위한 것이며 실제 경기 분석 결과가 아닙니다. 영상을 보며 메모를 남길 때는 <a href=\"/utility/match-video-review-template\">경기 영상 복기 템플릿</a>을 함께 쓰면 항목을 빠뜨리지 않기 쉽습니다. 같은 시대의 다른 선수 기록은 <a href=\"/players/rafael-nadal\">라파엘 나달</a>, <a href=\"/players/novak-djokovic\">노바크 조코비치</a>, <a href=\"/players/andy-murray\">앤디 머리</a> 프로필에서 볼 수 있습니다.</p>","recentForm":"<p><strong>자료 확인: 2026-12-16. 페더러는 은퇴 선수이므로 현재 순위나 출전 전망은 다루지 않습니다.</strong></p><p>페더러는 2022년 9월 15일 은퇴를 발표했습니다(<a href=\"https://www.atptour.com/-/media/sites/atp-tour/press/press-releases/federer-announces-retirement-september-2022.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 보도자료</a>). 마지막 경기는 2022년 9월 23일 런던 O2 아레나에서 열린 레이버컵 복식이었습니다. <a href=\"https://olympics.com/en/news/roger-federer-tennis-last-match-nadal-live\" target=\"_blank\" rel=\"noopener noreferrer\">올림픽 공식 사이트 기사</a>에 따르면 라파엘 나달과 짝을 이뤄 팀 월드의 잭 삭·프랜시스 티아포에게 6-4, 6-7(2), 9-11(매치 타이브레이크)로 졌고, 경기 시간은 2시간 12분이었습니다. 경기 뒤 페더러는 “슬프지 않고 행복하다”고 말했습니다.</p><p>은퇴 뒤 가장 큰 공식 일정은 명예의 전당 헌액입니다. <a href=\"https://tennisfame.com/class-of-2026\" target=\"_blank\" rel=\"noopener noreferrer\">국제테니스 명예의 전당</a>은 2026년 헌액 행사를 2026년 8월 27~29일 미국 로드아일랜드주 뉴포트에서 연다고 안내했고, <a href=\"https://www.atptour.com/en/news/roger-federer-hall-of-fame-2026-tribute\" target=\"_blank\" rel=\"noopener noreferrer\">ATP의 2026년 8월 29일 기사</a>가 헌액 소식을 전했습니다.</p>","faq":[{"question":"페더러는 언제, 어떤 경기로 은퇴했나요?","answer":"2022년 9월 15일 은퇴를 발표했고, 2022년 9월 23일 런던 레이버컵 복식 경기가 마지막 경기였습니다. 라파엘 나달과 한 조로 나서 잭 삭·프랜시스 티아포에게 6-4, 6-7(2), 9-11로 졌습니다(올림픽 공식 사이트, ATP 기사)."},{"question":"페더러의 그랜드슬램 우승은 몇 번이고 어느 대회인가요?","answer":"단식 20회입니다. ATP 기사 기준으로 호주오픈 6회(2004, 2006, 2007, 2010, 2017, 2018), 롤랑가로스 1회(2009), 윔블던 8회(2003~2007, 2009, 2012, 2017), US오픈 5회(2004~2008)입니다. 마지막 우승은 2018년 호주오픈입니다."},{"question":"세계 1위는 몇 주 동안 지켰나요?","answer":"ATP 은퇴 보도자료에 따르면 통산 310주이고, 그중 237주가 연속 기록입니다. 연말 세계 1위는 2004~2007년과 2009년, 다섯 번이었습니다."},{"question":"올림픽 메달이 있나요?","answer":"2008년 베이징 올림픽 남자 복식 금메달(스탄 바브린카와 함께)과 2012년 런던 올림픽 단식 은메달이 있습니다. 런던 단식 결승에서는 앤디 머리에게 졌습니다(IOC·ITF 기사)."},{"question":"페더러가 쓴 라켓 정보는 왜 없나요?","answer":"제조사 공식 페이지에서 날짜와 함께 페더러의 사용 모델을 확인한 자료를 찾지 못해 싣지 않았습니다. 확인되지 않은 장비 정보를 근거 없이 소개하지 않기 위해서입니다."}]},
  },
  "andy-murray": {
    careerStatus: "은퇴 (2024 파리 올림픽)",
    name: "앤디 머리",
    nameEn: "Andy Murray",
    country: "United Kingdom",
    countryFlag: "🇬🇧",
    gender: "male",
    plays: "Right-handed",
    backhand: "Two-handed",
    longBio:
      "영국의 전 ATP 선수입니다(1987년 5월 15일 글래스고 출생). 2012년 US오픈, 2013년과 2016년 윔블던에서 우승했고, 2012·2016 올림픽 단식 금메달을 땄습니다. 2016년 11월 세계 랭킹 1위에 올라 통산 41주를 지켰고, 2024년 8월 1일 파리 올림픽 남자 복식 8강을 끝으로 은퇴했습니다.",
    detailedProfile: {"oneLineSummary":"2012 US오픈과 2013·2016 윔블던 우승, 올림픽 단식 금메달 2회, 세계 랭킹 1위 41주를 기록하고 2024년 은퇴한 영국 선수.","whyNotable":"<p>앤디 머리(Andy Murray, 국내에서는 ‘머레이’로도 표기)는 영국 국적의 전 ATP 선수입니다. <a href=\"https://www.lta.org.uk/fan-zone/british-tennis-players/andy-murray/\" target=\"_blank\" rel=\"noopener noreferrer\">영국테니스협회(LTA) 선수 프로필</a>에 따르면 1987년 5월 15일 글래스고에서 태어났고, 키 191cm, 오른손잡이, 투핸드 백핸드이며 2005년 프로로 전향했습니다. 2024년 8월에 은퇴했으므로 이 페이지는 현재 순위를 다루지 않습니다. 이 페이지의 외부 출처 링크는 새 창에서 열립니다.</p><p><a href=\"https://www.atptour.com/en/news/andy-murray-retirement-press-release\" target=\"_blank\" rel=\"noopener noreferrer\">ATP의 2024년 8월 1일 은퇴 보도자료</a>가 정리한 핵심 기록은 다음과 같습니다.</p><ul><li>그랜드슬램 우승 3회: 2012 US오픈, 2013 윔블던, 2016 윔블던</li><li>올림픽 단식 금메달 2회(2012, 2016). ATP는 그를 올림픽 단식 금메달을 두 번 딴 첫 선수로 기록했습니다. 2012년에는 로라 롭슨과 혼합복식 은메달도 땄습니다.</li><li>투어 레벨 46회 우승, ATP 마스터스 1000 14회 우승, 투어 레벨 739승</li><li>세계 랭킹 1위 통산 41주, 2016년 연말 세계 1위, 2016 ATP 파이널스 우승(5전 전승, 결승에서 조코비치 상대 승)</li><li>2015년 영국의 데이비스컵 우승을 이끔</li></ul><div class=\"table-wrapper\" role=\"region\" aria-label=\"머리 그랜드슬램 결승 기록\" tabindex=\"0\"><table><caption>머리의 그랜드슬램 우승과 결승 기록(공식 자료 기준)</caption><thead><tr><th scope=\"col\">대회·연도</th><th scope=\"col\">결과</th><th scope=\"col\">근거</th></tr></thead><tbody><tr><th scope=\"row\">2012 US오픈</th><td>우승, 결승에서 노바크 조코비치에게 7-6(10), 7-5, 2-6, 3-6, 6-2 승</td><td>ATP 라이벌 기사·LTA</td></tr><tr><th scope=\"row\">2013 윔블던</th><td>우승, 결승에서 조코비치에게 6-4, 7-5, 6-4 승</td><td>ATP 라이벌 기사</td></tr><tr><th scope=\"row\">2016 윔블던</th><td>우승, 결승에서 밀로스 라오니치에게 세트 스코어 3-0 승</td><td>LTA</td></tr><tr><th scope=\"row\">호주오픈</th><td>결승 5회 진출, 모두 준우승</td><td>ITF 기사</td></tr><tr><th scope=\"row\">합계</th><td>그랜드슬램 단식 결승 11회, 우승 3회</td><td>ITF 기사·LTA</td></tr></tbody></table></div><p>근거: <a href=\"https://www.atptour.com/en/news/rivalries-djokovic-murray-11-to-20\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 조코비치·머리 라이벌 기사</a>, <a href=\"https://www.lta.org.uk/news/andy-murray-the-incredible-numbers-behind-a-legendary-career/\" target=\"_blank\" rel=\"noopener noreferrer\">LTA 커리어 기록 기사(2024년 8월 3일)</a>, <a href=\"https://www.world.tennis/en/news-and-media/articles/murrays-olympic-departure-a-fitting-ending-for-one-of-the-greats/\" target=\"_blank\" rel=\"noopener noreferrer\">ITF 은퇴 기사(2024년 8월 2일)</a>. 준우승한 결승 각각의 연도와 상대는 이 표에 넣지 않았습니다.</p>","playStyle":"<p>이 페이지는 머리의 기술에 점수를 매기지 않고, ATP 기사의 표현을 출처와 날짜를 밝혀 옮깁니다.</p><ul><li><a href=\"https://www.atptour.com/en/news/murray-number-one-profile\" target=\"_blank\" rel=\"noopener noreferrer\">ATP의 2020년 10월 16일 세계 1위 선수 소개 기사</a>는 머리를 ‘테니스 역사상 최고 수준의 리턴, 인상적인 다양성, 카운터펀칭(counter-punching) 스타일’을 지닌 선수로 소개했습니다. 같은 기사는 ‘고관절 문제로 느려지기 전까지 코트 움직임이 진짜 승부를 가르는 무기였다’고 쓰고, 빠른 코트, 특히 잔디에서 위험한 선수라고 평가했습니다.</li><li><a href=\"https://www.atptour.com/en/news/andy-murray-retirement-tribute\" target=\"_blank\" rel=\"noopener noreferrer\">ATP의 2024년 8월 1일 은퇴 헌정 기사</a>는 그가 카운터펀처로서 기량을 다듬었고, ‘뛰어난 협응력, 코트 운영 감각, 전술적 감각’을 보였다고 적었습니다. 또 더 세게 치라는 비판에 맞춰 경기 방식을 바꾸지 않았다고 전합니다.</li></ul><p>공식 자료가 공통으로 짚는 특징은 리턴, 코트 움직임, 경기 중 방식을 바꾸는 전술 감각입니다. ‘투어 최고’ 같은 순위 판단은 위 기사 필자의 평가이며, 이 페이지가 따로 매긴 점수는 없습니다.</p><h3>경기 영상을 볼 때 확인할 질문(편집부 정리)</h3><ul><li>상대의 첫 서비스와 두 번째 서비스 때 리턴 위치가 얼마나 달라지는가?</li><li>긴 랠리에서 방향을 바꾸는 첫 타구는 포핸드인가, 백핸드인가?</li><li>같은 패턴으로 두세 포인트를 잃은 뒤 랠리 높이나 속도를 바꾸는가?</li></ul><p>리턴 위치를 내 경기에 옮겨 보고 싶다면 <a href=\"/utility/return-position-calculator\">리턴 위치 계산기</a>로 출발점을 정한 뒤 실제 경기에서 기록해 보세요. 이는 관찰 방법의 제안이며 머리의 기술을 분석한 결과가 아닙니다.</p>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"머리 연도별 주요 기록\" tabindex=\"0\"><table><caption>머리 연도별 주요 기록(2026-12-16 확인)</caption><thead><tr><th scope=\"col\">연도</th><th scope=\"col\">기록</th><th scope=\"col\">근거</th></tr></thead><tbody><tr><th scope=\"row\">2005년</th><td>프로 전향, 데이비스컵 데뷔</td><td>LTA 프로필·LTA 기록 기사</td></tr><tr><th scope=\"row\">2012년</th><td>US오픈 우승(첫 메이저), 런던 올림픽 단식 금메달(결승에서 로저 페더러 상대 승)·혼합복식 은메달</td><td>ATP·ITF·LTA</td></tr><tr><th scope=\"row\">2013년</th><td>7월 7일 윔블던 우승, 1936년 프레드 페리 이후 첫 영국 남자 단식 챔피언</td><td>ATP 라이벌 기사·LTA</td></tr><tr><th scope=\"row\">2015년</th><td>영국의 데이비스컵 우승, 79년 만의 우승</td><td>ATP 보도자료·LTA 기록 기사</td></tr><tr><th scope=\"row\">2016년</th><td>윔블던 우승, 리우 올림픽 단식 금메달, 11월 7일 세계 1위, ATP 파이널스 우승, 연말 1위, 시즌 9회 우승·78승 9패</td><td>ATP 기사·LTA 프로필</td></tr><tr><th scope=\"row\">2018년</th><td>1월 8일 첫 번째 오른쪽 고관절 수술</td><td>ATP 은퇴 헌정 기사</td></tr><tr><th scope=\"row\">2019년</th><td>1월 28일 두 번째 오른쪽 고관절 수술, 10월 앤트워프 우승(결승 상대 스탄 바브린카), 통산 46번째 타이틀</td><td>ATP 은퇴 헌정 기사</td></tr><tr><th scope=\"row\">2024년</th><td>8월 1일 파리 올림픽 남자 복식 8강 패배로 은퇴</td><td>ATP·LTA 기사</td></tr></tbody></table></div><p>근거 자료: <a href=\"https://www.lta.org.uk/fan-zone/british-tennis-players/andy-murray/\" target=\"_blank\" rel=\"noopener noreferrer\">LTA 선수 프로필</a>, <a href=\"https://www.lta.org.uk/news/andy-murray-the-incredible-numbers-behind-a-legendary-career/\" target=\"_blank\" rel=\"noopener noreferrer\">LTA 커리어 기록 기사</a>, <a href=\"https://www.atptour.com/en/news/andy-murray-retirement-press-release\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 은퇴 보도자료</a>, <a href=\"https://www.atptour.com/en/news/murray-number-one-club-rise\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 세계 1위 등극 회고 기사</a>, <a href=\"https://www.atptour.com/en/news/andy-murray-retirement-tribute\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 은퇴 헌정 기사</a>, <a href=\"https://www.atptour.com/en/news/rivalries-djokovic-murray-11-to-20\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 라이벌 기사</a>. 표는 대표 기록을 고른 것이며 전체 경력 목록이 아닙니다.</p><h3>2016년: 세계 1위에 오른 해</h3><p><a href=\"https://www.lta.org.uk/news/2016/november/andy-murray-becomes-world-number-one/\" target=\"_blank\" rel=\"noopener noreferrer\">LTA의 2016년 11월 5일 기사</a>에 따르면 머리는 파리 마스터스 4강 상대였던 밀로스 라오니치가 부상으로 기권하면서 세계 1위를 확정했고, 조코비치의 122주 연속 1위를 끝냈습니다. <a href=\"https://www.atptour.com/en/news/murray-number-one-club-rise\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>는 2016년 11월 7일 당시 29세였던 그가 26번째 세계 1위 선수가 됐다고 기록합니다. LTA는 그를 1973년 컴퓨터 랭킹 도입 이후 첫 영국 남자 세계 1위로 소개했습니다.</p><h3>2018~2019년: 고관절 수술과 복귀</h3><p><a href=\"https://www.atptour.com/en/news/andy-murray-retirement-tribute\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 은퇴 헌정 기사</a>에 따르면 머리는 2018년 1월 8일과 2019년 1월 28일 두 차례 오른쪽 고관절 수술을 받았고, 2019년 10월 앤트워프에서 통산 46번째 투어 단식 타이틀을 땄습니다. <a href=\"https://www.world.tennis/en/news-and-media/articles/murrays-olympic-departure-a-fitting-ending-for-one-of-the-greats/\" target=\"_blank\" rel=\"noopener noreferrer\">ITF 기사</a>는 이 가운데 고관절 표면 재건술(resurfacing)이 그전까지 단식 선수에게는 사실상 끝을 뜻했지만 머리가 그렇지 않다는 것을 보여 줬다고 썼습니다. 이 페이지는 수술 방식이나 회복 과정을 의학적으로 평가하지 않습니다.</p>","signatureMatch":{"title":"2013 윔블던 결승 vs 노바크 조코비치","date":"2013년 7월 7일","description":"머리가 노바크 조코비치를 6-4, 7-5, 6-4로 이긴 결승입니다. ATP 기사에 따르면 경기 시간은 3시간 10분이었고, 1936년 프레드 페리 이후 77년 만의 영국 남자 단식 챔피언이 나온 경기였습니다. 마지막 게임에서 40-0으로 앞서고도 매치 포인트 3개를 놓쳤고, 이어 브레이크 포인트 3개를 막은 뒤 우승을 확정했습니다. 영상을 볼 때는 이 마지막 게임에서 머리가 첫 서비스와 두 번째 서비스로 시작한 포인트를 나눠 적어 보세요. 이 구분은 이 페이지의 통계가 아니라 독자가 기록할 항목입니다.","sourceUrl":"https://www.atptour.com/en/news/rivalries-djokovic-murray-11-to-20"},"fanAppeal":"<p>팬들이 자주 꺼내는 이야기는 ‘빅3’와 같은 시대에 거둔 기록과, 몸이 무너진 뒤에도 돌아온 과정입니다. <a href=\"https://www.lta.org.uk/news/andy-murray-the-incredible-numbers-behind-a-legendary-career/\" target=\"_blank\" rel=\"noopener noreferrer\">LTA의 2024년 8월 3일 기록 기사</a>에 따르면 머리는 페더러·나달·조코비치를 상대로 29승을 거뒀고, 그랜드슬램에서 두 세트를 먼저 내준 뒤 이긴 경기가 11번입니다. LTA는 두 기록 모두 최다 기록이라고 적었습니다.</p><p><a href=\"https://www.lta.org.uk/fan-zone/grand-slam/wimbledon-championships/news/2023/andy-murray-a-decade-on-from-his-historic-wimbledon-win/\" target=\"_blank\" rel=\"noopener noreferrer\">LTA의 2013 윔블던 10주년 기사</a>는 그가 2005년 윔블던 데뷔 이후 이 대회에서 61승 12패를 기록했다고 전합니다.</p><h3>관전 기록표 예시</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"머리 경기 관전 기록표\" tabindex=\"0\"><table><caption>머리 경기 관전 기록표(빈 칸은 직접 채우기)</caption><thead><tr><th scope=\"col\">항목</th><th scope=\"col\">기록 방법</th><th scope=\"col\">예시 메모</th></tr></thead><tbody><tr><th scope=\"row\">경기·날짜</th><td>공식 기록에서 대회, 라운드, 날짜 확인</td><td>“2013 윔블던 결승”</td></tr><tr><th scope=\"row\">리턴 위치</th><td>상대 첫·두 번째 서비스 때 머리가 선 위치를 대략 표시</td><td>“베이스라인 뒤 1m / 라인 위”</td></tr><tr><th scope=\"row\">랠리 전환</th><td>방향을 바꾼 첫 타구와 그 결과</td><td>“백핸드 다운더라인 → 득점”</td></tr><tr><th scope=\"row\">두 세트 열세 이후</th><td>3세트 첫 세 게임의 랠리 길이 변화</td><td>“짧아짐/길어짐”</td></tr></tbody></table></div><p>예시 메모는 기록 형식을 보여 주기 위한 것이며 실제 경기 분석 결과가 아닙니다. 영상을 보며 메모를 남길 때는 <a href=\"/utility/match-video-review-template\">경기 영상 복기 템플릿</a>을 함께 쓰면 편합니다. 같은 시대 선수 기록은 <a href=\"/players/roger-federer\">로저 페더러</a>, <a href=\"/players/novak-djokovic\">노바크 조코비치</a>, <a href=\"/players/rafael-nadal\">라파엘 나달</a>, <a href=\"/players/stan-wawrinka\">스탄 바브린카</a> 프로필에서 볼 수 있습니다.</p>","recentForm":"<p><strong>자료 확인: 2026-12-16. 머리는 은퇴 선수이므로 현재 순위나 출전 전망은 다루지 않습니다.</strong></p><p>마지막 경기는 2024년 8월 1일(목) 파리 올림픽 남자 복식 8강입니다. <a href=\"https://www.atptour.com/es/news/paris-2024-murray-evans-fritz-paul\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>와 <a href=\"https://www.lta.org.uk/fan-zone/gb-teams/olympics/news/2024/2024-andy-murray-finishes-career-with-quarter-final-exit-at-the-olympics-with-dan-evans/\" target=\"_blank\" rel=\"noopener noreferrer\">LTA 기사</a>에 따르면 댄 에번스와 짝을 이뤄 3번 시드 테일러 프리츠·토미 폴에게 2-6, 4-6으로 졌고, 경기 시간은 1시간 17분이었습니다. <a href=\"https://www.atptour.com/en/news/andy-murray-retirement-press-release\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 은퇴 보도자료</a>는 그가 2024년 신치 챔피언십(퀸스클럽) 이후 작은 허리 수술을 받았다고 적었습니다.</p><p>은퇴 이후 활동은 이 페이지가 공식 자료로 확인한 범위가 아니므로 다루지 않았습니다.</p>","faq":[{"question":"머리(머레이)의 은퇴 경기는 무엇이었나요?","answer":"2024년 8월 1일 파리 올림픽 남자 복식 8강입니다. 댄 에번스와 함께 나서 테일러 프리츠·토미 폴에게 2-6, 4-6으로 졌습니다(ATP·LTA 기사)."},{"question":"그랜드슬램 우승은 몇 번인가요?","answer":"단식 3회입니다. 2012 US오픈, 2013 윔블던, 2016 윔블던에서 우승했습니다. ITF 기사에 따르면 그랜드슬램 단식 결승에 11번 올랐고, 호주오픈 결승 다섯 번은 모두 졌습니다."},{"question":"올림픽 메달은 몇 개인가요?","answer":"세 개입니다. 2012 런던과 2016 리우 올림픽 단식 금메달, 2012 런던 올림픽 혼합복식 은메달(로라 롭슨과 함께)입니다. ATP는 그를 올림픽 단식 금메달을 두 번 딴 첫 선수로 기록했습니다."},{"question":"세계 1위는 언제, 얼마나 지켰나요?","answer":"2016년 11월 7일 처음 세계 1위가 됐고 통산 41주를 지켰습니다. 2016년에는 ATP 파이널스에서 우승하며 연말 1위로 시즌을 마쳤습니다(ATP 기사)."},{"question":"고관절 수술은 언제 받았나요?","answer":"ATP 은퇴 헌정 기사에 따르면 2018년 1월 8일과 2019년 1월 28일 두 차례 오른쪽 고관절 수술을 받았습니다. 2019년 10월 앤트워프에서 우승하며 투어 단식 타이틀을 다시 땄습니다. 이 페이지는 수술 방식이나 효과를 의학적으로 평가하지 않습니다."}]},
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
    careerStatus: "은퇴 (2025 롤랑가로스)",
    name: "리샤르 가스케",
    nameEn: "Richard Gasquet",
    country: "France",
    countryFlag: "🇫🇷",
    gender: "male",
    plays: "Right-handed",
    backhand: "One-handed",
    longBio:
      "프랑스의 전 ATP 선수입니다. 1986년 6월 18일생으로 오른손잡이에 원핸드 백핸드를 썼습니다. 2007년 7월 단식 최고 7위에 올랐고 ATP 투어 단식 16회 우승, 메이저 단식 4강 3회를 기록했습니다. 2025년 5월 29일 롤랑가로스 2회전에서 야닉 시너에게 3-6, 0-6, 4-6으로 진 경기를 끝으로 은퇴했습니다.",
    detailedProfile: {"oneLineSummary":"2025년 롤랑가로스를 끝으로 은퇴한 프랑스의 원핸드 백핸드 선수. 단식 최고 7위, 투어 16회 우승, 메이저 4강 3회.","whyNotable":"<p>리샤르 가스케(Richard Gasquet)는 프랑스 국적의 전 ATP 선수입니다. <a href=\"https://www.atptour.com/-/media/files/media-guide/2017/2017-atp-media-guide-player-bios-e-to-k.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2017년 ATP 미디어 가이드 선수 정보</a>에 따르면 1986년 6월 18일 프랑스 베지에에서 태어났고, 키는 1.85m, 오른손잡이에 원핸드 백핸드를 씁니다. 같은 자료는 커리어 최고 단식 순위를 2007년 7월 9일의 7위로 적고 있습니다.</p><p>그는 2025년 5월 29일 롤랑가로스 2회전에서 당시 세계 1위 <a href=\"/players/jannik-sinner\">야닉 시너</a>에게 3-6, 0-6, 4-6으로 진 경기를 마지막으로 은퇴했습니다(<a href=\"https://www.rolandgarros.com/fr-fr/article/deuxieme-tour-2025-jannik-sinner-victoire-richard-gasquet-retraite-carriere\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 기사, 프랑스어</a>). 은퇴한 선수이므로 이 페이지는 현재 순위를 적지 않습니다.</p><p>공식 자료로 확인한 주요 기록은 다음과 같습니다.</p><ul><li>ATP 투어 단식 타이틀 16개, 메이저 단식 4강 3회(2007·2015 윔블던, 2013 US오픈): <a href=\"https://www.atptour.com/en/players/dewiki/G628/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 선수 소개</a></li><li>2007년과 2013년 시즌 마지막 대회인 ATP 파이널스 출전 자격 획득: 같은 ATP 선수 소개</li><li>ATP 마스터스 1000 결승 3회: <a href=\"https://www.atptour.com/en/news/richard-gasquet-retirement-tribute-2025\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 은퇴 헌정 기사</a></li><li>2012 런던 올림픽 남자 복식 동메달(쥘리앵 브네토와 함께): <a href=\"https://www.world.tennis/en/news-and-media/articles/benneteau-and-gasquet-win-doubles-bronze-at-london-2012\" target=\"_blank\" rel=\"noopener noreferrer\">ITF 기사</a></li><li>ATP 승패 지수 기준으로 프랑스 선수 가운데 가장 많은 투어 레벨 승리: <a href=\"https://www.atptour.com/en/news/gasquet-reaction-roland-garros-2025\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2025년 5월 29일 기사</a></li></ul><p>ATP 기사들은 통산 승수를 610승(2025년 5월 기사)과 609승(2025년 12월 결산 기사)으로 다르게 적어, 이 페이지는 정확한 승수를 쓰지 않았습니다. 외부 출처 링크는 새 창에서 열립니다.</p>","playStyle":"<p>가스케를 설명할 때 공식 자료가 가장 먼저 꺼내는 것은 원핸드 백핸드입니다. 롤랑가로스 공식 기사는 이를 그의 '트레이드마크인 붓질 같은 한 손 백핸드(paintbrush single-handed backhand)'라고 표현했고(<a href=\"https://www.rolandgarros.com/en-us/article/rg2025-gasquet-grateful-for-fitting-home-finale\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 기사</a>), ATP 은퇴 헌정 기사는 이 백핸드가 '투어에서 가장 두려운 샷 가운데 하나'가 됐다고 썼습니다(<a href=\"https://www.atptour.com/en/news/richard-gasquet-retirement-tribute-2025\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>).</p><p>같은 ATP 기사에는 눈에 띄는 습관도 적혀 있습니다. 가스케는 전략만큼이나 그립을 꼼꼼하게 챙겨서 거의 모든 체인지오버마다 그립을 다시 감았고, 그 빈도는 투어의 누구보다 잦았다고 합니다. 2002년 가스케의 첫 투어 승리 상대였던 프랑코 스킬라리는 같은 기사에서 그를 '아주 완성된 선수'라고 평가했습니다.</p><p>이 페이지는 샷 속도나 능력치 점수를 매기지 않습니다. 확인한 공식 자료에 그런 수치가 없기 때문입니다. 플레이 스타일에 대한 문장은 모두 위 기사의 표현을 옮긴 것입니다.</p><h3>경기 영상을 볼 때 확인할 질문(편집부 정리)</h3><ul><li>백핸드에서 다운더라인과 크로스 가운데 어느 쪽을 더 자주 고르는가? 점수 상황에 따라 달라지는가?</li><li>같은 백핸드 자리에서 강하게 치지 않고 슬라이스로 바꾸는 순간은 언제인가? 공이 높을 때인가, 밀릴 때인가?</li><li>체인지오버 때 그립을 손보는 루틴이 실제로 화면에 보이는가?</li></ul>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"가스케 연도별 주요 기록\" tabindex=\"0\"><table><caption>가스케 연도별 주요 기록(2026년 12월 16일 확인)</caption><thead><tr><th scope=\"col\">시기</th><th scope=\"col\">기록</th><th scope=\"col\">근거</th></tr></thead><tbody><tr><th scope=\"row\">1996년 2월</th><td>9살에 프랑스 테니스 매거진 표지에 실림</td><td>ATP 공식 선수 소개</td></tr><tr><th scope=\"row\">2002년</th><td>몬테카를로 마스터스에서 15세에 ATP 투어 첫 승. ATP는 이를 투어 최연소 경기 승리 기록으로 소개</td><td>ATP 2025년 5월·12월 기사</td></tr><tr><th scope=\"row\">2002년</th><td>롤랑가로스에 와일드카드로 출전해 메이저 본선 데뷔</td><td>롤랑가로스 2025년 5월 24일 기사</td></tr><tr><th scope=\"row\">2003년 9월 29일</th><td>처음으로 ATP 순위 100위 안에 진입</td><td>ATP 2025년 12월 결산 기사</td></tr><tr><th scope=\"row\">2004년</th><td>롤랑가로스 혼합복식 우승(타티아나 골로빈과)</td><td>롤랑가로스 2025년 5월 24일 기사</td></tr><tr><th scope=\"row\">2005년 4월 18일~2024년 1월 14일</th><td>약 19년 연속으로 100위 안 유지</td><td>ATP 2025년 12월 결산 기사</td></tr><tr><th scope=\"row\">2007년</th><td>윔블던 4강. 8강에서 앤디 로딕을 5세트 끝에 이겼고, 4강에서 로저 페더러에게 5-7, 3-6, 4-6으로 짐. 7월 9일 단식 최고 7위</td><td>ATP 선수 소개, 윔블던 2007 대진표·페더러 출전 기록, 2017 ATP 미디어 가이드</td></tr><tr><th scope=\"row\">2012년 8월 4일</th><td>런던 올림픽 남자 복식 동메달. 동메달 결정전에서 다비드 페레르·펠리시아노 로페스에게 7-6(4), 6-2 승</td><td>ITF 기사</td></tr><tr><th scope=\"row\">2013년</th><td>US오픈 4강(8강에서 다비드 페레르 승)</td><td>ATP 공식 선수 소개</td></tr><tr><th scope=\"row\">2015년</th><td>윔블던 4강(8강에서 스탄 바브린카 승)</td><td>ATP 공식 선수 소개</td></tr><tr><th scope=\"row\">2016년</th><td>롤랑가로스 8강</td><td>롤랑가로스 2025년 5월 24일 기사</td></tr><tr><th scope=\"row\">2023년</th><td>오클랜드 우승, 커리어 마지막 투어 타이틀</td><td>ATP 은퇴 헌정 기사</td></tr><tr><th scope=\"row\">2025년 5월 29일</th><td>22번째 롤랑가로스 본선 2회전에서 시너에게 지고 은퇴</td><td>롤랑가로스 공식 기사(프랑스어), ATP 기사</td></tr></tbody></table></div><p>근거 자료: <a href=\"https://www.atptour.com/en/players/dewiki/G628/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 선수 소개</a>, <a href=\"https://www.atptour.com/-/media/files/media-guide/2017/2017-atp-media-guide-player-bios-e-to-k.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2017 ATP 미디어 가이드(PDF)</a>, <a href=\"https://assets.wimbledon.com/archive/draws/pdfs/draws/2007_MS_A4.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">윔블던 2007 남자 단식 대진표(PDF)</a>, <a href=\"https://assets.wimbledon.com/archive/draws/pdfs/players/46b4b837-fdf7-4dbc-8f13-ec874d127e3b_MS.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">윔블던 공식 기록: 페더러 출전 기록(PDF)</a>, <a href=\"https://www.world.tennis/en/news-and-media/articles/benneteau-and-gasquet-win-doubles-bronze-at-london-2012\" target=\"_blank\" rel=\"noopener noreferrer\">ITF 런던 올림픽 기사</a>, <a href=\"https://www.rolandgarros.com/en-us/article/rg2025-gasquet-grateful-for-fitting-home-finale\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 2025년 5월 24일 기사</a>, <a href=\"https://www.atptour.com/en/news/best-of-2025-retirements-part-2\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2025년 은퇴 선수 결산 기사</a>, <a href=\"https://www.atptour.com/en/news/richard-gasquet-retirement-tribute-2025\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 은퇴 헌정 기사</a>, <a href=\"https://www.rolandgarros.com/fr-fr/article/deuxieme-tour-2025-jannik-sinner-victoire-richard-gasquet-retraite-carriere\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 은퇴 경기 기사(프랑스어)</a>. 표는 대표 기록을 고른 것이며 전체 경력 목록이 아닙니다.</p><h3>빅3 시대 한가운데의 커리어</h3><p>ATP 은퇴 헌정 기사에 따르면 가스케는 노바크 조코비치와 로저 페더러를 이긴 적이 있지만, <a href=\"/players/rafael-nadal\">라파엘 나달</a>과는 ATP 공식 상대 전적 18번을 모두 졌습니다. 메이저 4강에 세 번 올랐지만 결승 무대는 밟지 못했습니다.</p>","signatureMatch":{"title":"2025 롤랑가로스 2회전 vs 야닉 시너(은퇴 경기)","date":"2025년 5월 29일","description":"가스케의 마지막 경기입니다. 롤랑가로스 공식 기사에 따르면 당시 세계 1위 시너에게 3-6, 0-6, 4-6으로 졌고 경기 시간은 1시간 57분이었습니다. 이 대회는 그의 22번째 롤랑가로스 본선이었고, ATP 은퇴 헌정 기사는 이 출전이 오픈 시대 롤랑가로스 본선 최다 출전 신기록이라고 적었습니다. 가스케는 경기 뒤 ATP 인터뷰에서 필리프 샤트리에 코트에서 세계 1위와 마지막 경기를 한 것을 두고 '나에게 완벽한 마무리'라고 말했습니다.","sourceUrl":"https://www.rolandgarros.com/fr-fr/article/deuxieme-tour-2025-jannik-sinner-victoire-richard-gasquet-retraite-carriere"},"fanAppeal":"<p>가스케의 이야기는 어린 시절부터 공식 기록에 남아 있습니다. ATP 공식 선수 소개와 2017 ATP 미디어 가이드에 따르면 그는 4살 때 테니스 클럽을 운영하던 아버지에게 테니스를 배웠고, 9살이던 1996년 2월 프랑스 테니스 매거진 표지에 실렸습니다. 같은 자료는 그가 2008년 리샤르 가스케 재단을 세웠고, 2022년 책 『À revers et contre tout』를 냈다고 적고 있습니다.</p><p>프랑스 팬에게는 롤랑가로스와의 인연이 큽니다. 2002년 와일드카드로 메이저 본선에 데뷔한 곳도, 2025년 마지막 경기를 치른 곳도 롤랑가로스였습니다. 은퇴 경기 뒤 그는 '이 코트, 세상에서 가장 아름다운 코트에서 멈추는 것보다 더 좋은 꿈은 꿀 수 없다'고 말했습니다(<a href=\"https://www.rolandgarros.com/fr-fr/article/deuxieme-tour-2025-jannik-sinner-victoire-richard-gasquet-retraite-carriere\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 기사, 프랑스어</a>).</p><h3>원핸드 백핸드 관전 기록표 예시</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"가스케 백핸드 관전 기록표\" tabindex=\"0\"><table><caption>백핸드 선택 기록표(빈 칸은 직접 채우기)</caption><thead><tr><th scope=\"col\">항목</th><th scope=\"col\">기록 방법</th><th scope=\"col\">예시 메모</th></tr></thead><tbody><tr><th scope=\"row\">다운더라인</th><td>백핸드로 라인을 따라 친 횟수와 득실</td><td>“4회 중 2득점”</td></tr><tr><th scope=\"row\">크로스</th><td>대각선으로 친 횟수와 그 뒤 랠리 결과</td><td>“길게 버팀”</td></tr><tr><th scope=\"row\">슬라이스</th><td>슬라이스로 바꾼 점수 상황</td><td>“30-40, 밀린 공”</td></tr><tr><th scope=\"row\">체인지오버</th><td>그립을 손보는 모습이 보였는지</td><td>“매번 확인됨”</td></tr></tbody></table></div><p>예시 메모는 기록 형식을 보여 주기 위한 것이며 실제 경기 분석 결과가 아닙니다. 동호회에서 원핸드 백핸드를 쓰는 분이라면 자기 경기 영상 한 세트 분량으로 같은 표를 채워 보세요. <a href=\"/utility/match-video-review-template\">경기 영상 리뷰 템플릿</a>을 함께 쓰면 항목을 정리하기 쉽습니다. 이는 관찰 방법의 제안이며 가스케의 기술을 분석한 결과가 아닙니다.</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 16일. 가스케는 은퇴한 선수입니다.</strong></p><p>가스케는 2025년 5월 29일 롤랑가로스를 끝으로 투어 생활을 마쳤습니다. 경기 직후 ATP 인터뷰에서 그는 '그만두기로 한 결정에 매우 담담하고, 오늘 이 코트에서 멈추게 되어 정말 기쁘다'고 말했습니다(<a href=\"https://www.atptour.com/en/news/gasquet-reaction-roland-garros-2025\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>). ATP는 2025년 12월 8일 시즌 결산 기사에서도 그가 그해 롤랑가로스에서 은퇴했다고 다시 정리했습니다(<a href=\"https://www.atptour.com/en/news/best-of-2025-retirements-part-2\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 결산 기사</a>).</p><p>은퇴 뒤의 지도자·해설 활동 같은 새 역할은 이 페이지가 공식 자료로 확인하지 못해 적지 않았습니다. 은퇴 선수이므로 순위 정보도 싣지 않습니다.</p>","faq":[{"question":"리샤르 가스케는 은퇴했나요?","answer":"네. 2025년 5월 29일 롤랑가로스 2회전에서 야닉 시너에게 3-6, 0-6, 4-6으로 진 경기가 마지막이었습니다. 롤랑가로스 공식 기사와 ATP 기사 모두 이 경기로 그의 커리어가 끝났다고 전했습니다."},{"question":"가스케의 최고 순위와 우승 횟수는?","answer":"2017 ATP 미디어 가이드 기준 커리어 최고 단식 순위는 7위(2007년 7월 9일)입니다. ATP는 투어 단식 우승을 16회로 집계하며, 마지막 우승은 2023년 오클랜드입니다."},{"question":"그랜드슬램 최고 성적은 무엇인가요?","answer":"단식 4강 세 번입니다(2007·2015 윔블던, 2013 US오픈). 2007년 윔블던 4강에서는 로저 페더러에게 5-7, 3-6, 4-6으로 졌습니다. 2004년 롤랑가로스 혼합복식에서는 타티아나 골로빈과 우승했습니다."},{"question":"올림픽 메달이 있나요?","answer":"2012 런던 올림픽 남자 복식 동메달이 있습니다. ITF 기사에 따르면 쥘리앵 브네토와 함께 2012년 8월 4일 동메달 결정전에서 스페인의 다비드 페레르·펠리시아노 로페스를 7-6(4), 6-2로 이겼습니다."},{"question":"가스케의 키와 주손은?","answer":"2017 ATP 미디어 가이드에는 키 1.85m, 오른손잡이, 원핸드 백핸드로 적혀 있습니다."}]},
  },
  "fabio-fognini": {
    careerStatus: "은퇴 (2025년 7월 발표)",
    name: "파비오 포니니",
    nameEn: "Fabio Fognini",
    country: "Italy",
    countryFlag: "🇮🇹",
    gender: "male",
    plays: "Right-handed",
    backhand: "Two-handed",
    longBio:
      "이탈리아의 전 ATP 선수입니다. 1987년 5월 24일 산레모에서 태어났고 오른손잡이에 투핸드 백핸드를 썼습니다. 단식 최고 9위, ATP 투어 단식 9회 우승을 기록했고 가장 큰 우승은 2019년 몬테카를로 마스터스입니다. 2025년 6월 30일 윔블던 1회전에서 카를로스 알카라스에게 5세트 끝에 진 뒤 7월 9일 은퇴를 발표했습니다.",
    detailedProfile: {"oneLineSummary":"2019 몬테카를로 마스터스 우승, 단식 최고 9위. 2025년 윔블던 뒤 은퇴를 발표한 이탈리아 선수.","whyNotable":"<p>파비오 포니니(Fabio Fognini)는 이탈리아 국적의 전 ATP 선수입니다. <a href=\"https://www.atptour.com/-/media/files/media-guide/2017/2017-atp-media-guide-player-bios-e-to-k.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2017년 ATP 미디어 가이드 선수 정보</a>에 따르면 1987년 5월 24일 산레모에서 태어났고, 키는 1.78m, 오른손잡이에 투핸드 백핸드를 씁니다.</p><p><a href=\"https://www.atptour.com/en/news/fognini-retirement-announcement-2025\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 은퇴 발표 기사</a>(2025년 7월 9일)는 그가 단식 최고 9위에 올랐고 투어 단식 타이틀 9개를 땄으며, 그 가운데 유일한 마스터스 1000 우승이 2019년 몬테카를로라고 정리했습니다. 은퇴한 선수이므로 이 페이지는 현재 순위를 적지 않습니다.</p><ul><li>2019 몬테카를로 마스터스 우승: 4강에서 <a href=\"/players/rafael-nadal\">라파엘 나달</a>을 이기고 결승에서 두샨 라요비치를 6-3, 6-4로 꺾음(<a href=\"https://montecarlotennismasters.com/en/looking-back-at-the-past-champions/\" target=\"_blank\" rel=\"noopener noreferrer\">대회 공식 기사</a>, <a href=\"https://montecarlotennismasters.com/en/lajovic-reflects-on-dream-week/\" target=\"_blank\" rel=\"noopener noreferrer\">라요비치 인터뷰 기사</a>)</li><li>2015 호주오픈 남자 복식 우승: 시모네 볼렐리와 함께 결승에서 피에르위그 에르베르·니콜라 마위를 6-4, 6-4로 이김(<a href=\"https://ausopen.com/history/honour-roll/mens-doubles\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 역대 우승자 목록</a>)</li><li>2015 US오픈에서 나달을 상대로 5세트 역전승(ATP 은퇴 발표 기사)</li><li>2017 로마에서 당시 세계 1위 <a href=\"/players/andy-murray\">앤디 머리</a>에게 승리(<a href=\"https://www.atptour.com/en/news/best-of-2025-retirements-part-2\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2025년 은퇴 선수 결산 기사</a>)</li><li>톱10 선수 상대 통산 17승, ATP 승패 지수 기준 426승 396패(ATP 은퇴 발표 기사)</li></ul><p>최고 9위에 오른 정확한 날짜는 이 페이지가 확인한 공식 자료에 나오지 않아 적지 않았습니다. 외부 출처 링크는 새 창에서 열립니다.</p>","playStyle":"<p><a href=\"https://www.atptour.com/en/news/fognini-retirement-tribute-2025\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 은퇴 헌정 기사</a>(2025년 7월 11일, 로버트 데이비스)는 포니니의 테니스를 '마술사 같은 섬세한 손감각과 번개처럼 빠른 한 방의 결합'으로 묘사했습니다. 같은 기사는 그가 타고난 순발력과 폭발적인 첫 발을 가졌다고 쓰고, 포니니의 포핸드를 가까이 보면 무릎을 거의 굽히지 않고 백스윙이 짧으며 어깨와 골반 회전이 거의 없다고 관찰했습니다.</p><p>코트 표면으로 보면 클레이가 그의 무대였습니다. <a href=\"https://montecarlotennismasters.com/en/looking-back-at-the-past-champions/\" target=\"_blank\" rel=\"noopener noreferrer\">몬테카를로 마스터스 공식 기사</a>에 따르면 투어 단식 타이틀 9개 가운데 8개가 클레이 코트에서 나왔습니다.</p><p>감정의 기복도 그의 이야기에서 빠지지 않습니다. 같은 ATP 헌정 기사는 그가 '상대보다 자기 내면과 더 오래 싸우는 것처럼 보였다'고 적었습니다. 이 페이지는 이를 기사 필자의 관찰로 옮길 뿐, 능력치 점수나 심리 평가를 매기지 않습니다.</p><h3>경기 영상을 볼 때 확인할 질문(편집부 정리)</h3><ul><li>준비 동작이 짧은 포핸드는 어떤 높이와 속도의 공에서 나오는가?</li><li>연속으로 실점한 뒤 다음 게임 첫 포인트의 선택이 달라지는가?</li><li>클레이 경기와 다른 코트 경기에서 랠리 길이가 달라 보이는가?</li></ul>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"포니니 연도별 주요 기록\" tabindex=\"0\"><table><caption>포니니 연도별 주요 기록(2026년 12월 16일 확인)</caption><thead><tr><th scope=\"col\">시기</th><th scope=\"col\">기록</th><th scope=\"col\">근거</th></tr></thead><tbody><tr><th scope=\"row\">2006년</th><td>부에노스아이레스에서 ATP 투어 데뷔</td><td>ATP 2025년 은퇴 선수 결산 기사</td></tr><tr><th scope=\"row\">2015년</th><td>호주오픈 남자 복식 우승(시모네 볼렐리와, 결승 6-4, 6-4)</td><td>호주오픈 공식 역대 우승자 목록</td></tr><tr><th scope=\"row\">2015년</th><td>US오픈에서 나달에게 5세트 역전승</td><td>ATP 은퇴 발표 기사</td></tr><tr><th scope=\"row\">2017년</th><td>로마에서 당시 세계 1위 앤디 머리에게 승리</td><td>ATP 2025년 은퇴 선수 결산 기사</td></tr><tr><th scope=\"row\">2019년</th><td>몬테카를로 마스터스 우승. 4강에서 나달을 두 세트로 이기고 결승에서 라요비치에게 6-3, 6-4 승. 라요비치 인터뷰 기사는 이 우승으로 그가 당시 커리어 최고 12위로 오른다고 전함</td><td>몬테카를로 마스터스 공식 기사 2건</td></tr><tr><th scope=\"row\">2025년 5월</th><td>로마 대회 전 '앞으로 12개월 안에 은퇴할 계획'이라고 밝힘</td><td>ATP 은퇴 발표 기사</td></tr><tr><th scope=\"row\">2025년 6월 30일</th><td>윔블던 1회전에서 알카라스에게 5-7, 7-6(5), 5-7, 6-2, 1-6 패(4시간 37분)</td><td>ATP 경기 기사</td></tr><tr><th scope=\"row\">2025년 7월 9일</th><td>윔블던 대회 기간에 은퇴 발표</td><td>ATP 은퇴 발표 기사</td></tr><tr><th scope=\"row\">2026년 2월</th><td>테네리페 챌린저에 특별 출연해 시범 경기를 치름</td><td>ATP 2026년 2월 17일 기사</td></tr></tbody></table></div><p>근거 자료: <a href=\"https://www.atptour.com/en/news/best-of-2025-retirements-part-2\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2025년 은퇴 선수 결산 기사</a>, <a href=\"https://ausopen.com/history/honour-roll/mens-doubles\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 남자 복식 역대 우승자</a>, <a href=\"https://www.atptour.com/en/news/fognini-retirement-announcement-2025\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 은퇴 발표 기사</a>, <a href=\"https://montecarlotennismasters.com/en/looking-back-at-the-past-champions/\" target=\"_blank\" rel=\"noopener noreferrer\">몬테카를로 마스터스 역대 우승자 기사</a>, <a href=\"https://montecarlotennismasters.com/en/lajovic-reflects-on-dream-week/\" target=\"_blank\" rel=\"noopener noreferrer\">몬테카를로 라요비치 인터뷰</a>, <a href=\"https://www.atptour.com/en/news/alcaraz-fognini-wimbledon-2025-monday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 윔블던 2025 경기 기사</a>, <a href=\"https://www.atptour.com/en/news/fognini-tenerife-challenger-2026-feature\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2026년 2월 기사</a>. 표는 대표 기록을 고른 것이며 전체 경력 목록이 아닙니다. 커리어 최고 9위에 오른 날짜는 확인한 공식 자료에 없어 표에 넣지 않았습니다.</p>","signatureMatch":{"title":"2025 윔블던 1회전 vs 카를로스 알카라스","date":"2025년 6월 30일","description":"38세의 포니니가 센터 코트에서 알카라스를 5세트까지 몰아붙인 경기입니다. ATP 기사에 따르면 점수는 알카라스 기준 7-5, 6-7(5), 7-5, 2-6, 6-1이었고 경기 시간은 4시간 37분이었습니다. 포니니는 이 경기 전 투어 레벨 10연패 중이었습니다. 경기 뒤 그는 '라커룸에서 울었다', '여기서 끝낸다면 이보다 좋은 방법은 없다'고 말했고, 9일 뒤인 7월 9일 은퇴를 발표했습니다.","sourceUrl":"https://www.atptour.com/en/news/alcaraz-fognini-wimbledon-2025-monday"},"fanAppeal":"<p>포니니는 호불호가 분명하게 갈리는 선수였습니다. ATP 은퇴 헌정 기사는 그를 '죄인인가 성인인가, 반항아인가 배신자인가(Sinner or saint, rebel or renegade)'라는 문장으로 소개했습니다. 어린 시절부터 그를 지켜본 지도자 클라우디오 피스톨레시는 같은 기사에서 '잘 모르면 목이라도 조르고 싶어지겠지만, 실은 아주 친절하고 너그러운 사람'이라고 말했습니다(<a href=\"https://www.atptour.com/en/news/fognini-retirement-tribute-2025\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>).</p><p>본인은 2025년 결산 기사에서 '나에게 그랜드슬램 단식 우승은 불가능했다'고 돌아봤습니다(<a href=\"https://www.atptour.com/en/news/best-of-2025-retirements-part-2\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 결산 기사</a>). 그래도 몬테카를로 우승과 호주오픈 복식 우승, 나달·머리를 상대로 한 승리로 기억되는 선수입니다.</p><h3>실점 뒤 선택 관전 기록표 예시</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"포니니 관전 기록표\" tabindex=\"0\"><table><caption>실점 뒤 다음 포인트 기록표(빈 칸은 직접 채우기)</caption><thead><tr><th scope=\"col\">항목</th><th scope=\"col\">기록 방법</th><th scope=\"col\">예시 메모</th></tr></thead><tbody><tr><th scope=\"row\">연속 실점</th><td>두 포인트 이상 연속으로 잃은 순간의 점수</td><td>“15-40”</td></tr><tr><th scope=\"row\">다음 선택</th><td>바로 다음 포인트에서 고른 샷과 방향</td><td>“포핸드 크로스”</td></tr><tr><th scope=\"row\">결과</th><td>그 포인트의 득실과 끝난 방식</td><td>“범실로 실점”</td></tr><tr><th scope=\"row\">표정·동작</th><td>라켓이나 몸짓에서 보인 반응</td><td>“라켓을 내려다봄”</td></tr></tbody></table></div><p>예시 메모는 형식을 보여 주기 위한 것이며 실제 경기 분석 결과가 아닙니다. 동호회 경기에서도 같은 표로 자기 실점 뒤 선택을 기록해 볼 수 있습니다. <a href=\"/utility/unforced-error-audit\">범실 분석 가이드</a>의 분류(기술 범실·선택 범실·압박 범실)를 함께 쓰면 정리하기 쉽습니다. 이는 관찰 방법의 제안이며 포니니의 기술이나 심리를 분석한 결과가 아닙니다.</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 16일. 포니니는 은퇴한 선수입니다.</strong></p><p>포니니는 2025년 7월 9일 윔블던 대회 기간에 은퇴를 발표했습니다. 같은 해 5월 로마 대회를 앞두고는 '앞으로 12개월 안에 은퇴할 계획'이라고 했지만, 알카라스와의 5세트 경기 뒤 더 일찍 멈추기로 했습니다(<a href=\"https://www.atptour.com/en/news/fognini-retirement-announcement-2025\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 은퇴 발표 기사</a>).</p><p>2026년 2월 17일 ATP 기사에 따르면 그는 2026년 2월 테네리페 챌린저 대회에 특별 출연해 시범 경기를 치렀고, '댄싱 위드 더 스타즈'(Dancing With The Stars)에 출연했다고 말했습니다(<a href=\"https://www.atptour.com/en/news/fognini-tenerife-challenger-2026-feature\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>). 은퇴 선수이므로 이 페이지는 순위 정보를 싣지 않습니다.</p>","faq":[{"question":"파비오 포니니는 은퇴했나요?","answer":"네. 2025년 6월 30일 윔블던 1회전에서 카를로스 알카라스에게 5세트 끝에 진 뒤, 7월 9일 윔블던 대회 기간에 은퇴를 발표했습니다(ATP 기사)."},{"question":"포니니의 대표 우승 대회는?","answer":"2019년 몬테카를로 마스터스입니다. 대회 공식 기사에 따르면 4강에서 라파엘 나달을 이기고 결승에서 두샨 라요비치를 6-3, 6-4로 꺾었습니다. 그의 유일한 마스터스 1000 우승입니다."},{"question":"그랜드슬램에서 우승한 적이 있나요?","answer":"단식 우승은 없습니다. 2015년 호주오픈 남자 복식에서 시모네 볼렐리와 함께 우승했습니다. 본인도 2025년 ATP 결산 기사에서 자신에게 그랜드슬램 단식 우승은 불가능했다고 말했습니다."},{"question":"포니니의 최고 순위는?","answer":"ATP 기사 기준 단식 최고 9위입니다. 그 순위에 오른 정확한 날짜는 이 페이지가 확인한 공식 자료에 나오지 않아 적지 않았습니다."},{"question":"포니니의 키와 주손은?","answer":"2017 ATP 미디어 가이드에는 키 1.78m, 오른손잡이, 투핸드 백핸드로 적혀 있습니다."}]},
  },
  "diego-schwartzman": {
    careerStatus: "은퇴 (2025 아르헨티나 오픈)",
    name: "디에고 슈바르츠만",
    nameEn: "Diego Schwartzman",
    country: "Argentina",
    countryFlag: "🇦🇷",
    gender: "male",
    plays: "Right-handed",
    backhand: "Two-handed",
    longBio:
      "아르헨티나의 전 ATP 선수입니다. 1992년 8월 16일 부에노스아이레스에서 태어났고, 키 1.70m에 오른손잡이·투핸드 백핸드였습니다. 단식 최고 8위, ATP 투어 단식 4회 우승, 2020 롤랑가로스 4강을 기록했습니다. 2025년 2월 13일 고향 부에노스아이레스의 아르헨티나 오픈에서 페드로 마르티네스에게 2-6, 2-6으로 진 경기를 끝으로 은퇴했습니다.",
    detailedProfile: {"oneLineSummary":"키 170cm로 단식 최고 8위, 2020 롤랑가로스 4강에 오른 아르헨티나 선수. 2025년 2월 고향에서 은퇴.","whyNotable":"<p>디에고 슈바르츠만(Diego Schwartzman)은 아르헨티나 국적의 전 ATP 선수입니다. 국내에서는 '슈와르츠만'으로도 표기하며 같은 선수입니다. <a href=\"https://www.atptour.com/~/media/files/media-guide/2015/2015_player_bios_r_to_z_birthdays.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2015년 ATP 미디어 가이드 선수 정보</a>에 따르면 1992년 8월 16일 부에노스아이레스에서 태어났고, 키는 1.70m, 오른손잡이에 투핸드 백핸드를 씁니다. 같은 자료는 2010년에 프로로 전향했다고 적고 있습니다.</p><p>그는 2025년 2월 13일 고향에서 열린 ATP 250 아르헨티나 오픈 16강에서 페드로 마르티네스에게 2-6, 2-6으로 진 경기를 마지막으로 은퇴했습니다(<a href=\"https://www.atptour.com/es/news/buenos-aires-2025-tributo-schwartzman-retiro\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 스페인어 기사</a>). 은퇴한 선수이므로 이 페이지는 현재 순위를 적지 않습니다.</p><ul><li>ATP 투어 단식 4회 우승: 2016 이스탄불, 2018 리우데자네이루, 2019 로스카보스, 2021 부에노스아이레스(ATP 스페인어 기사)</li><li>단식 최고 8위, 아르헨티나 선수 가운데 톱10에 든 12명 중 한 명(<a href=\"https://www.atptour.com/en/news/diego-schwartzman-retirement-my-point\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 은퇴 에세이</a>)</li><li>2020 롤랑가로스 4강: 8강에서 <a href=\"/players/dominic-thiem\">도미니크 티엠</a>을 5시간 8분 만에 이김(<a href=\"https://www.rolandgarros.com/en-us/article/schwartzman-beats-thiem-roland-garros-2020-quarter-final\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 기사</a>)</li><li>2020년 로마 마스터스 결승: 나달을 이기고 첫 마스터스 1000 결승에 올라 노바크 조코비치에게 짐(<a href=\"https://www.rolandgarros.com/en-us/article/schwartzman-draws-only-positives-in-defeat-rg2020\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 기사</a>)</li><li>2020 ATP 파이널스(런던) 출전(ATP 스페인어 기사)</li><li>2014 롤랑가로스부터 메이저 본선 36회 연속 출전, 마스터스 1000 본선 52회 연속 출전(<a href=\"https://www.atptour.com/en/news/best-of-2025-retirements-part-1\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2025년 은퇴 선수 결산 기사</a>)</li></ul><p>최고 8위에 오른 정확한 날짜는 이 페이지가 확인한 공식 자료에 나오지 않아 적지 않았습니다. 외부 출처 링크는 새 창에서 열립니다.</p>","playStyle":"<p>슈바르츠만의 테니스를 설명하는 가장 좋은 자료는 본인이 쓴 글입니다. 은퇴 날 ATP 홈페이지에 실린 1인칭 에세이(<a href=\"https://www.atptour.com/en/news/diego-schwartzman-retirement-my-point\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>)에서 그는 '사람들이 많이 이야기한 것은 내 키, 170센티미터였다'고 시작합니다. 이어 '키가 테니스에서 매우 중요한 요소인 것은 분명하다'고 인정하면서도, '상대가 내 힘이 부족하다고 느끼지 않도록 코트 밖에서 정말 열심히 해야 했다'고 썼습니다.</p><p>그는 경기를 이기는 방법의 50% 이상이 코트 밖에서 하는 일에서 나온다고 말하고, '때로는 상대를 어떻게 무너뜨릴지 생각하며 코트에 들어갔다'고 돌아봤습니다. 그리고 '나는 몸이 작지만, 이 작은 몸이 우리 역사에서 가장 큰 선수들에게 힘든 순간을 안겼다'고 정리했습니다.</p><p>긴 경기에 대한 태도도 본인의 말로 확인됩니다. 2020 롤랑가로스 4강 뒤 그는 '나는 5세트 경기를 좋아한다'고 말했습니다(<a href=\"https://www.rolandgarros.com/en-us/article/schwartzman-draws-only-positives-in-defeat-rg2020\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 기사</a>). 이 페이지는 리턴 성공률이나 이동 속도 같은 수치, 능력치 점수를 싣지 않습니다. 확인한 공식 자료에 그런 수치가 없기 때문입니다.</p>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"슈바르츠만 연도별 주요 기록\" tabindex=\"0\"><table><caption>슈바르츠만 연도별 주요 기록(2026년 12월 16일 확인)</caption><thead><tr><th scope=\"col\">시기</th><th scope=\"col\">기록</th><th scope=\"col\">근거</th></tr></thead><tbody><tr><th scope=\"row\">1992년 8월 16일</th><td>부에노스아이레스 출생</td><td>2015 ATP 미디어 가이드</td></tr><tr><th scope=\"row\">13살 무렵</th><td>의사에게 '1.70m보다 크지 않을 것'이라는 말을 들음</td><td>ATP 스페인어 기사</td></tr><tr><th scope=\"row\">2010년</th><td>프로 전향</td><td>2015 ATP 미디어 가이드</td></tr><tr><th scope=\"row\">2014년 롤랑가로스~</th><td>메이저 본선 36회 연속 출전 시작</td><td>ATP 2025년 은퇴 선수 결산 기사</td></tr><tr><th scope=\"row\">2016년</th><td>이스탄불에서 첫 ATP 투어 우승</td><td>ATP 스페인어 기사</td></tr><tr><th scope=\"row\">2018년·2019년</th><td>리우데자네이루, 로스카보스 우승</td><td>ATP 스페인어 기사</td></tr><tr><th scope=\"row\">2020년 9월</th><td>로마 마스터스에서 나달을 이기고 첫 마스터스 1000 결승, 조코비치에게 패</td><td>롤랑가로스 2020년 10월 9일 기사</td></tr><tr><th scope=\"row\">2020년 10월</th><td>롤랑가로스 8강에서 티엠에게 7-6(1), 5-7, 6-7(6), 7-6(5), 6-2 승, 첫 메이저 4강. 4강에서 나달에게 3-6, 3-6, 6-7(0) 패</td><td>롤랑가로스 공식 기사 2건</td></tr><tr><th scope=\"row\">2020년</th><td>런던 ATP 파이널스 출전</td><td>ATP 스페인어 기사</td></tr><tr><th scope=\"row\">2021년 3월</th><td>부에노스아이레스에서 네 번째이자 마지막 투어 우승</td><td>ATP 은퇴 에세이</td></tr><tr><th scope=\"row\">2025년 2월 13일</th><td>아르헨티나 오픈 16강에서 페드로 마르티네스에게 2-6, 2-6 패, 은퇴</td><td>ATP 기사(영어·스페인어)</td></tr></tbody></table></div><p>근거 자료: <a href=\"https://www.atptour.com/~/media/files/media-guide/2015/2015_player_bios_r_to_z_birthdays.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2015 ATP 미디어 가이드(PDF)</a>, <a href=\"https://www.atptour.com/es/news/buenos-aires-2025-tributo-schwartzman-retiro\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 스페인어 은퇴 기사</a>, <a href=\"https://www.atptour.com/en/news/best-of-2025-retirements-part-1\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2025년 은퇴 선수 결산 기사</a>, <a href=\"https://www.rolandgarros.com/en-us/article/schwartzman-beats-thiem-roland-garros-2020-quarter-final\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 2020 8강 기사</a>, <a href=\"https://www.rolandgarros.com/en-us/article/schwartzman-draws-only-positives-in-defeat-rg2020\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 2020 4강 기사</a>, <a href=\"https://www.atptour.com/en/news/diego-schwartzman-retirement-my-point\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 은퇴 에세이</a>, <a href=\"https://www.atptour.com/en/news/fonseca-coria-buenos-aires-2025-thursday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 은퇴 경기 기사</a>. 표는 대표 기록을 고른 것이며 전체 경력 목록이 아닙니다.</p><h3>2020년 가을: 커리어의 정점</h3><p>롤랑가로스 공식 기사에 따르면 2020년 롤랑가로스 4강은 그의 첫 메이저 4강이었고, 8강 티엠전 승리는 메이저 대회에서 거둔 첫 톱5 상대 승리였습니다(여덟 번째 도전). 같은 기사는 이 4강 전까지 두 선수의 상대 전적을 나달 기준 9승 1패로 적었습니다. 이 4강 결과를 더하면 10승 1패입니다. 슈바르츠만의 1승은 한 달 전 로마에서 나왔습니다. 그는 같은 해 런던 ATP 파이널스에도 출전했습니다.</p>","signatureMatch":{"title":"2020 롤랑가로스 8강 vs 도미니크 티엠","date":"2020년 10월 6일(롤랑가로스 공식 기사 날짜)","description":"슈바르츠만이 5시간 8분 동안 7-6(1), 5-7, 6-7(6), 7-6(5), 6-2로 이긴 8강입니다. 롤랑가로스 공식 기사에 따르면 12번 시드였던 그는 이 승리로 처음 그랜드슬램 4강에 올랐고, 메이저 대회에서 여덟 번 도전한 끝에 처음 톱5 선수를 이겼습니다. 4강에서는 라파엘 나달에게 3-6, 3-6, 6-7(0)로 졌습니다. 영상을 볼 때는 4세트와 5세트 사이에 랠리 길이나 리턴 위치가 달라지는지 직접 세어 보세요. 이 횟수는 이 페이지가 계산한 값이 아니라 독자가 기록할 항목입니다.","sourceUrl":"https://www.rolandgarros.com/en-us/article/schwartzman-beats-thiem-roland-garros-2020-quarter-final"},"fanAppeal":"<p>아르헨티나 팬에게 슈바르츠만은 고향에서 시작하고 고향에서 끝낸 선수입니다. 네 번째이자 마지막 투어 우승을 2021년 3월 부에노스아이레스에서 거뒀고, 2025년 2월 같은 도시에서 은퇴했습니다. 마지막 대회 1회전에서는 7번 시드 <a href=\"/players/nicolas-jarry\">니콜라스 하리</a>를 3세트 끝에 이겼고, 16강에서는 매치 포인트를 한 번 막아 관중의 노래를 끌어냈습니다. 경기 뒤 그는 센터 코트에서 인사를 했고 전광판으로 헌정 영상이 나왔습니다(<a href=\"https://www.atptour.com/en/news/fonseca-coria-buenos-aires-2025-thursday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>).</p><p>에세이에서 그는 '그랜드슬램 2주 차에 라파나 놀레에게 일곱 번 졌다'고 썼습니다(<a href=\"https://www.atptour.com/en/news/diego-schwartzman-retirement-my-point\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>). 메이저 깊은 무대에서 늘 같은 벽을 만났다는 뜻입니다.</p><h3>작은 체구 선수 관전 포인트(편집부 정리)</h3><ul><li>리턴할 때 서는 위치가 경기 초반과 후반에 달라지는가?</li><li>상대가 높은 공을 보낼 때 뒤로 물러나서 치는가, 앞에서 끊어 치는가?</li><li>긴 랠리에서 먼저 방향을 바꾸는 쪽은 누구인가?</li></ul><div class=\"table-wrapper\" role=\"region\" aria-label=\"슈바르츠만 관전 기록표\" tabindex=\"0\"><table><caption>리턴·랠리 관전 기록표(빈 칸은 직접 채우기)</caption><thead><tr><th scope=\"col\">항목</th><th scope=\"col\">기록 방법</th><th scope=\"col\">예시 메모</th></tr></thead><tbody><tr><th scope=\"row\">리턴 위치</th><td>베이스라인 기준 앞·같은 선·뒤 가운데 어디였는지</td><td>“한 걸음 뒤”</td></tr><tr><th scope=\"row\">높은 공 대응</th><td>물러나서 쳤는지, 앞에서 끊었는지</td><td>“앞에서 끊음”</td></tr><tr><th scope=\"row\">랠리 길이</th><td>포인트마다 오간 타구 수</td><td>“11구”</td></tr><tr><th scope=\"row\">방향 전환</th><td>먼저 다운더라인으로 바꾼 쪽</td><td>“상대가 먼저”</td></tr></tbody></table></div><p>예시 메모는 기록 형식을 보여 주기 위한 것이며 실제 경기 분석 결과가 아닙니다. 자기 리턴 위치를 정리해 보고 싶다면 <a href=\"/utility/return-position-calculator\">테니스 리턴 위치 계산기</a>를 함께 활용해 보세요. 이는 관찰 방법의 제안이며 슈바르츠만의 기술을 분석한 결과가 아닙니다.</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 16일. 슈바르츠만은 은퇴한 선수입니다.</strong></p><p>슈바르츠만은 2025년 2월 13일 아르헨티나 오픈 16강에서 <a href=\"/players/pedro-martinez\">페드로 마르티네스</a>에게 2-6, 2-6으로 지며 커리어를 마쳤습니다(<a href=\"https://www.atptour.com/en/news/fonseca-coria-buenos-aires-2025-thursday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>). ATP는 2025년 12월 7일 시즌 결산 기사에서 그가 2월 부에노스아이레스 ATP 250 대회에서 은퇴했다고 다시 정리했습니다(<a href=\"https://www.atptour.com/en/news/best-of-2025-retirements-part-1\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 결산 기사</a>).</p><p>은퇴 뒤의 새 역할은 이 페이지가 공식 자료로 확인하지 못해 적지 않았습니다. 은퇴 선수이므로 순위 정보도 싣지 않습니다.</p>","faq":[{"question":"슈바르츠만은 언제 은퇴했나요?","answer":"2025년 2월 13일 고향 부에노스아이레스에서 열린 아르헨티나 오픈 16강에서 페드로 마르티네스에게 2-6, 2-6으로 진 경기가 마지막이었습니다(ATP 기사)."},{"question":"슈바르츠만의 키는 몇 cm인가요?","answer":"2015 ATP 미디어 가이드에는 1.70m로 적혀 있고, 본인도 은퇴 에세이에서 자신의 키를 170센티미터라고 썼습니다."},{"question":"가장 좋은 성적은 무엇인가요?","answer":"2020년 롤랑가로스 4강입니다. 같은 해 로마 마스터스 결승에 올랐고 ATP 파이널스에도 출전했습니다. 단식 최고 순위는 8위입니다."},{"question":"ATP 투어에서 몇 번 우승했나요?","answer":"네 번입니다. 2016 이스탄불, 2018 리우데자네이루, 2019 로스카보스, 2021 부에노스아이레스에서 우승했습니다(ATP 스페인어 기사)."},{"question":"슈와르츠만과 슈바르츠만은 같은 선수인가요?","answer":"네. 둘 다 아르헨티나의 디에고 슈바르츠만(Diego Schwartzman)을 가리킵니다. 이 페이지는 '슈바르츠만'으로 적고, '슈와르츠만'으로 검색해도 같은 프로필로 안내합니다."}]},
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
