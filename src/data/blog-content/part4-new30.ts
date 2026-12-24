type BlogContentEntry = {
  content: string;
  tags: string[];
  summary: string;
  highlight: string;
  faq?: { question: string; answer: string }[];
};

/**
 * 30개 신규 블로그 배치 추가 (2026-04-24).
 * 한국 동호회 특화 주제 중심. 각 글은 고유 콘텐츠로 scaled abuse 회피.
 */
export const BLOG_CONTENT_PART4_NEW30: Record<string, BlogContentEntry> = {
  "tennis-korean-ntrp-mapping-guide": {
    summary:
      "NTRP(미국 기준) 1.0~5.0을 한국 동호회 초·중·고 레벨로 매핑하는 실용 가이드입니다.",
    highlight: "한국 동호회 '초초·초중·중초' 구조를 NTRP 숫자로 정확히 환산.",
    tags: ["NTRP", "한국 동호회", "레벨", "실력 기준", "한국 테니스"],
    content: `
      <h2>NTRP와 한국 동호회 레벨 — 왜 매핑이 필요한가</h2>
      <p>NTRP(National Tennis Rating Program)는 미국테니스협회가 만든 1.0~7.0 기준입니다. 문제는 한국 동호회에서는 '초초·초중·초고·중초·중중·중고·고'처럼 다른 구조를 씁니다. 레슨 예약이나 오픈 대회 신청 시 혼동이 잦습니다.</p>

      <h3>공식 NTRP vs 한국 동호회 레벨 환산표</h3>
      <ul>
        <li><strong>NTRP 1.5</strong> = 초초 (라켓 처음 잡고 한 달 이내, 랠리 3회 이하)</li>
        <li><strong>NTRP 2.0</strong> = 초중 (기본 스트로크 모양만, 랠리 5~7회)</li>
        <li><strong>NTRP 2.5</strong> = 초고 (포·백 안정, 랠리 10회 이상, 경기 흐름 이해)</li>
        <li><strong>NTRP 3.0</strong> = 중초 (서브 in%, 샷 선택 개선, 첫 동호회 시합 출전 가능)</li>
        <li><strong>NTRP 3.5</strong> = 중중 (전국 오픈 일반부 중위권, 전술적 판단 가능)</li>
        <li><strong>NTRP 4.0</strong> = 중고 (전국 오픈 상위권, 스핀·변화구 구사)</li>
        <li><strong>NTRP 4.5</strong> = 고 (전국 오픈 우승권, 준프로급 게임 운영)</li>
      </ul>

      <h3>왜 정확히 일치하지 않는가</h3>
      <p>NTRP는 '경기 기술의 일관성'을 기준으로 하지만, 한국 동호회는 '대회 성적 기반'입니다. 한국에서 '중중'인 사람이 미국 지역 대회에 가면 NTRP 3.5~4.0 수준으로 평가됩니다. 특히 한국 중고 이상은 어린 시절 선수 경력 보유자가 많아 실제 NTRP 기준으로는 살짝 높게 평가되는 경향이 있습니다.</p>

      <h3>실전 활용</h3>
      <ul>
        <li>개인 레슨 시: "NTRP 3.0 수준입니다"라고 말하면 국내외 어디서나 통함</li>
        <li>동호회 가입: 본인을 '중초'라고 소개하되, NTRP 환산으로는 3.0이라 설명하면 혼동 감소</li>
        <li>해외 투어 여행 시 파트너 매칭: NTRP 숫자가 훨씬 통용됨</li>
      </ul>

      <p>정확한 자기 레벨 확인은 본 사이트의 <a href="/utility/ntrp-test">NTRP 실력 테스트</a>를 권합니다.</p>
    `,
    faq: [
      {
        question: "한국 중중이 NTRP 몇에 해당하나요?",
        answer:
          "일반적으로 3.5입니다. 단 동호회 경험 10년 이상인 중중이라면 3.5~4.0 경계로 평가받습니다.",
      },
      {
        question: "NTRP 테스트 결과와 동호회 레벨이 다르면?",
        answer:
          "NTRP는 단일 경기의 기술적 완성도를, 동호회 레벨은 대회 누적 성적을 봅니다. 두 기준 차이가 0.5 이내면 정상 범위로 봅니다.",
      },
    ],
  },
  "tennis-korea-summer-humidity": {
    summary:
      "한국 여름 습도 70~90% 환경에서 경기력·컨디션을 유지하는 실용 가이드.",
    highlight:
      "여름 테니스는 '얼마나 덜 지치느냐'가 아니라 '얼마나 빨리 회복하느냐'의 싸움.",
    tags: ["여름 테니스", "습도", "컨디셔닝", "수분 보충", "한국 테니스"],
    content: `
      <h2>한국 여름 습도가 경기력에 주는 실제 영향</h2>
      <p>한국 6~8월 평균 습도는 70~85%, 장마철에는 90%까지 올라갑니다. 습도가 70%를 넘으면 땀 증발이 느려져 체온 조절 효율이 급락합니다. 같은 운동량으로도 5~10분 먼저 지치는 것이 정상입니다.</p>

      <h3>체온 관리 3대 원칙</h3>
      <ul>
        <li><strong>코트 도착 15분 전 실내 도착</strong>: 급격한 실외 전환이 심박수를 20bpm 올림. 차 안·클럽하우스에서 적응</li>
        <li><strong>20분마다 얼음 타월 목 뒤</strong>: 경동맥 부위 10초 쿨링이 전신 체온 0.3도 낮춤</li>
        <li><strong>그늘 벤치 1분 숨 돌리기</strong>: 볼체인지 때 앉아 심박 안정화</li>
      </ul>

      <h3>수분·전해질 — 양보다 타이밍</h3>
      <p>경기 중 갈증을 느끼면 이미 탈수 상태입니다. 15분마다 150~200ml씩 반복 섭취가 효과적입니다. 순수 물만 마시면 저나트륨혈증 위험 — 스포츠 음료 또는 전해질 태블릿 병행을 권합니다.</p>

      <h3>장마철 대안 — 실내 코트 활용</h3>
      <p>서울·수도권 기준 실내 테니스장은 강남·송파·분당에 집중. 여름철 예약은 2주 전부터 포화 상태. 동호인은 미리 고정 예약 슬롯 확보가 중요합니다.</p>

      <h3>복장·장비</h3>
      <ul>
        <li>쿨링 기능 의류(나이키 Dri-FIT, 아디다스 AEROREADY 등): 면 티보다 체감 온도 3도 낮음</li>
        <li>오버그립: 여름용 흡습 타입(토너쿠션, 요넥스 Super 등)으로 주 2~3회 교체</li>
        <li>수건: 손목 밴드보다 작은 타월을 라켓 가방에 2장 준비</li>
      </ul>
    `,
    faq: [
      {
        question: "장마철 실외 코트 예약이 안 될 때?",
        answer:
          "해당 구청 체육센터 실내 코트나 수도권 1일권 실내 테니스장(시간당 2~3만원대)을 예약하는 것이 현실적입니다.",
      },
      {
        question: "여름철 경기 전 식사는?",
        answer:
          "경기 2시간 전 중간 탄수화물(밥·면 150~200g)과 소량 단백질. 기름진 음식은 위 불편 유발로 피해야 합니다.",
      },
    ],
  },
  "tennis-korea-winter-indoor-routine": {
    summary:
      "한국 겨울 영하 기온 환경에서 실내 코트 중심 훈련 루틴과 실외 대비 차이점.",
    highlight: "겨울 실내는 공이 뜨고 바운드가 빠르다 — 타점 조정이 핵심.",
    tags: ["겨울 테니스", "실내 코트", "훈련 루틴", "한국 테니스"],
    content: `
      <h2>한국 겨울 테니스의 현실</h2>
      <p>서울·경기 기준 12~2월은 평균 기온 영하 3~5도. 실외 코트 바람·냉기로 공의 반발력이 평소의 80% 수준까지 내려갑니다. 대부분 동호인이 이 시기에 실내 코트 또는 휴지기로 전환합니다.</p>

      <h3>실내 코트 특성 이해</h3>
      <ul>
        <li><strong>천장이 낮음</strong>: 일반 10~12m. 강한 로브샷 제한</li>
        <li><strong>공기 저항 적음</strong>: 공 바운드 후 속도가 실외보다 15~20% 빠름</li>
        <li><strong>바닥 특성</strong>: 대부분 하드코트. 무릎·발목 부담 증가 — 쿠션 좋은 신발 필수</li>
      </ul>

      <h3>12주 실내 집중 훈련 플랜</h3>
      <ol>
        <li><strong>1~4주 — 기본기 리셋</strong>: 포·백 크로스 50구 연속, 서브 박스 안 60% 목표</li>
        <li><strong>5~8주 — 네트 플레이 집중</strong>: 낮은 천장 특성을 역으로 활용, 발리·하프발리 훈련 비중 40%로 올리기</li>
        <li><strong>9~12주 — 전술 적용</strong>: 서브 앤 발리, 리턴 박스 내 각도 만들기 등 짧은 랠리 위주 연습</li>
      </ol>

      <h3>실외 복귀 대비</h3>
      <p>3월 실외 복귀 시 공의 바운드가 낮아져 적응 기간 필요. 복귀 첫 주는 평소 강도의 70%로 시작해 어깨·팔꿈치 부상 예방.</p>

      <h3>장비 점검</h3>
      <p>겨울철 텐션은 실내 온도 20도 기준으로 세팅. 일반 텐션보다 1~2파운드 낮춤. 실외 0도 이하에서는 공이 딱딱해져 팔꿈치 충격 2배 — 가능하면 실외 경기 피해야 합니다.</p>
    `,
    faq: [
      {
        question: "영하 기온에서 실외 경기는 괜찮나요?",
        answer:
          "영하 2~3도까지는 워밍업 20분 이상으로 가능하지만, 영하 5도 이하는 근육 부상과 장비 손상 위험이 커 권하지 않습니다.",
      },
      {
        question: "실내 테니스장 월 평균 비용은?",
        answer:
          "서울 기준 고정 슬롯(주 1회 2시간) 월 15~25만원, 1일권은 시간당 2~4만원대가 일반적입니다.",
      },
    ],
  },
  "tennis-korea-spring-fine-dust": {
    summary: "한국 봄 미세먼지·황사 시즌 테니스 실외 경기 판단 기준과 대응.",
    highlight:
      "PM2.5 '나쁨' 이상은 실외 테니스 건강 리스크 — 숫자 기준으로 판단.",
    tags: ["봄 테니스", "미세먼지", "황사", "한국 테니스", "호흡기"],
    content: `
      <h2>봄철 한국 대기 상태와 실외 테니스</h2>
      <p>한국 3~5월은 PM2.5 고농도와 황사가 반복됩니다. 테니스는 1경기에 분당 호흡량이 평소의 4~6배. 공기 중 초미세먼지 흡입량도 그만큼 늘어납니다.</p>

      <h3>숫자 기준 가이드</h3>
      <ul>
        <li><strong>PM2.5 0~35 (좋음)</strong>: 평소대로 훈련</li>
        <li><strong>PM2.5 36~75 (보통)</strong>: 2시간 이내 경기 OK. 워밍업 강도 낮추기</li>
        <li><strong>PM2.5 76~150 (나쁨)</strong>: 실외 경기 피하고 실내 전환 권장</li>
        <li><strong>PM2.5 150 이상 (매우 나쁨)</strong>: 무조건 실내. 외출 마스크 KF94 이상</li>
      </ul>

      <h3>정확한 실시간 데이터</h3>
      <p>기상청 공식 앱, '에어코리아' 사이트(airkorea.or.kr), 또는 '미세미세' 앱이 정확합니다. 코트 위치 5km 내 측정소 기준으로 판단.</p>

      <h3>테니스 마스크 가능한가</h3>
      <p>결론적으로 권하지 않습니다. 고강도 운동 중 마스크는 이산화탄소 재흡입·어지럼증 위험. 공기 질이 '나쁨' 이상이면 그냥 실내로 옮기는 것이 정답입니다.</p>

      <h3>봄철 경기 후 관리</h3>
      <ul>
        <li>경기 후 즉시 샤워 — 피부·머리카락에 붙은 황사 세척</li>
        <li>코 세척 식염수 사용 — 호흡기 잔존 미세먼지 제거</li>
        <li>수분 섭취 평소의 1.5배 — 점액 배출 도움</li>
      </ul>
    `,
    faq: [
      {
        question: "황사 예보일에 경기가 잡혔다면?",
        answer:
          "PM10 150 이상이면 연기 또는 실내 전환을 권합니다. 일회성 참가보다 장기 호흡기 건강이 우선입니다.",
      },
      {
        question: "공기청정기 있는 실내 코트는?",
        answer:
          "대부분 대형 실내 테니스장은 환기 시스템만 있고 공기청정기는 드뭅니다. 예약 시 문의 필요합니다.",
      },
    ],
  },
  "tennis-office-worker-evening-routine": {
    summary:
      "직장인이 퇴근 후 평일 1시간 테니스 훈련으로 실력 유지·향상하는 루틴.",
    highlight: "1시간이라도 '구조화된 1시간'이면 주말 5시간보다 효과적.",
    tags: ["직장인 테니스", "평일 훈련", "시간 관리", "1시간 루틴"],
    content: `
      <h2>1시간이 주말 대충 5시간을 이긴다</h2>
      <p>반복의 밀도가 실력을 만듭니다. 주말에 5시간 랠리만 치는 동호인보다 평일 1시간씩 3회 집중 훈련하는 동호인이 3개월 후 NTRP 0.3~0.5 차이를 만듭니다.</p>

      <h3>60분 표준 루틴</h3>
      <ul>
        <li><strong>0~10분</strong> 동적 스트레칭 + 벽치기 라이트 워밍업</li>
        <li><strong>10~25분</strong> 포핸드·백핸드 각 60구씩 크로스 랠리</li>
        <li><strong>25~40분</strong> 서브 박스 안 타깃 훈련 (플랫·슬라이스·킥 각 20구)</li>
        <li><strong>40~55분</strong> 3게임 포인트 플레이 (실전 감각)</li>
        <li><strong>55~60분</strong> 쿨다운 + 오늘 기록</li>
      </ul>

      <h3>평일 훈련의 적</h3>
      <ul>
        <li>퇴근 직후 공복 운동 → 저혈당 위험. 경기 30분 전 바나나·에너지바</li>
        <li>퇴근 후 스마트폰 켜고 SNS 확인 → 집중력 저하. 코트 도착 전 30분 휴대폰 off</li>
        <li>'빨리 끝내고 싶다' 마음 → 폼 무너짐. 시간 압박이 있다면 메뉴를 줄이고 완성도 유지</li>
      </ul>

      <h3>주당 최소 빈도 — 3회</h3>
      <p>주 2회는 실력이 제자리이고, 3회부터 상승 곡선이 나옵니다. 4회 이상은 근피로 누적 — 5회 중 1회는 코트 밖 피트니스로 구성하는 것이 현명합니다.</p>

      <h3>혼자 훈련 가능한 메뉴</h3>
      <p>파트너 없어도 벽치기(폼 점검용), 서브 100구(정확도 훈련), 쉐도우 스윙(폼 메모리) 조합으로 1시간 충분합니다.</p>
    `,
    faq: [
      {
        question: "야간 실외 코트 가격은?",
        answer:
          "서울 기준 동호회 코트 1시간 5,000~15,000원, 상업 코트 20,000~30,000원. 야간 할증은 대부분 없습니다.",
      },
      {
        question: "평일 3회 vs 주말 몰아서 어떤 게 좋은가요?",
        answer:
          "실력 향상 목적이면 평일 분산이 압도적으로 효과적입니다. 스트레스 해소 목적이면 주말 몰아서도 가능합니다.",
      },
    ],
  },
  "tennis-racket-100k-beginner": {
    summary: "10만 원대 예산이라도 모델명이나 가격보다 길이·헤드·무게·그립 사양을 같은 기준으로 비교하고, 가격은 확인 날짜와 함께 기록한다",
    highlight: "특정 모델·가격 추천 없이, ITF 규격과 USTA·Tennis Australia 자료로 입문 라켓 사양을 비교하는 순서와 기록표",
    tags: ["테니스 라켓","입문자","라켓 사양","헤드 크기","그립 사이즈"],
    content: "<div class=\"article-summary\"><p>10만 원대 예산으로 첫 라켓을 고를 때, 이 글은 특정 모델이나 가격을 추천하지 않습니다. 가격은 판매처와 시기에 따라 바뀌고, 편집부가 2026년 12월에 확인한 공식 자료 중에 '10만 원대 입문 라켓' 목록을 제시하는 곳은 없었습니다. 대신 예산 안의 후보들을 같은 사양 기준으로 비교하는 순서와 기록표를 정리했습니다.</p></div>\n<h2>예산을 정한 뒤 사양을 보는 순서</h2>\n<ol>\n<li><strong>규정 범위</strong>: 대회 출전 계획이 있다면 길이 표기부터 봅니다.</li>\n<li><strong>헤드 크기</strong>: 실수에 대한 여유와 조작성 사이의 선택입니다.</li>\n<li><strong>무게</strong>: 스트링을 매기 전(unstrung) 무게인지, 맨 뒤 무게인지 표기를 확인합니다.</li>\n<li><strong>길이</strong>: 표준 길이인지, 긴 라켓인지 봅니다.</li>\n<li><strong>그립 사이즈</strong>: 손에 맞는지 직접 쥐어 봅니다.</li>\n</ol>\n<p>순서는 편집부 제안입니다. 각 항목에 대해 확인할 수 있었던 자료는 아래 표에 모았습니다.</p>\n<h2>사양별로 자료가 말하는 것</h2>\n<table><caption>입문 라켓 사양별 자료 내용과 매장·판매 페이지에서 확인할 것</caption><thead><tr><th scope=\"col\">사양</th><th scope=\"col\">자료가 말하는 것</th><th scope=\"col\">확인할 것</th></tr></thead><tbody>\n<tr><th scope=\"row\">전체 길이·폭</th><td><a href=\"https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">ITF 2026 테니스 규칙</a> 부록 II: 전체 길이 73.7cm(29.0인치), 전체 폭 31.7cm(12.5인치) 이하. 타구면은 길이 39.4cm(15.5인치), 폭 29.2cm(11.5인치) 이하.</td><td>제품 표기 길이(인치·cm)</td></tr>\n<tr><th scope=\"row\">헤드 크기</th><td>USTA에 실린 <a href=\"https://www.usta.com/en/home/improve/gear-up/national/how-does-a-racquet-s-size--weight-and-length-affect-my-strokes-.html\" target=\"_blank\" rel=\"noopener noreferrer\">2017년 TENNIS Magazine 제공 글</a>: 헤드가 작을수록 조작성과 컨트롤 쪽, 클수록 실수 여유와 파워 쪽이며 입문자에게 100~115제곱인치를 제안. <a href=\"https://www.tennis.com.au/play/equipment/choosing-a-tennis-racquet\" target=\"_blank\" rel=\"noopener noreferrer\">Tennis Australia 장비 안내</a>: 입문자는 스위트 스폿이 넓은 비교적 큰 헤드를 권함.</td><td>제곱인치(sq in) 또는 cm² 표기</td></tr>\n<tr><th scope=\"row\">무게</th><td>같은 USTA 글: 가벼우면 다루기 쉽고 무거우면 안정적이며, 입문자에게 9.5~11온스(약 269~312g)를 제안하고 힘이 있으면 무거운 쪽을 고려하라고 함.</td><td>표기 무게가 스트링 전인지 후인지</td></tr>\n<tr><th scope=\"row\">길이</th><td>같은 USTA 글: 긴 라켓은 서브 지렛대와 발리 범위에, 짧은 라켓은 조작성에 유리하며 필요를 알기 전까지 표준 27인치(약 68.6cm)를 제안.</td><td>27인치보다 긴 모델인지</td></tr>\n<tr><th scope=\"row\">그립 사이즈</th><td>Tennis Australia: 그립 사이즈는 손잡이 두께이며, 빈 스윙을 몇 번 해 보고 손가락과 손바닥이 닿지 않는지 확인하라고 함.</td><td>판매처에 원하는 그립 사이즈 재고가 있는지</td></tr>\n<tr><th scope=\"row\">스트링·업그레이드</th><td>Tennis Australia: 입문자는 구매 때 매여 있는 스트링으로 시작할 수 있고, 처음에는 저렴한 라켓으로 시작해 실력이 늘면 바꾸는 방법을 제안.</td><td>스트링이 매여 있는지, 프레임만 파는지</td></tr>\n</tbody></table>\n<p>무게 기준은 자료마다 다릅니다. Tennis Australia 장비 페이지에 적힌 무게 범위는 USTA 글과 차이가 커서 이 글에는 옮기지 않았습니다. USTA 글도 2017년 잡지 기사이므로 규칙이 아니라 출발점으로 보고, 가능하면 시타로 확인하세요.</p>\n<h2>10만 원대 가격표를 비교할 때 확인할 것</h2>\n<ul>\n<li><strong>같은 이름, 다른 버전</strong>: 모델명이 같아도 세대·무게·헤드 버전이 다를 수 있습니다. 비교하는 상품의 정확한 표기를 적으세요.</li>\n<li><strong>스트링 포함 여부</strong>: 프레임만 파는 상품이면 스트링 작업 비용이 따로 생깁니다.</li>\n<li><strong>정품·A/S 문의처</strong>: 판매처에 구매 후 문의할 곳을 물어 두세요. 보증 조건은 제조사와 지역마다 다릅니다.</li>\n<li><strong>중고라면 실물 점검</strong>: <a href=\"https://www.yonex.com/product-safety\" target=\"_blank\" rel=\"noopener noreferrer\">Yonex의 제품 안전 안내</a>는 사용 전 프레임·샤프트·그립에 균열이나 이상이 없는지 확인하라고 하고, 손상된 라켓을 쓰면 다칠 수 있다고 경고합니다(제조사 자료).</li>\n</ul>\n<p>위 목록은 편집부가 정리한 확인 항목입니다. 특정 판매처나 최저가를 추천하지 않습니다.</p>\n<h2>후보 라켓 비교 기록표</h2>\n<table><caption>후보 라켓 비교 기록표 (편집부 예시, 빈칸에 직접 기입)</caption><thead><tr><th scope=\"col\">항목</th><th scope=\"col\">후보 A</th><th scope=\"col\">후보 B</th></tr></thead><tbody>\n<tr><th scope=\"row\">모델명·세대·버전</th><td></td><td></td></tr>\n<tr><th scope=\"row\">헤드 크기</th><td></td><td></td></tr>\n<tr><th scope=\"row\">무게(스트링 전/후 표기)</th><td></td><td></td></tr>\n<tr><th scope=\"row\">길이</th><td></td><td></td></tr>\n<tr><th scope=\"row\">그립 사이즈</th><td></td><td></td></tr>\n<tr><th scope=\"row\">스트링 포함 여부</th><td></td><td></td></tr>\n<tr><th scope=\"row\">가격·판매처·확인 날짜</th><td></td><td></td></tr>\n<tr><th scope=\"row\">시타 메모</th><td></td><td></td></tr>\n</tbody></table>\n<p>가격 칸에는 확인한 날짜를 꼭 함께 적으세요. 같은 상품도 날짜에 따라 값이 바뀌기 때문에, 날짜가 없는 가격은 다시 비교할 때 쓸 수 없습니다. 무게·헤드·그립을 더 자세히 보려면 <a href=\"/blog/tennis-racket-selection-guide\">라켓 고르는 기준</a>을 참고하세요.</p>\n<h2>참고한 자료</h2>\n<ul>\n<li><a href=\"https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">ITF, 2026 Rules of Tennis</a>: 부록 II 라켓 길이·폭·타구면 규격</li>\n<li><a href=\"https://www.usta.com/en/home/improve/gear-up/national/how-does-a-racquet-s-size--weight-and-length-affect-my-strokes-.html\" target=\"_blank\" rel=\"noopener noreferrer\">USTA, How does a racquet&#39;s size, weight and length affect my strokes? (2017)</a>: 입문자 헤드·무게·길이 제안. TENNIS Magazine 제공 글입니다.</li>\n<li><a href=\"https://www.tennis.com.au/play/equipment/choosing-a-tennis-racquet\" target=\"_blank\" rel=\"noopener noreferrer\">Tennis Australia, Choosing a tennis racquet</a>: 큰 헤드, 그립 확인법, 기본 스트링과 업그레이드</li>\n<li><a href=\"https://www.yonex.com/product-safety\" target=\"_blank\" rel=\"noopener noreferrer\">Yonex, Product safety</a>: 사용 전 균열 점검과 손상 라켓 경고. 제조사 자료입니다.</li>\n</ul>\n<p>모든 자료는 2026년 12월 24일에 확인했습니다. 순서, 확인 항목, 기록표는 편집부 예시입니다.</p>",
    faq: [{"question":"10만 원대 라켓이면 입문용으로 충분한가요?","answer":"가격만으로는 판단할 수 없습니다. 같은 예산 안에서도 헤드, 무게, 길이, 그립이 다르기 때문입니다. Tennis Australia는 처음에는 저렴한 라켓으로 시작해 실력이 늘면 바꾸는 방법을 제안합니다. 후보를 기록표로 비교하고 가능하면 시타해 보세요."},{"question":"무거운 라켓은 팔에 무리가 되나요?","answer":"이 글에서 확인한 자료로는 라켓 무게와 부상의 관계를 단정할 수 없어 그런 주장을 하지 않습니다. USTA에 실린 2017년 글은 가벼운 라켓은 다루기 쉽고 무거운 라켓은 안정적이라고 설명합니다. 치는 동안 팔이나 어깨가 아프면 그날은 멈추고, 장비를 바꾸기 전에 코치나 의료진과 상의하세요."},{"question":"중고 라켓을 사도 되나요?","answer":"가능하지만 실물 점검이 필요합니다. Yonex 안내는 사용 전 프레임·샤프트·그립의 균열이나 이상을 확인하라고 하고, 손상된 라켓을 쓰면 다칠 수 있다고 경고합니다. 균열이 의심되면 공을 쳐서 시험하지 말고 거래를 멈추세요."}],
  },
  "tennis-ntrp-2-to-3": {
    summary:
      "NTRP 2.0에서 3.0으로 올라가는 데 필요한 기술적 전환과 8주 훈련 플랜.",
    highlight: "2.0→3.0은 '실수 줄이기'가 핵심 — 위닝샷 욕심 버리기.",
    tags: ["NTRP 2.0", "NTRP 3.0", "레벨업", "훈련 플랜"],
    content: `
      <h2>NTRP 2.0 vs 3.0 — 실제 차이</h2>
      <p>2.0은 기본 스트로크 모양은 나오지만 랠리 5~7회에서 무너집니다. 3.0은 랠리 15~20회를 이어갈 수 있고 서브 인 비율이 60% 이상입니다.</p>

      <h3>2.0이 놓치는 3가지</h3>
      <ul>
        <li><strong>공 끝까지 보지 않음</strong>: 임팩트 순간 시선이 목표 방향으로 이동. 범실 급증 원인</li>
        <li><strong>스윙 끝까지 않고 멈춤</strong>: '찌르는' 스윙. 팔로스루 부족으로 공이 코트 안에 안 들어감</li>
        <li><strong>풋워크 없음</strong>: 발을 안 움직이고 팔만 뻗기. 90% 범실은 풋워크 문제</li>
      </ul>

      <h3>8주 플랜 — 주 3회 기준</h3>
      <ul>
        <li><strong>1~2주</strong>: 포핸드 크로스 100회 연속. 스피드 없어도 OK, '공 끝까지 보기' 목표</li>
        <li><strong>3~4주</strong>: 백핸드 추가. 크로스 70회 연속 목표</li>
        <li><strong>5~6주</strong>: 서브 박스 플랫 20구 · 슬라이스 20구. 인 비율 60% 목표</li>
        <li><strong>7~8주</strong>: 실전 3세트 게임. 서브 게임 킵 비율 50% 목표</li>
      </ul>

      <h3>도달 신호</h3>
      <p>주변에서 '이제 게임 할 만하다'는 말을 듣고, 동호회 '초고'반에서 거부감 없이 받아주는 시점이 3.0 도달입니다. 본 사이트 <a href="/utility/ntrp-test">NTRP 테스트</a>에서 2.5~3.0 결과가 꾸준히 나올 때 레벨 업 확정.</p>
    `,
    faq: [
      {
        question: "2.0에서 3.0까지 평균 소요 시간은?",
        answer:
          "주 3회 기준 6~12개월이 일반적입니다. 주 1회 동호회만 나가는 경우는 2~3년 걸리기도 합니다.",
      },
      {
        question: "레슨 없이 3.0 가능한가요?",
        answer:
          "가능하지만 어렵습니다. 2.5 구간에서 폼이 굳어지면 혼자 교정 어려움 — 월 1~2회라도 프로 레슨 추천합니다.",
      },
    ],
  },
  "tennis-ntrp-3-to-3-5": {
    summary:
      "NTRP 3.0에서 3.5로 가는 데 필요한 전술적 판단력과 12주 훈련 플랜.",
    highlight: "3.0→3.5는 '샷을 치는 능력'이 아니라 '샷을 고르는 능력'의 성장.",
    tags: ["NTRP 3.0", "NTRP 3.5", "전술", "중급자"],
    content: `
      <h2>NTRP 3.0 vs 3.5 — 사고의 차이</h2>
      <p>3.0은 공을 안정적으로 넘기지만 어디로 보낼지는 본능적. 3.5는 상대 포지션·약점을 읽고 '의도된 샷'을 칩니다. 같은 샷을 치더라도 이유가 있습니다.</p>

      <h3>3.5의 구체적 지표</h3>
      <ul>
        <li>서브 인 비율 70% + 첫 서브 75% 이상</li>
        <li>리턴 인 비율 80% — 공격적 리턴 시도</li>
        <li>네트 포인트 승률 60% 이상</li>
        <li>경기 중 5가지 이상 샷 조합(탑스핀·슬라이스·드롭·로브 등)</li>
      </ul>

      <h3>12주 전술 플랜</h3>
      <ul>
        <li><strong>1~4주</strong>: 상대 약점 읽기 — 매 게임 상대 백핸드 리턴 인 비율 측정</li>
        <li><strong>5~8주</strong>: 샷 변화 폭 확대 — 탑스핀·슬라이스 5:5 비율 훈련</li>
        <li><strong>9~12주</strong>: 포인트 설계 — 서브 후 3구 안에 끝내기 훈련</li>
      </ul>

      <h3>흔한 함정</h3>
      <ul>
        <li>'위닝샷 욕심' → 공을 네트로 박음. 8할은 상대가 실수하게 두는 것이 정답</li>
        <li>'같은 서브 반복' → 상대가 3세트부터 완벽 리턴. 코스·스핀 3가지 이상 섞어야 함</li>
        <li>'발 안 움직임' → 포지셔닝이 1보 늦어지면 모든 샷이 흔들림</li>
      </ul>

      <h3>도달 확인</h3>
      <p>전국 오픈 일반부 8강 언저리, 또는 동호회 고수반에서 자주 불리는 단계. 약 12~24개월 투자 필요.</p>
    `,
    faq: [
      {
        question: "3.5가 어려운 구간인가요?",
        answer:
          "네. 많은 동호인이 3.0~3.5 사이에서 1~2년 정체됩니다. 이 구간을 넘으려면 전술 공부와 영상 분석 비중을 높여야 합니다.",
      },
    ],
  },
  "tennis-doubles-partner-finding": {
    summary: "동호회 복식 파트너를 찾고 관계를 오래 유지하는 실전 가이드.",
    highlight: "실력보다 '성향 궁합'이 파트너십의 70%.",
    tags: ["복식", "파트너", "동호회", "매칭"],
    content: `
      <h2>복식 파트너 - 왜 실력만 보면 안 되나</h2>
      <p>같은 NTRP 3.5끼리 묶어도 6개월 안에 60%는 헤어집니다. 이유는 실력 차이가 아니라 성향 차이 — 공격형 vs 수비형, 멘탈 강형 vs 기복형, 진지형 vs 재미형.</p>

      <h3>파트너 매칭 4단계</h3>
      <ol>
        <li><strong>자기 성향 파악</strong>: 본인이 네트 플레이어형인지, 베이스라이너형인지 먼저 결정</li>
        <li><strong>보완형 파트너 찾기</strong>: 내가 네트면 파트너는 베이스라이너 강한 사람</li>
        <li><strong>시범 3~5경기</strong>: 정식 파트너 되기 전 동호회 픽업 게임에서 합 맞춰보기</li>
        <li><strong>피드백 룰 정하기</strong>: 경기 중 실수에 대해 어떻게 소통할지 사전 합의</li>
      </ol>

      <h3>피해야 할 파트너</h3>
      <ul>
        <li>실수 후 파트너를 노려보는 사람 (장기적 멘탈 독)</li>
        <li>서브 넣고 네트 안 가는 사람 (복식 전술 이해 부족)</li>
        <li>게임 결과에 과도하게 집착하는 사람 (재미 잃음)</li>
      </ul>

      <h3>파트너십 유지 — 3가지 룰</h3>
      <ol>
        <li><strong>실수는 동시에 잊자</strong>: 포인트 끝나면 라켓 가볍게 '탁' 치고 리셋</li>
        <li><strong>득점 후 포인트 세러머니</strong>: 하이파이브·주먹 인사. 심리적 결속</li>
        <li><strong>경기 후 10분 리뷰</strong>: 오늘 잘된 패턴·고칠 패턴 1개씩 공유</li>
      </ol>

      <p>본 사이트의 <a href="/utility/doubles-chemistry-test">복식 궁합 테스트</a>로 파트너와의 성향 매칭을 먼저 점검해볼 수 있습니다.</p>
    `,
    faq: [
      {
        question: "혼자 가입한 동호회에서 파트너 찾는 법은?",
        answer:
          "3개월 정도 꾸준히 출석하며 픽업 게임에 적극 참여. 가입 직후 파트너 고정은 역효과인 경우가 많습니다.",
      },
    ],
  },
  "tennis-tennis-elbow-early-signs": {
    summary:
      "AAOS는 테니스 엘보 증상이 서서히 생겨 몇 주~몇 달에 걸쳐 심해진다고 설명합니다. NHS·Mayo Clinic이 드는 증상과 일상 동작으로 14일 기록표를 만들고, 기다리지 말고 진료를 받아야 할 신호를 정리했습니다.",
    highlight: "처음 알아차린 날부터 2주를 기록하세요. 치다가 아프면 그날은 멈추고, 팔을 쓰지 않을 때도 아프면 2주를 기다리지 말고 진료를 받습니다.",
    tags: ["테니스 엘보","초기 신호","통증 기록","진료 기준"],
    content: "<div class=\"article-summary\"><strong>요약</strong> AAOS는 테니스 엘보 증상이 서서히 생기고, 보통 가벼운 통증으로 시작해 몇 주에서 몇 달에 걸쳐 심해진다고 설명합니다. 그래서 \"언제 처음 아팠고, 쉬면서 어떻게 변했는지\"를 날짜별로 남겨 두는 것이 조기 발견의 핵심입니다. 이 글은 NHS의 \"최소 2주\" 기준에 맞춘 14일 기록표와, 기록 도중이라도 바로 진료로 넘어갈 신호를 정리했습니다. 기록표는 진단 도구가 아닙니다.</div>\n<p>팔꿈치 바깥쪽이 한두 번 뻐근했다고 바로 병원에 가는 동호인은 많지 않습니다. 문제는 그 뒤입니다. 2주쯤 지나 \"좀 나아진 것 같기도 하고 아닌 것 같기도 하다\"는 상태가 되면, 처음보다 나아졌는지 판단할 근거가 없습니다. 이 글은 처음 알아차린 날부터 2주 동안 무엇을 적을지 정해 두는 데 초점을 둡니다.</p>\n<h2>먼저 알아 둘 초기 신호</h2>\n<p><a href=\"https://www.nhs.uk/conditions/tennis-elbow/\" target=\"_blank\" rel=\"noopener noreferrer\">NHS 테니스 엘보 안내(2024년 5월 31일 검토)</a>는 팔꿈치 바깥쪽 통증을 주된 증상으로 들고, 팔을 들거나 굽힐 때, 물건을 쥘 때, 손목을 움직일 때 더 아플 수 있다고 설명합니다. 팔꿈치가 누르면 아프거나 붓는 것, 아래팔 통증, 팔을 끝까지 펴기 어려운 것도 함께 들 수 있는 증상입니다. <a href=\"https://www.mayoclinic.org/diseases-conditions/tennis-elbow/symptoms-causes/syc-20351987\" target=\"_blank\" rel=\"noopener noreferrer\">Mayo Clinic 테니스 엘보 안내(영문)</a>는 통증이 팔꿈치 바깥쪽에서 아래팔과 손목까지 퍼질 수 있고, 통증과 힘 빠짐 때문에 악수하거나 물건을 쥐기, 문손잡이 돌리기, 커피잔 들기가 어려울 수 있다고 설명합니다.</p>\n<p><a href=\"https://www.orthoinfo.org/diseases--conditions/tennis-elbow-lateral-epicondylitis/\" target=\"_blank\" rel=\"noopener noreferrer\">AAOS 테니스 엘보 안내(영문)</a>에 따르면 주로 쓰는 팔에 흔하지만 양팔 모두 생길 수 있습니다. 팔꿈치 통증은 다른 원인으로도 생기므로, 아래 신호가 있다고 테니스 엘보라고 단정할 수는 없습니다.</p>\n<h2>14일 기록표</h2>\n<p>NHS는 팔꿈치를 쉬면서 자가 관리를 최소 2주 했는데도 아프면 진료를 받으라고 안내합니다. 그 2주를 아래처럼 적어 두면, 진료를 받을지 판단할 때와 진료실에서 설명할 때 모두 쓸 수 있습니다. 칸 구성은 편집부 예시이고, 확인 동작은 Mayo Clinic이 든 일상 동작에서 가져왔습니다.</p>\n<table><caption>테니스 엘보 초기 신호 14일 기록표(편집부 예시)</caption><thead><tr><th scope=\"col\">기록 시점</th><th scope=\"col\">팔을 쓰지 않을 때 통증</th><th scope=\"col\">일상 동작 확인(악수, 문손잡이, 컵 들기)</th><th scope=\"col\">테니스</th><th scope=\"col\">메모</th></tr></thead><tbody>\n<tr><th scope=\"row\">1일차(처음 알아차린 날)</th><td>있음 / 없음</td><td>아픈 동작에 표시</td><td>치다가 아팠다면 그날은 중단</td><td>어떤 샷 뒤였는지, 플레이 시간</td></tr>\n<tr><th scope=\"row\">2~3일차</th><td>있음 / 없음</td><td>1일차보다 나음 / 같음 / 나쁨</td><td>쉼</td><td>온·냉찜질 여부</td></tr>\n<tr><th scope=\"row\">4~7일차</th><td>있음 / 없음</td><td>나음 / 같음 / 나쁨</td><td>쉬거나, 친다면 아프지 않은 범위로 시간과 강도를 줄임(치는 도중 아프면 그날 중단)</td><td>일에서 같은 팔을 많이 쓴 날</td></tr>\n<tr><th scope=\"row\">8~13일차</th><td>있음 / 없음</td><td>나음 / 같음 / 나쁨</td><td>쉬거나, 친다면 아프지 않은 범위로 시간과 강도를 줄임(치는 도중 아프면 그날 중단)</td><td>붓기, 붉은 기 변화</td></tr>\n<tr><th scope=\"row\">14일차</th><td>있음 / 없음</td><td>여전히 아픈 동작</td><td>-</td><td>여전히 아프면 진료 예약(NHS)</td></tr>\n</tbody></table>\n<p>\"팔을 쓰지 않을 때 통증\"에 한 번이라도 \"있음\"이 나오면 14일을 기다리지 않습니다. Mayo Clinic은 팔을 쓰지 않을 때도 아프면 진료를 예약하라고 합니다. 기록을 채우려고 아픈 동작을 일부러 반복하지 마세요.</p><h3>기록표를 읽는 방법(편집부 예시)</h3><ul><li><strong>\"나음\"이 이어질 때:</strong> 나아지고 있다는 기록입니다. 그래도 14일차에 아픈 동작이 남아 있으면 NHS 기준대로 진료를 예약합니다.</li><li><strong>\"같음\"이 이어질 때:</strong> 14일차까지 기록하고, 그때도 아프면 진료를 예약합니다.</li><li><strong>2~3일차 이후 \"나쁨\"이 나오거나 붉은 기·부기가 늘 때:</strong> 아래 Mayo Clinic 기준의 \"붉은 기, 부기, 통증이 점점 심해질 때\"에 해당하는 것으로 보고 14일을 기다리지 않고 진료를 예약합니다.</li><li><strong>\"팔을 쓰지 않을 때 통증\"이 \"있음\"일 때:</strong> 그날로 진료를 예약합니다(Mayo Clinic).</li></ul>\n<h2>기록하는 동안 할 일</h2>\n<ul>\n<li><strong>테니스:</strong> 치는 도중 아프면 그날은 거기서 멈춥니다. NHS는 증상을 악화시키는 활동을 피하거나 줄이라고 하고, AAOS도 팔을 제대로 쉬게 하는 것을 회복의 첫 단계로 듭니다.</li>\n<li><strong>찜질:</strong> NHS는 수건으로 감싼 온찜질이나 냉찜질 팩을 2~3시간마다 최대 20분까지 대 보라고 안내합니다.</li>\n<li><strong>보호대:</strong> NHS는 전완 스트랩이나 손목·팔꿈치 보호대를 써 볼 수 있다고 합니다. 보호대를 찼다고 평소 연습량으로 돌아가지는 않습니다.</li>\n</ul>\n<h2>진료를 받아야 할 때: Mayo Clinic 기준과 14일 기록</h2><p>NHS의 2주는 쉬면서 자가 관리를 했는데도 아플 때 진료를 받으라는 기준입니다. Mayo Clinic은 기간을 정하지 않고 아래 기준을 제시합니다. 그중 \"집에서 관리해도 나아지지 않을 때\"는 기간이 정해져 있지 않으므로, 이 글에서는 NHS 기준에 맞춰 14일차를 그 판단 시점으로 씁니다(편집부 해석). 나머지 두 항목과 그 아래 \"가능한 한 빨리\" 목록, 응급 항목은 14일을 기다리지 않습니다.</p><p><a href=\"https://www.mayoclinic.org/symptoms/elbow-pain/basics/causes/sym-20050874\" target=\"_blank\" rel=\"noopener noreferrer\">Mayo Clinic의 팔꿈치 통증 안내(영문)</a>는 아래 중 하나라도 해당하면 진료를 예약하라고 합니다.</p>\n<ul>\n<li>집에서 관리해도 팔꿈치 통증이 나아지지 않을 때</li>\n<li>팔을 쓰지 않을 때도 아플 때</li>\n<li>팔꿈치의 붉은 기, 부기, 통증이 점점 심해질 때</li>\n</ul>\n<p>아래 중 하나라도 해당하면 가능한 한 빨리 진료를 받으라고 합니다.</p>\n<ul>\n<li>팔꿈치를 갑자기 다쳤을 때, 특히 '뚝' 하거나 금 가는 듯한 소리가 났을 때</li>\n<li>관절 주변이 심하게 아프고 붓고 멍이 들었을 때</li>\n<li>팔꿈치를 움직이기 어렵거나 팔을 평소처럼 쓰기 어려울 때(손바닥을 위로 했다가 아래로 돌리기 어려운 경우 포함)</li>\n</ul>\n<p>팔꿈치 각도가 이상하거나 모양이 크게 변했을 때(특히 출혈이나 다른 부상이 함께 있을 때), 또는 뼈가 보일 때는 Mayo Clinic이 바로 응급 진료를 받으라고 하는 경우입니다. 한국에서는 119 또는 응급실로 갑니다.</p>\n<p>한국에서는 정형외과나 재활의학과에서 상담할 수 있습니다. 진료를 받을 때 14일 기록표를 그대로 보여 주면 언제부터, 어떤 동작에서 아팠는지 설명하기 쉽습니다.</p>\n<h2>참고한 공식 자료</h2>\n<ul>\n<li><a href=\"https://www.nhs.uk/conditions/tennis-elbow/\" target=\"_blank\" rel=\"noopener noreferrer\">NHS: Tennis elbow (2024년 5월 31일 검토)</a>: 증상 목록, 활동 줄이기, 찜질 시간, 스트랩·보호대, 최소 2주 뒤 진료.</li>\n<li><a href=\"https://www.orthoinfo.org/diseases--conditions/tennis-elbow-lateral-epicondylitis/\" target=\"_blank\" rel=\"noopener noreferrer\">AAOS OrthoInfo: Tennis Elbow (Lateral Epicondylitis)</a>: 서서히 시작해 몇 주~몇 달에 걸쳐 심해짐, 주로 쓰는 팔, 휴식이 첫 단계. 검토 날짜는 페이지에 표시되지 않습니다.</li>\n<li><a href=\"https://www.mayoclinic.org/diseases-conditions/tennis-elbow/symptoms-causes/syc-20351987\" target=\"_blank\" rel=\"noopener noreferrer\">Mayo Clinic: Tennis elbow</a>: 아래팔·손목으로 퍼지는 통증, 악수·문손잡이·컵 들기가 어려움.</li>\n<li><a href=\"https://www.mayoclinic.org/symptoms/elbow-pain/basics/causes/sym-20050874\" target=\"_blank\" rel=\"noopener noreferrer\">Mayo Clinic: Elbow pain</a>: 응급·신속 진료·예약 진료 기준.</li>\n</ul>\n<p>모든 자료는 2026년 12월 24일에 확인했습니다. 이 글은 일반 정보이며 개인의 진단이나 치료를 대신하지 않습니다.</p>",
    faq: [{"question":"왜 2주 동안 기록하나요?","answer":"NHS가 팔꿈치를 쉬면서 자가 관리를 최소 2주 했는데도 아프면 진료를 받으라고 안내하기 때문입니다. 다만 팔을 쓰지 않을 때도 아프거나 붉은 기, 부기, 통증이 점점 심해지면 2주를 기다리지 말고 진료를 예약하세요(Mayo Clinic)."},{"question":"기록하는 동안 테니스를 쳐도 되나요?","answer":"치는 도중 아프면 그날은 멈춥니다. NHS는 증상을 악화시키는 활동을 줄이라고 안내합니다. 아프지 않은 범위로 줄여서 치더라도, 그 뒤 통증 변화를 기록표에 적어 두세요."},{"question":"기록표 칸이 여러 개 '나쁨'이면 테니스 엘보인가요?","answer":"기록표는 변화를 남기는 도구이며 진단 기준이 아닙니다. 팔꿈치 통증은 다른 원인으로도 생길 수 있으니, 원인 확인은 진찰에 맡기고 기록표는 진료 때 보여 주세요."}],
  },
};
