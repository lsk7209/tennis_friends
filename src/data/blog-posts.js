import { november2026ScheduledPosts } from "./blog-posts-november-2026.js";
// 블로그 글 메타데이터 - 자동 생성됨
import { articleWriterBlogPosts } from "./blog-posts-aw-300.js";
import { articleWriterPart12Posts } from "./blog-posts-aw-part12.js";
import { approvedAugust2026Posts } from "./blog-posts-approved-august-2026.js";
import { reviewedSeptember2026Posts } from "./blog-posts-reviewed-september-2026.js";
import { beginnerSeries2026Posts } from "./blog-posts-beginner-series-2026.js";
import { october2026ScheduledPosts } from "./blog-posts-october-2026.js";
import { articleWriterTitle100Posts } from "./blog-posts-aw-title100.js";
import { articleWriterPart16PostOverrides } from "./blog-posts-part16-overrides.js";
import { articleWriterPart17PostOverrides } from "./blog-posts-part17-overrides.js";
import { articleWriterPart18PostOverrides } from "./blog-posts-part18-overrides.js";
import { articleWriterPart19PostOverrides } from "./blog-posts-part19-overrides.js";
import { articleWriterPart20PostOverrides } from "./blog-posts-part20-overrides.js";
import { articleWriterPart21PostOverrides } from "./blog-posts-part21-overrides.js";
import { articleWriterPart22PostOverrides } from "./blog-posts-part22-overrides.js";
import { articleWriterPart23PostOverrides } from "./blog-posts-part23-overrides.js";
import { articleWriterPart24PostOverrides } from "./blog-posts-part24-overrides.js";
import { articleWriterPart25PostOverrides } from "./blog-posts-part25-overrides.js";
import { articleWriterPart26PostOverrides } from "./blog-posts-part26-overrides.js";

const SCHEDULED_POST_BADGE_COLORS = {
  blog: "bg-sky-100 text-sky-800 dark:bg-sky-900 dark:text-sky-300",
  guide:
    "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
};

const SCHEDULED_CATEGORY_COLORS = {
  "지역 정보":
    "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300",
  "장비 가이드":
    "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  "건강 & 피트니스":
    "bg-rose-100 text-rose-800 dark:bg-rose-900 dark:text-rose-300",
  "멘탈 트레이닝":
    "bg-violet-100 text-violet-800 dark:bg-violet-900 dark:text-violet-300",
  "테니스 레슨":
    "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300",
  "경기 분석":
    "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300",
  "입문 가이드":
    "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  "전술 가이드":
    "bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-300",
  "훈련 가이드":
    "bg-lime-100 text-lime-800 dark:bg-lime-900 dark:text-lime-300",
  "동호회 운영":
    "bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-300",
  "여행 가이드":
    "bg-fuchsia-100 text-fuchsia-800 dark:bg-fuchsia-900 dark:text-fuchsia-300",
};

const scheduledPostSeeds = [
  {
    id: "seoul-best-tennis-courts",
    title: "서울 공공 테니스장 예약 조건 비교 — 올림픽공원·목동·어린이대공원·한강공원",
    excerpt: "서울 공공 테니스장 네 곳(한강공원은 여섯 곳 묶음)의 예약 경로, 요금, 취소·우천 규칙을 2026년 12월 25일 공식 안내와 예약 화면 기준으로 비교했습니다.",
    category: "지역 정보",
    tags: ["서울 테니스장", "공공 테니스장", "코트 예약", "한강공원 테니스장"],
    date: "2026-05-03",
    scheduledAt: "2026-05-03T09:00:00+09:00",
    updatedAt: "2026-12-26T07:53:32+09:00",
  },
  {
    id: "winter-tennis-training",
    title: "겨울 테니스 훈련법 — 추운 날 워밍업 순서와 멈출 신호",
    excerpt: "AAOS 워밍업 안내와 Mayo Clinic 겨울 운동 안내를 바탕으로, 추운 날 테니스의 준비, 코트 진행 순서, 바로 멈춰야 할 동상·저체온 신호를 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["겨울 테니스", "워밍업", "추운 날 운동", "실내 코트"],
    date: "2026-05-03",
    scheduledAt: "2026-05-03T14:00:00+09:00",
    updatedAt: "2026-12-25T09:00:00+09:00",
  },
  {
    id: "tennis-mental-techniques",
    title: "테니스 멘탈 기법 5가지 — 긴장감 줄이는 루틴",
    excerpt:
      "중요한 포인트에서 흔들리는 이유는 의지가 약해서가 아니라 판단 기준이 사라지기 때문입니다. 포인트 사이 루틴으로 복구하세요.",
    category: "멘탈 트레이닝",
    tags: ["테니스 멘탈", "경기 긴장", "루틴", "집중력"],
    date: "2026-05-03",
    scheduledAt: "2026-05-03T19:00:00+09:00",
  },
  {
    id: "backhand-swing-correction",
    title: "백핸드 스윙 교정 — 타점·회전·발 위치 점검",
    excerpt:
      "백핸드가 밀리거나 뜬다면 손목보다 준비 위치와 앞발 고정, 어깨 회전 순서를 먼저 점검해야 합니다.",
    category: "테니스 레슨",
    tags: ["백핸드", "스윙 교정", "타점", "투핸드"],
    date: "2026-05-04",
    scheduledAt: "2026-05-04T00:00:00+09:00",
  },
  {
    id: "racket-weight-styles",
    title: "라켓 무게별 경기 스타일 — 280g부터 320g까지",
    excerpt:
      "라켓 무게는 파워만 바꾸지 않습니다. 준비 시간, 수비 범위, 네트 플레이, 팔 부담까지 함께 달라집니다.",
    category: "장비 가이드",
    tags: ["테니스 라켓", "라켓 무게", "장비 선택", "스윙웨이트"],
    date: "2026-05-04",
    scheduledAt: "2026-05-04T05:00:00+09:00",
  },
  {
    id: "tennis-grip-replacement",
    title: "오버그립 교체 시점과 감는 법 — 제조사 안내로 정리한 신호와 기록표",
    excerpt: "오버그립은 날짜보다 겉모양과 촉감으로 교체 시점을 정합니다. Wilson·HEAD 안내로 교체 신호, 횟수 경험칙, 감는 순서를 정리하고 내 주기를 찾는 기록표를 붙였습니다.",
    category: "장비 가이드",
    tags: ["오버그립", "그립 교체", "장비 관리", "오버그립 감는 법"],
    date: "2026-05-04",
    scheduledAt: "2026-05-04T10:00:00+09:00",
    updatedAt: "2026-12-25T11:00:00+09:00",
  },
  {
    id: "forehand-body-balance",
    title: "포핸드 밸런스 교정 — 라켓보다 몸의 축을 먼저 보기",
    excerpt:
      "포핸드가 흔들릴 때는 팔 스윙보다 몸통 축, 체중 이동, 임팩트 뒤 회복 발이 먼저 무너지는 경우가 많습니다.",
    category: "테니스 레슨",
    tags: ["포핸드", "밸런스", "스윙 교정", "풋워크"],
    date: "2026-05-04",
    scheduledAt: "2026-05-04T15:00:00+09:00",
  },
  {
    id: "racket-care-mistakes",
    title: "라켓 관리 실수 5가지 — 성능을 떨어뜨리는 습관",
    excerpt:
      "트렁크 보관, 젖은 그립 방치, 오래된 스트링 방치처럼 사소한 습관이 라켓 수명과 타구감을 빠르게 떨어뜨립니다.",
    category: "장비 가이드",
    tags: ["라켓 관리", "스트링", "오버그립", "장비 수명"],
    date: "2026-05-04",
    scheduledAt: "2026-05-04T20:00:00+09:00",
  },
  {
    id: "string-tension-feel-guide",
    title: "스트링 텐션 감각 가이드 — 숫자보다 중요한 기준",
    excerpt:
      "텐션은 정답 숫자를 찾는 문제가 아니라 공이 머무는 시간, 팔 부담, 컨트롤 감각의 균형을 맞추는 과정입니다.",
    category: "장비 가이드",
    tags: ["스트링 텐션", "테니스 스트링", "타구감", "장비 선택"],
    date: "2026-05-05",
    scheduledAt: "2026-05-05T01:00:00+09:00",
  },
  {
    id: "common-tennis-racket-mistakes",
    title: "테니스 라켓 고를 때 흔한 실수 5가지 — 사양표 읽는 법",
    excerpt: "스트링 포함·미포함 무게 혼동, 헤드 크기만 보기, 그립 감으로 고르기 등 라켓 선택 실수 다섯 가지를 USTA·윌슨·테니스 오스트레일리아 안내로 바로잡았습니다.",
    category: "장비 가이드",
    tags: ["라켓 선택", "라켓 사양", "그립 크기", "테니스 스트링"],
    date: "2026-05-05",
    scheduledAt: "2026-05-05T06:00:00+09:00",
    updatedAt: "2026-12-25T23:00:00+09:00",
  },
  {
    id: "alcaraz-vs-sinner-analysis",
    title: "알카라스 vs 시너 분석 — 상대 전적 10승 7패와 결승 장면으로 본 차이(2026년 12월 기준)",
    excerpt: "ATP 공식 맞대결 기록(알카라스 10승 7패)과 2025~2026년 결승 기사를 바탕으로 두 선수의 큰 경기 기록을 비교하고, 결승 장면에서 동호인이 가져갈 연습을 편집부 관찰로 정리했습니다.",
    category: "경기 분석",
    tags: ["알카라스", "시너", "ATP", "테니스 전술", "상대 전적"],
    date: "2026-05-05",
    scheduledAt: "2026-05-05T11:00:00+09:00",
    updatedAt: "2026-12-25T23:30:00+09:00",
  },
  {
    id: "best-tennis-rackets-2024",
    title: "2024 라켓 추천을 다시 보는 법 — 제조사 사양표로 2026년에 판단하기",
    excerpt: "예전 라켓 추천 글을 그대로 믿기보다 세대, 무게 표기, 헤드 크기를 제조사 사양표에서 확인하는 법을 세 모델 예시와 시타 기록표로 정리했습니다.",
    category: "장비 가이드",
    tags: ["테니스 라켓 추천", "라켓 사양", "라켓 시타", "장비 선택"],
    date: "2026-05-05",
    scheduledAt: "2026-05-05T16:00:00+09:00",
    updatedAt: "2026-12-25T23:00:00+09:00",
  },
  {
    id: "tennis-elbow-prevention",
    title: "테니스 엘보 위험 요인 점검 — 공식 자료가 꼽는 6가지",
    excerpt: "테니스 엘보를 확실히 막는 방법은 없습니다. Mayo Clinic·AAOS·NHS가 꼽는 위험 요인을 6가지 점검 항목으로 정리하고, 치다가 아프면 그날 멈추는 기준과 진료 기준을 담았습니다.",
    category: "건강 & 피트니스",
    tags: ["테니스 엘보", "팔꿈치 통증", "위험 요인", "부상 예방"],
    date: "2026-05-05",
    scheduledAt: "2026-05-05T21:00:00+09:00",
    updatedAt: "2026-12-25T09:00:00+09:00",
  },
  {
    id: "clay-season-preparation-korea",
    title: "클레이 시즌 준비 — 미끄러짐과 긴 랠리에 적응하기",
    excerpt:
      "클레이 코트에서는 강타보다 높이, 회전, 회복 위치가 우선입니다. 한국 동호인이 적용할 준비 루틴을 정리했습니다.",
    category: "테니스 레슨",
    tags: ["클레이 코트", "슬라이딩", "스핀", "시즌 준비"],
    date: "2026-05-06",
    scheduledAt: "2026-05-06T02:00:00+09:00",
  },
  {
    id: "doubles-positioning-common-errors",
    title: "복식 포지션 실수 — 파트너를 힘들게 하는 움직임",
    excerpt:
      "복식 실점의 상당수는 기술보다 위치 문제입니다. 전위와 후위가 언제 좁히고 벌려야 하는지 기준을 세워보세요.",
    category: "경기 분석",
    tags: ["복식", "포지션", "전위", "파트너"],
    date: "2026-05-06",
    scheduledAt: "2026-05-06T07:00:00+09:00",
  },
  {
    id: "serve-speed-without-injury",
    title: "서브 속도 올리기: 한 번에 한 가지씩 바꾸는 순서와 멈춰야 할 어깨 신호",
    excerpt: "USTA가 설명하는 '준비는 느리게, 공을 보내는 동작은 빠르게' 템포와 단계별 서브 동작, AAOS의 서브 자세 조언, ITF의 단계적 복귀 원칙을 바탕으로 서브 속도를 한 단계씩 올리는 순서와 진료가 필요한 신호를 정리했습니다.",
    category: "테니스 레슨",
    tags: ["서브", "서브 속도", "어깨 통증", "서브 자세"],
    date: "2026-05-06",
    scheduledAt: "2026-05-06T12:00:00+09:00",
    updatedAt: "2026-12-25T07:00:00+09:00",
  },
  {
    id: "weekend-tournament-checklist",
    title: "주말 테니스 대회 체크리스트: 요강 확인부터 대기 시간 관리까지",
    excerpt: "대회 당일을 출발 전, 도착 후, 대기 중, 경기 중, 경기 사이로 나눠 확인할 것을 ITF 2026 규칙(제29조·제4조·부록 VI)과 질병관리청·NHS 안내로 정리했습니다. 멈춰야 할 신호도 함께 담았습니다.",
    category: "경기 분석",
    tags: ["테니스 대회", "체크리스트", "동호인 대회", "경기 준비"],
    date: "2026-05-06",
    scheduledAt: "2026-05-06T17:00:00+09:00",
    updatedAt: "2026-12-26T08:34:00+09:00",
  },
  {
    id: "tennis-ball-selection-guide-korea",
    title: "테니스공 선택 가이드 — 코트와 수준별 차이",
    excerpt:
      "테니스공은 브랜드보다 코트 표면, 압력 유지, 연습 목적에 맞춰 골라야 합니다. 동호회에서 바로 쓸 기준을 정리했습니다.",
    category: "장비 가이드",
    tags: ["테니스공", "장비 선택", "연습공", "시합구"],
    date: "2026-05-06",
    scheduledAt: "2026-05-06T22:00:00+09:00",
  },
  {
    id: "indoor-court-booking-tips",
    title: "실내 테니스장 예약 팁 — 공식 예약 경로, 확인 항목, 비용 계산표",
    excerpt: "실내 코트는 예약 전에 이용 시간, 오픈 시점, 요금 구성, 취소·노쇼 규정을 시설 공지로 확인하세요. 서울 공공 체육시설 예약 경로와 고정·대체 시간대 정하기, 직접 채우는 비용 계산표를 정리했습니다.",
    category: "지역 정보",
    tags: ["실내 테니스장", "코트 예약", "공공서비스예약", "예약 체크리스트"],
    date: "2026-05-07",
    scheduledAt: "2026-05-07T03:00:00+09:00",
    updatedAt: "2026-12-25T11:00:00+09:00",
  },
  {
    id: "beginner-match-first-win-plan",
    title: "초보 첫 승 플랜 — 화려한 샷보다 덜 무너지는 법",
    excerpt:
      "첫 승은 위너 수보다 범실 관리에서 나옵니다. 서브 인, 깊은 리턴, 안전한 코스 선택만으로 승률이 달라집니다.",
    category: "멘탈 트레이닝",
    tags: ["초보 테니스", "첫 승", "경기 운영", "범실 줄이기"],
    date: "2026-05-07",
    scheduledAt: "2026-05-07T08:00:00+09:00",
  },
  {
    id: "adult-beginner-first-racket-guide",
    title: "성인 입문 첫 라켓 가이드 — 헤드·무게·길이·그립·스트링 순서",
    excerpt: "USTA·윌슨·테니스 오스트레일리아의 입문자 기준으로 첫 라켓의 헤드 크기, 무게, 길이, 그립, 스트링을 단계별로 고르는 법과 확인표를 정리했습니다.",
    category: "입문 가이드",
    tags: ["입문 라켓", "성인 테니스", "라켓 무게", "그립"],
    date: "2026-05-07",
    scheduledAt: "2026-05-07T13:00:00+09:00",
    updatedAt: "2026-12-25T23:00:00+09:00",
  },
  {
    id: "tennis-lesson-before-after-practice-guide",
    title: "레슨 전후 연습 가이드 — 배운 기술을 몸에 남기는 법",
    excerpt:
      "레슨은 듣는 시간이 아니라 반복 기준을 얻는 시간입니다. 전후 15분 루틴만 바꿔도 배운 기술의 잔존율이 높아집니다.",
    category: "훈련 가이드",
    tags: ["테니스 레슨", "복습", "연습 루틴", "초보자"],
    date: "2026-05-07",
    scheduledAt: "2026-05-07T18:00:00+09:00",
  },
  {
    id: "serve-routine-20-minute-guide",
    title: "20분 서브 루틴 — 토스·코스·세컨드 서브 정리",
    excerpt:
      "서브 연습은 많이 치는 것보다 같은 토스와 같은 준비 동작을 유지하는 것이 먼저입니다. 20분 루틴으로 압축했습니다.",
    category: "훈련 가이드",
    tags: ["서브 루틴", "토스", "세컨드 서브", "코스"],
    date: "2026-05-07",
    scheduledAt: "2026-05-07T23:00:00+09:00",
  },
  {
    id: "forehand-topspin-home-drill-guide",
    title: "포핸드 탑스핀 홈드릴 — 코트 밖에서 감각 만들기",
    excerpt:
      "코트 시간이 부족해도 라켓면 각도, 와이퍼 스윙, 임팩트 앞 위치는 집에서 충분히 점검할 수 있습니다.",
    category: "훈련 가이드",
    tags: ["포핸드", "탑스핀", "홈트레이닝", "스윙"],
    date: "2026-05-08",
    scheduledAt: "2026-05-08T04:00:00+09:00",
  },
  {
    id: "two-handed-backhand-stability-guide",
    title: "투핸드 백핸드 안정화 — 왼손 주도와 회전 기준",
    excerpt:
      "투핸드 백핸드는 두 손으로 미는 기술이 아니라 비주도 손과 몸통 회전이 먼저 움직이는 기술입니다.",
    category: "기술 가이드",
    tags: ["투핸드 백핸드", "백핸드", "왼손", "회전"],
    date: "2026-05-08",
    scheduledAt: "2026-05-08T09:00:00+09:00",
  },
  {
    id: "volley-touch-practice-guide",
    title: "발리 터치 연습 — 힘 빼고 각도 만드는 법",
    excerpt:
      "발리는 스윙을 크게 하는 기술이 아니라 라켓면을 빌려주는 기술입니다. 손목을 잠그고 발로 거리감을 맞추세요.",
    category: "기술 가이드",
    tags: ["발리", "네트 플레이", "터치", "복식"],
    date: "2026-05-08",
    scheduledAt: "2026-05-08T14:00:00+09:00",
  },
  {
    id: "doubles-communication-signal-guide",
    title: "복식 신호와 소통 가이드 — 포칭·스테이·스위치",
    excerpt:
      "복식은 샷보다 약속이 먼저입니다. 손 신호와 콜 기준을 정하면 파트너가 예측 가능한 움직임을 할 수 있습니다.",
    category: "전술 가이드",
    tags: ["복식 신호", "포칭", "스위치", "파트너"],
    date: "2026-05-08",
    scheduledAt: "2026-05-08T19:00:00+09:00",
  },
  {
    id: "tennis-shoe-court-surface-guide",
    title: "테니스화 코트별 차이: 하드·클레이·잔디·인조잔디에서 밑창 보는 법",
    excerpt: "코트 표면 이름부터 확인하고, 표면별 움직임과 제조사가 설명하는 밑창 차이를 비교하세요. ITF·LTA·HEAD·ASICS·AAOS 자료로 정리했습니다.",
    category: "장비 가이드",
    tags: ["테니스화", "코트 표면", "하드코트", "클레이코트", "인조잔디"],
    date: "2026-05-09",
    scheduledAt: "2026-05-09T00:00:00+09:00",
    updatedAt: "2026-12-26T12:34:00+09:00",
  },
  {
    id: "recovery-stretching-after-match-guide",
    title: "경기 후 회복 스트레칭: 해도 될 때와 하지 말아야 할 때 판단표",
    excerpt: "경기 후 스트레칭은 근육통을 막아 준다는 근거가 엇갈립니다. 아픈 곳이 없을 때의 방법, 다친 곳은 스트레칭하지 말아야 하는 이유, 진료가 필요한 기준을 Mayo Clinic·AHA·Cleveland Clinic·NHS 자료로 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["경기 후 스트레칭", "회복", "근육통", "쿨다운"],
    date: "2026-05-09",
    scheduledAt: "2026-05-09T05:00:00+09:00",
    updatedAt: "2026-12-25T08:00:00+09:00",
  },
  {
    id: "match-note-template-guide",
    title: "테니스 경기 노트 작성법 — 실력 향상이 보이는 기록",
    excerpt:
      "경기 노트는 감상문이 아니라 다음 연습 주제를 뽑는 도구입니다. 실점 패턴과 성공 패턴을 짧게 남기세요.",
    category: "훈련 가이드",
    tags: ["경기 노트", "복기", "훈련 계획", "분석"],
    date: "2026-05-09",
    scheduledAt: "2026-05-09T10:00:00+09:00",
  },
  {
    id: "return-serve-short-backswing-guide",
    title: "서브 리턴 짧은 백스윙 — 빠른 공을 막는 기준",
    excerpt:
      "강한 서브를 리턴할 때는 크게 휘두르지 말고 어깨 회전과 라켓면 각도로 깊이를 만드는 것이 우선입니다.",
    category: "기술 가이드",
    tags: ["서브 리턴", "백스윙", "리턴 위치", "반응"],
    date: "2026-05-09",
    scheduledAt: "2026-05-09T15:00:00+09:00",
  },
  {
    id: "lob-defense-transition-guide",
    title: "로브 수비 전환 가이드 — 밀릴 때 다시 중립 만들기",
    excerpt:
      "로브는 도망가는 샷이 아니라 시간을 되찾는 샷입니다. 높이, 깊이, 회복 위치를 함께 설계해야 합니다.",
    category: "전술 가이드",
    tags: ["로브", "수비", "전환", "복식"],
    date: "2026-05-09",
    scheduledAt: "2026-05-09T20:00:00+09:00",
  },
  {
    id: "drop-shot-selection-guide",
    title: "드롭샷 선택 가이드 — 성공하는 상황과 버릴 상황",
    excerpt:
      "드롭샷은 기술보다 상황 판단이 먼저입니다. 상대 위치, 내 균형, 이전 샷 깊이가 맞을 때만 선택하세요.",
    category: "전술 가이드",
    tags: ["드롭샷", "전술", "상황 판단", "터치"],
    date: "2026-05-10",
    scheduledAt: "2026-05-10T01:00:00+09:00",
  },
  {
    id: "tournament-day-food-guide",
    title: "대회 당일 식사 가이드: 경기 시각에 맞춘 식사 시간표와 시험 기록표",
    excerpt: "Mayo Clinic의 운동 전후 식사 시간 기준(큰 식사 3~4시간 전, 간식 1~3시간 전, 경기 뒤 2시간 안)을 대회 일정에 옮기고, 경기 사이 대기 시간에 고르는 법, NHS의 균형 식사·음료 안내, 연습 경기 날 미리 시험할 기록표를 정리했습니다. 섭취량 목표와 보충제는 다루지 않습니다.",
    category: "건강 & 피트니스",
    tags: ["대회 식사", "경기 전 식사", "수분 보충", "동호인 대회"],
    date: "2026-05-10",
    scheduledAt: "2026-05-10T06:00:00+09:00",
    updatedAt: "2026-12-25T15:00:00+09:00",
  },
  {
    id: "rain-day-indoor-training-guide",
    title: "비 오는 날 실내 훈련 — 감각을 잃지 않는 30분 루틴",
    excerpt:
      "비 때문에 코트를 못 잡아도 풋워크, 라켓면, 코어 회전은 실내에서 유지할 수 있습니다. 짧고 안전한 루틴입니다.",
    category: "훈련 가이드",
    tags: ["실내 훈련", "비 오는 날", "풋워크", "라켓면"],
    date: "2026-05-10",
    scheduledAt: "2026-05-10T11:00:00+09:00",
  },
  {
    id: "string-replacement-cycle-guide",
    title: "스트링 교체 주기 가이드 — 제조사 경험칙 두 가지와 내 기록으로 정하기",
    excerpt: "Wilson·Tennis Australia의 '주당 횟수만큼 1년에' 경험칙과 Babolat의 3개월 권장을 나란히 놓고, 내 플레이 횟수와 교체 기록으로 주기를 정하는 방법을 정리했습니다.",
    category: "장비 가이드",
    tags: ["스트링 교체", "교체 주기", "텐션", "라켓 관리"],
    date: "2026-05-10",
    scheduledAt: "2026-05-10T16:00:00+09:00",
    updatedAt: "2026-12-26T12:34:00+09:00",
  },
  {
    id: "grip-size-check-guide",
    title: "그립 사이즈 확인법: 자 측정·손가락 검사와 사이즈 표",
    excerpt: "LTA의 자 측정·검지 검사, ITF의 새끼손가락 검사로 그립 사이즈를 확인하는 법과 0~5번 둘레 표를 정리했습니다. 애매하면 작은 쪽을 고르고 오버그립으로 굵기를 더하세요. 손목이 이미 아프다면 사이즈보다 진료가 먼저입니다.",
    category: "장비 가이드",
    tags: ["그립 사이즈", "라켓 선택", "오버그립", "장비 가이드", "손목"],
    date: "2026-05-10",
    scheduledAt: "2026-05-10T21:00:00+09:00",
    updatedAt: "2026-12-25T05:00:00+09:00",
  },
  {
    id: "slice-backhand-control-guide",
    title: "슬라이스 백핸드 컨트롤 — 낮고 길게 보내는 기준",
    excerpt:
      "슬라이스는 깎는 힘보다 라켓면 안정과 전진 이동이 중요합니다. 낮은 탄도와 깊이를 만드는 순서를 정리했습니다.",
    category: "기술 가이드",
    tags: ["슬라이스", "백핸드", "컨트롤", "수비"],
    date: "2026-05-11",
    scheduledAt: "2026-05-11T02:00:00+09:00",
  },
  {
    id: "junior-parent-tennis-guide",
    title: "주니어 테니스 부모 가이드: 레슨을 고르기 전에 확인할 안전·소통 기준",
    excerpt: "개인 레슨 장소, 코치와 아이의 연락 방식, 아플 때 멈추는 약속을 먼저 물어보세요. USTA Safe Play 항목을 옮긴 상담 질문표, NHS·AAP 활동 기준, 보건복지부의 아동학대 신고 안내(112)를 정리했습니다.",
    category: "입문 가이드",
    tags: ["주니어 테니스", "부모 가이드", "아동 보호", "레슨 고르기"],
    date: "2026-05-11",
    scheduledAt: "2026-05-11T07:00:00+09:00",
    updatedAt: "2026-12-25T08:00:00+09:00",
  },
  {
    id: "senior-tennis-injury-safe-guide",
    title: "시니어 테니스 부상 안전 가이드 — 한 주 구성, 멈춤 기준, 다쳤을 때 판단",
    excerpt: "꾸준히 치는 시니어를 위해 NHS·CDC의 65세 이상 신체활동 지침으로 한 주를 구성하고, 치는 중 통증이 생기면 그날은 멈추는 기준, NHS 삠·근육 손상 안내에 따른 GP·111·999 단계와 경기 뒤 기록 항목을 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["시니어 테니스", "부상 예방", "운동 강도", "진료 기준"],
    date: "2026-05-11",
    scheduledAt: "2026-05-11T12:00:00+09:00",
    updatedAt: "2026-12-25T12:00:00+09:00",
  },
  {
    id: "tennis-club-fee-split-guide",
    title: "테니스 동호회 회비 기준: 대관비·공값·게스트비를 나눠 계산하기",
    excerpt: "회비를 대관비, 공값, 게스트비, 예비비, 환불로 나눠 적는 장부 구분과, 공공 코트 요금표(2026년 12월 26일 확인)로 1회 운영비를 계산하는 순서, 시설 인원 기준에 맞춘 게스트비 정하기를 정리했습니다.",
    category: "동호회 운영",
    tags: ["테니스 동호회", "회비", "대관비", "게스트비"],
    date: "2026-05-11",
    scheduledAt: "2026-05-11T17:20:00+09:00",
    updatedAt: "2026-12-26T09:00:00+09:00",
  },
  {
    id: "tennis-travel-court-finder-guide",
    title: "테니스 여행 코트 찾기 — 출장·휴가 중 예약 기준",
    excerpt:
      "출장이나 휴가 중 코트를 잡을 때는 거리보다 예약 확정성, 장비 이동, 샤워·주차, 취소 규정을 먼저 확인해야 합니다.",
    category: "여행 가이드",
    tags: ["테니스 여행", "코트 예약", "출장 테니스", "휴가 운동"],
    date: "2026-05-11",
    scheduledAt: "2026-05-11T22:35:00+09:00",
  },
  {
    id: "tennis-video-review-checklist",
    title: "테니스 영상 촬영 체크리스트 — 각도·삼각대·복습 기준",
    excerpt:
      "테니스 영상은 멋진 장면보다 반복 실수를 찾는 도구입니다. 코트 뒤 중앙 각도, 휴대폰 세팅, 10분 복습 기준까지 정리했습니다.",
    category: "훈련 가이드",
    tags: ["테니스 영상 촬영", "경기 복기", "스윙 분석", "연습 기록"],
    date: "2026-05-12",
    scheduledAt: "2026-05-12T03:45:00+09:00",
  },
  {
    id: "night-tennis-visibility-timing-guide",
    title: "야간 테니스 적응 가이드 — 조명·시야·타이밍 기준",
    excerpt:
      "야간 코트에서 공이 늦게 보일 때는 조명, 배경, 준비 타이밍을 함께 조정해야 합니다. 첫 10분 적응 루틴과 경기 운영 기준을 정리했습니다.",
    category: "훈련 가이드",
    tags: ["야간 테니스", "조명 적응", "시야 훈련", "경기 운영"],
    date: "2026-05-12",
    scheduledAt: "2026-05-12T08:55:00+09:00",
  },
  {
    id: "tennis-beginner-30day-practice-order",
    title: "테니스 입문 첫 30일 연습 순서, 지금 내 실력에 맞는 선택일까?",
    excerpt:
      "테니스 입문 첫 달은 강한 샷보다 준비 자세, 짧은 랠리, 서브 루틴, 기본 규칙을 순서대로 익히는 기간입니다.",
    category: "입문 가이드",
    tags: ["테니스 입문", "30일 연습", "초보 루틴", "테니스 기본기"],
    date: "2026-05-13",
    scheduledAt: "2026-05-13T05:10:00+09:00",
  },
  {
    id: "forehand-spin-flat-selection-guide",
    title: "포핸드 스핀과 플랫 선택 기준 단계별로 잡는 법",
    excerpt:
      "포핸드 스핀과 플랫은 기술 취향이 아니라 위치, 타점, 상대 위치, 점수 상황에 따라 고르는 선택지입니다.",
    category: "전술 가이드",
    tags: ["포핸드", "탑스핀", "플랫", "샷 선택"],
    date: "2026-05-13",
    scheduledAt: "2026-05-13T10:10:00+09:00",
  },
  {
    id: "backhand-wrist-pain-posture-beginner-intermediate",
    title: "백핸드 손목 부담 점검, 초보와 중급자가 다르게 볼 자세",
    excerpt: "ITF는 양손 백핸드 선수의 비주력 손목에 힘줄 부상이 흔하다고 설명합니다. 타점, 힘을 만드는 곳, 짧은 크로스 백핸드를 단계별로 점검하고, 백핸드를 칠 때 아프면 멈춘 뒤 진료 기준을 확인하세요.",
    category: "건강 & 피트니스",
    tags: ["백핸드", "손목 통증", "양손 백핸드", "자세 점검", "진료 기준"],
    date: "2026-05-13",
    scheduledAt: "2026-05-13T15:10:00+09:00",
    updatedAt: "2026-12-25T05:00:00+09:00",
  },
  {
    id: "serve-placement-over-speed-match-strategy",
    title: "서브 속도보다 중요한 코스 전략 실제 경기에서 바꿔본 결과",
    excerpt:
      "서브는 빠르기보다 목표 코스와 다음 샷이 중요합니다. 와이드, 바디, T 코스를 경기 상황별로 쓰는 기준을 정리했습니다.",
    category: "전술 가이드",
    tags: ["서브 전략", "서브 코스", "경기 운영", "테니스 전술"],
    date: "2026-05-13",
    scheduledAt: "2026-05-13T20:10:00+09:00",
  },
  {
    id: "return-split-step-timing-record-check",
    title: "리턴 스플릿 스텝 타이밍 기록으로 확인하는 방법",
    excerpt:
      "리턴 스플릿 스텝은 감보다 기록이 빠릅니다. 상대 임팩트, 착지, 첫 발, 타점을 영상과 체크표로 확인하는 방법입니다.",
    category: "훈련 가이드",
    tags: ["리턴", "스플릿 스텝", "타이밍", "경기 기록"],
    date: "2026-05-14",
    scheduledAt: "2026-05-14T01:10:00+09:00",
  },
  {
    id: "side-step-crossover-difference-2026",
    title: "2026년 기준 사이드 스텝과 크로스오버 차이",
    excerpt:
      "사이드 스텝은 작은 조정과 균형, 크로스오버는 먼 거리 이동과 빠른 복귀에 강합니다. 코트 상황별 선택 기준입니다.",
    category: "훈련 가이드",
    tags: ["풋워크", "사이드 스텝", "크로스오버", "테니스 이동"],
    date: "2026-05-14",
    scheduledAt: "2026-05-14T06:10:00+09:00",
  },
  {
    id: "doubles-partner-signs-common-mistakes",
    title: "복식 파트너와 사인 정하는 법 자주 나오는 실수",
    excerpt:
      "복식 사인은 복잡할수록 좋은 게 아닙니다. 스테이, 포치, 서브 코스, 사인 취소 기준을 단순하게 맞추는 법입니다.",
    category: "전술 가이드",
    tags: ["복식", "파트너 사인", "네트 플레이", "복식 전략"],
    date: "2026-05-13",
    scheduledAt: "2026-05-13T00:00:00+09:00",
  },
  {
    id: "match-point-pressure-routine-checklist",
    title: "매치 포인트 긴장 줄이는 루틴 전 꼭 볼 체크리스트",
    excerpt:
      "매치 포인트 긴장은 없애는 게 아니라 줄이는 것입니다. 호흡, 점수 확인, 큰 타깃, 첫 샷 루틴을 체크하세요.",
    category: "멘탈 트레이닝",
    tags: ["매치 포인트", "멘탈 루틴", "긴장 완화", "경기 운영"],
    date: "2026-05-14",
    scheduledAt: "2026-05-14T16:10:00+09:00",
  },
  {
    id: "practice-good-match-collapse-change-timing",
    title: "연습 때 잘 치고 경기에서 무너지는 이유, 언제 바꿔야 할까?",
    excerpt:
      "연습 때 잘 치는데 경기에서 무너진다면 기술보다 조건을 바꿀 때일 수 있습니다. 점수, 선택, 루틴을 점검합니다.",
    category: "멘탈 트레이닝",
    tags: ["경기 멘탈", "연습 루틴", "실전 적응", "경기력"],
    date: "2026-05-14",
    scheduledAt: "2026-05-14T21:10:00+09:00",
  },
  {
    id: "junior-racket-length-weight-monthly-check",
    title: "주니어 라켓 한 달 점검 기록표: ITF 규칙의 공 단계별 길이로 보는 교체 판단",
    excerpt: "ITF 규칙 부록 VIII의 공 단계별 라켓 길이를 기준선으로, 한 달에 한 번 공 단계·제조사 표기 무게·준비 자세·아이의 말·통증을 적는 기록표와 바꿀지 판단하는 순서를 정리했습니다.",
    category: "장비 가이드",
    tags: ["주니어 라켓", "라켓 길이", "ITF 규칙", "월간 점검"],
    date: "2026-05-15",
    scheduledAt: "2026-05-15T02:10:00+09:00",
    updatedAt: "2026-12-25T08:00:00+09:00",
  },
  {
    id: "tennis-elbow-string-choice-traps",
    title: "엘보가 걱정될 때 스트링 선택에서 빠지기 쉬운 함정 5가지",
    excerpt: "공식 의료 자료는 스트링 재질이나 텐션 숫자를 처방하지 않습니다. 장비를 바꾸기 전에 피할 함정과, 장비보다 진료가 먼저인 기준을 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["테니스 엘보", "스트링 선택", "스트링 텐션", "장비 점검"],
    date: "2026-05-15",
    scheduledAt: "2026-05-15T07:10:00+09:00",
    updatedAt: "2026-12-24",
  },
  {
    id: "knee-friendly-tennis-shoe-selection",
    title: "무릎이 신경 쓰일 때 테니스화 고르기: 신발로 볼 것과 진료로 볼 것",
    excerpt: "무릎 때문에 테니스화를 바꾸려 한다면 AAOS가 설명하는 코트화의 특징과 맞춤 요령을 먼저 보고, 신발로 해결할 문제가 아닌 무릎 신호는 NHS 기준에 따라 진료로 넘기세요.",
    category: "장비 가이드",
    tags: ["테니스화", "무릎 통증", "신발 선택", "코트화"],
    date: "2026-05-15",
    scheduledAt: "2026-05-15T12:10:00+09:00",
    updatedAt: "2026-12-25T07:00:00+09:00",
  },
  {
    id: "shoulder-friendly-serve-prep-five-checks",
    title: "서브 치기 전 다섯 가지 확인: 어깨 상태에 맞춰 오늘 서브를 시작하는 법",
    excerpt: "서브 연습이나 경기 전에 오늘 어깨 상태, 몸 데우기, 첫 서브의 거리와 템포, 서브 양, 끝난 뒤 정리 다섯 가지를 확인하는 방법을 AAOS·ITF·NHS·Mayo Clinic·USTA 자료로 정리했습니다. 확인을 마쳐도 부상이 예방된다는 뜻은 아닙니다.",
    category: "건강 & 피트니스",
    tags: ["서브", "어깨 통증", "워밍업", "서브 준비"],
    date: "2026-05-15",
    scheduledAt: "2026-05-15T17:10:00+09:00",
    updatedAt: "2026-12-25T07:00:00+09:00",
  },
  {
    id: "summer-tennis-overheat-management",
    title: "여름 테니스 중 몸이 이상할 때: 열탈진 대처와 119를 불러야 할 신호",
    excerpt: "NHS와 질병관리청 안내로 정리한 코트 판단 순서입니다. 열탈진 신호와 네 가지 조치, 30분 기준, 즉시 119를 불러야 할 열사병 신호를 확인하세요.",
    category: "건강 & 피트니스",
    tags: ["여름 테니스", "열탈진", "열사병", "온열질환"],
    date: "2026-05-15",
    scheduledAt: "2026-05-15T22:10:00+09:00",
    updatedAt: "2026-12-24",
  },
  {
    id: "public-tennis-court-reservation-time-comparison",
    title: "공공 테니스장 예약 시간 비교: 시설마다 다른 예약 시작·결제 마감(2026년 12월 확인)",
    excerpt: "보라매·수락산·반포·어린이대공원 테니스장의 예약 시작 시점과 결제 기한을 운영기관 페이지로 비교하고, 초보와 중급 동호인이 내 시설 비교표를 채우는 순서를 정리했습니다.",
    category: "지역 정보",
    tags: ["공공 테니스장", "코트 예약", "예약 시작 시간", "결제 기한", "서울 테니스"],
    date: "2026-05-16",
    scheduledAt: "2026-05-16T03:10:00+09:00",
    updatedAt: "2026-12-28T18:43:00+09:00",
  },
  {
    id: "first-club-tournament-packing-lessons",
    title: "첫 동호회 대회 준비물 실제 경기에서 바꿔본 결과",
    excerpt:
      "첫 동호회 대회 준비물은 많이 챙기는 것이 아니라 대기 시간, 땀, 공백 경기, 긴장 상황을 기준으로 골라야 합니다.",
    category: "동호회 운영",
    tags: ["동호회 대회", "준비물", "첫 대회", "경기 운영"],
    date: "2026-05-16",
    scheduledAt: "2026-05-16T08:10:00+09:00",
  },
];

const scheduledPostSeedsPart2 = [
  {
    id: "tennis-beginner-serve-toss-check",
    title: "테니스 초보 서브 토스가 흔들릴 때 확인할 5가지 기준",
    excerpt:
      "서브 토스가 뒤로 빠지거나 너무 앞에 떨어질 때는 손목보다 시작 위치, 공을 놓는 높이, 리듬, 시선, 첫 스윙 강도를 먼저 점검해야 합니다.",
    category: "입문 가이드",
    tags: ["서브", "토스", "테니스 입문", "기초 교정"],
    date: "2026-05-16",
    scheduledAt: "2026-05-16T13:10:00+09:00",
  },
  {
    id: "weeknight-tennis-energy-control",
    title: "퇴근 후 야간 테니스 체력 배분법, 첫 세트부터 무너지지 않는 루틴",
    excerpt:
      "야간 테니스는 하루 피로가 남은 상태에서 시작하기 때문에 준비운동, 첫 랠리 강도, 수분 보충, 귀가 후 회복까지 한 번에 설계해야 합니다.",
    category: "건강 & 피트니스",
    tags: ["야간 테니스", "체력 관리", "회복", "동호회"],
    date: "2026-05-16",
    scheduledAt: "2026-05-16T18:10:00+09:00",
  },
  {
    id: "forehand-contact-point-late-fix",
    title: "포핸드 타점이 계속 늦을 때, 스윙보다 먼저 바꿀 준비 동작",
    excerpt:
      "포핸드 타점이 늦는 문제는 팔이 느린 것보다 스플릿 스텝, 유닛턴, 첫 발, 라켓 준비 높이가 늦어서 생기는 경우가 많습니다.",
    category: "테니스 레슨",
    tags: ["포핸드", "타점", "스윙 교정", "풋워크"],
    date: "2026-05-16",
    scheduledAt: "2026-05-16T23:10:00+09:00",
  },
  {
    id: "backhand-slice-depth-control",
    title: "백핸드 슬라이스가 짧아질 때 깊이와 낮은 탄도를 함께 잡는 법",
    excerpt:
      "슬라이스 백핸드는 깎는 느낌보다 라켓면 유지, 앞발 고정, 목표 높이, 팔로스루 방향이 깊이를 결정합니다.",
    category: "전술 가이드",
    tags: ["백핸드", "슬라이스", "컨트롤", "수비 전환"],
    date: "2026-05-17",
    scheduledAt: "2026-05-17T04:10:00+09:00",
  },
  {
    id: "doubles-net-player-positioning",
    title: "복식 네트 플레이어 위치 선정, 공을 안 쳐도 점수를 돕는 방법",
    excerpt:
      "복식에서 네트 플레이어는 발리 성공보다 상대 시야를 줄이고 리턴 코스를 압박하는 위치 선정이 먼저입니다.",
    category: "복식 운영",
    tags: ["복식", "네트 플레이", "포지션", "발리"],
    date: "2026-05-17",
    scheduledAt: "2026-05-17T09:10:00+09:00",
  },
  {
    id: "tennis-racket-balance-head-light-guide",
    title: "라켓 밸런스 헤드라이트·헤드헤비 표기 읽는 법과 시타 기록표",
    excerpt: "Wilson은 포인트, HEAD는 mm로 밸런스를 표시합니다. 두 제조사 자료로 표기 읽는 법을 정리하고, 시타 때 발리·리턴·랠리에서 확인할 장면을 기록표로 담았습니다.",
    category: "장비 가이드",
    tags: ["라켓", "밸런스", "헤드라이트", "라켓 스펙", "시타"],
    date: "2026-05-17",
    scheduledAt: "2026-05-17T14:10:00+09:00",
    updatedAt: "2026-12-26T12:34:00+09:00",
  },
  {
    id: "tennis-elbow-early-warning-signs",
    title: "테니스 엘보 초기 신호 체크리스트: 알아차렸을 때 줄일 것과 진료 기준",
    excerpt: "테니스 엘보는 서서히 시작됩니다. NHS가 드는 증상을 코트와 일상에서 확인하는 체크리스트와, 쉬어야 할 때와 진료로 넘어갈 기준을 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["테니스 엘보", "팔꿈치 통증", "초기 신호", "체크리스트"],
    date: "2026-05-17",
    scheduledAt: "2026-05-17T19:10:00+09:00",
    updatedAt: "2026-12-24",
  },
  {
    id: "tennis-match-warmup-five-minutes",
    title: "경기 전 5분 워밍업, 몸을 데우면서 상대를 읽는 순서",
    excerpt:
      "짧은 워밍업에서는 강하게 치는 것보다 발 움직임, 상대 백핸드 안정성, 네트 감각, 서브 리듬을 동시에 확인해야 합니다.",
    category: "경기 분석",
    tags: ["워밍업", "경기 운영", "상대 분석", "루틴"],
    date: "2026-05-18",
    scheduledAt: "2026-05-18T00:10:00+09:00",
  },
  {
    id: "serve-return-body-serve-plan",
    title: "바디 서브 리턴 대처법, 막히는 공을 중립으로 돌리는 기준",
    excerpt:
      "몸쪽 서브는 큰 백스윙으로 해결하기 어렵습니다. 짧은 준비, 몸 회전, 목표 깊이, 리턴 후 첫 발이 핵심입니다.",
    category: "전술 가이드",
    tags: ["리턴", "바디 서브", "서브 리턴", "경기 전략"],
    date: "2026-05-18",
    scheduledAt: "2026-05-18T05:10:00+09:00",
  },
  {
    id: "tennis-first-rally-goal-beginner",
    title: "초보 첫 랠리 목표, 예쁜 폼보다 공을 이어가는 기준",
    excerpt:
      "입문자는 강한 공보다 같은 높이와 같은 깊이를 반복하는 능력이 먼저입니다. 첫 랠리 목표를 낮추면 실력이 더 빨리 쌓입니다.",
    category: "입문 가이드",
    tags: ["테니스 초보", "랠리", "입문", "기초 연습"],
    date: "2026-05-18",
    scheduledAt: "2026-05-18T10:10:00+09:00",
  },
  {
    id: "clay-court-footwork-basic",
    title: "클레이 코트 풋워크 기본, 미끄러짐을 겁내지 않는 적응법",
    excerpt:
      "클레이에서는 멈추는 방식과 회복 스텝이 하드코트와 다릅니다. 작은 스텝, 균형, 공 뒤 공간 확보가 먼저입니다.",
    category: "전술 가이드",
    tags: ["클레이코트", "풋워크", "코트 적응", "밸런스"],
    date: "2026-05-18",
    scheduledAt: "2026-05-18T15:10:00+09:00",
  },
  {
    id: "hard-court-shoe-wear-pattern",
    title: "하드코트 테니스화 밑창 마모 기록법: 닳는 위치를 적고 교체를 판단하기",
    excerpt: "하드코트화는 마찰이 많은 부위를 두껍게 만든다고 제조사는 설명합니다. 밑창 사진을 같은 방법으로 기록하고, New Balance 기준으로 교체를 판단하는 방법과 다쳤을 때 NHS 진료 기준을 정리했습니다.",
    category: "장비 가이드",
    tags: ["테니스화", "하드코트", "밑창 마모", "신발 교체"],
    date: "2026-05-18",
    scheduledAt: "2026-05-18T20:10:00+09:00",
    updatedAt: "2026-12-26T12:47:00+09:00",
  },
  {
    id: "tennis-practice-journal-template",
    title: "테니스 연습일지 템플릿, 잘 친 날보다 배운 날을 남기는 법",
    excerpt:
      "연습일지는 감상이 아니라 반복 가능한 기준을 남기는 도구입니다. 오늘의 목표, 흔들린 패턴, 다음 연습 과제를 짧게 기록합니다.",
    category: "훈련 가이드",
    tags: ["연습일지", "훈련 계획", "기록", "실력 향상"],
    date: "2026-05-19",
    scheduledAt: "2026-05-19T01:10:00+09:00",
  },
  {
    id: "tennis-lob-when-to-use",
    title: "로브를 써야 하는 순간과 버려야 하는 순간, 복식 기준으로 정리",
    excerpt:
      "로브는 도망가는 공이 아니라 상대 전진을 흔드는 선택지입니다. 위치, 상대 발리 수준, 바람, 코트 여백을 보고 써야 합니다.",
    category: "복식 운영",
    tags: ["로브", "복식", "전술", "수비 전환"],
    date: "2026-05-19",
    scheduledAt: "2026-05-19T06:10:00+09:00",
  },
  {
    id: "tennis-drop-shot-beginner-risk",
    title: "드롭샷을 초보가 자주 실패하는 이유, 기술보다 상황 판단이 먼저",
    excerpt:
      "드롭샷은 손목 감각보다 상대 위치와 내 균형이 먼저입니다. 불리한 자세에서 쓰면 멋진 샷이 아니라 실점이 됩니다.",
    category: "전술 가이드",
    tags: ["드롭샷", "상황 판단", "전술", "초보 실수"],
    date: "2026-05-19",
    scheduledAt: "2026-05-19T11:10:00+09:00",
  },
  {
    id: "tennis-string-dead-feel-check",
    title: "스트링이 죽었다는 느낌 — 끊어지기 전에 확인하는 체크포인트 5가지",
    excerpt: "Wilson이 꼽은 마모 신호(노칭, 보풀, 단단하고 죽은 느낌)와 텐션 저하의 영향을 바탕으로, 라켓을 들고 1분 안에 보는 점검표와 경기 뒤 기록 칸을 정리했습니다.",
    category: "장비 가이드",
    tags: ["스트링", "스트링 점검", "교체 신호", "라켓 관리"],
    date: "2026-05-19",
    scheduledAt: "2026-05-19T16:10:00+09:00",
    updatedAt: "2026-12-26T12:34:00+09:00",
  },
  {
    id: "tennis-grip-pressure-relax",
    title: "그립을 너무 세게 잡는 습관, 힘을 빼도 공이 밀리지 않게 하는 법",
    excerpt:
      "그립 압력이 높으면 손목과 팔꿈치 부담이 커지고 라켓 헤드가 늦어집니다. 준비 단계와 임팩트 순간을 나눠 조절합니다.",
    category: "테니스 레슨",
    tags: ["그립", "손목", "힘 빼기", "스윙 교정"],
    date: "2026-05-19",
    scheduledAt: "2026-05-19T21:10:00+09:00",
  },
  {
    id: "tennis-serve-second-safe-target",
    title: "세컨드 서브 안전 코스, 더 약하게 치지 않고 확률 올리는 방법",
    excerpt:
      "세컨드 서브는 속도를 빼는 샷이 아니라 회전과 목표 지점을 분명히 하는 샷입니다. 안전 코스와 루틴을 정해야 합니다.",
    category: "전술 가이드",
    tags: ["세컨드 서브", "서브", "코스", "경기 운영"],
    date: "2026-05-20",
    scheduledAt: "2026-05-20T02:10:00+09:00",
  },
  {
    id: "tennis-rally-depth-two-meter-rule",
    title: "랠리 깊이 연습: 베이스라인 안쪽 2미터 목표 띠로 기록하는 법",
    excerpt: "'2미터 규칙'은 경기 규칙이 아니라 연습 기준입니다. ITF 규칙의 코트 치수로 목표 띠 위치를 잡고, 떨어진 구역을 세어 기록하는 방법과 양식을 정리했습니다.",
    category: "훈련 가이드",
    tags: ["랠리", "깊이", "훈련", "컨트롤"],
    date: "2026-05-20",
    scheduledAt: "2026-05-20T07:10:00+09:00",
    updatedAt: "2026-12-26",
  },
  {
    id: "tennis-volley-ready-position",
    title: "발리 준비 자세가 늦을 때, 라켓보다 발을 먼저 멈추는 이유",
    excerpt:
      "발리는 손 기술처럼 보이지만 늦는 문제는 대부분 몸이 아직 움직이는 상태에서 맞기 때문에 생깁니다.",
    category: "테니스 레슨",
    tags: ["발리", "네트 플레이", "준비 자세", "복식"],
    date: "2026-05-20",
    scheduledAt: "2026-05-20T12:10:00+09:00",
  },
  {
    id: "tennis-singles-court-position-recovery",
    title: "단식 코트 포지션 회복, 좋은 샷 치고도 다음 공에 늦는 이유",
    excerpt:
      "단식에서는 샷의 품질만큼 회복 위치가 중요합니다. 크로스, 다운더라인, 짧은 공 이후 돌아갈 위치가 달라집니다.",
    category: "전술 가이드",
    tags: ["단식", "코트 포지션", "회복", "전술"],
    date: "2026-05-20",
    scheduledAt: "2026-05-20T17:10:00+09:00",
  },
  {
    id: "tennis-doubles-serve-plus-one",
    title: "복식 서브 플러스 원, 첫 발리까지 미리 정하는 경기 운영",
    excerpt:
      "복식 서브 게임은 서브 하나로 끝나지 않습니다. 파트너 위치, 리턴 예상, 첫 발리 목표를 같이 정해야 합니다.",
    category: "복식 운영",
    tags: ["복식", "서브 게임", "발리", "파트너"],
    date: "2026-05-20",
    scheduledAt: "2026-05-20T22:10:00+09:00",
  },
  {
    id: "tennis-tournament-night-before",
    title: "동호회 대회 전날 체크리스트: 짐, 이동 계획, 수면 습관",
    excerpt: "대회 전날 오후에는 요강과 이동 계획을, 저녁에는 짐 확인표를 끝내고, 잠들기 전에는 NHS가 권하는 수면 습관을 지키는 순서로 정리했습니다. 라켓을 두 자루 챙기는 이유는 ITF 2026 규칙 조항으로 확인했습니다.",
    category: "동호회 운영",
    tags: ["동호회 대회", "준비물", "컨디션", "체크리스트"],
    date: "2026-05-21",
    scheduledAt: "2026-05-21T03:10:00+09:00",
    updatedAt: "2026-12-26T08:34:00+09:00",
  },
  {
    id: "tennis-hydration-before-cramp",
    title: "쥐 나기 전 수분 보충법 — 물만으로 부족할 수 있는 이유와 멈춰야 할 신호",
    excerpt: "테니스 중 다리 경련은 근육 부담, 더위, 수분 부족이 얽힐 수 있습니다. 물 마시는 법, 경련 상황별 대응, 진료와 119 기준을 공식 자료로 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["수분 보충", "경련", "여름 테니스", "온열질환"],
    date: "2026-05-21",
    scheduledAt: "2026-05-21T08:10:00+09:00",
  },
  {
    id: "tennis-shoulder-serve-volume",
    title: "어깨가 무거운 날 서브 연습: 개수 대신 묶음마다 멈출지 정하는 법",
    excerpt: "공식 자료에는 서브 개수 기준이 없습니다. 통증을 키우지 않는다는 NHS·Mayo Clinic 원칙으로 묶음별 멈춤 규칙과 기록표, 진료를 받아야 할 신호를 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["어깨 통증", "서브 연습", "연습량", "진료 기준"],
    date: "2026-05-21",
    scheduledAt: "2026-05-21T13:10:00+09:00",
    updatedAt: "2026-12-24",
  },
  {
    id: "tennis-beginner-lesson-review",
    title: "레슨 받고 바로 까먹는 초보를 위한 복습 순서",
    excerpt:
      "레슨 복습은 배운 동작 전체를 다시 하는 것이 아니라 코치가 가장 많이 말한 한 문장을 다음 연습 목표로 바꾸는 일입니다.",
    category: "입문 가이드",
    tags: ["레슨", "초보", "복습", "훈련 루틴"],
    date: "2026-05-21",
    scheduledAt: "2026-05-21T18:10:00+09:00",
  },
  {
    id: "tennis-high-ball-forehand",
    title: "높게 튀는 공 포핸드 처리, 내려올 때까지 기다리면 늦는 이유",
    excerpt:
      "높은 공은 힘으로 누르기보다 위치를 먼저 잡아야 합니다. 라이징, 어깨 높이, 뒤로 물러나는 선택을 구분합니다.",
    category: "테니스 레슨",
    tags: ["포핸드", "높은 공", "라이징", "타점"],
    date: "2026-05-21",
    scheduledAt: "2026-05-21T23:10:00+09:00",
  },
  {
    id: "tennis-windy-day-adjustment",
    title: "바람 부는 날 테니스 운영법, 평소 샷을 고집하면 흔들리는 이유",
    excerpt:
      "바람이 강한 날에는 목표 높이, 스핀량, 서브 토스, 로브 선택이 달라져야 합니다. 환경에 맞춰 실수를 줄입니다.",
    category: "경기 분석",
    tags: ["바람", "경기 운영", "코트 환경", "전술"],
    date: "2026-05-22",
    scheduledAt: "2026-05-22T04:10:00+09:00",
  },
  {
    id: "tennis-rain-delay-routine",
    title: "비 예보 있는 날 테니스 일정 조정, 취소와 대체훈련 기준",
    excerpt:
      "비 오는 날에는 코트 상태, 이동 시간, 미끄러짐 위험, 실내 대체훈련을 함께 판단해야 합니다.",
    category: "동호회 운영",
    tags: ["비 예보", "일정 조정", "실내 훈련", "코트 관리"],
    date: "2026-05-22",
    scheduledAt: "2026-05-22T09:10:00+09:00",
  },
  {
    id: "tennis-camera-angle-practice",
    title: "테니스 영상 촬영 각도, 폼보다 타점과 발을 보이게 찍는 법",
    excerpt:
      "영상 복습은 예쁜 장면을 남기는 일이 아닙니다. 베이스라인 뒤, 측면, 대각선 각도별로 확인할 문제가 다릅니다.",
    category: "훈련 가이드",
    tags: ["영상 촬영", "복습", "스윙 분석", "훈련"],
    date: "2026-05-22",
    scheduledAt: "2026-05-22T14:10:00+09:00",
  },
  {
    id: "tennis-footwork-split-step-audio",
    title: "스플릿 스텝 타이밍을 소리로 맞추는 연습법",
    excerpt:
      "상대 임팩트 순간에 맞춰 착지하는 감각은 눈보다 소리로 잡으면 더 쉬워집니다. 짧은 리듬 훈련으로 반응을 바꿉니다.",
    category: "훈련 가이드",
    tags: ["스플릿 스텝", "풋워크", "반응", "훈련"],
    date: "2026-05-22",
    scheduledAt: "2026-05-22T19:10:00+09:00",
  },
  {
    id: "tennis-lefty-opponent-pattern",
    title: "왼손잡이 상대를 만났을 때 리턴과 랠리 패턴 바꾸는 법",
    excerpt:
      "왼손잡이 상대는 서브 회전과 포핸드 위치가 다릅니다. 익숙한 방향만 고집하면 첫 게임부터 늦어집니다.",
    category: "경기 분석",
    tags: ["왼손잡이", "상대 분석", "리턴", "전술"],
    date: "2026-05-23",
    scheduledAt: "2026-05-23T00:10:00+09:00",
  },
  {
    id: "tennis-moonball-response",
    title: "문볼 상대 대처법, 조급하게 때리지 않고 압박하는 순서",
    excerpt:
      "높고 느린 공이 반복되면 성급한 공격보다 위치 선점과 깊이 유지가 먼저입니다. 네트 전진 타이밍을 정해야 합니다.",
    category: "전술 가이드",
    tags: ["문볼", "전술", "랠리", "멘탈"],
    date: "2026-05-23",
    scheduledAt: "2026-05-23T05:10:00+09:00",
  },
  {
    id: "tennis-approach-shot-target",
    title: "어프로치 샷 목표 지점, 네트로 나가도 쉽게 뚫리는 이유",
    excerpt:
      "어프로치는 강한 공보다 상대를 움직이게 하는 깊이와 방향이 중요합니다. 들어가는 발과 다음 발리를 같이 봅니다.",
    category: "전술 가이드",
    tags: ["어프로치", "네트 플레이", "전술", "발리"],
    date: "2026-05-23",
    scheduledAt: "2026-05-23T10:10:00+09:00",
  },
  {
    id: "tennis-overgrip-sweaty-hands",
    title: "손에 땀이 많은 사람의 오버그립 선택, 미끄럼을 줄이는 기준",
    excerpt:
      "오버그립은 색보다 흡습력, 두께, 교체 주기, 경기 중 예비 그립 준비가 중요합니다.",
    category: "장비 가이드",
    tags: ["오버그립", "그립", "장비 관리", "여름 테니스"],
    date: "2026-05-23",
    scheduledAt: "2026-05-23T15:10:00+09:00",
  },
  {
    id: "tennis-bag-match-day-setup",
    title: "테니스 가방 경기일 세팅, 자주 빠뜨리는 준비물과 배치법",
    excerpt:
      "경기일 가방은 많이 넣는 것보다 바로 꺼낼 수 있게 나누는 것이 중요합니다. 라켓, 물, 그립, 응급용품을 구역별로 둡니다.",
    category: "동호회 운영",
    tags: ["테니스 가방", "준비물", "대회", "동호회"],
    date: "2026-05-23",
    scheduledAt: "2026-05-23T20:10:00+09:00",
  },
  {
    id: "tennis-partner-communication-after-error",
    title: "복식 파트너가 실수했을 때 분위기를 살리는 말과 피해야 할 말",
    excerpt:
      "복식 커뮤니케이션은 조언보다 안정감이 먼저입니다. 실점 직후 말 한마디가 다음 포인트 선택을 바꿉니다.",
    category: "복식 운영",
    tags: ["복식", "파트너", "멘탈", "커뮤니케이션"],
    date: "2026-05-24",
    scheduledAt: "2026-05-24T01:10:00+09:00",
  },
  {
    id: "tennis-tiebreak-first-four-points",
    title: "타이브레이크 첫 4포인트 운영, 공격보다 실수 관리가 먼저인 이유",
    excerpt:
      "타이브레이크는 흐름이 빠르게 바뀝니다. 첫 4포인트에서 서브 코스, 리턴 깊이, 무리한 위너 시도를 관리해야 합니다.",
    category: "경기 분석",
    tags: ["타이브레이크", "경기 운영", "멘탈", "전술"],
    date: "2026-05-24",
    scheduledAt: "2026-05-24T06:10:00+09:00",
  },
  {
    id: "tennis-cooldown-after-night-match",
    title: "야간 경기 후 쿨다운 루틴, 다음 날 몸이 무겁지 않게 정리하기",
    excerpt:
      "밤 경기 후 바로 앉거나 씻고 끝내면 다음 날 피로가 크게 남습니다. 짧은 걷기, 수분, 종아리와 엉덩이 정리가 필요합니다.",
    category: "건강 & 피트니스",
    tags: ["쿨다운", "야간 테니스", "회복", "스트레칭"],
    date: "2026-05-24",
    scheduledAt: "2026-05-24T11:10:00+09:00",
  },
  {
    id: "tennis-next-racket-upgrade-timing",
    title: "다음 라켓으로 바꿀 타이밍: 손상, 줄 상태, 같은 조건 비교 순서로 판단하기",
    excerpt: "라켓을 바꾸기 전에 균열 같은 손상, 오래된 줄, 그날의 컨디션을 먼저 분리하세요. USTA·Wilson·Yonex 자료로 확인 순서와 판단표를 정리했습니다.",
    category: "장비 가이드",
    tags: ["라켓 교체", "장비 선택", "스트링", "라켓 점검"],
    date: "2026-05-24",
    scheduledAt: "2026-05-24T16:10:00+09:00",
    updatedAt: "2026-12-26T12:34:00+09:00",
  },
];

const scheduledPostSeedsPart3 = [
  {
    id: "tennis-serve-toss-control-beginner-checklist",
    title: "서브 토스 처음 배울 때 확인할 6가지 체크포인트",
    excerpt: "출발 자세, 공을 드는 손과 쥐는 법, 올리는 곳, 놓는 시점, 나쁜 토스를 잡아도 되는지, 혼자 연습하는 법까지 ITF 2026 규칙과 USTA·LTA 코치 설명에 맞춰 처음 토스를 배울 때의 점검표로 정리했습니다.",
    category: "입문 가이드",
    tags: ["서브", "서브 토스", "입문", "서브 규칙", "초보 체크리스트"],
    updatedAt: "2026-12-29T14:09:31+09:00",
  },
  {
    id: "tennis-serve-toss-control-common-mistakes",
    title: "서브 토스가 자꾸 흔들리는 사람들의 공통 실수 6가지",
    excerpt: "손바닥으로 밀어 올리기, 꽉 쥐기, 놓는 순간이 매번 다른 동작 실수는 USTA 코치 설명으로, 나쁜 토스 억지로 치기, 풋폴트, 렛에 대한 착각은 ITF 2026 규칙으로 나눠 다음 연습에서 바꿀 동작 하나씩을 정리했습니다.",
    category: "입문 가이드",
    tags: ["서브", "서브 토스", "풋폴트", "서브 규칙", "자주 하는 실수"],
    updatedAt: "2026-12-29T14:09:31+09:00",
  },
  {
    id: "tennis-serve-toss-control-practice-routine",
    title: "서브 토스 20분 연습 순서: 떨어뜨리기, 루틴 붙이기, 25초 실전",
    excerpt: "토스 떨어뜨리기 5분, 루틴을 붙인 서브 10분, ITF 규칙의 25초 안에 치는 서브 5분으로 짠 20분 연습 순서입니다. USTA 서브 자료와 ITF 2026 규칙을 근거로 정리했습니다.",
    category: "입문 가이드",
    tags: ["서브 토스", "연습 루틴", "서브 루틴", "20분 연습", "ITF 규칙"],
    updatedAt: "2026-12-29T14:08:22+09:00",
  },
  {
    id: "tennis-serve-toss-control-match-application",
    title: "경기 중 서브 토스가 흔들릴 때 판단하는 기준",
    excerpt: "토스를 잡고 다시 해도 폴트가 아니라는 규칙, 25초가 첫 서브까지 흐른다는 점, 리시버가 준비되지 않았을 때의 렛, 풋폴트를 ITF 2026 규칙으로 확인하고, 바람·해·조명 같은 경기 중 상황별 판단은 편집부 제안으로 나눠 정리했습니다.",
    category: "입문 가이드",
    tags: ["서브", "서브 토스", "실전 적용", "서브 규칙", "25초 규칙"],
    updatedAt: "2026-12-29T14:09:31+09:00",
  },
  {
    id: "tennis-serve-toss-control-comparison-guide",
    title: "서브 토스 비교: 구질별 위치와 단계별 우선순위",
    excerpt: "플랫은 몸 바로 앞, 슬라이스는 옆으로 조금, 킥은 머리 위 뒤쪽이라는 LTA 코치의 설명을 바탕으로, 토스 위치 하나를 먼저 일정하게 만들지 구질별 위치로 넘어갈지 비교해 정리했습니다.",
    category: "입문 가이드",
    tags: ["서브", "서브 토스", "킥 서브", "슬라이스 서브", "비교 가이드"],
    updatedAt: "2026-12-29T14:09:31+09:00",
  },
  {
    id: "tennis-serve-toss-control-record-metrics",
    title: "서브 토스 기록표: 몇 주 동안 같은 방식으로 세는 세 칸",
    excerpt: "떨어진 위치, 다시 던지기, 루틴 완료 세 칸만 같은 방식으로 세는 서브 토스 주간 기록표입니다. USTA 서브 자료와 ITF 2026 규칙에 맞춰 무엇을 셀지 정했고, 기준 성공률은 제시하지 않습니다.",
    category: "입문 가이드",
    tags: ["서브 토스", "기록표", "연습 기록", "서브 루틴", "ITF 규칙"],
    updatedAt: "2026-12-29T14:08:22+09:00",
  },
  {
    id: "tennis-serve-toss-control-partner-drill",
    title: "서브 토스 파트너 드릴: 관찰자가 볼 두 가지와 15분 3단계",
    excerpt: "한 사람은 토스, 한 사람은 관찰자가 되어 떨어진 위치 짚기, 루틴 순서 보기, 연속 타깃 서브로 15분 동안 점검하는 방법입니다. USTA 자료와 ITF 2026 규칙을 근거로 정리했습니다.",
    category: "입문 가이드",
    tags: ["서브 토스", "파트너 드릴", "2인 연습", "연속 타깃", "USTA"],
    updatedAt: "2026-12-29T14:08:22+09:00",
  },
  {
    id: "tennis-serve-toss-control-equipment-setup",
    title: "서브 토스 전 손과 라켓 점검: 공 쥐기, 그립, 부착물 규칙",
    excerpt: "토스하는 공을 쥐는 법, 두 번째 공, 컨티넨탈 그립, 진동 방지 장치 위치(ITF 제4조 사례 3), 프레임 전용 무게 분산 부착물(부록 II), 서는 자리까지 서브 전 장비·준비 점검표로 정리했습니다.",
    category: "입문 가이드",
    tags: ["서브", "서브 토스", "서브 그립", "진동 방지 장치", "테니스 장비"],
    updatedAt: "2026-12-29T14:20:01+09:00",
  },
  {
    id: "tennis-serve-toss-control-pressure-situation",
    title: "중요한 점수에서 서브 토스: 잡고 다시 던지기와 평소 루틴",
    excerpt: "브레이크포인트처럼 중요한 점수에서 규칙이 허용하는 토스 다시 던지기, 25초 시간 한도, 점수와 상관없는 서브 루틴, 연습용 연속 타깃 드릴을 ITF 2026 규칙과 USTA 자료로 정리했습니다.",
    category: "입문 가이드",
    tags: ["서브 토스", "브레이크포인트", "서브 루틴", "ITF 규칙", "연속 타깃 드릴"],
    updatedAt: "2026-12-29T14:08:22+09:00",
  },
  {
    id: "tennis-serve-toss-control-monthly-review",
    title: "서브 토스 월간 점검: 한 달 기록을 30분 안에 다시 보는 순서",
    excerpt: "한 달 치 토스 기록을 모으기·세기·원인 찾기·다음 달 계획 순서로 30분 안에 점검하는 방법입니다. 돌아보기 원칙은 USTA 경기 후 안내, 서브 규칙은 ITF 2026 규칙 기준입니다.",
    category: "입문 가이드",
    tags: ["서브 토스", "월간 점검", "기록 돌아보기", "연습 계획", "USTA"],
    updatedAt: "2026-12-29T14:08:22+09:00",
  },
  {
    id: "tennis-second-serve-spin-beginner-checklist",
    title: "세컨드 서브 회전, 처음 배울 때 확인할 것들",
    excerpt:
      "세컨드 서브에 회전을 처음 넣어보는 단계라면 파워보다 안전한 궤적을 먼저 만드는 것이 중요합니다. 시작 전에 확인할 기본 항목을 정리했습니다.",
    category: "전술 가이드",
    tags: ["세컨드 서브", "회전", "서브", "경기 운영", "초보가"],
  },
  {
    id: "tennis-second-serve-spin-common-mistakes",
    title: "세컨드 서브 회전이 안 걸리는 사람들의 흔한 실수",
    excerpt:
      "회전을 넣어보려 해도 매번 밋밋하게 들어가거나 손목에 무리가 간다면 몇 가지 반복되는 습관 때문일 수 있습니다. 자주 나오는 실수를 정리했습니다.",
    category: "전술 가이드",
    tags: ["세컨드 서브", "회전", "서브", "경기 운영", "자주"],
  },
  {
    id: "tennis-second-serve-spin-practice-routine",
    title: "세컨드 서브 회전 연습, 한 세션은 이렇게 구성한다",
    excerpt:
      "세컨드 서브 회전은 무작정 많이 치기보다 단계를 나눠 연습할 때 감이 빨리 생깁니다. 한 세션을 어떻게 구성하면 좋을지 시간 배분과 함께 정리했습니다.",
    category: "전술 가이드",
    tags: ["세컨드 서브", "회전", "서브", "경기 운영", "20분"],
  },
  {
    id: "tennis-second-serve-spin-match-application",
    title: "경기에서 세컨드 서브 회전을 실제로 쓰는 판단 기준",
    excerpt:
      "연습에서 익힌 회전 서브를 실전에서 언제, 어느 방향으로 쓸지는 또 다른 문제입니다. 경기 상황에서 적용하는 판단 기준을 정리했습니다.",
    category: "전술 가이드",
    tags: ["세컨드 서브", "회전", "서브", "경기 운영", "실제"],
  },
  {
    id: "tennis-second-serve-spin-comparison-guide",
    title: "슬라이스 세컨드 서브 vs 킥 서브, 무엇이 다를까",
    excerpt:
      "세컨드 서브에 회전을 넣을 때 대표적으로 슬라이스와 킥 서브 중 무엇을 먼저 익힐지 고민하게 됩니다. 둘의 차이와 상황별 선택 기준을 비교했습니다.",
    category: "전술 가이드",
    tags: ["세컨드 서브", "회전", "서브", "경기 운영", "초보와"],
  },
  {
    id: "tennis-second-serve-spin-record-metrics",
    title: "세컨드 서브 회전, 더블 폴트 숫자로 변화 확인하기",
    excerpt:
      "회전이 늘고 있는지는 감으로 판단하기보다 더블 폴트 수와 성공률을 몇 주간 기록해서 확인하는 편이 정확합니다. 기록 방법을 정리했습니다.",
    category: "전술 가이드",
    tags: ["세컨드 서브", "회전", "서브", "경기 운영", "기록으로"],
  },
  {
    id: "tennis-second-serve-spin-partner-drill",
    title: "세컨드 서브 회전, 파트너와 함께 하는 리턴 확인 드릴",
    excerpt:
      "회전 서브는 자신이 느끼는 궤적과 상대가 실제로 받는 느낌이 다를 수 있습니다. 파트너와 함께 확인하며 조정하는 드릴을 정리했습니다.",
    category: "전술 가이드",
    tags: ["세컨드 서브", "회전", "서브", "경기 운영", "파트너와"],
  },
  {
    id: "tennis-second-serve-spin-equipment-setup",
    title: "세컨드 서브 회전과 라켓 스트링 세팅의 관계",
    excerpt:
      "회전이 안 걸리는 이유가 항상 스윙에만 있는 것은 아닙니다. 스트링 패턴과 텐션, 그립 사이즈가 회전에 미치는 영향을 정리했습니다.",
    category: "전술 가이드",
    tags: ["세컨드 서브", "회전", "서브", "경기 운영", "장비"],
  },
  {
    id: "tennis-second-serve-spin-pressure-situation",
    title: "브레이크포인트 세컨드 서브, 회전을 줄여야 할까",
    excerpt:
      "점수가 걸린 순간에는 세컨드 서브 회전을 평소와 다르게 가져가야 할지 고민이 됩니다. 압박 상황에서의 접근법을 정리했습니다.",
    category: "전술 가이드",
    tags: ["세컨드 서브", "회전", "서브", "경기 운영", "긴장되는"],
  },
  {
    id: "tennis-second-serve-spin-monthly-review",
    title: "세컨드 서브 회전, 한 달마다 이렇게 점검해보기",
    excerpt:
      "매 경기 기록만으로는 큰 흐름이 잘 보이지 않습니다. 한 달 단위로 더블 폴트와 성공률을 묶어 돌아보고 다음 목표를 정하는 방법을 정리했습니다.",
    category: "전술 가이드",
    tags: ["세컨드 서브", "회전", "서브", "경기 운영", "한"],
  },
  {
    id: "tennis-forehand-depth-control-beginner-checklist",
    title: "포핸드 깊이 조절, 처음 시작 전 확인할 5가지",
    excerpt:
      "포핸드로 깊은 공을 만들기 전에 스탠스와 타점, 목표 존부터 점검하는 초보용 시작 체크리스트입니다.",
    category: "테니스 레슨",
    tags: ["포핸드", "깊이", "컨트롤", "랠리", "초보가"],
  },
  {
    id: "tennis-forehand-depth-control-common-mistakes",
    title: "포핸드가 자꾸 짧아지는 흔한 실수 바로잡기",
    excerpt:
      "이미 랠리는 하지만 공이 자꾸 짧아지는 사람들이 반복하는 실수 네 가지와 바로잡는 순서를 정리했습니다.",
    category: "테니스 레슨",
    tags: ["포핸드", "깊이", "컨트롤", "랠리", "자주"],
  },
  {
    id: "tennis-forehand-depth-control-practice-routine",
    title: "포핸드 깊이 감각을 만드는 20분 연습 순서",
    excerpt:
      "한 번의 연습 세션에서 포핸드 깊이 감각을 잡기 위한 20분 시간 배분과 단계별 훈련 구성입니다.",
    category: "테니스 레슨",
    tags: ["포핸드", "깊이", "컨트롤", "랠리", "20분"],
  },
  {
    id: "tennis-forehand-depth-control-match-application",
    title: "경기 중 포핸드 깊이를 상황별로 바꾸는 기준",
    excerpt:
      "연습과 달리 실제 경기에서는 상황에 따라 포핸드 깊이를 다르게 써야 합니다. 판단 기준을 정리했습니다.",
    category: "테니스 레슨",
    tags: ["포핸드", "깊이", "컨트롤", "랠리", "실제"],
  },
  {
    id: "tennis-forehand-depth-control-comparison-guide",
    title: "포핸드 깊이 만드는 두 방식, 톱스핀과 플랫 비교",
    excerpt:
      "포핸드 깊이를 만드는 두 가지 접근인 톱스핀 중심과 플랫 중심 스윙의 차이를 비교했습니다.",
    category: "테니스 레슨",
    tags: ["포핸드", "깊이", "컨트롤", "랠리", "초보와"],
  },
  {
    id: "tennis-forehand-depth-control-record-metrics",
    title: "포핸드 깊이, 몇 주 기록으로 변화를 확인하는 법",
    excerpt:
      "감이 아니라 숫자로 포핸드 깊이 변화를 확인하기 위해 몇 주간 무엇을 기록하면 좋을지 정리했습니다.",
    category: "테니스 레슨",
    tags: ["포핸드", "깊이", "컨트롤", "랠리", "기록으로"],
  },
  {
    id: "tennis-forehand-depth-control-partner-drill",
    title: "파트너와 함께하는 포핸드 깊이 맞추기 연습",
    excerpt:
      "혼자서는 확인하기 어려운 포핸드 깊이를 파트너와 함께 맞춰가는 연습 방법과 역할 분담을 소개합니다.",
    category: "테니스 레슨",
    tags: ["포핸드", "깊이", "컨트롤", "랠리", "파트너와"],
  },
  {
    id: "tennis-forehand-depth-control-equipment-setup",
    title: "포핸드 깊이가 안 나올 때 점검할 장비 조건",
    excerpt:
      "스윙은 문제없어 보이는데 깊이가 안 나온다면 스트링 텐션과 라켓 조건을 점검해볼 필요가 있습니다.",
    category: "테니스 레슨",
    tags: ["포핸드", "깊이", "컨트롤", "랠리", "장비"],
  },
  {
    id: "tennis-forehand-depth-control-pressure-situation",
    title: "긴장되는 포인트에서 포핸드 깊이를 지키는 법",
    excerpt:
      "브레이크포인트처럼 긴장되는 순간에 포핸드 깊이가 갑자기 흔들리지 않도록 하는 접근법을 정리했습니다.",
    category: "테니스 레슨",
    tags: ["포핸드", "깊이", "컨트롤", "랠리", "긴장되는"],
  },
  {
    id: "tennis-forehand-depth-control-monthly-review",
    title: "한 달 뒤 포핸드 깊이 훈련 점검하고 목표 잡기",
    excerpt:
      "한 달간의 포핸드 깊이 연습을 돌아보고 다음 달 목표를 어떻게 새로 잡을지 정리했습니다.",
    category: "테니스 레슨",
    tags: ["포핸드", "깊이", "컨트롤", "랠리", "한"],
  },
  {
    id: "tennis-backhand-defense-switch-beginner-checklist",
    title: "백핸드 수비 전환, 처음 배울 때 확인할 것들",
    excerpt:
      "코너로 몰렸을 때 백핸드로 수비 전환을 처음 시도하는 사람이 먼저 확인해야 할 자세와 그립을 정리했습니다.",
    category: "전술 가이드",
    tags: ["백핸드", "수비", "전환", "슬라이스", "초보가"],
  },
  {
    id: "tennis-backhand-defense-switch-common-mistakes",
    title: "백핸드 수비 전환에서 자주 나오는 판단 실수",
    excerpt:
      "이미 수비 전환을 시도하고 있지만 자주 실패하는 사람들이 반복하는 판단 실수 네 가지를 정리했습니다.",
    category: "전술 가이드",
    tags: ["백핸드", "수비", "전환", "슬라이스", "자주"],
  },
  {
    id: "tennis-backhand-defense-switch-practice-routine",
    title: "백핸드 수비 전환 감각을 만드는 20분 루틴",
    excerpt:
      "한 세션 안에서 백핸드 수비 전환 감각을 잡기 위한 20분 시간 배분과 단계별 훈련 구성입니다.",
    category: "전술 가이드",
    tags: ["백핸드", "수비", "전환", "슬라이스", "20분"],
  },
  {
    id: "tennis-backhand-defense-switch-match-application",
    title: "경기 중 백핸드로 수비 전환하는 타이밍 잡기",
    excerpt:
      "실제 경기에서 언제 백핸드 공격을 포기하고 수비로 전환해야 하는지 판단 기준을 정리했습니다.",
    category: "전술 가이드",
    tags: ["백핸드", "수비", "전환", "슬라이스", "실제"],
  },
  {
    id: "tennis-backhand-defense-switch-comparison-guide",
    title: "수비 전환, 슬라이스와 톱스핀 백핸드 비교",
    excerpt:
      "백핸드 수비 전환에 쓰이는 슬라이스와 톱스핀 방식의 차이와 각각 유리한 상황을 비교했습니다.",
    category: "전술 가이드",
    tags: ["백핸드", "수비", "전환", "슬라이스", "초보와"],
  },
  {
    id: "tennis-backhand-defense-switch-record-metrics",
    title: "백핸드 수비 전환 성공률을 기록으로 확인하기",
    excerpt:
      "감각이 아니라 숫자로 백핸드 수비 전환 실력을 확인하기 위해 몇 주간 무엇을 기록하면 좋을지 정리했습니다.",
    category: "전술 가이드",
    tags: ["백핸드", "수비", "전환", "슬라이스", "기록으로"],
  },
  {
    id: "tennis-backhand-defense-switch-partner-drill",
    title: "파트너와 만드는 백핸드 수비 전환 압박 연습",
    excerpt:
      "파트너가 의도적으로 압박을 줘서 백핸드 수비 전환 판단력을 기르는 연습 방법을 소개합니다.",
    category: "전술 가이드",
    tags: ["백핸드", "수비", "전환", "슬라이스", "파트너와"],
  },
  {
    id: "tennis-backhand-defense-switch-equipment-setup",
    title: "백핸드 수비 전환이 어려울 때 점검할 장비 조건",
    excerpt:
      "그립과 스텝을 다 점검했는데도 수비 전환이 어렵다면 라켓 그립 사이즈와 무게를 점검해볼 필요가 있습니다.",
    category: "전술 가이드",
    tags: ["백핸드", "수비", "전환", "슬라이스", "장비"],
  },
  {
    id: "tennis-backhand-defense-switch-pressure-situation",
    title: "압박 포인트에서 백핸드 수비 전환을 선택하는 기준",
    excerpt:
      "브레이크포인트 등 점수가 걸린 순간에 무리한 공격 대신 백핸드 수비 전환을 선택하는 판단 기준을 정리했습니다.",
    category: "전술 가이드",
    tags: ["백핸드", "수비", "전환", "슬라이스", "긴장되는"],
  },
  {
    id: "tennis-backhand-defense-switch-monthly-review",
    title: "한 달 뒤 백핸드 수비 전환 훈련 점검하기",
    excerpt:
      "한 달간의 백핸드 수비 전환 연습을 돌아보고 다음 달 목표를 어떻게 새로 잡을지 정리했습니다.",
    category: "전술 가이드",
    tags: ["백핸드", "수비", "전환", "슬라이스", "한"],
  },
  {
    id: "tennis-volley-first-step-beginner-checklist",
    title: "발리 첫 발, 처음 배울 때 확인할 체크리스트 7가지",
    excerpt:
      "발리를 처음 배우는 사람이 스윙 연습보다 먼저 맞춰야 할 준비 자세와 첫 발 체크리스트를 정리했습니다.",
    category: "테니스 레슨",
    tags: ["발리", "첫 발", "네트 플레이", "복식", "초보가"],
  },
  {
    id: "tennis-volley-first-step-common-mistakes",
    title: "발리 첫 발이 늦는 사람들의 공통 실수 4가지",
    excerpt:
      "발리를 이미 치고 있지만 첫 발이 늦는 사람들이 반복하는 실수와 장면별 교정 순서를 정리했습니다.",
    category: "테니스 레슨",
    tags: ["발리", "첫 발", "네트 플레이", "복식", "자주"],
  },
  {
    id: "tennis-volley-first-step-practice-routine",
    title: "발리 첫 발을 잡는 20분 연습 루틴 구성법",
    excerpt:
      "발리의 첫 발 타이밍을 몸에 남기기 위해 20분을 어떻게 나눠 연습하면 좋을지 구간별로 정리했습니다.",
    category: "테니스 레슨",
    tags: ["발리", "첫 발", "네트 플레이", "복식", "20분"],
  },
  {
    id: "tennis-volley-first-step-match-application",
    title: "발리 첫 발, 실전 경기 상황별 적용 기준",
    excerpt:
      "서브앤발리, 어프로치샷, 복식 포치 상황에서 발리 첫 발을 어떻게 다르게 써야 하는지 정리했습니다.",
    category: "테니스 레슨",
    tags: ["발리", "첫 발", "네트 플레이", "복식", "실제"],
  },
  {
    id: "tennis-volley-first-step-comparison-guide",
    title: "발리 첫 발, 초보와 중급자의 우선순위 비교",
    excerpt:
      "같은 발리라도 실력 단계에 따라 첫 발에서 먼저 신경 써야 할 우선순위가 다르다는 점을 비교했습니다.",
    category: "테니스 레슨",
    tags: ["발리", "첫 발", "네트 플레이", "복식", "초보와"],
  },
  {
    id: "tennis-volley-first-step-record-metrics",
    title: "발리 첫 발 개선을 숫자로 확인하는 기록법",
    excerpt:
      "발리의 첫 발 타이밍이 실제로 좋아지고 있는지 감이 아니라 몇 주간 기록으로 확인하는 방법을 정리했습니다.",
    category: "테니스 레슨",
    tags: ["발리", "첫 발", "네트 플레이", "복식", "기록으로"],
  },
  {
    id: "tennis-volley-first-step-partner-drill",
    title: "발리 첫 발을 맞추는 파트너 드릴 3가지",
    excerpt:
      "혼자서는 확인하기 어려운 발리 첫 발 타이밍을 파트너와 함께 맞추는 연습법을 정리했습니다.",
    category: "테니스 레슨",
    tags: ["발리", "첫 발", "네트 플레이", "복식", "파트너와"],
  },
  {
    id: "tennis-volley-first-step-equipment-setup",
    title: "발리 첫 발과 함께 점검할 신발·코트 세팅",
    excerpt:
      "발리 풋워크가 안 되는 원인이 기술이 아니라 신발이나 코트 조건일 수 있다는 점을 점검 기준으로 정리했습니다.",
    category: "테니스 레슨",
    tags: ["발리", "첫 발", "네트 플레이", "복식", "장비"],
  },
  {
    id: "tennis-volley-first-step-pressure-situation",
    title: "발리 첫 발, 긴장되는 포인트에서 단순하게 가져가는 법",
    excerpt:
      "점수가 걸린 압박 상황에서 발리 첫 발을 평소보다 단순하게 가져가야 하는 이유와 방법을 정리했습니다.",
    category: "테니스 레슨",
    tags: ["발리", "첫 발", "네트 플레이", "복식", "긴장되는"],
  },
  {
    id: "tennis-volley-first-step-monthly-review",
    title: "발리 첫 발, 한 달 뒤 다시 점검할 항목 정리",
    excerpt:
      "한 달간 연습한 발리 첫 발이 실제로 달라졌는지 무엇을 기준으로 돌아볼지 정리했습니다.",
    category: "테니스 레슨",
    tags: ["발리", "첫 발", "네트 플레이", "복식", "한"],
  },
  {
    id: "tennis-overhead-smash-setup-beginner-checklist",
    title: "오버헤드 스매시, 처음 배울 때 확인할 준비 자세 체크리스트",
    excerpt:
      "스매시를 처음 배우는 사람이 스윙보다 먼저 맞춰야 할 준비 자세 항목을 정리했습니다.",
    category: "테니스 레슨",
    tags: ["스매시", "오버헤드", "준비 자세", "네트 플레이", "초보가"],
  },
  {
    id: "tennis-overhead-smash-setup-common-mistakes",
    title: "오버헤드 스매시 준비 자세, 자주 나오는 실수 4가지",
    excerpt:
      "스매시를 이미 치고 있는 사람들이 준비 자세에서 반복하는 실수와 바로잡는 신호를 정리했습니다.",
    category: "테니스 레슨",
    tags: ["스매시", "오버헤드", "준비 자세", "네트 플레이", "자주"],
  },
  {
    id: "tennis-overhead-smash-setup-practice-routine",
    title: "오버헤드 스매시 준비 자세를 잡는 20분 연습 루틴",
    excerpt:
      "스매시 준비 자세를 몸에 남기기 위해 20분을 어떻게 나눠 연습하면 좋을지 구간별로 정리했습니다.",
    category: "테니스 레슨",
    tags: ["스매시", "오버헤드", "준비 자세", "네트 플레이", "20분"],
  },
  {
    id: "tennis-overhead-smash-setup-match-application",
    title: "오버헤드 스매시, 실전 경기 상황별 적용 기준",
    excerpt:
      "로브 대응, 발리 이후 스매시, 복식 상황에서 준비 자세를 어떻게 다르게 가져가야 하는지 정리했습니다.",
    category: "테니스 레슨",
    tags: ["스매시", "오버헤드", "준비 자세", "네트 플레이", "실제"],
  },
  {
    id: "tennis-overhead-smash-setup-comparison-guide",
    title: "오버헤드 스매시, 초보와 중급자의 준비 자세 차이",
    excerpt:
      "같은 스매시라도 실력 단계에 따라 이동 방식과 타점 기준이 다르다는 점을 비교했습니다.",
    category: "테니스 레슨",
    tags: ["스매시", "오버헤드", "준비 자세", "네트 플레이", "초보와"],
  },
  {
    id: "tennis-overhead-smash-setup-record-metrics",
    title: "오버헤드 스매시 성공률을 숫자로 확인하는 기록법",
    excerpt:
      "스매시 준비 자세가 실제로 좋아지고 있는지 몇 주간 기록으로 확인하는 방법을 정리했습니다.",
    category: "테니스 레슨",
    tags: ["스매시", "오버헤드", "준비 자세", "네트 플레이", "기록으로"],
  },
  {
    id: "tennis-overhead-smash-setup-partner-drill",
    title: "오버헤드 스매시 준비 자세를 맞추는 파트너 드릴",
    excerpt:
      "혼자서는 확인하기 어려운 스매시 준비 자세를 파트너와 함께 맞추는 로브 피드 연습법을 정리했습니다.",
    category: "테니스 레슨",
    tags: ["스매시", "오버헤드", "준비 자세", "네트 플레이", "파트너와"],
  },
  {
    id: "tennis-overhead-smash-setup-equipment-setup",
    title: "오버헤드 스매시와 함께 점검할 장비·환경 세팅",
    excerpt:
      "스매시가 흔들리는 원인이 자세가 아니라 라켓, 스트링, 야외 조건일 수 있다는 점을 점검 기준으로 정리했습니다.",
    category: "테니스 레슨",
    tags: ["스매시", "오버헤드", "준비 자세", "네트 플레이", "장비"],
  },
  {
    id: "tennis-overhead-smash-setup-pressure-situation",
    title: "오버헤드 스매시, 긴장되는 포인트에서 무리하지 않는 기준",
    excerpt:
      "점수가 걸린 압박 상황에서 스매시를 무리하게 시도하지 않고 안전하게 처리하는 판단 기준을 정리했습니다.",
    category: "테니스 레슨",
    tags: ["스매시", "오버헤드", "준비 자세", "네트 플레이", "긴장되는"],
  },
  {
    id: "tennis-overhead-smash-setup-monthly-review",
    title: "오버헤드 스매시, 한 달 뒤 다시 점검할 항목 정리",
    excerpt:
      "한 달간 연습한 스매시 준비 자세가 실제로 달라졌는지 무엇을 기준으로 돌아볼지 정리했습니다.",
    category: "테니스 레슨",
    tags: ["스매시", "오버헤드", "준비 자세", "네트 플레이", "한"],
  },
  {
    id: "tennis-return-serve-reading-beginner-checklist",
    title: "리턴 처음 배울 때 준비 자세와 위치부터 점검하기",
    excerpt:
      "서브 리턴을 처음 시작하는 사람이 스윙 동작보다 먼저 챙겨야 할 준비 자세와 서는 위치를 체크리스트로 정리했습니다.",
    category: "경기 분석",
    tags: ["리턴", "서브 읽기", "상대 분석", "스플릿 스텝", "초보가"],
  },
  {
    id: "tennis-return-serve-reading-common-mistakes",
    title: "리턴할 때 자주 나오는 자세 실수 바로잡는 순서",
    excerpt:
      "이미 리턴을 치고 있는 사람들이 반복적으로 저지르는 자세와 타이밍 실수를 장면별로 나누고 고치는 순서를 정리했습니다.",
    category: "경기 분석",
    tags: ["리턴", "서브 읽기", "상대 분석", "스플릿 스텝", "자주"],
  },
  {
    id: "tennis-return-serve-reading-practice-routine",
    title: "리턴 감각을 잡아주는 20분 연습 루틴 구성법",
    excerpt:
      "짧은 시간 안에 리턴 감각을 반복해서 몸에 남기고 싶은 사람을 위한 20분짜리 연습 루틴 구성을 소개합니다.",
    category: "경기 분석",
    tags: ["리턴", "서브 읽기", "상대 분석", "스플릿 스텝", "20분"],
  },
  {
    id: "tennis-return-serve-reading-match-application",
    title: "경기 중 서브 코스를 읽고 리턴 위치 정하는 법",
    excerpt:
      "연습이 아닌 실제 경기에서 상대 서브 패턴을 읽고 점수 상황에 맞게 리턴 위치를 조정하는 기준을 정리했습니다.",
    category: "경기 분석",
    tags: ["리턴", "서브 읽기", "상대 분석", "스플릿 스텝", "실제"],
  },
  {
    id: "tennis-return-serve-reading-comparison-guide",
    title: "초보와 중급자가 리턴에서 다르게 보는 기준 차이",
    excerpt:
      "리턴에서 초보자와 중급자가 우선순위로 삼는 기준이 어떻게 다른지 비교하고, 단계별로 무엇에 집중해야 하는지 정리했습니다.",
    category: "경기 분석",
    tags: ["리턴", "서브 읽기", "상대 분석", "스플릿 스텝", "초보와"],
  },
  {
    id: "tennis-return-serve-reading-record-metrics",
    title: "리턴 성공률을 몇 주간 기록으로 확인하는 법",
    excerpt:
      "감으로만 판단하지 않고 몇 주에 걸쳐 리턴 성공률과 실수 유형을 기록해 변화를 확인하는 방법을 소개합니다.",
    category: "경기 분석",
    tags: ["리턴", "서브 읽기", "상대 분석", "스플릿 스텝", "기록으로"],
  },
  {
    id: "tennis-return-serve-reading-partner-drill",
    title: "파트너와 함께 맞춰가는 서브 읽기 리턴 연습법",
    excerpt:
      "혼자서는 고치기 어려운 리턴 타이밍을 파트너나 코치와 함께 맞춰가는 연습 방법을 정리했습니다.",
    category: "경기 분석",
    tags: ["리턴", "서브 읽기", "상대 분석", "스플릿 스텝", "파트너와"],
  },
  {
    id: "tennis-return-serve-reading-equipment-setup",
    title: "리턴 반응 속도에 영향 주는 라켓과 그립 점검법",
    excerpt:
      "리턴이 자꾸 늦게 나온다면 기술보다 라켓 그립 사이즈나 스트링 텐션 문제일 수 있어 함께 점검할 부분을 정리했습니다.",
    category: "경기 분석",
    tags: ["리턴", "서브 읽기", "상대 분석", "스플릿 스텝", "장비"],
  },
  {
    id: "tennis-return-serve-reading-pressure-situation",
    title: "브레이크포인트에서도 흔들리지 않는 리턴 기준",
    excerpt:
      "점수가 걸린 압박 상황에서 리턴이 유독 흔들리는 사람을 위해 선택지를 줄이는 접근법을 정리했습니다.",
    category: "경기 분석",
    tags: ["리턴", "서브 읽기", "상대 분석", "스플릿 스텝", "긴장되는"],
  },
  {
    id: "tennis-return-serve-reading-monthly-review",
    title: "한 달 지나고 다시 확인해볼 리턴 점검 항목",
    excerpt:
      "한 달간 리턴 연습을 이어온 뒤 무엇이 나아졌는지 점검하고 다음 달 목표를 정하는 기준을 정리했습니다.",
    category: "경기 분석",
    tags: ["리턴", "서브 읽기", "상대 분석", "스플릿 스텝", "한"],
  },
  {
    id: "tennis-split-step-reaction-beginner-checklist",
    title: "스플릿 스텝 처음 배울 때 확인할 5가지",
    excerpt: "스플릿 스텝을 처음 배우는 분이 연습마다 확인할 다섯 가지를 USTA 입문 수업안의 코칭 포인트와 LTA 코치 설명에 맞춰 정리하고, 연습 후 바로 적는 점검표를 붙였습니다.",
    category: "훈련 가이드",
    tags: ["스플릿 스텝", "풋워크", "입문", "준비 자세", "초보 체크리스트"],
    updatedAt: "2026-12-29T14:30:34+09:00",
  },
  {
    id: "tennis-split-step-reaction-common-mistakes",
    title: "스플릿 스텝에서 자주 보이는 실수 5가지와 고치는 순서",
    excerpt: "공이 넘어온 뒤 딛기, 너무 일찍 멈추기, 라켓 준비 지연, 친 뒤 서 있기, 네트 대시 중 생략까지 다섯 가지 실수를 USTA·LTA 코칭 포인트에 비춰 정리하고 방해 규칙(ITF 제26조)도 함께 확인했습니다.",
    category: "훈련 가이드",
    tags: ["스플릿 스텝", "풋워크", "실수 교정", "방해 규칙", "리커버리"],
    updatedAt: "2026-12-29T14:30:34+09:00",
  },
  {
    id: "tennis-split-step-reaction-practice-routine",
    title: "스플릿 스텝 주간 연습 루틴: 서브·리턴·네트 전진 장면에 나눠 넣기",
    excerpt: "주 2회 코트 연습 기준으로 스플릿 스텝을 서브·리턴·네트 전진 장면에 붙여 넣는 주간 루틴 예시입니다. 장면은 USTA Net Generation 계획 기준입니다.",
    category: "훈련 가이드",
    tags: ["스플릿 스텝", "연습 루틴", "풋워크", "리턴", "USTA"],
    updatedAt: "2026-12-29T14:29:55+09:00",
  },
  {
    id: "tennis-split-step-reaction-match-application",
    title: "리턴·랠리·네트에서 스플릿 스텝 기준 순간 잡기",
    excerpt: "경기에서 스플릿 스텝의 기준인 ‘상대가 공을 치는 순간’을 서브 리턴, 베이스라인 랠리, 어프로치 후 네트 세 장면에 적용하고, 포인트 사이 시간(ITF 제29조)과 복식 위치·방해 규칙(제26조)을 함께 정리했습니다.",
    category: "훈련 가이드",
    tags: ["스플릿 스텝", "풋워크", "서브 리턴", "발리", "경기 적용"],
    updatedAt: "2026-12-29T14:30:34+09:00",
  },
  {
    id: "tennis-split-step-reaction-comparison-guide",
    title: "처음 배울 때와 이미 쓸 때, 스플릿 스텝 점검 우선순위 비교",
    excerpt: "스플릿 스텝을 처음 배우는 단계와 이미 쓰는 단계가 같은 기준(USTA 코칭 포인트) 아래에서 무엇을 먼저 확인할지 비교표로 정리했습니다. 단계 구분은 편집부 기준입니다.",
    category: "훈련 가이드",
    tags: ["스플릿 스텝", "풋워크", "단계별 비교", "연습 우선순위", "리커버리"],
    updatedAt: "2026-12-29T14:30:34+09:00",
  },
  {
    id: "tennis-split-step-reaction-record-metrics",
    title: "스플릿 스텝 기록 지표 4가지: 시간 재지 않고 예/아니오로 세는 법",
    excerpt: "스플릿 스텝을 반응 시간 측정 없이 착지 여부·리턴·네트 전진·회복 네 장면으로 세는 기록표입니다. 장면 구분은 USTA Net Generation 계획 기준입니다.",
    category: "훈련 가이드",
    tags: ["스플릿 스텝", "기록 지표", "연습 기록", "풋워크", "USTA"],
    updatedAt: "2026-12-29T14:29:55+09:00",
  },
  {
    id: "tennis-split-step-reaction-partner-drill",
    title: "스플릿 스텝 파트너 드릴 3가지: 둘이서 보고 적는 연습법",
    excerpt: "USTA Net Generation 연습 계획의 활동을 두 명 연습에 옮긴 스플릿 스텝 드릴 세 가지와 파트너 관찰표입니다.",
    category: "훈련 가이드",
    tags: ["스플릿 스텝", "파트너 드릴", "풋워크", "네트 플레이", "USTA"],
    updatedAt: "2026-12-29T14:29:55+09:00",
  },
  {
    id: "tennis-split-step-reaction-equipment-setup",
    title: "스플릿 스텝 전에 점검할 신발과 바닥 상태",
    excerpt: "스플릿 스텝이 코트마다 다르게 느껴질 때 확인할 신발 종류, 뒤꿈치 고정, 발가락 여유, 쿠션 마모를 AAOS 운동화 안내에 맞춰 점검표로 정리했습니다. 표면별 차이나 제품 추천은 단정하지 않았습니다.",
    category: "훈련 가이드",
    tags: ["스플릿 스텝", "테니스화", "코트화", "신발 고르기", "장비 점검"],
    updatedAt: "2026-12-29T14:30:34+09:00",
  },
  {
    id: "tennis-split-step-reaction-pressure-situation",
    title: "중요한 포인트에서 스플릿 스텝 지키기: 포인트 사이 25초 쓰는 순서",
    excerpt: "듀스·타이브레이크 같은 중요한 포인트에서도 평소 스플릿 스텝 순서를 지키도록, ITF 2026 규칙의 포인트 사이 25초 안에서 할 일을 정리했습니다.",
    category: "훈련 가이드",
    tags: ["스플릿 스텝", "중요한 포인트", "포인트 사이 루틴", "ITF 규칙", "복식"],
    updatedAt: "2026-12-29T14:29:55+09:00",
  },
  {
    id: "tennis-split-step-reaction-monthly-review",
    title: "스플릿 스텝 월간 점검: 한 달 기록을 30분 안에 다시 보는 순서",
    excerpt: "한 달 치 스플릿 스텝 기록을 모으기·세기·이유 찾기·한 줄 계획 순서로 30분 안에 점검합니다. 돌아보기 원칙은 USTA 경기 후 안내 기준입니다.",
    category: "훈련 가이드",
    tags: ["스플릿 스텝", "월간 점검", "기록 돌아보기", "풋워크", "USTA"],
    updatedAt: "2026-12-29T14:29:55+09:00",
  },
  {
    id: "tennis-doubles-poach-timing-beginner-checklist",
    title: "복식 포칭 처음 시도 전 확인할 체크리스트 7가지",
    excerpt:
      "복식에서 포칭을 처음 시도하기 전에 파트너와 맞춰야 할 위치, 신호, 타이밍 기준을 체크리스트로 정리했습니다. 무작정 뛰어들기 전에 이 순서대로 확인해 보세요.",
    category: "복식 운영",
    tags: ["복식", "포칭", "파트너", "네트 플레이", "초보가"],
  },
  {
    id: "tennis-doubles-poach-timing-common-mistakes",
    title: "복식 포칭에서 반복되는 실수 5가지와 고치는 순서",
    excerpt:
      "포칭을 이미 시도하고 있는 사람들이 자주 저지르는 실수를 장면별로 나누고, 어떤 순서로 고쳐야 효과가 큰지 정리했습니다.",
    category: "복식 운영",
    tags: ["복식", "포칭", "파트너", "네트 플레이", "자주"],
  },
  {
    id: "tennis-doubles-poach-timing-practice-routine",
    title: "복식 포칭 감각을 잡는 20분 연습 루틴 구성법",
    excerpt:
      "포칭 감각을 짧은 시간에 몸에 남기기 위한 20분 연습 세션을 구간별로 나눠 시간 배분과 훈련 순서를 정리했습니다.",
    category: "복식 운영",
    tags: ["복식", "포칭", "파트너", "네트 플레이", "20분"],
  },
  {
    id: "tennis-doubles-poach-timing-match-application",
    title: "경기 중 점수 상황별로 다른 복식 포칭 판단 기준",
    excerpt:
      "실제 경기에서는 점수 상황에 따라 포칭을 시도해야 할 때와 참아야 할 때가 다릅니다. 상황별 판단 기준을 정리했습니다.",
    category: "복식 운영",
    tags: ["복식", "포칭", "파트너", "네트 플레이", "실제"],
  },
  {
    id: "tennis-doubles-poach-timing-comparison-guide",
    title: "복식 포칭, 초보와 중급자는 판단 기준부터 다릅니다",
    excerpt:
      "같은 포칭이라도 실력 단계에 따라 우선순위가 다릅니다. 초보와 중급자가 각각 무엇을 먼저 봐야 하는지 비교했습니다.",
    category: "복식 운영",
    tags: ["복식", "포칭", "파트너", "네트 플레이", "초보와"],
  },
  {
    id: "tennis-doubles-poach-timing-record-metrics",
    title: "복식 포칭 성공률, 몇 주간 기록해 확인하는 법",
    excerpt:
      "포칭 실력이 느는지는 감으로 판단하기 어렵습니다. 무엇을 어떤 주기로 기록해야 변화를 숫자로 확인할 수 있는지 정리했습니다.",
    category: "복식 운영",
    tags: ["복식", "포칭", "파트너", "네트 플레이", "기록으로"],
  },
  {
    id: "tennis-doubles-poach-timing-partner-drill",
    title: "파트너와 함께하는 복식 포칭 신호 맞추기 드릴 3가지",
    excerpt:
      "혼자서는 맞추기 어려운 포칭 타이밍을 파트너와 함께 훈련하는 드릴 세 가지를 순서대로 정리했습니다.",
    category: "복식 운영",
    tags: ["복식", "포칭", "파트너", "네트 플레이", "파트너와"],
  },
  {
    id: "tennis-doubles-poach-timing-equipment-setup",
    title: "복식 포칭 반응속도, 신발과 라켓 세팅부터 점검",
    excerpt:
      "포칭 실패가 기술이 아니라 장비 문제일 수도 있습니다. 네트 플레이에 영향을 주는 신발과 라켓 세팅 기준을 짚어봅니다.",
    category: "복식 운영",
    tags: ["복식", "포칭", "파트너", "네트 플레이", "장비"],
  },
  {
    id: "tennis-doubles-poach-timing-pressure-situation",
    title: "타이브레이크 같은 압박 순간, 포칭 판단은 달라야 한다",
    excerpt:
      "타이브레이크나 매치포인트처럼 긴장되는 순간에는 평소와 다른 기준으로 포칭 여부를 결정해야 흔들리지 않습니다.",
    category: "복식 운영",
    tags: ["복식", "포칭", "파트너", "네트 플레이", "긴장되는"],
  },
  {
    id: "tennis-doubles-poach-timing-monthly-review",
    title: "한 달마다 돌아보는 복식 포칭 점검표와 다음 목표",
    excerpt:
      "한 달 동안 쌓인 포칭 시도를 돌아보고 다음 달 목표를 정하는 점검 방식을 정리했습니다.",
    category: "복식 운영",
    tags: ["복식", "포칭", "파트너", "네트 플레이", "한"],
  },
  {
    id: "tennis-doubles-communication-reset-beginner-checklist",
    title: "새 복식 파트너와 뛰기 전 정해둘 소통 체크리스트",
    excerpt: "서브·리턴 순서, 강점과 약점, 라인 콜 원칙, 점수 부르기, 포인트 사이 연결까지 새 파트너와 경기 전에 맞출 다섯 가지를 ITF 2026 규칙, USTA The Code, USTA 코치 인터뷰에 맞춰 점검표로 정리했습니다.",
    category: "복식 운영",
    tags: ["복식", "복식 소통", "새 파트너", "라인 콜", "경기 전 체크리스트"],
    updatedAt: "2026-12-29T09:36:01+09:00",
  },
  {
    id: "tennis-doubles-communication-reset-common-mistakes",
    title: "복식 파트너 사이 자주 반복되는 소통 실수 4가지",
    excerpt: "포인트 중 큰 소리, 가운데 공 겹침, 라인 콜 엇갈림, 파트너 탓하기 등 복식에서 반복되는 소통 실수 네 가지를 ITF 2026 규칙, USTA The Code, USTA 코치 조언에 맞춰 피할 말·바로잡는 말과 함께 정리했습니다.",
    category: "복식 운영",
    tags: ["복식", "복식 소통", "소통 실수", "라인 콜", "방해 규칙"],
    updatedAt: "2026-12-29T14:04:08+09:00",
  },
  {
    id: "tennis-doubles-communication-reset-practice-routine",
    title: "파트너와 말 맞추는 20분 복식 연습 순서: 약속 정하기부터 25초 대화까지",
    excerpt: "동호회 코트 20분을 약속 정하기, 손 신호 맞추기, 서브 예고 포인트, 포인트 사이 25초 대화, 한 줄 메모로 나눈 복식 소통 연습 순서표입니다. 규칙은 ITF 2026 규칙, 대화 원칙은 LTA와 Tennis Ireland 자료를 따르며 시간 배분은 편집부 제안입니다.",
    category: "복식 운영",
    tags: ["복식", "20분 연습", "파트너 소통", "손 신호", "ITF 규칙"],
    updatedAt: "2026-12-29T09:37:37+09:00",
  },
  {
    id: "tennis-doubles-communication-reset-match-application",
    title: "연속 실점 때 파트너와 나눌 3단계 대화",
    excerpt: "연속 실점 때 파트너와 나눌 대화를 따지지 않기, 불안 꺼내기, 하나만 바꾸기 3단계로 정리했습니다. 포인트 사이 25초·코트 교대 90초는 ITF 2026 규칙, 대화 내용은 USTA 코치 인터뷰, 점수 분쟁은 USTA The Code 32항을 근거로 했습니다.",
    category: "복식 운영",
    tags: ["복식", "복식 소통", "연속 실점", "코트 교대", "점수 분쟁"],
    updatedAt: "2026-12-29T14:04:08+09:00",
  },
  {
    id: "tennis-doubles-communication-reset-comparison-guide",
    title: "파트너 성향별로 달리해 볼 복식 소통 방식 비교(편집부 제안)",
    excerpt: "말이 적은 파트너, 말이 많은 파트너, 처음 만난 파트너, 오래 맞춘 파트너에게 포인트 사이·실수 뒤에 해 볼 말과 피할 말을 비교하고, 성향을 알아보는 질문을 USTA 코치 조언과 함께 정리했습니다.",
    category: "복식 운영",
    tags: ["복식", "복식 소통", "파트너 유형", "비언어 소통", "소통 비교"],
    updatedAt: "2026-12-29T14:04:08+09:00",
  },
  {
    id: "tennis-doubles-communication-reset-record-metrics",
    title: "복식 소통 기록표: 경기 뒤 5분, 몇 주 동안 적을 다섯 칸",
    excerpt: "서브 전 계획 공유, 신호와 다른 움직임, 가운데 공 엇갈림, 라인 콜 불일치, 순서 혼동 다섯 칸을 경기 뒤 5분 동안 적고 몇 주 뒤 반복 여부를 보는 기록 방법입니다. 근거는 ITF 2026 규칙, USTA 지부 리그 문서, LTA 기사이며 칸 구성은 편집부 제안입니다.",
    category: "복식 운영",
    tags: ["복식", "소통 기록", "라인 콜", "손 신호", "ITF 규칙"],
    updatedAt: "2026-12-29T09:37:37+09:00",
  },
  {
    id: "tennis-doubles-communication-reset-partner-drill",
    title: "복식 소통 파트너 드릴 3가지: 서브 예고, 두 가지 손 신호, ‘내 공’ 콜 타이밍",
    excerpt: "서버가 서브 방향을 미리 말하는 포인트, LTA 코치가 설명한 서브 전 두 가지 손 신호, 공이 우리 쪽으로 올 때만 하는 ‘내 공’ 콜을 파트너와 연습하는 방법입니다. 근거는 Tennis Ireland, LTA, USTA 지부 리그 문서이며 진행 순서는 편집부 제안입니다.",
    category: "복식 운영",
    tags: ["복식", "파트너 드릴", "손 신호", "서브 예고", "내 공 콜"],
    updatedAt: "2026-12-29T09:37:37+09:00",
  },
  {
    id: "tennis-doubles-communication-reset-equipment-setup",
    title: "시끄러운 코트에서 쓸 복식 손 신호 정하기",
    excerpt: "바람이 세거나 옆 코트가 시끄러울 때 쓸 복식 손 신호와 보이는 아웃 콜을 정하는 순서를 정리했습니다. 신호의 뜻(편 손=포칭, 주먹=제자리)은 LTA 기사, 지켜야 할 선은 ITF 2026 규칙과 USTA The Code를 따랐습니다.",
    category: "복식 운영",
    tags: ["복식", "복식 소통", "손 신호", "라인 콜", "포칭 신호"],
    updatedAt: "2026-12-29T14:04:08+09:00",
  },
  {
    id: "tennis-doubles-communication-reset-pressure-situation",
    title: "복식 타이브레이크 25초: 파트너와 나눌 세 가지 짧은 말",
    excerpt: "복식 타이브레이크에서는 포인트 사이 25초, 엔드 교대에도 쉬는 시간이 없습니다. 누가 서브하나, 어디로, 네트는 이동인가 제자리인가 세 가지로 대화를 줄이는 틀을 ITF 2026 규칙과 LTA 신호 조언을 바탕으로 정리했습니다. 결과를 약속하지 않습니다.",
    category: "복식 운영",
    tags: ["복식", "타이브레이크", "포인트 사이 25초", "손 신호", "ITF 규칙"],
    updatedAt: "2026-12-29T09:37:37+09:00",
  },
  {
    id: "tennis-doubles-communication-reset-monthly-review",
    title: "복식 파트너 소통 월간 점검: 한 달 기록에서 다음 달 약속 하나 정하기",
    excerpt: "한 달 동안 적은 복식 기록으로 순서 혼동, 라인 콜 불일치, 서브 전 계획 공유, 신호 엇갈림, 가운데 공 엇갈림을 세고 다음 달 약속 한 문장을 정하는 30분 점검 순서입니다. 규칙은 ITF 2026 규칙과 USTA 지부 문서를 따르며 점검 순서는 편집부 제안입니다.",
    category: "복식 운영",
    tags: ["복식", "월간 점검", "파트너 소통", "라인 콜", "ITF 규칙"],
    updatedAt: "2026-12-29T09:37:37+09:00",
  },
  {
    id: "tennis-racket-weight-choice-beginner-checklist",
    title: "라켓 무게 처음 고를 때 확인할 5가지 기준",
    excerpt: "처음 라켓을 살 때 확인할 다섯 가지를 USTA·Wilson·HEAD 공개 가이드로 정리했습니다. 무게가 스트링 포함인지, 어느 범위에서 출발할지, 밸런스·헤드 크기·그립을 매장에서 어떻게 비교할지 표로 확인하세요.",
    category: "장비 가이드",
    tags: ["라켓", "무게", "장비 선택", "밸런스", "장비", "초보가"],
    updatedAt: "2026-12-26T13:01:00+09:00",
  },
  {
    id: "tennis-racket-weight-choice-common-mistakes",
    title: "라켓 무게 선택에서 중급자도 반복하는 실수 4가지",
    excerpt: "라켓 무게를 바꿀 때 기준이 다른 숫자를 비교하거나 밸런스·스윙웨이트를 빼고 보는 실수를 Wilson·HEAD·USTA 자료로 짚고, 바꾸기 전에 확인할 질문과 통증이 있을 때의 진료 기준을 정리했습니다.",
    category: "장비 가이드",
    tags: ["라켓", "무게", "장비 선택", "밸런스", "장비", "자주"],
    updatedAt: "2026-12-26T13:01:00+09:00",
  },
  {
    id: "tennis-racket-weight-choice-practice-routine",
    title: "라켓 무게를 바꾼 뒤 첫 연습 루틴: USTA 10분 워밍업에 적응 구간 더하기",
    excerpt: "무게나 밸런스가 다른 라켓으로 바꾼 뒤 첫 몇 번의 연습을 어떻게 짤지 정리했습니다. USTA의 10분 워밍업을 뼈대로 쓰고, 편집부가 제안하는 적응 구간과 세션 후 세 줄 기록을 붙였습니다. 정해진 적응 기간은 공식 자료에 없다는 점과 팔꿈치 통증 상담 기준(NHS)도 함께 담았습니다.",
    category: "장비 가이드",
    tags: ["라켓", "무게", "연습 루틴", "워밍업", "새 라켓 적응"],
    updatedAt: "2026-12-26T13:01:00+09:00",
  },
  {
    id: "tennis-racket-weight-choice-match-application",
    title: "경기 중 라켓 무게가 랠리와 발리에 미치는 영향",
    excerpt: "경기에서 라켓 무게와 관련해 ITF 2026 규칙이 정한 것, HEAD·Wilson이 설명하는 무게·밸런스의 맞교환, 그리고 3세트·5세트 경기 모두에 쓸 수 있는 구간별 관찰 기록표를 정리했습니다.",
    category: "장비 가이드",
    tags: ["라켓", "무게", "장비 선택", "밸런스", "장비", "실제"],
    updatedAt: "2026-12-26T13:01:00+09:00",
  },
  {
    id: "tennis-racket-weight-choice-comparison-guide",
    title: "실력 단계별 라켓 무게 기준 비교: USTA·Wilson·HEAD 가이드",
    excerpt: "실력 단계별 라켓 무게 기준을 USTA·Wilson·HEAD 공개 가이드로 비교했습니다. 무게 표기 기준, 입문자 범위, 헤드 크기 구간의 차이를 표로 보고, 지금 라켓에서 부족한 점으로 결정하는 판단표를 정리했습니다.",
    category: "장비 가이드",
    tags: ["라켓", "무게", "장비 선택", "밸런스", "장비", "초보자"],
    updatedAt: "2026-12-27T03:20:00+09:00",
  },
  {
    id: "tennis-racket-weight-choice-record-metrics",
    title: "라켓 무게 적합도 기록표: 스펙 한 줄과 세션 기록 다섯 칸",
    excerpt: "라켓 무게가 맞는지 느낌 대신 기록으로 보려면 무엇을 어떤 단위로 적어야 하는지 정리했습니다. 무게의 스트링 포함 여부, 밸런스 단위, 스윙웨이트는 HEAD·Wilson·USTA 자료로 확인했고, 세션 기록 칸과 읽는 법은 편집부 서식으로 구분했습니다.",
    category: "장비 가이드",
    tags: ["라켓", "무게", "기록표", "밸런스", "스윙웨이트"],
    updatedAt: "2026-12-26T13:01:00+09:00",
  },
  {
    id: "tennis-racket-weight-choice-partner-drill",
    title: "파트너와 라켓 바꿔 치기: 느낌과 관찰을 나눠 적는 무게 비교 드릴",
    excerpt: "클럽 동료와 라켓을 바꿔 칠 때 치는 사람의 느낌과 옆에서 본 장면을 나눠 적으면 비교가 분명해집니다. 시작 전 스펙·그립 확인, 구간별 관찰표, 끝난 뒤 질문 세 개와 그만둘 때를 정리했습니다. 무게·밸런스 설명은 Wilson·HEAD·USTA·Tennis Australia 자료로 확인했습니다.",
    category: "장비 가이드",
    tags: ["라켓", "무게", "파트너 연습", "라켓 비교", "밸런스"],
    updatedAt: "2026-12-26T13:01:00+09:00",
  },
  {
    id: "tennis-racket-weight-choice-equipment-setup",
    title: "라켓 무게 정할 때 함께 세팅할 장비 3가지",
    excerpt: "라켓 무게와 함께 스트링, 그립·오버그립, 리드 테이프·진동 방지 장치를 ITF 2026 규칙과 Wilson·HEAD 자료로 점검합니다. 규정이 허용하는 범위와 집에서 저울로 세팅을 기록하는 순서를 정리했습니다.",
    category: "장비 가이드",
    tags: ["라켓", "무게", "장비 선택", "밸런스", "장비"],
    updatedAt: "2026-12-26T13:01:00+09:00",
  },
  {
    id: "tennis-racket-weight-choice-pressure-situation",
    title: "타이브레이크에서 라켓 무게가 신경 쓰일 때: 규칙·루틴·장비 준비",
    excerpt: "긴장되는 타이브레이크에서 라켓이 무겁거나 가볍게 느껴질 때 무엇을 할지 정리했습니다. 타이브레이크 진행 방식과 포인트 사이 시간은 ITF 2026 테니스 규칙으로, 포인트 사이 루틴은 USTA 자료로 확인했고, 경기 전 장비 준비는 편집부 제안으로 구분했습니다.",
    category: "장비 가이드",
    tags: ["라켓", "무게", "타이브레이크", "포인트 사이 루틴", "경기 준비"],
    updatedAt: "2026-12-26T13:01:00+09:00",
  },
  {
    id: "tennis-racket-weight-choice-monthly-review",
    title: "라켓 무게 월간 점검표: 4주 기록으로 다음 달 할 일 하나 정하기",
    excerpt: "스펙 카드의 숫자와 단위, 이번 달에 바꾼 세팅, 4주 연습 기록을 나란히 놓고 다음 달 할 일을 하나만 고르는 월간 점검 방법입니다. 무게·밸런스·스윙웨이트 표기는 Wilson·HEAD·USTA 자료로, 팔꿈치 통증 상담 기준은 NHS 자료로 확인했습니다.",
    category: "장비 가이드",
    tags: ["라켓", "무게", "월간 점검", "스윙웨이트", "장비 기록"],
    updatedAt: "2026-12-26T13:01:00+09:00",
  },
  {
    id: "tennis-string-tension-season-beginner-checklist",
    title: "계절별 스트링 텐션, 처음 정할 때 확인할 체크리스트",
    excerpt: "처음 텐션은 스트링 재질과 라켓 쪽 범위로 먼저 정하고, 계절은 맨 날 조건으로 기록합니다. Wilson의 재질별 범위와 Tecnifibre·Babolat·Luxilon 안내로 매장에 가기 전 다섯 단계를 정리했습니다.",
    category: "장비 가이드",
    tags: ["스트링 텐션", "입문 체크리스트", "스트링 재질", "텐션 단위", "장비 기록"],
    updatedAt: "2026-12-28T17:12:44+09:00",
  },
  {
    id: "tennis-string-tension-season-common-mistakes",
    title: "계절 따라 스트링 텐션 다룰 때 흔한 실수 5가지",
    excerpt: "근거 없는 계절 공식, 오래된 줄을 날씨 탓으로 돌리기, 재질이 바뀌었는데 같은 숫자, 뜨거운 곳 보관, 동시 변경. 다섯 가지 실수와 대신 할 일을 Wilson·Tecnifibre·Luxilon·Dunlop·Babolat 자료로 정리했습니다.",
    category: "장비 가이드",
    tags: ["스트링 텐션", "흔한 실수", "계절 변화", "텐션 풀림", "스트링 보관"],
    updatedAt: "2026-12-28T17:12:44+09:00",
  },
  {
    id: "tennis-string-tension-season-practice-routine",
    title: "텐션 바꾼 뒤 첫 연습에서 감각 다시 맞추는 순서",
    excerpt: "줄을 새로 매거나 텐션을 바꾼 뒤 첫 연습을 짧은 랠리, 깊이, 스핀, 서브, 마무리 메모 순서로 치며 비교 기준을 남기는 방법입니다. Wilson·Tecnifibre·Babolat 안내와 NHS 진료 기준을 함께 담았습니다.",
    category: "장비 가이드",
    tags: ["스트링 텐션", "연습 루틴", "재장착", "타구 깊이", "장비 적응"],
    updatedAt: "2026-12-28T17:11:45+09:00",
  },
  {
    id: "tennis-string-tension-season-match-application",
    title: "더운 날·추운 날 경기, 텐션 체감 차이 대처법: 경기 전 준비와 경기 중 조정",
    excerpt: "경기 중에는 텐션을 바꿀 수 없으니 대처는 경기 전 준비, 경기 중 목표 조정, 경기 뒤 기록으로 나뉩니다. ITF 규칙의 예비 라켓·25초 규정과 Tecnifibre·Dunlop·Luxilon의 조건별 설명, 세트 수와 관계없이 쓰는 구간 메모를 정리했습니다.",
    category: "장비 가이드",
    tags: ["스트링 텐션", "경기 운영", "더운 날 경기", "추운 날 경기", "예비 라켓"],
    updatedAt: "2026-12-28T17:12:44+09:00",
  },
  {
    id: "tennis-string-tension-season-comparison-guide",
    title: "여름 텐션과 겨울 텐션, 제조사 자료 6곳은 어떻게 다르게 말하나",
    excerpt: "추운 날은 낮추는 쪽으로 자료가 대체로 모이지만, 더운 날은 올리라는 Luxilon과 실외에서 낮추라는 Tecnifibre가 갈립니다. 여섯 제조사 자료를 비교표로 놓고 내 증상으로 방향을 고르는 판단표를 만들었습니다.",
    category: "장비 가이드",
    tags: ["스트링 텐션", "여름 겨울 비교", "실내 실외", "제조사 자료", "판단표"],
    updatedAt: "2026-12-28T17:12:44+09:00",
  },
  {
    id: "tennis-string-tension-season-record-metrics",
    title: "스트링 텐션 변화, 몇 주간 기록해서 확인하는 법",
    excerpt: "줄을 맨 날 한 번 적는 칸과 칠 때마다 적는 다섯 칸으로 기록표를 만들고, 실내·야외와 새 공·헌 공을 나눠 같은 조건끼리만 비교하는 방법입니다. Wilson·Ashaway·Tecnifibre 자료로 확인했고, 제조사 글에 실린 한 스트링어 시험의 한계도 밝혔습니다.",
    category: "장비 가이드",
    tags: ["스트링 텐션", "기록표", "텐션 풀림", "재장착", "장비 관리"],
    updatedAt: "2026-12-28T17:11:45+09:00",
  },
  {
    id: "tennis-string-tension-season-partner-drill",
    title: "파트너와 다른 텐션 라켓으로 타구감 비교해 보기: 숫자 모르고 먼저 치는 드릴",
    excerpt: "텐션이 다른 파트너와 라켓을 바꿔 치며 깊이와 발리 방향을 서로 봐 주는 드릴입니다. 숫자를 모른 채 먼저 치고, 재질·게이지·맨 날짜·라켓 차이를 기록지에 함께 남겨 결과를 과하게 해석하지 않는 방법을 Wilson·Babolat 자료로 정리했습니다.",
    category: "장비 가이드",
    tags: ["스트링 텐션", "파트너 연습", "타구감 비교", "시타", "기록지"],
    updatedAt: "2026-12-28T17:11:45+09:00",
  },
  {
    id: "tennis-string-tension-season-equipment-setup",
    title: "스트링 텐션 정할 때 함께 점검할 세팅 기준: 재질·게이지·헤드 크기·보관",
    excerpt: "같은 텐션 숫자도 재질, 게이지, 라켓 헤드 크기, 맨 날짜, 보관 장소에 따라 다르게 느껴집니다. Wilson·Babolat·Ashaway·Tecnifibre·ITF 자료로 확인한 다섯 요소와 매장에 맡길 때마다 남길 세팅 카드를 정리했습니다.",
    category: "장비 가이드",
    tags: ["스트링 텐션", "스트링 게이지", "하이브리드 스트링", "스트링 베드", "장비 세팅"],
    updatedAt: "2026-12-28T17:12:44+09:00",
  },
  {
    id: "tennis-string-tension-season-pressure-situation",
    title: "중요한 경기 앞둔 스트링 텐션 준비: 경기 중 규칙과 여벌 라켓 점검",
    excerpt: "타이브레이크처럼 점수가 걸린 순간에는 텐션을 바꿀 수 없습니다. ITF 2026 규칙의 포인트 사이 25초·체인지오버 90초·세트 브레이크 120초, 줄이 끊어진 라켓 사용 규정을 표로 정리하고, 경기 전 여벌 라켓을 어떻게 맞춰 둘지 Wilson·Tecnifibre 자료로 담았습니다.",
    category: "장비 가이드",
    tags: ["스트링 텐션", "대회 준비", "여벌 라켓", "타이브레이크", "테니스 규칙"],
    updatedAt: "2026-12-28T17:11:45+09:00",
  },
  {
    id: "tennis-string-tension-season-monthly-review",
    title: "계절 바뀔 때 스트링 텐션 다시 점검하는 항목: 한 달에 한 번 판정하기",
    excerpt: "줄을 맨 날짜, 줄 상태, 다음 달 칠 환경을 차례로 보고 유지·재장착·한 단계 시험·상담 먼저 중 하나로 정하는 월간 점검표입니다. Babolat·HEAD·Tecnifibre·Wilson 안내로 확인했고, 기온별 텐션 공식은 찾지 못했다는 점도 밝혔습니다.",
    category: "장비 가이드",
    tags: ["스트링 텐션", "월간 점검", "계절 전환", "재장착", "장비 관리"],
    updatedAt: "2026-12-28T17:11:45+09:00",
  },
  {
    id: "tennis-overgrip-replacement-cycle-beginner-checklist",
    title: "오버그립 처음 감을 때 확인할 6가지 체크리스트",
    excerpt: "오버그립을 처음 감는 날 확인할 여섯 가지를 Wilson·HEAD의 감는 법과 Wilson·LTA의 그립 사이즈 안내로 정리했습니다. 시작점, 감는 방향(왼손잡이 포함), 겹침 폭 약 3~6mm, 마감과 쥐어 보기를 표로 확인하세요.",
    category: "장비 가이드",
    tags: ["오버그립", "그립 감기", "입문", "그립 사이즈", "장비 관리"],
    updatedAt: "2026-12-28T19:23:14+09:00",
  },
  {
    id: "tennis-overgrip-replacement-cycle-common-mistakes",
    title: "오버그립 교체 시기 놓치는 사람들의 흔한 실수 5가지",
    excerpt: "미끄러질 때까지 기다리기, 남의 교체 주기 그대로 쓰기, 베이스 그립 잊기, 두께가 바뀐 뒤 사이즈 확인 건너뛰기, 새 오버그립 아무렇게나 보관하기를 Wilson·Babolat·HEAD·LTA 자료로 짚고 바로잡는 법을 표로 정리했습니다.",
    category: "장비 가이드",
    tags: ["오버그립", "교체 시기", "흔한 실수", "베이스 그립", "장비 관리"],
    updatedAt: "2026-12-28T19:36:33+09:00",
  },
  {
    id: "tennis-overgrip-replacement-cycle-practice-routine",
    title: "오버그립 감기 20분 연습: 세 번 감아 보고 내 방식 정하기",
    excerpt: "경기 날 벤치에서 서두르지 않도록 코트 밖에서 20분 동안 같은 그립을 세 번 감아 보며 시작 위치·겹침·마감 높이를 맞추는 연습입니다. 감는 요령은 HEAD·Wilson 안내로 확인했고, 시간 배분과 비교 기준은 편집부 예시입니다.",
    category: "장비 가이드",
    tags: ["오버그립", "오버그립 감기", "연습 루틴", "그립 관리", "장비 관리"],
    updatedAt: "2026-12-28T19:23:14+09:00",
  },
  {
    id: "tennis-overgrip-replacement-cycle-match-application",
    title: "경기 중 그립이 미끄러울 때: ITF 규칙 시간 안에서 닦기·여벌 라켓·교체 판단하기",
    excerpt: "ITF 2026 규칙 29가 정한 포인트 사이 25초, 체인지오버 90초, 세트 브레이크 120초와 휴식 없는 코트 교대에 맞춰, 그립이 미끄러울 때 닦을지 여벌 라켓을 들지 새로 감을지 정하는 기준을 표로 정리했습니다.",
    category: "장비 가이드",
    tags: ["오버그립", "체인지오버", "경기 운영", "ITF 규칙", "장비 관리"],
    updatedAt: "2026-12-28T19:05:50+09:00",
  },
  {
    id: "tennis-overgrip-replacement-cycle-comparison-guide",
    title: "오버그립 종류별 특징 비교: 흡수·끈적임·얇은 감각·두께, 자료가 말하는 선택 기준",
    excerpt: "흡수, 끈적임(택키), 얇은 감각, 두께·쿠션 쪽 오버그립을 LTA·Babolat·HEAD·Wilson이 각각 어떻게 설명하는지와, 회사마다 다른 교체 안내를 표로 비교했습니다. 종류나 브랜드의 순위는 매기지 않습니다.",
    category: "장비 가이드",
    tags: ["오버그립", "오버그립 종류", "장비 비교", "그립 선택", "장비 관리"],
    updatedAt: "2026-12-28T19:36:33+09:00",
  },
  {
    id: "tennis-overgrip-replacement-cycle-record-metrics",
    title: "오버그립 기록표: 감은 날·친 시간·벗긴 이유로 내 교체 주기 찾기",
    excerpt: "오버그립 하나를 감은 날부터 벗긴 날까지 누적 플레이 시간과 교체 신호를 적어, 그립 하나로 몇 시간을 치는지 확인하는 기록 방법입니다. Babolat의 5~10시간 안내, Wilson의 주당 횟수 기준, USTA 사이트 답변의 범위와 견주어 읽는 규칙도 담았습니다.",
    category: "장비 가이드",
    tags: ["오버그립", "기록표", "교체 주기", "플레이 시간", "장비 관리"],
    updatedAt: "2026-12-28T19:36:33+09:00",
  },
  {
    id: "tennis-overgrip-replacement-cycle-partner-drill",
    title: "혼자서는 못 보는 그립 상태, 파트너와 10분 점검 드릴",
    excerpt: "파트너가 오버그립의 색과 해진 곳, 겹침과 마감, 랠리 중 땀과 라켓이 손에서 도는 장면을 봐 주고 서로 라켓을 바꿔 쥐어 보는 10분 드릴입니다. 교체 신호와 미끄러움의 원인은 HEAD·Wilson 안내와 USTA 사이트 답변으로 확인했습니다.",
    category: "장비 가이드",
    tags: ["오버그립", "파트너 연습", "그립 점검", "손목밴드", "장비 관리"],
    updatedAt: "2026-12-28T19:23:14+09:00",
  },
  {
    id: "tennis-overgrip-replacement-cycle-equipment-setup",
    title: "오버그립 교체할 때 함께 점검할 세팅 3가지: 베이스 그립·그립 두께·스트링",
    excerpt: "오버그립을 벗긴 날 베이스 그립 상태, 감은 뒤 그립 두께, 스트링 상태를 Babolat·HEAD·Wilson·LTA 자료로 함께 점검하는 질문과 세팅 카드를 정리했습니다. 오버그립이 밸런스를 바꾸는 정도는 근거를 찾지 못해 다루지 않습니다.",
    category: "장비 가이드",
    tags: ["오버그립", "베이스 그립", "그립 사이즈", "스트링", "장비 관리"],
    updatedAt: "2026-12-28T19:23:14+09:00",
  },
  {
    id: "tennis-overgrip-replacement-cycle-pressure-situation",
    title: "타이브레이크에서 그립이 미끄러울 때: 25초 안에 할 일과 경기 전 준비",
    excerpt: "ITF 2026 규칙의 포인트 사이 25초, 코트 교대 90초, 타이브레이크 중 쉬지 않고 코트를 바꾸는 규정을 표로 정리하고, 그 시간 안에서 그립 문제에 할 수 있는 동작과 경기 전에 끝낼 준비를 나눴습니다. 원인과 대처는 USTA 사이트 답변과 HEAD 안내로 확인했습니다.",
    category: "장비 가이드",
    tags: ["오버그립", "타이브레이크", "테니스 규칙", "여벌 라켓", "경기 준비"],
    updatedAt: "2026-12-28T19:23:14+09:00",
  },
  {
    id: "tennis-overgrip-replacement-cycle-monthly-review",
    title: "한 달에 한 번 오버그립 점검: 쓴 개수·시간으로 다음 달 교체 간격 정하기",
    excerpt: "한 달 동안 친 시간과 새로 감은 오버그립 개수로 그립 하나당 시간을 내고, Babolat·Wilson 안내와 USTA 사이트 답변의 기준과 견주어 다음 달 교체 간격을 유지·당기기·늘리기·원인부터 보기 중 하나로 정하는 월간 점검표입니다. 원래 그립과 여분 보관 확인도 담았습니다.",
    category: "장비 가이드",
    tags: ["오버그립", "월간 점검", "교체 주기", "베이스 그립", "장비 관리"],
    updatedAt: "2026-12-28T19:36:33+09:00",
  },
  {
    id: "tennis-tennis-shoe-fit-check-beginner-checklist",
    title: "테니스화 처음 고를 때 매장에서 확인할 5가지",
    excerpt: "처음 테니스화를 살 때 매장에서 확인할 다섯 가지를 AAOS·ASICS·Nike 공개 안내로 정리했습니다. 언제 어떤 양말로 신어 볼지, 발가락 앞 여유와 발볼·뒤꿈치, 옆걸음과 코트 표면을 순서대로 표로 확인하세요.",
    category: "장비 가이드",
    tags: ["테니스화", "핏", "신발 구매", "입문", "장비"],
    updatedAt: "2026-12-28T16:44:59+09:00",
  },
  {
    id: "tennis-tennis-shoe-fit-check-common-mistakes",
    title: "테니스화 고르고 신을 때 반복하는 실수 5가지",
    excerpt: "사이즈 숫자만 믿기, 아침에 얇은 양말로 신어 보기, 러닝화로 계속 치기, 끈을 헐겁게 묶기, 러닝화 교체 기준 가져오기를 AAOS·ASICS·Nike 자료로 짚고, 발목 통증이 있을 때 NHS가 안내하는 진료 기준을 정리했습니다.",
    category: "장비 가이드",
    tags: ["테니스화", "핏", "신발 관리", "흔한 실수", "장비"],
    updatedAt: "2026-12-28T16:44:59+09:00",
  },
  {
    id: "tennis-tennis-shoe-fit-check-practice-routine",
    title: "연습 전 워밍업에서 테니스화 핏 점검하는 4단계",
    excerpt: "공을 치기 전 워밍업을 네 단계로 나눠 테니스화가 꼭 맞는지, 발가락 앞 여유와 뒤꿈치 잡힘을 확인하는 루틴입니다. ASICS·AAOS 핏 기준과 NHS 진료 신호를 담았습니다.",
    category: "장비 가이드",
    tags: ["테니스화", "워밍업", "핏 점검", "연습 루틴", "발 관리"],
    updatedAt: "2026-12-28T16:41:54+09:00",
  },
  {
    id: "tennis-tennis-shoe-fit-check-match-application",
    title: "경기 중 체인지오버에서 신발 상태 확인하는 기준",
    excerpt: "ITF 규칙이 정한 체인지오버 90초·세트 브레이크 120초 안에서 끈, 밑창의 흙·물기, 신발 안 밀림, 통증을 확인하는 순서를 정리했습니다. 신발이 망가졌을 때의 규칙과 발목을 접질렸을 때 NHS가 안내하는 진료 기준도 담았습니다.",
    category: "장비 가이드",
    tags: ["테니스화", "체인지오버", "경기 운영", "발목", "장비"],
    updatedAt: "2026-12-28T16:44:59+09:00",
  },
  {
    id: "tennis-tennis-shoe-fit-check-comparison-guide",
    title: "하드코트용과 클레이용 테니스화, 무엇이 다른가",
    excerpt: "하드코트·클레이·잔디·인조잔디·실내 코트별 테니스화 밑창 차이를 ASICS·Nike·LTA 안내로 비교했습니다. ITF 코트 속도 등급과 신발 선택의 관계, 안정감과 가벼움 사이에서 고르는 기준도 표로 정리했습니다.",
    category: "장비 가이드",
    tags: ["테니스화", "코트 표면", "하드코트", "클레이코트", "장비"],
    updatedAt: "2026-12-28T16:44:59+09:00",
  },
  {
    id: "tennis-tennis-shoe-fit-check-record-metrics",
    title: "테니스화 교체 시점 기록표: 플레이 시간·접지감·몸의 느낌 적는 법",
    excerpt: "세션마다 플레이 시간, 코트 표면, 접지감, 플레이 뒤 몸의 느낌을 적는 테니스화 기록표입니다. USTA에 실린 45~60시간 경험칙을 참고하는 법과 NHS 진료 신호를 담았습니다.",
    category: "장비 가이드",
    tags: ["테니스화", "교체 시기", "기록표", "접지감", "신발 관리"],
    updatedAt: "2026-12-28T16:41:54+09:00",
  },
  {
    id: "tennis-tennis-shoe-fit-check-partner-drill",
    title: "테니스화 밀림, 파트너와 서로 관찰하는 드릴과 관찰표",
    excerpt: "스스로 보기 어려운 뒤꿈치 들림, 신발 안 옆 밀림, 멈출 때 미끄러짐을 파트너와 번갈아 관찰하는 드릴과 관찰표입니다. AAOS·ASICS 핏 기준과 NHS 진료 신호를 담았습니다.",
    category: "장비 가이드",
    tags: ["테니스화", "파트너 드릴", "핏 점검", "스텝", "관찰표"],
    updatedAt: "2026-12-28T16:41:54+09:00",
  },
  {
    id: "tennis-tennis-shoe-fit-check-equipment-setup",
    title: "테니스화와 함께 점검할 양말·깔창·끈 세팅",
    excerpt: "테니스화가 갑자기 안 맞는 것처럼 느껴질 때 양말, 깔창(보조 깔창 포함), 끈을 하나씩 점검하는 방법을 AAOS·ASICS 안내로 정리했습니다. 세팅 항목별 확인 질문과 바꿨을 때 할 일을 표로 확인하세요.",
    category: "장비 가이드",
    tags: ["테니스화", "핏", "양말", "깔창", "장비"],
    updatedAt: "2026-12-28T16:44:59+09:00",
  },
  {
    id: "tennis-tennis-shoe-fit-check-pressure-situation",
    title: "중요한 포인트 전 테니스화 점검: 경기 전 준비와 포인트 사이 25초",
    excerpt: "점수가 걸린 순간 신발이 걱정되지 않도록 경기 전에 끝낼 점검과, ITF 2026 규칙 29의 포인트 사이 25초 안에서 할 수 있는 일을 나눠 정리했습니다. NHS 진료 신호도 담았습니다.",
    category: "장비 가이드",
    tags: ["테니스화", "중요한 포인트", "경기 준비", "ITF 규칙", "접지감"],
    updatedAt: "2026-12-28T16:41:54+09:00",
  },
  {
    id: "tennis-tennis-shoe-fit-check-monthly-review",
    title: "한 달에 한 번, 테니스화 마모 점검하고 교체 준비 판정하기",
    excerpt: "한 달 기록과 신발 상태를 놓고 누적 시간, 접지감 신호, 밑창과 예비 신발을 점검해 다음 달을 유지·지켜보기·교체 준비·상담 먼저 중 하나로 정하는 점검표입니다.",
    category: "장비 가이드",
    tags: ["테니스화", "월간 점검", "교체 시기", "예비 신발", "신발 관리"],
    updatedAt: "2026-12-28T16:41:54+09:00",
  },
  {
    id: "tennis-elbow-load-management-beginner-checklist",
    title: "팔꿈치가 걱정되는 입문자의 라켓 잡기 전 체크리스트: 그립·공·자세·연습량",
    excerpt: "테니스를 막 시작할 때 팔꿈치 부담과 관련해 ITF·ACSM·AAOS·NHS 자료가 말하는 그립, 공, 자세, 연습량 늘리는 법과 코치에게 물어볼 질문, 진료가 필요한 신호를 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["테니스 엘보", "입문자", "그립 사이즈", "체크리스트", "팔꿈치 통증"],
    updatedAt: "2026-12-24T22:00:00+09:00",
  },
  {
    id: "tennis-elbow-load-management-common-mistakes",
    title: "팔꿈치 부담 관리 계획에서 흔한 실수 다섯 가지: 주간 계획표 고쳐 쓰기",
    excerpt: "팔꿈치 부담을 줄이려고 일주일 연습 계획을 세울 때 흔한 실수 다섯 가지를 NHS·ACSM·ITF 자료로 짚고, 흔한 계획과 고친 계획을 나란히 비교했습니다.",
    category: "건강 & 피트니스",
    tags: ["테니스 엘보", "부담 관리", "흔한 실수", "연습 계획", "운동 복귀"],
    updatedAt: "2026-12-24T22:00:00+09:00",
  },
  {
    id: "tennis-elbow-load-management-practice-routine",
    title: "팔꿈치가 신경 쓰일 때 20분 연습 메뉴 고르기: 블록을 넣고 빼는 기준",
    excerpt: "20분 연습에 미니 테니스, 랠리, 발리, 서브, 연습 게임 중 무엇을 넣고 뺄지 ITF 복귀 단계 순서를 빌려 고르는 메뉴표와, 아프면 그날 세션을 끝내는 규칙, 진료 기준을 ITF·ACSM·NHS·Mayo Clinic 자료로 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["테니스 엘보", "연습 메뉴", "20분 연습", "부담 관리", "팔꿈치 통증"],
    updatedAt: "2026-12-25T05:00:00+09:00",
  },
  {
    id: "tennis-elbow-load-management-match-application",
    title: "경기 중 팔꿈치 통증: 중단 판단과 복귀 상담 기록",
    excerpt:
      "팔꿈치 통증을 악화시키는 활동을 줄이거나 중단하고, 위험 신호·일상 기능·활동 후 반응을 기록해 상담하세요. 샷 변경이나 통증 감소만으로 안전한 경기 지속·복귀를 판단하지 않습니다.",
    category: "건강 & 피트니스",
    tags: ["팔꿈치 통증", "테니스 엘보", "활동 조절", "운동 복귀"],
    updatedAt: "2026-10-20T15:34:30+09:00",
  },
  {
    id: "tennis-elbow-load-management-comparison-guide",
    title: "라켓 스펙과 팔꿈치 부담: ITF·AAOS·ACSM 자료가 일치하는 것과 엇갈리는 것",
    excerpt: "라켓 강성, 헤드 크기, 줄 장력, 그립, 공, 무게에 대해 ITF·AAOS·ACSM이 각각 무엇이라고 하는지 표로 비교하고, 엇갈리는 항목을 읽는 법과 진료가 필요한 신호를 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["테니스 엘보", "라켓 선택", "스트링 장력", "장비 비교", "팔꿈치 통증"],
    updatedAt: "2026-12-24T22:00:00+09:00",
  },
  {
    id: "tennis-elbow-load-management-record-metrics",
    title: "팔꿈치 상태 몇 주간 기록하기: 적을 칸 여덟 가지와 진료로 넘어가는 줄",
    excerpt: "코트 시간, 코트 밖 손 사용, 아팠던 동작, 쉴 때 통증, 추세, 쉬고 관리한 기간, 바꾼 것, 따끔거림을 몇 주 동안 같은 칸으로 적는 법과 각 칸이 이어지는 진료 기준을 AAOS·NHS·Mayo Clinic 자료로 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["테니스 엘보", "팔꿈치 기록", "부담 관리", "진료 기준", "팔꿈치 통증"],
    updatedAt: "2026-12-25T05:00:00+09:00",
  },
  {
    id: "tennis-elbow-load-management-partner-drill",
    title: "파트너가 봐 주는 팔꿈치 자세 드릴: 관찰표 여섯 칸과 멈춤 신호",
    excerpt: "맞는 위치, 맞는 순간 손목, 힘을 내는 곳, 빗맞음, 백핸드, 타이밍을 파트너가 봐 주는 관찰표를 ITF·ACSM 자료로 만들고, 아프다고 하면 드릴을 끝내는 규칙과 진료 기준을 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["테니스 엘보", "파트너 드릴", "타구 자세", "손목", "팔꿈치 통증"],
    updatedAt: "2026-12-25T05:00:00+09:00",
  },
  {
    id: "tennis-elbow-load-management-equipment-setup",
    title: "팔꿈치가 신경 쓰일 때 장비 점검 순서: 그립·공·줄 장력·라켓·보호대",
    excerpt: "팔꿈치 부담을 생각해 장비를 손볼 때 활동 조절부터 그립, 공, 줄 장력, 라켓, 보호대 순으로 점검하는 방법과 단계별 기록표, 진료가 필요한 신호를 AAOS·ITF·NHS 자료로 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["테니스 엘보", "장비 세팅", "그립 사이즈", "스트링 장력", "보호대"],
    updatedAt: "2026-12-24T22:00:00+09:00",
  },
  {
    id: "tennis-elbow-load-management-pressure-situation",
    title: "중요한 포인트에서 팔꿈치가 아프면: 경기 전에 정해 둘 멈춤 기준과 규칙 29의 시간",
    excerpt: "듀스나 타이브레이크처럼 점수가 걸린 순간에도 팔꿈치가 아프면 멈추는 기준을 ACSM·NHS 자료로 정하고, ITF 규칙 29의 포인트 사이·체인지오버 시간과 예외, 진료 기준을 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["테니스 엘보", "압박 상황", "경기 규칙", "기권 기준", "팔꿈치 통증"],
    updatedAt: "2026-12-25T05:00:00+09:00",
  },
  {
    id: "tennis-elbow-load-management-monthly-review",
    title: "한 달에 한 번 팔꿈치 점검: 4주 기록으로 다음 달 연습량 정하기",
    excerpt: "지난 4주의 팔꿈치 기록과 공·줄·보호대 사용을 돌아보고 다음 달 계획을 정하는 월간 점검표입니다. 한 달을 기다리지 말고 진료를 받아야 할 기준도 NHS·Mayo Clinic 자료로 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["테니스 엘보", "월간 점검", "부담 관리", "기록", "팔꿈치 통증"],
    updatedAt: "2026-12-24T22:00:00+09:00",
  },
  {
    id: "tennis-shoulder-serve-care-beginner-checklist",
    title: "서브 단계를 올리기 전 어깨 체크리스트: 입문 첫 몇 주에 확인할 여섯 가지",
    excerpt: "폼서브에서 공 치기, 서비스라인에서 베이스라인, 연습에서 경기로 서브 단계를 올리기 전에 확인할 여섯 가지와 진료가 필요한 신호를 ITF·Mayo Clinic·NHS 자료로 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["어깨 통증", "서브 입문", "체크리스트", "진료 기준"],
    updatedAt: "2026-12-24T23:30:00+09:00",
  },
  {
    id: "tennis-shoulder-serve-care-common-mistakes",
    title: "서브 뒤 어깨가 불편할 때 흔한 판단 실수 여섯 가지: 공식 자료 원문과 비교",
    excerpt: "'2주는 쳐도 된다', '서브만 빼면 된다', '넘어져도 세트는 마무리' 같은 판단 실수 여섯 가지를 NHS·Mayo Clinic·AAOS·ITF 원문과 나란히 놓고 바로잡았습니다. 진료가 필요한 신호도 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["어깨 통증", "서브", "흔한 실수", "진료 기준"],
    updatedAt: "2026-12-24T23:30:00+09:00",
  },
  {
    id: "tennis-shoulder-serve-care-practice-routine",
    title: "서브 연습 날 세션 순서와 한 주 배치: 준비·마무리 10분부터",
    excerpt: "서브가 있는 날 준비운동, 서브 없는 랠리, 서브 묶음, 마무리 운동을 어떤 순서로 둘지와 한 주에 서브 연습 날을 배치하는 법을 ITF 안내문과 NHS·Mayo Clinic 자료로 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["서브 연습", "어깨 관리", "연습 루틴", "준비운동", "진료 기준"],
    updatedAt: "2026-12-24T23:30:00+09:00",
  },
  {
    id: "tennis-shoulder-serve-care-match-application",
    title: "경기 날 어깨가 신경 쓰일 때: 경기 전·중·후 결정 기준과 ITF 규칙",
    excerpt: "경기 날 어깨가 불편할 때 나갈지, 이어 갈지, 멈출지를 경기 전·중·후로 나눠 정리했습니다. 엔드 교체 90초와 그 예외, 메디컬 타임아웃, 서브 규칙은 ITF 2026 규칙으로, 진료 기준은 Mayo Clinic·NHS로 확인했습니다.",
    category: "건강 & 피트니스",
    tags: ["어깨 통증", "서브", "경기 운영", "테니스 규칙"],
    updatedAt: "2026-12-24T23:30:00+09:00",
  },
  {
    id: "tennis-shoulder-serve-care-comparison-guide",
    title: "서브 구질별 어깨 부담, 공식 자료로 비교할 수 있는 것과 없는 것",
    excerpt: "플랫·슬라이스·킥 서브의 어깨 부담을 비교한 공식 자료는 찾지 못했습니다. 서브 생체역학 리뷰가 말하는 구질 차이와 한계, 머리 위 동작 여부로 본 대안 동작 비교, 구질을 바꿀 때 코치와 확인할 항목, 진료 기준을 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["어깨 통증", "서브", "서브 구질", "서브 비교", "진료 기준"],
    updatedAt: "2026-12-24T23:30:00+09:00",
  },
  {
    id: "tennis-shoulder-serve-care-record-metrics",
    title: "서브 어깨 기록표: 몇 주 동안 무엇을 적고 언제 진료로 넘길까",
    excerpt: "서브할 때의 통증, 밤 통증, 머리 위·등 뒤 동작, 팔 힘을 몇 주간 적는 기록표입니다. 칸은 NHS·Mayo Clinic·AAOS·ITF가 드는 증상에서 골랐고, 2주 비교 시점과 진료 기준을 함께 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["어깨 통증", "서브", "기록표", "회전근개", "진료 기준"],
    updatedAt: "2026-12-24T23:30:00+09:00",
  },
  {
    id: "tennis-shoulder-serve-care-partner-drill",
    title: "파트너와 서브 연습: 보는 사람이 맡을 역할과 멈춤 약속",
    excerpt: "서브 연습 파트너가 토스와 준비 동작을 본 대로 알려 주고, 묶음을 세고, 묶음마다 통증을 묻고, 멈춤 약속과 응급 상황을 챙기는 방법을 USTA·ITF·Mayo Clinic·NHS 자료로 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["서브 연습", "파트너 드릴", "어깨 통증", "멈춤 규칙", "진료 기준"],
    updatedAt: "2026-12-24T23:30:00+09:00",
  },
  {
    id: "tennis-shoulder-serve-care-equipment-setup",
    title: "서브 때 어깨가 신경 쓰일 때 장비 점검 순서: 확인된 것과 확인되지 않은 것",
    excerpt: "어깨를 위한 라켓 무게·밸런스·장력 수치는 공식 자료에 없습니다. 지금 장비를 적고, 아픈 동작부터 줄이고, 한 가지만 코치·스트링 담당자와 상의해 바꾸는 순서와 물어볼 질문, 진료 기준을 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["어깨 통증", "장비 세팅", "스트링 장력", "진료 기준"],
    updatedAt: "2026-12-24T23:30:00+09:00",
  },
  {
    id: "tennis-shoulder-serve-care-pressure-situation",
    title: "브레이크포인트 서브: 규칙 시간 안에서 서두르지 않고 어깨 신호 확인하기",
    excerpt: "점수가 걸린 서브에서 ITF 규칙이 허용하는 포인트 사이 시간과 타이브레이크 예외, USTA가 소개하는 서브 루틴, 점수와 상관없이 지킬 어깨 통증 기준과 진료 신호를 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["브레이크포인트", "서브 루틴", "어깨 통증", "테니스 규칙", "진료 기준"],
    updatedAt: "2026-12-24T23:30:00+09:00",
  },
  {
    id: "tennis-shoulder-serve-care-monthly-review",
    title: "한 달에 한 번 서브 어깨 점검: 4주 기록으로 다음 달 서브 계획 정하기",
    excerpt: "지난 4주의 서브 중 통증, 밤 통증, 일상 동작, 연습량 변화를 돌아보고 다음 달 서브 계획을 정하는 월간 점검표입니다. 한 달을 기다리지 말고 진료를 받아야 할 기준도 NHS·Mayo Clinic 자료로 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["어깨 통증", "서브", "월간 점검", "연습 계획", "진료 기준"],
    updatedAt: "2026-12-24T23:30:00+09:00",
  },
  {
    id: "tennis-knee-footwork-load-beginner-checklist",
    title: "풋워크 배운 지 몇 주, 연습 늘리기 전 무릎 체크리스트 여섯 가지",
    excerpt: "풋워크를 배우기 시작한 첫 몇 주, 연습 횟수나 강도를 한 단계 늘리기 전에 확인할 여섯 가지와 진료가 필요한 신호를 AAOS·Mayo Clinic·NHS·SMA 자료로 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["무릎 통증", "풋워크", "입문 체크리스트", "진료 기준"],
    updatedAt: "2026-12-25T04:00:00+09:00",
  },
  {
    id: "tennis-knee-footwork-load-common-mistakes",
    title: "무릎 부담 키우는 연습량 판단 실수 다섯 가지: 이미 치는 동호인용",
    excerpt: "한꺼번에 늘리기, 테니스만 반복하기, 아픈 동작을 살살 계속하기, 계단 통증 넘기기, 예전 부상 잊기. 연습량과 회복에서 흔한 판단 실수를 AAOS·Mayo Clinic·NHS 원문과 비교하고 진료 기준을 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["무릎 통증", "연습량 관리", "흔한 실수", "진료 기준"],
    updatedAt: "2026-12-25T04:00:00+09:00",
  },
  {
    id: "tennis-knee-footwork-load-practice-routine",
    title: "무릎이 신경 쓰일 때 20분 풋워크 연습: 발 접촉 수로 양을 정하는 배분표",
    excerpt: "20분 풋워크 연습을 준비운동, 공 없는 양발 스텝, 공과 연결하기, 정리로 나누고 발 접촉 수를 세어 양을 관리하는 배분표입니다. 연습 중 무릎이 아프면 그 구간에서 끝내는 기준과 진료 신호를 USTA·AAOS·NHS·Mayo Clinic 자료로 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["무릎 통증", "풋워크", "20분 루틴", "발 접촉 수", "진료 기준"],
    updatedAt: "2026-12-25T04:00:00+09:00",
  },
  {
    id: "tennis-knee-footwork-load-match-application",
    title: "경기 날 무릎 판단 기준: 몸풀기, 경기 중 통증, 다음 날 확인",
    excerpt: "경기 전 3~5분 데우기와 30초 스트레칭, 경기 중 무릎이 아프면 그 경기를 멈추고 통증이 사라질 때까지 다시 뛰지 않는 기준, 하루 여러 경기에서 뛸 경기 수를 정할 때 볼 것, 경기 뒤 자가관리와 다음 날 확인할 것을 AAOS·Mayo Clinic·NHS·SMA 자료로 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["무릎 통증", "경기 날", "준비운동", "진료 기준"],
    updatedAt: "2026-12-25T04:00:00+09:00",
  },
  {
    id: "tennis-knee-footwork-load-comparison-guide",
    title: "초보와 중급자, 무릎이 불편한 날 고를 다섯 가지 선택지 비교",
    excerpt: "무릎이 불편한 날, 먼저 진료 신호를 확인하고 신호가 없을 때만 쉬며 자가관리, 저충격 운동, 아팠던 동작 빼기, 평소대로 치기 가운데 위에서부터 고르는 순서를 AAOS·Mayo Clinic·NHS·SMA 자료로 정리했습니다. 초보와 중급자가 선택지별로 더 확인할 점도 표로 담았습니다.",
    category: "건강 & 피트니스",
    tags: ["무릎 통증", "선택지 비교", "초보와 중급자", "진료 기준"],
    updatedAt: "2026-12-25T04:00:00+09:00",
  },
  {
    id: "tennis-knee-footwork-load-record-metrics",
    title: "무릎 부담 주간 기록표: 몇 주 동안 무엇을 적고 언제 진료로 넘길까",
    excerpt: "코트 시간, 발 드릴 양, 신발·코트 변화, 불편했던 동작, 계단·오래 앉은 뒤 불편함, 붓기·잠김, 잠과 일상 방해를 주 단위로 적는 기록표입니다. 칸은 NHS·Mayo Clinic·AAOS 자료에서 골랐고, 몇 주째에 무엇을 비교하고 언제 진료로 넘길지 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["무릎 통증", "풋워크", "기록표", "주간 기록", "진료 기준"],
    updatedAt: "2026-12-25T04:00:00+09:00",
  },
  {
    id: "tennis-knee-footwork-load-partner-drill",
    title: "파트너와 풋워크 연습: 공 던지기·세기·보기 역할과 무릎 멈춤 약속",
    excerpt: "파트너가 손으로 공을 던져 주고, 발 접촉 수를 세고, 본 것을 그대로 말해 주고, 무릎이 아프다는 말이 나오면 그날 연습을 끝내는 방법을 USTA·SMA·AAOS·Mayo Clinic·NHS 자료로 정리했습니다. 파트너가 다쳤을 때 할 일도 담았습니다.",
    category: "건강 & 피트니스",
    tags: ["파트너 드릴", "풋워크", "무릎 통증", "멈춤 약속", "진료 기준"],
    updatedAt: "2026-12-25T04:00:00+09:00",
  },
  {
    id: "tennis-knee-footwork-load-equipment-setup",
    title: "무릎 부담을 생각한 테니스화 고르기와 교체 판단: AAOS 기준 점검표",
    excerpt: "신어 보는 시간, 양말, 앞코 여유, 뒤꿈치 고정, 코트화 여부를 확인하는 매장 점검표와, 교체 시기에 대해 AAOS 자료가 주는 숫자(러닝화 기준)와 주지 않는 숫자를 정리했습니다. 진료가 필요한 신호도 담았습니다.",
    category: "건강 & 피트니스",
    tags: ["테니스화", "무릎 통증", "신발 고르기", "코트 표면", "진료 기준"],
    updatedAt: "2026-12-25T04:00:00+09:00",
  },
  {
    id: "tennis-knee-footwork-load-pressure-situation",
    title: "타이브레이크·브레이크포인트에서 무릎이 신경 쓰일 때: 규칙 시간 안에서 확인하고 멈추는 기준",
    excerpt: "ITF 규칙의 포인트 사이 최대 25초, 세트 첫 게임 뒤와 타이브레이크 중 쉬지 않는 코트 체인지, 상태 회복을 위한 추가 시간이 없다는 Rule 29(c)를 바탕으로, 점수가 걸린 순간에 무릎을 확인하는 방법과 점수와 상관없이 멈추는 기준을 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["타이브레이크", "테니스 규칙", "무릎 통증", "경기 중단", "진료 기준"],
    updatedAt: "2026-12-25T04:00:00+09:00",
  },
  {
    id: "tennis-knee-footwork-load-monthly-review",
    title: "한 달에 한 번 무릎 부담 점검: 4주 기록으로 다음 달 풋워크 계획 정하기",
    excerpt: "지난 4주의 NHS 바로 상담 신호, 통증이 이어진 기간, 잠과 일상 방해, 코트 시간 변화, 신발·코트 변화, 반복된 동작을 차례로 점검하고 다음 달 풋워크 계획을 한 줄로 정하는 월간 점검표와 가상 4주 예시입니다. 한 달을 기다리지 말아야 할 진료 기준도 NHS·Mayo Clinic·AAOS·Hampshire and Isle of Wight NHS 자료로 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["무릎 통증", "풋워크", "월간 점검", "연습 계획", "진료 기준"],
    updatedAt: "2026-12-25T04:00:00+09:00",
  },
  {
    id: "tennis-hydration-match-plan-beginner-checklist",
    title: "첫 경기 날 수분 준비 체크리스트: 전날부터 경기 후까지 다섯 시점",
    excerpt: "동호회 리그나 첫 대회에 나가는 날, 전날·출발 전·코트 도착·경기 중·경기 후에 물과 몸 상태를 무엇으로 확인할지 정리했습니다. 정해진 테니스용 수분량은 없다는 점과 탈수로 진료가 필요한 신호를 NHS·질병관리청·Sports Dietitians Australia 자료로 함께 담았습니다.",
    category: "건강 & 피트니스",
    tags: ["수분 보충", "경기 준비", "입문 체크리스트", "탈수", "진료 기준"],
    updatedAt: "2026-12-25T05:00:00+09:00",
  },
  {
    id: "tennis-hydration-match-plan-common-mistakes",
    title: "경기 수분 계획에서 흔한 판단 실수 다섯 가지: 양, 음료, 전날 습관",
    excerpt: "남의 양 따라 하기, 많이 마실수록 안전하다고 믿기, 모든 경기에 스포츠음료, 커피·술로 대신하기, 경기 뒤 확인 건너뛰기. 계절과 상관없이 경기 수분 계획에서 흔한 판단 실수를 Sports Dietitians Australia·호주 스포츠연구원(AIS)·NHS·질병관리청 자료와 비교했습니다.",
    category: "건강 & 피트니스",
    tags: ["수분 보충", "경기 계획", "흔한 실수", "스포츠음료", "진료 기준"],
    updatedAt: "2026-12-25T05:00:00+09:00",
  },
  {
    id: "tennis-hydration-match-plan-practice-routine",
    title: "경기 수분 계획, 연습 세션에서 미리 해 보는 순서",
    excerpt: "ITF 규칙의 휴식 구조(첫 게임 뒤 무휴식, 홀수 게임 뒤 최대 90초)를 연습 경기에 그대로 옮겨 물 마시는 순서를 익히는 방법과, 연습 전후 체중·소변 색 확인, 연습을 멈출 신호를 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["수분 보충", "연습 루틴", "체인지오버", "온열질환", "탈수 신호"],
    updatedAt: "2026-12-25T05:00:00+09:00",
  },
  {
    id: "tennis-hydration-match-plan-match-application",
    title: "경기 중 물 마실 시점: 규칙상 쉬는 시간에 맞춘 세트 흐름별 실행법",
    excerpt: "ITF 2026년 테니스 규칙의 코트 교대 90초, 세트 브레이크 120초, 쉬는 시간이 없는 세트 첫 게임 뒤와 타이브레이크를 기준으로 경기 중 물 마실 시점을 세트 흐름에 맞춰 정리했습니다. 경기 도중 멈춰야 할 신호와 119 기준도 NHS·CDC·질병관리청 자료로 담았습니다.",
    category: "건강 & 피트니스",
    tags: ["수분 보충", "체인지오버", "타이브레이크", "경기 운영", "온열질환"],
    updatedAt: "2026-12-25T05:00:00+09:00",
  },
  {
    id: "tennis-hydration-match-plan-comparison-guide",
    title: "물, 스포츠음료, 경구수분보충액 비교: 경기 길이와 상황별 선택 기준",
    excerpt: "물, 스포츠음료, 경구수분보충액(ORS), 주스·탄산음료, 커피·술을 테니스 경기 길이와 상황에 따라 비교했습니다. 호주 스포츠연구원(AIS)·Sports Dietitians Australia·NHS·질병관리청 자료에서 확인한 내용만 담았고, 음료로 해결할 단계가 아닌 신호도 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["수분 보충", "스포츠음료", "경구수분보충액", "음료 비교", "온열질환"],
    updatedAt: "2026-12-25T05:00:00+09:00",
  },
  {
    id: "tennis-hydration-match-plan-record-metrics",
    title: "4주 동안 이어 적는 수분 추세표: 체중 변화율과 소변 색",
    excerpt: "경기 전후 체중 변화율, 저녁 소변 색, 그날의 시간대와 더위, 다음 날 피로를 4주 동안 이어 적어 반복되는 패턴을 찾는 방법입니다. 가상 예시와 함께, 기록을 기다리지 말아야 할 NHS 진료 기준을 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["수분 기록", "체중 변화", "탈수 신호", "경기 기록", "수분 보충"],
    updatedAt: "2026-12-25T05:00:00+09:00",
  },
  {
    id: "tennis-hydration-match-plan-partner-drill",
    title: "복식 파트너와 나누는 수분·더위 신호 역할표",
    excerpt: "CDC가 권하는 \"서로의 상태 살피기\"를 복식 경기에 옮겨, 경기 전 5분 동안 정할 역할과 곁에서 보이는 열탈진 신호, 한쪽이 지쳐 보일 때 NHS가 안내하는 순서와 119 기준을 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["복식 파트너", "수분 보충", "열탈진", "온열질환", "체인지오버"],
    updatedAt: "2026-12-25T05:00:00+09:00",
  },
  {
    id: "tennis-hydration-match-plan-equipment-setup",
    title: "경기 날 수분 가방 세팅: 물병 용량 계산, 보냉, 냉각 준비물",
    excerpt: "경기 시간에 맞춰 물을 얼마나 담을지 질병관리청 폭염 안내로 계산하는 법, 시원한 음료를 유지하는 보냉 준비, 몸을 식힐 때 쓰는 수건·냉찜질 팩, 옷차림까지 경기 날 수분 가방 세팅을 NHS·CDC·Sports Dietitians Australia 자료와 함께 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["수분 보충", "물병", "보냉", "경기 준비물", "온열질환"],
    updatedAt: "2026-12-25T05:00:00+09:00",
  },
  {
    id: "tennis-hydration-match-plan-pressure-situation",
    title: "세트 후반과 타이브레이크, 물 마실 시간은 언제 있나",
    excerpt: "ITF 규칙 10조·29조로 보면 6-6과 타이브레이크 중에는 앉아서 쉬는 시간이 없습니다. 타이브레이크 전 마지막 체인지오버(11번째 게임 뒤)를 놓치지 않는 계획과 경기를 멈춰야 할 신호를 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["타이브레이크", "체인지오버", "수분 보충", "ITF 규칙", "온열질환"],
    updatedAt: "2026-12-25T05:00:00+09:00",
  },
  {
    id: "tennis-hydration-match-plan-monthly-review",
    title: "한 달에 한 번 점검하는 수분 계획: 더위 적응과 4주 기록",
    excerpt: "질병관리청 안내대로 더위 적응은 7일 넘게 쉬면 처음부터 다시 시작해야 합니다. 지난 4주 기록으로 쉰 기간, 경기 시간대, 소변 색, 열탈진 증상을 점검하고 다음 달 계획을 한 줄로 정하는 점검표와 진료 기준을 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["월간 점검", "더위 적응", "수분 계획", "온열질환", "탈수 신호"],
    updatedAt: "2026-12-25T05:00:00+09:00",
  },
  {
    id: "tennis-warmup-before-match-beginner-checklist",
    title: "테니스 경기 전 워밍업, 처음 나갈 때 확인할 순서",
    excerpt: "첫 동호회 경기 날, 집을 나서기 전 몸 상태 확인부터 공식 워밍업 안의 서브까지 여섯 단계로 정리했습니다. AHA·Mayo Clinic·AAOS의 워밍업 안내와 ITF 2026 규칙, USTA 행동 지침을 근거로 달았습니다.",
    category: "훈련 가이드",
    tags: ["워밍업", "경기 준비", "입문 체크리스트", "동호회 테니스", "공식 워밍업"],
    updatedAt: "2026-12-28T18:00:58+09:00",
  },
  {
    id: "tennis-warmup-before-match-common-mistakes",
    title: "테니스 워밍업에서 자주 반복되는 실수 다섯 가지",
    excerpt: "스트레칭을 워밍업으로 여기기, 첫 공부터 세게 치기, 공식 워밍업을 연습처럼 쓰기, 서브를 경기 중으로 미루기, 아픈데 밀어붙이기. 다섯 가지 실수와 대신 할 일을 Mayo Clinic·AHA·AAOS 안내와 USTA 행동 지침으로 정리했습니다.",
    category: "훈련 가이드",
    tags: ["워밍업", "흔한 실수", "스트레칭", "경기 매너", "동호회 테니스"],
    updatedAt: "2026-12-28T18:00:58+09:00",
  },
  {
    id: "tennis-warmup-before-match-practice-routine",
    title: "20분 테니스 워밍업 루틴, 시간을 이렇게 나눕니다",
    excerpt: "코트 밖 6분 몸풀기(NHS 예시), 동적 동작 4분, USTA의 1분씩 10단계 랠리를 이어 붙인 연습일 20분 시간표입니다. 코트 위 워밍업이 5분뿐인 경기 당일에 줄이는 법도 함께 정리했습니다.",
    category: "훈련 가이드",
    tags: ["워밍업", "연습 루틴", "시간 배분", "동적 워밍업", "경기 준비"],
    updatedAt: "2026-12-28T18:00:58+09:00",
  },
  {
    id: "tennis-warmup-before-match-match-application",
    title: "실전 경기에서 워밍업 시간을 활용하는 판단 기준",
    excerpt: "ITF 2026 규칙상 공식 워밍업은 최대 5분이고 주최 측이 달리 정할 수 있습니다. 토스와 공 교체 규칙, USTA 행동 지침의 연습 서브 순서를 확인하고, 상대·코트 관찰 메모를 첫 두 게임 계획으로 바꾸는 판단 기준을 정리했습니다.",
    category: "훈련 가이드",
    tags: ["워밍업", "실전 적용", "공식 워밍업", "상대 관찰", "테니스 규칙"],
    updatedAt: "2026-12-28T18:00:58+09:00",
  },
  {
    id: "tennis-warmup-before-match-comparison-guide",
    title: "계절과 코트 환경별로 다른 워밍업 기준 비교: 겨울·여름·실내",
    excerpt: "겨울 실외, 여름 실외, 실내 코트에서 워밍업 때 무엇을 바꿔야 하는지 AHA, Mayo Clinic, 질병관리청, Babolat 자료로 비교했습니다. 기온별 워밍업 시간을 정한 공식 자료는 찾지 못해 숫자 대신 옷·물·발밑·위험 신호로 정리했습니다.",
    category: "훈련 가이드",
    tags: ["워밍업", "계절별 관리", "코트 환경", "겨울 테니스", "여름 테니스"],
    updatedAt: "2026-12-28T18:00:58+09:00",
  },
  {
    id: "tennis-warmup-before-match-record-metrics",
    title: "워밍업 루틴, 몇 주간 기록으로 나에게 맞는지 살펴보는 방법",
    excerpt: "워밍업 시간, CDC 말하기 테스트, 0~10점 힘든 정도, 첫 두 게임 메모, 통증 여부를 한 줄에 적는 기록표와, 쌓인 기록을 과장 없이 읽는 방법을 정리했습니다.",
    category: "훈련 가이드",
    tags: ["워밍업", "기록 습관", "운동 강도", "말하기 테스트", "훈련 일지"],
    updatedAt: "2026-12-28T18:00:58+09:00",
  },
  {
    id: "tennis-warmup-before-match-partner-drill",
    title: "파트너와 함께 만드는 테니스 워밍업 랠리",
    excerpt: "USTA The Code의 '워밍업은 연습이 아니다' 원칙과 USTA 10분 워밍업 순서를 바탕으로, 파트너·상대와 랠리 전에 맞출 순서, 교대 신호, 서브 시점을 정리했습니다.",
    category: "훈련 가이드",
    tags: ["워밍업", "파트너 드릴", "랠리", "복식", "테니스 매너"],
    updatedAt: "2026-12-28T18:00:58+09:00",
  },
  {
    id: "tennis-warmup-before-match-equipment-setup",
    title: "워밍업 전 점검할 장비 세팅 다섯 가지",
    excerpt: "워밍업 랠리 전에 스트링, 오버그립, 여분 라켓, 신발, 물과 옷을 확인하는 다섯 항목입니다. Wilson·Babolat·AAOS 안내와, 경기 중 라켓 문제에는 추가 시간이 없다는 ITF 2026 규칙 29조 (b)를 근거로 정리했습니다.",
    category: "훈련 가이드",
    tags: ["워밍업", "장비 점검", "스트링", "오버그립", "테니스화"],
    updatedAt: "2026-12-28T18:00:58+09:00",
  },
  {
    id: "tennis-warmup-before-match-pressure-situation",
    title: "중요한 경기 앞두고 긴장될 때 워밍업 활용법",
    excerpt: "긴장한 날에는 NHS 호흡 연습을 코트에 들어가기 전에, 코트 위에서는 평소 순서를 그대로 쓰는 워밍업 시간표를 정리했습니다. 강도는 CDC 말하기 테스트로 가늠하고, 연습 서브와 중단 시 토스 규정도 확인합니다.",
    category: "훈련 가이드",
    tags: ["워밍업", "긴장 관리", "호흡", "경기 전 루틴", "대회 준비"],
    updatedAt: "2026-12-28T18:00:58+09:00",
  },
  {
    id: "tennis-warmup-before-match-monthly-review",
    title: "한 달마다 테니스 워밍업 루틴을 점검하는 기준",
    excerpt: "한 달치 워밍업 기록을 몸풀기 시간, 코트 위 시간 규정, 스트레칭 순서, 마무리 강도, 통증 여부의 다섯 질문으로 점검하고 다음 달에 바꿀 것 한 가지를 정하는 절차를 정리했습니다.",
    category: "훈련 가이드",
    tags: ["워밍업", "월간 점검", "루틴 개선", "훈련 계획", "운동 강도"],
    updatedAt: "2026-12-28T18:00:58+09:00",
  },
  {
    id: "tennis-cooldown-after-match-beginner-checklist",
    title: "테니스 쿨다운 처음 할 때: 경기 직후 확인할 8가지",
    excerpt: "쿨다운을 처음 챙기는 사람을 위해 \"얼마나 오래, 얼마나 천천히, 이 통증은 근육통인가\"를 8가지 확인 항목으로 정리했습니다. AAOS·AHA·CDC·NHS·Cleveland Clinic 자료 기준이며, 어지럽거나 쓰러졌을 때의 119 기준을 함께 담았습니다.",
    category: "건강 & 피트니스",
    tags: ["쿨다운", "경기 직후", "체크리스트", "근육통", "초보"],
    updatedAt: "2026-12-28T18:43:00+09:00",
  },
  {
    id: "tennis-cooldown-after-match-common-mistakes",
    title: "테니스 쿨다운에서 자주 하는 실수 7가지, 공식 자료와 비교",
    excerpt: "경기 뒤 바로 앉기, 반동 스트레칭, 삐끗한 곳 주무르기 등 쿨다운 실수 7가지를 AHA·AAOS·Mayo Clinic·USTA·NHS 자료와 나란히 놓고 대신 할 일을 정리했습니다. 근거가 없는 통념은 따로 표시했고, 어지럽거나 다쳤을 때의 119 기준을 담았습니다.",
    category: "건강 & 피트니스",
    tags: ["쿨다운", "흔한 실수", "스트레칭", "어지러움", "근육통"],
    updatedAt: "2026-12-28T18:43:00+09:00",
  },
  {
    id: "tennis-cooldown-after-match-practice-routine",
    title: "15분 테니스 쿨다운 루틴: 걷기 10분과 NHS 스트레칭 5분",
    excerpt: "준비운동을 7~8분 한 날의 15분 쿨다운을 천천히 걷기 10분과 NHS 운동 후 스트레칭 5가지(각 15~20초)로 나눈 분 단위 시간표입니다. 준비운동 길이에 맞춰 늘리고 줄이는 법과, 코트에서 하기 어려운 동작의 대안도 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["쿨다운", "회복 루틴", "시간 배분", "스트레칭", "NHS 스트레칭"],
    updatedAt: "2026-12-28T18:43:00+09:00",
  },
  {
    id: "tennis-cooldown-after-match-match-application",
    title: "경기 날 쿨다운 적용표: 예약 종료, 바로 이동, 다쳤을 때, 어지러울 때",
    excerpt: "AAOS 쿨다운 기준을 실제 경기 날 상황(예약 종료로 코트를 비울 때, 바로 운전·뒤풀이, 늦은 밤 경기, 경기 중 통증, 어지러움)에 맞춰 적용하는 표와 예약 시간에서 거꾸로 계산하는 법을 정리했습니다. 다쳤거나 쓰러졌을 때의 NHS 999(한국 119) 기준도 담았습니다.",
    category: "건강 & 피트니스",
    tags: ["쿨다운", "실전 적용", "코트 예약", "경기 날", "응급 기준"],
    updatedAt: "2026-12-28T18:43:00+09:00",
  },
  {
    id: "tennis-cooldown-after-match-comparison-guide",
    title: "쿨다운 기준 비교: 기관별 시간·스트레칭 초, 단식·복식·나이별로 다를까",
    excerpt: "AAOS·AHA·NHS·Mayo Clinic 등 7개 자료의 쿨다운 시간과 스트레칭 유지 시간을 한 표로 비교하고, 숫자가 다를 때 고르는 법을 정리했습니다. 단식·복식·나이에 따라 쿨다운을 다르게 하라는 공식 기준이 있는지도 확인한 범위에서 답했습니다.",
    category: "건강 & 피트니스",
    tags: ["쿨다운", "기준 비교", "스트레칭 시간", "단식과 복식", "노년층 운동"],
    updatedAt: "2026-12-28T18:43:00+09:00",
  },
  {
    id: "tennis-cooldown-after-match-record-metrics",
    title: "쿨다운·회복 기록표: 쿨다운 분, 근육통 며칠째, 전날 수면",
    excerpt: "경기 날마다 준비운동·쿨다운 분, 멈추기 전 걷기, 경기 중 통증, 근육통 기간, 전날 수면을 한 줄로 남기는 기록표와 항목별 기준을 AAOS·Cleveland Clinic·NHS inform·CDC 자료로 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["쿨다운", "회복 기록", "근육통", "수면", "훈련 일지"],
    updatedAt: "2026-12-25T08:00:00+09:00",
  },
  {
    id: "tennis-cooldown-after-match-partner-drill",
    title: "파트너와 함께 하는 쿨다운: 밀어 주지 말고 시간을 재 주세요",
    excerpt: "복식 파트너와 쿨다운을 함께 할 때 물 마시기, 천천히 걷기, 나란히 스트레칭, 한마디 확인, 다음 날 메시지로 역할을 나누는 법과, 아프다는 말이 나왔을 때의 진료 기준을 AAOS·NHS·Cleveland Clinic 자료로 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["쿨다운", "파트너", "스트레칭", "복식", "근육통"],
    updatedAt: "2026-12-25T08:00:00+09:00",
  },
  {
    id: "tennis-cooldown-after-match-equipment-setup",
    title: "쿨다운 가방 점검: 얼음팩·붕대·폼롤러, 언제 쓰고 언제 쓰지 않나",
    excerpt: "경기 후 회복 물품을 다음 날 근육통과 막 다친 곳으로 나눠 쓰는 상황과 쓰지 않을 상황을 AAOS·NHS·Cleveland Clinic 자료로 정리하고, 물품보다 먼저 볼 진료 기준을 담았습니다.",
    category: "건강 & 피트니스",
    tags: ["쿨다운", "회복 장비", "얼음팩", "폼롤러", "근육통"],
    updatedAt: "2026-12-25T08:00:00+09:00",
  },
  {
    id: "tennis-cooldown-after-match-pressure-situation",
    title: "연전 사이 짧은 쿨다운: 줄일 것과 줄이면 안 되는 것",
    excerpt: "대회 날 다음 경기까지 시간이 짧을 때 쿨다운에서 꼭 할 것과 미룰 것을 나누고, 아프면 다음 경기에 나가지 않는 판단 규칙과 진료 기준을 AAOS·SMA·NHS 자료로 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["쿨다운", "연전", "대회", "기권 판단", "압박 상황"],
    updatedAt: "2026-12-25T08:00:00+09:00",
  },
  {
    id: "tennis-cooldown-after-match-monthly-review",
    title: "한 달 쿨다운 점검표: 시간·강도 줄이기·스트레칭·쉬는 날 4가지",
    excerpt: "지난 4주 쿨다운을 AAOS 기준(준비운동의 두 배, 멈추기 전 최소 10분, 10~20초 스트레칭, 정기 휴식일)과 비교해 점검하고, 다음 달에는 한 가지만 바꾸는 방법과 진료 기준을 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["쿨다운", "월간 점검", "근육통", "휴식일", "회복 습관"],
    updatedAt: "2026-12-25T08:00:00+09:00",
  },
  {
    id: "tennis-tournament-day-routine-beginner-checklist",
    title: "테니스 대회 첫 출전, 전날 밤부터 첫 서브까지 확인할 체크리스트",
    excerpt: "처음 동호인 대회에 나가는 사람이 전날 밤 대회 요강에서 찾을 다섯 가지, 가방 싸기, 출발 시각 역산표, 코트 위 5분 워밍업과 셀프 콜·스코어 부르기를 ITF 2026 규칙, USTA The Code, 질병관리청 폭염 수칙으로 정리했습니다.",
    category: "동호회 운영",
    tags: ["대회 준비", "첫 대회", "체크리스트", "셀프 저지", "동호회 대회"],
    updatedAt: "2026-12-28T20:11:14+09:00",
  },
  {
    id: "tennis-tournament-day-routine-common-mistakes",
    title: "대회 경험자가 당일 자주 하는 착각 6가지와 바꿀 행동",
    excerpt: "경기 방식은 지난번과 같다, 코트 5분 안에 몸풀기까지, 매 게임 뒤 90초가 있다, 줄이 끊어지면 시간을 더 받는다 같은 대회 당일의 흔한 착각 여섯 가지를 ITF 2026 규칙, USTA The Code, 질병관리청·AHA 안내와 비교하고 바꿀 행동을 표로 정리했습니다.",
    category: "동호회 운영",
    tags: ["대회 준비", "흔한 실수", "워밍업", "체인지오버", "동호회 대회"],
    updatedAt: "2026-12-28T20:11:14+09:00",
  },
  {
    id: "tennis-tournament-day-routine-practice-routine",
    title: "대회 전 20분 연습 배분: NHS 몸 풀기 6분, USTA 10분 랠리, 서브 4분",
    excerpt: "대회 코트 위 워밍업은 ITF 2026 규칙상 주최 측이 달리 정하지 않으면 최대 5분입니다. 그래서 대회 전날이나 당일 아침 코트를 20분 쓸 수 있을 때 NHS 기본 워밍업, USTA 10분 워밍업, 서브와 짧은 포인트로 나누는 배분과 10분 판을 정리했습니다.",
    category: "동호회 운영",
    tags: ["대회 준비", "연습 루틴", "워밍업", "시간 배분", "동호회 대회"],
    updatedAt: "2026-12-28T20:23:44+09:00",
  },
  {
    id: "tennis-tournament-day-routine-match-application",
    title: "경기 중 체인지오버와 세트 브레이크에 루틴 적용하는 법",
    excerpt: "ITF 2026 규칙 29가 정한 포인트 사이 25초, 체인지오버 90초, 세트 브레이크 120초와 쉬지 않고 코트를 바꾸는 순간을 경기 흐름대로 표로 만들고, 틈마다 할 일 한 가지와 물 마시기, 코칭 규칙, 장비 고장 대처를 정리했습니다.",
    category: "동호회 운영",
    tags: ["대회 준비", "체인지오버", "세트 브레이크", "경기 규칙", "루틴"],
    updatedAt: "2026-12-28T20:11:14+09:00",
  },
  {
    id: "tennis-tournament-day-routine-comparison-guide",
    title: "처음 나가는 사람과 여러 번 나가 본 사람의 대회 당일 우선순위 비교",
    excerpt: "대회 경험에 따라 당일 먼저 챙길 것이 어떻게 다른지 요강 읽기, 워밍업, 콜과 스코어, 장비, 체인지오버, 더위 여섯 항목으로 나눠 ITF 2026 규칙, USTA The Code, 질병관리청·AHA·Wilson 안내와 함께 비교했습니다.",
    category: "동호회 운영",
    tags: ["대회 준비", "우선순위", "초보와 중급", "셀프 저지", "동호회 대회"],
    updatedAt: "2026-12-28T20:11:14+09:00",
  },
  {
    id: "tennis-tournament-day-routine-record-metrics",
    title: "대회 기록표 8칸: 경기 방식·대기 시간·흔들린 점수를 3분 안에 적기",
    excerpt: "대회 한 경기가 끝날 때마다 경기 방식, 도착에서 첫 경기까지의 시간, 실제 워밍업, 세트 스코어, 흔들린 점수 상황, 체인지오버, 몸 상태를 적는 8칸 기록표입니다. ITF 2026 규칙의 시간·득점 방식과 NHS의 통증 도움 기준을 함께 달았습니다.",
    category: "동호회 운영",
    tags: ["대회 기록", "기록표", "경기 방식", "체인지오버", "동호회 대회"],
    updatedAt: "2026-12-28T20:11:14+09:00",
  },
  {
    id: "tennis-tournament-day-routine-partner-drill",
    title: "복식 대회 날 파트너와 맞출 다섯 가지와 둘이 하는 10분 드릴",
    excerpt: "복식 대회에서 서브·리턴 순서는 ITF 2026 규칙상 세트 시작에 정하고 세트가 끝날 때까지 이어집니다. 파트너와 세트별로 미리 정할 다섯 가지, 넷이 나눠 쓰는 워밍업 5분, USTA 10분 워밍업을 둘이 쓰는 방법을 정리했습니다.",
    category: "동호회 운영",
    tags: ["복식", "파트너", "서브 순서", "대회 준비", "워밍업 드릴"],
    updatedAt: "2026-12-28T20:11:14+09:00",
  },
  {
    id: "tennis-tournament-day-routine-equipment-setup",
    title: "테니스 대회 전 라켓·스트링·신발·공 점검 기준",
    excerpt: "대회 날 장비 문제를 줄이도록 ITF 2026 규칙이 라켓·신발·공에 대해 정하는 것, Wilson·HEAD의 스트링 교체 경험칙과 교체 신호, AAOS의 코트화 안내를 정리하고 대회 일주일 전부터 전날까지의 점검표로 묶었습니다.",
    category: "동호회 운영",
    tags: ["대회 준비", "장비 점검", "스트링", "여벌 라켓", "테니스화"],
    updatedAt: "2026-12-28T20:11:14+09:00",
  },
  {
    id: "tennis-tournament-day-routine-pressure-situation",
    title: "결승처럼 긴장되는 경기에서 25초·90초·120초 안에 끝내는 짧은 루틴",
    excerpt: "ITF 2026 규칙은 포인트 사이 최대 25초, 코트 체인지 최대 90초, 세트 사이 최대 120초를 두고 회복을 위한 추가 시간은 주지 않습니다. 긴장되는 경기에서 시간 칸별로 루틴을 줄이는 방법과, NHS 스트레스 호흡법을 대기 시간·세트 사이·포인트 사이로 나눠 쓰는 법을 정리했습니다.",
    category: "동호회 운영",
    tags: ["압박 상황", "결승", "포인트 사이 루틴", "체인지오버", "호흡"],
    updatedAt: "2026-12-28T19:53:21+09:00",
  },
  {
    id: "tennis-tournament-day-routine-monthly-review",
    title: "한 달 대회 돌아보기: 기록표를 묶어 다음 달 바꿀 것 하나만 고르기",
    excerpt: "한 달 동안 쌓인 대회 기록표를 경기 방식별로 묶고, ITF 2026 규칙의 시간 안에서 루틴이 실제로 돌아갔는지 확인한 뒤, 두 번 이상 반복된 일 가운데 하나만 다음 달에 바꾸는 회고 순서입니다. 통증 메모는 NHS 기준으로 따로 다룹니다.",
    category: "동호회 운영",
    tags: ["월간 회고", "대회 기록", "루틴 점검", "동호회 대회", "반복 패턴"],
    updatedAt: "2026-12-28T20:11:14+09:00",
  },
  {
    id: "tennis-mental-reset-between-points-beginner-checklist",
    title: "포인트 사이 리셋, 처음 배울 때 확인할 4단계 체크리스트",
    excerpt: "포인트가 끝난 뒤 반응, 숨 고르기, 다시 집중, 준비 네 단계를 25초 안에 해 보는 입문 점검표입니다. USTA Larry Lauer 박사의 루틴과 ITF 2026 규칙 29조를 근거로 하고, 첫 주 연습 순서는 편집부 제안입니다.",
    category: "멘탈 트레이닝",
    tags: ["멘탈 리셋", "포인트 사이 루틴", "입문 체크리스트", "ITF 규칙 29조", "USTA"],
    updatedAt: "2026-12-28T23:23:49+09:00",
  },
  {
    id: "tennis-mental-reset-between-points-common-mistakes",
    title: "포인트 사이 리셋에서 자주 하는 실수 6가지와 대안",
    excerpt: "실수 직후 서두르기부터 25초를 넘기는 루틴, 큰 반응, 계획 없이 서기, 숨 참기, 연습에서 루틴 빼기까지 흔한 실수 여섯 가지를 USTA·ITF 자료와 ITF 2026 규칙 29조로 점검하고, 편집부 대안과 다음 경기 전 점검 문항을 정리했습니다.",
    category: "멘탈 트레이닝",
    tags: ["멘탈 리셋", "자주 하는 실수", "포인트 사이 시간", "ITF 규칙 29조", "경기 운영"],
    updatedAt: "2026-12-28T23:23:49+09:00",
  },
  {
    id: "tennis-mental-reset-between-points-practice-routine",
    title: "연습 경기에서 리셋 루틴을 몸에 붙이는 훈련 방법: 세 구간으로 나눠 반복하기",
    excerpt: "USTA가 설명한 포인트 사이 루틴 네 단계(반응·이완·재집중·준비)를 연습 경기 한 번 안에서 세 구간으로 나눠 반복하고, ITF 2026 규칙의 포인트 사이 25초 안에 들어가는지 재 보는 방법을 정리했습니다.",
    category: "멘탈 트레이닝",
    tags: ["연습 루틴", "포인트 사이 루틴", "멘탈 훈련", "연습 경기", "25초 규정"],
    updatedAt: "2026-12-28T23:23:49+09:00",
  },
  {
    id: "tennis-mental-reset-between-points-match-application",
    title: "브레이크포인트 직후 리셋, 게임 수에 따라 달라지는 시간과 순서",
    excerpt: "같은 브레이크라도 세트의 몇 번째 게임이었느냐에 따라 25초, 쉼 없는 엔드 교체, 90초, 120초가 주어집니다. ITF 2026 규칙 10조·29조로 시간을 계산하고, USTA의 그린·옐로 루틴과 체인지오버 조언으로 브레이크 전후 리셋 순서를 정리했습니다.",
    category: "멘탈 트레이닝",
    tags: ["멘탈 리셋", "브레이크포인트", "체인지오버", "ITF 규칙 10조·29조", "노애드"],
    updatedAt: "2026-12-28T23:23:49+09:00",
  },
  {
    id: "tennis-mental-reset-between-points-comparison-guide",
    title: "리드할 때와 뒤질 때, 포인트 사이 리셋 비교 가이드",
    excerpt: "앞설 때와 뒤질 때 달라지는 것은 동작 순서가 아니라 어느 루틴을 고르고 어느 시간에 무엇을 생각하느냐입니다. USTA의 그린·옐로 루틴과 체인지오버 조언, ITF 2026 규칙의 시간 구간을 비교표로 정리했습니다.",
    category: "멘탈 트레이닝",
    tags: ["멘탈 리셋", "리드와 열세", "그린 옐로 루틴", "체인지오버", "ITF 규칙 29조"],
    updatedAt: "2026-12-28T23:09:28+09:00",
  },
  {
    id: "tennis-mental-reset-between-points-record-metrics",
    title: "경기 후 흔들린 포인트를 기록해 패턴을 찾는 방법: 5분 기록표와 세어 볼 네 가지",
    excerpt: "경기 뒤 5분 안에 흔들린 포인트 두세 개를 점수·계기·반응·루틴 단계 칸에 적고, 몇 경기 치를 모아 가장 자주 빠진 단계와 반복된 상황을 세는 기록표입니다. 칸 구성은 USTA의 포인트 사이 루틴 네 단계에 맞췄습니다.",
    category: "멘탈 트레이닝",
    tags: ["경기 기록", "기록표", "감정 패턴", "포인트 사이 루틴", "멘탈 훈련"],
    updatedAt: "2026-12-28T23:09:28+09:00",
  },
  {
    id: "tennis-mental-reset-between-points-partner-drill",
    title: "파트너가 관찰해 주는 리셋 피드백 연습: 관찰 카드 한 장으로 세트 뒤 이야기하기",
    excerpt: "USTA가 설명한 포인트 사이 루틴 네 단계를 파트너나 코치가 ‘보이는 동작’으로 관찰 카드에 표시하고, 세트가 끝난 뒤 판단 없이 본 것만 이야기하는 2인 연습법입니다. 시간 칸은 ITF 2026 규칙의 25초를 기준으로 합니다.",
    category: "멘탈 트레이닝",
    tags: ["피드백", "파트너 연습", "관찰 카드", "포인트 사이 루틴", "멘탈 훈련"],
    updatedAt: "2026-12-28T23:23:49+09:00",
  },
  {
    id: "tennis-mental-reset-between-points-equipment-setup",
    title: "포인트 리셋 루틴에 쓰는 수건·물·라켓, 경기 전 세팅하는 법",
    excerpt: "리셋 루틴의 동작은 수건, 라켓 줄, 공 같은 물건에 묶여 있습니다. USTA·ITF 코칭 자료와 ITF 2026 규칙 29조의 장비 고장 추가 시간, NHS 수분 안내를 바탕으로 경기 전 물건을 어디에 둘지 정리했습니다.",
    category: "멘탈 트레이닝",
    tags: ["멘탈 리셋", "장비 세팅", "수건과 물", "여분 라켓", "ITF 규칙 29조"],
    updatedAt: "2026-12-28T23:09:28+09:00",
  },
  {
    id: "tennis-mental-reset-between-points-pressure-situation",
    title: "타이브레이크와 매치포인트에서 리셋 루틴 바꾸기: 그린 라이트에서 옐로 라이트로",
    excerpt: "USTA가 설명한 기본 루틴(그린 라이트)과 흔들릴 때 쓰는 루틴(옐로 라이트)을 언제 바꾸는지, ITF 2026 규칙의 포인트 사이 25초와 타이브레이크 중 쉬지 않는 코트 체인지 안에서 쓰는 방법을 정리했습니다.",
    category: "멘탈 트레이닝",
    tags: ["압박 상황", "타이브레이크", "매치포인트", "옐로 라이트 루틴", "멘탈"],
    updatedAt: "2026-12-28T23:09:28+09:00",
  },
  {
    id: "tennis-mental-reset-between-points-monthly-review",
    title: "한 달 리셋 루틴 점검: 기록표를 세어 다음 달 바꿀 동작 하나 정하기",
    excerpt: "한 달 치 흔들린 포인트 기록표로 USTA의 포인트 사이 루틴 네 단계가 실제로 실행됐는지 세고, 서로 다른 경기에서 반복된 일 가운데 하나만 골라 다음 달에 바꿀 동작과 확인할 칸을 정하는 30분 점검 순서입니다.",
    category: "멘탈 트레이닝",
    tags: ["월간 점검", "목표 설정", "포인트 사이 루틴", "기록 회고", "멘탈 훈련"],
    updatedAt: "2026-12-28T23:23:49+09:00",
  },
  {
    id: "tennis-tiebreak-risk-control-beginner-checklist",
    title: "타이브레이크 처음이라면? 시작 전 체크리스트 6가지",
    excerpt: "경기 방식, 점수 부르기, 서버 순서, 6포인트마다 쉬지 않는 코트 교대, 다음 세트 첫 서버, 순서가 틀렸을 때 고치는 법까지 ITF 2026 규칙과 USTA 안내에 맞춰 경기 전 점검표로 정리했습니다.",
    category: "경기 분석",
    tags: ["타이브레이크", "타이브레이크 규칙", "서브 순서", "코트 교대", "초보 체크리스트"],
    updatedAt: "2026-12-29T09:09:21+09:00",
  },
  {
    id: "tennis-tiebreak-risk-control-common-mistakes",
    title: "타이브레이크에서 자꾸 무너지는 사람들의 공통 실수 6가지",
    excerpt: "코트 교대 때 쉬려 하기, 서버 순서 혼동, 10점 방식 착각 같은 규칙 실수는 ITF 2026 규칙으로, 초반 포인트를 흘려보내거나 약점으로 승부하는 선택 실수는 Tennis Australia 기사 속 선수·코치 조언으로 나눠 다음 경기에서 바꿀 동작 하나씩을 정리했습니다.",
    category: "경기 분석",
    tags: ["타이브레이크", "타이브레이크 실수", "코트 교대", "서브 순서", "경기 운영"],
    updatedAt: "2026-12-29T09:09:21+09:00",
  },
  {
    id: "tennis-tiebreak-risk-control-practice-routine",
    title: "타이브레이크 감각 익히는 20분 연습 루틴: 서브·미니 타이브레이크·루틴 순서",
    excerpt: "첫 서브 넣기, 연속 타깃 서브, ITF 2026 규칙대로 하는 미니 타이브레이크, 25초 루틴 리허설을 20분에 배치한 연습표입니다. 시간 배분은 편집부 제안이고 근거는 USTA와 Tennis Australia 자료입니다.",
    category: "경기 분석",
    tags: ["타이브레이크 연습", "20분 연습 루틴", "미니 타이브레이크", "첫 서브", "ITF 규칙"],
    updatedAt: "2026-12-29T09:08:05+09:00",
  },
  {
    id: "tennis-tiebreak-risk-control-match-application",
    title: "타이브레이크 실전 적용: 포인트 번호표와 점수 상황별 판단 기준",
    excerpt: "ITF 2026 규칙의 1-2-2 서브 순서와 6포인트마다 쉬지 않는 엔드 교대로 포인트 번호별 서버·서브 위치 표를 만들고, Tennis Australia 기사 속 선수·코치 조언과 편집부의 점수 상황별 판단 규칙을 얹어 경기 중에 펼쳐 볼 수 있게 정리했습니다.",
    category: "경기 분석",
    tags: ["타이브레이크", "실전 전략", "서브 순서", "점수 관리", "경기 운영"],
    updatedAt: "2026-12-29T09:09:21+09:00",
  },
  {
    id: "tennis-tiebreak-risk-control-comparison-guide",
    title: "타이브레이크 위험 기준 비교: 실력 단계보다 상대·강점·서브로 나눠 보기",
    excerpt: "Tennis Australia 기사에 실린 선수·코치의 조언은 초보·중급이 아니라 상대와의 실력 차, 내 강점, 서브·리턴을 기준으로 이야기합니다. 세 기준으로 덜 위험한 선택과 감수해 볼 만한 선택을 비교하는 표와 나만의 기준표 만드는 순서를 정리했습니다.",
    category: "경기 분석",
    tags: ["타이브레이크", "리스크 관리", "경기 전략", "비교 가이드", "동호회 테니스"],
    updatedAt: "2026-12-29T09:19:30+09:00",
  },
  {
    id: "tennis-tiebreak-risk-control-record-metrics",
    title: "타이브레이크 기록표: 첫 서브·끝난 방식·루틴 세 칸으로 변화 확인하기",
    excerpt: "타이브레이크가 나아지는지 감 대신 기록으로 보도록, 포인트마다 첫 서브, 포인트가 끝난 방식, 루틴 실행 세 칸을 적는 기록표를 정리했습니다. 칸 구성은 편집부 제안이며 Tennis Australia·USTA 자료와 ITF 2026 규칙을 근거로 합니다.",
    category: "경기 분석",
    tags: ["타이브레이크 기록", "기록표", "첫 서브", "언포스드 에러", "포인트 사이 루틴"],
    updatedAt: "2026-12-29T09:08:05+09:00",
  },
  {
    id: "tennis-tiebreak-risk-control-partner-drill",
    title: "파트너와 하는 타이브레이크 연습: 점수 부르기·시작 점수·관찰 카드 드릴",
    excerpt: "파트너 한 명과 점수 소리 내 부르기, 시작 점수 바꾸기, 역할 바꾼 관찰 카드 세 드릴로 타이브레이크 긴장을 연습에 만드는 방법입니다. 서브 순서는 ITF 2026 규칙, 연습 원칙은 USTA 자료를 따르며 드릴 구성은 편집부 제안입니다.",
    category: "경기 분석",
    tags: ["타이브레이크 연습", "파트너 드릴", "서브 순서", "관찰 카드", "USTA"],
    updatedAt: "2026-12-29T09:08:05+09:00",
  },
  {
    id: "tennis-tiebreak-risk-control-equipment-setup",
    title: "타이브레이크 앞두고 장비 점검: 마지막 90초 휴식 전에 끝낼 것들",
    excerpt: "타이브레이크 중에는 엔드를 바꿀 때도 쉬지 않고, 라켓이 망가져도 규칙상 추가 시간이 없습니다. ITF 2026 규칙과 USTA 라켓 자료를 바탕으로 경기 전, 6-5·5-6의 90초 휴식, 타이브레이크 중 포인트 사이에 각각 무엇을 볼지 시간표로 정리했습니다.",
    category: "경기 분석",
    tags: ["타이브레이크", "장비 점검", "여분 라켓", "오버그립", "ITF 규칙 29조"],
    updatedAt: "2026-12-29T09:09:21+09:00",
  },
  {
    id: "tennis-tiebreak-risk-control-pressure-situation",
    title: "세트포인트 한 포인트 앞 25초: 그린 라이트·옐로 라이트 루틴 고르기",
    excerpt: "세트포인트·매치포인트처럼 한 포인트에 많은 것이 걸린 순간, USTA 라우어 박사의 그린 라이트·옐로 라이트 루틴과 ITF 2026 규칙 제29조의 25초 안에서 무엇을 할지 상황별로 정리했습니다. 결과를 약속하지 않습니다.",
    category: "경기 분석",
    tags: ["타이브레이크", "세트포인트", "포인트 사이 루틴", "옐로 라이트", "ITF 규칙 29조"],
    updatedAt: "2026-12-29T09:19:30+09:00",
  },
  {
    id: "tennis-tiebreak-risk-control-monthly-review",
    title: "타이브레이크 월간 점검: 한 달 기록표로 다음 달 목표 하나 정하기",
    excerpt: "한 달 동안 모은 타이브레이크 기록표로 규칙 실수, 첫 서브, 포인트가 끝난 방식, 루틴 네 줄을 세고 다음 달에 바꿀 동작 하나를 정하는 30분 점검 순서입니다. USTA 경기 후 안내와 ITF 2026 규칙을 근거로 하며 점검 항목은 편집부 제안입니다.",
    category: "경기 분석",
    tags: ["타이브레이크", "월간 점검", "기록 회고", "목표 설정", "ITF 규칙"],
    updatedAt: "2026-12-29T09:08:05+09:00",
  },
  {
    id: "tennis-moonball-opponent-plan-beginner-checklist",
    title: "문볼 상대 처음 만났을 때 확인할 체크리스트 5가지",
    excerpt:
      "높고 느리게 넘어오는 문볼 상대를 처음 만나면 리듬이 쉽게 무너집니다. 당황하지 않고 대응하기 위해 경기 시작 전 확인해야 할 점들을 체크리스트로 정리했습니다.",
    category: "전술 가이드",
    tags: ["문볼", "상대 분석", "랠리", "전술", "초보가"],
  },
  {
    id: "tennis-moonball-opponent-plan-common-mistakes",
    title: "문볼 상대전에서 자꾸 무너지는 사람들의 실수 4가지",
    excerpt:
      "문볼 상대에게 유독 약한 사람들이 랠리 중 반복하는 실수를 정리했습니다. 서두르는 스윙, 잘못된 위치 선정, 성급한 마무리 시도 등 장면별 원인과 대안을 담았습니다.",
    category: "전술 가이드",
    tags: ["문볼", "상대 분석", "랠리", "전술", "자주"],
  },
  {
    id: "tennis-moonball-opponent-plan-practice-routine",
    title: "문볼 대응력 키우는 20분 연습 루틴 구성법",
    excerpt:
      "문볼 대응은 실전에서만 부딪히면 쉽게 늘지 않습니다. 20분 연습 시간에 하이볼 스텝, 피드 랠리, 짧은 볼 마무리를 배치하는 루틴을 시간대별로 정리했습니다.",
    category: "전술 가이드",
    tags: ["문볼", "상대 분석", "랠리", "전술", "20분"],
  },
  {
    id: "tennis-moonball-opponent-plan-match-application",
    title: "문볼 상대 실전 적용: 랠리를 끝내는 타이밍 잡는 법",
    excerpt:
      "문볼 상대와의 경기는 언제 기다리고 언제 승부를 볼지 판단하는 것이 핵심입니다. 실전 중 점수 상황과 공의 깊이에 따라 어떻게 다르게 접근할지 정리했습니다.",
    category: "전술 가이드",
    tags: ["문볼", "상대 분석", "랠리", "전술", "실제"],
  },
  {
    id: "tennis-moonball-opponent-plan-comparison-guide",
    title: "문볼 대응, 초보와 중급자는 우선순위가 다르다",
    excerpt:
      "같은 문볼 상대를 만나도 초보와 중급자가 우선해야 할 목표는 다릅니다. 실력 단계별로 어디에 집중해야 하는지 비교해서 정리했습니다.",
    category: "전술 가이드",
    tags: ["문볼", "상대 분석", "랠리", "전술", "초보와"],
  },
  {
    id: "tennis-moonball-opponent-plan-record-metrics",
    title: "문볼 상대전 실력, 3가지 기록으로 확인하는 법",
    excerpt:
      "문볼 상대와의 경기력이 나아지고 있는지는 이겼는지 여부만으로는 확인하기 어렵습니다. 몇 주에 걸쳐 기록해두면 변화가 보이는 세 가지 지표를 정리했습니다.",
    category: "전술 가이드",
    tags: ["문볼", "상대 분석", "랠리", "전술", "기록으로"],
  },
  {
    id: "tennis-moonball-opponent-plan-partner-drill",
    title: "파트너에게 일부러 문볼을 부탁하는 연습법 3가지",
    excerpt:
      "문볼 대응은 실전에서 우연히 만나는 것만으로는 늘기 어렵습니다. 파트너나 코치에게 일부러 높은 공을 부탁해 반복하는 연습법 세 가지를 소개합니다.",
    category: "전술 가이드",
    tags: ["문볼", "상대 분석", "랠리", "전술", "파트너와"],
  },
  {
    id: "tennis-moonball-opponent-plan-equipment-setup",
    title: "문볼 상대전, 바람과 스트링 세팅부터 점검하세요",
    excerpt:
      "문볼 상대와의 경기는 바람이나 스트링 상태 같은 환경 요인의 영향을 유독 크게 받습니다. 경기 전 확인하면 좋은 조건들을 정리했습니다.",
    category: "전술 가이드",
    tags: ["문볼", "상대 분석", "랠리", "전술", "장비"],
  },
  {
    id: "tennis-moonball-opponent-plan-pressure-situation",
    title: "브레이크포인트에서 문볼 상대 만나면 조급해지는 이유",
    excerpt:
      "점수가 걸린 순간에는 문볼 상대와의 랠리조차 참기 어려워집니다. 브레이크포인트처럼 압박이 큰 상황에서 조급해지지 않고 원래 계획을 유지하는 방법을 정리했습니다.",
    category: "전술 가이드",
    tags: ["문볼", "상대 분석", "랠리", "전술", "긴장되는"],
  },
  {
    id: "tennis-moonball-opponent-plan-monthly-review",
    title: "문볼 대응 실력, 한 달 뒤 이렇게 돌아보세요",
    excerpt:
      "문볼 대응 연습을 한 달간 이어왔다면, 다음 달로 넘어가기 전에 무엇이 나아졌는지 점검할 차례입니다. 월간 점검 순서와 다음 목표 정하는 법을 정리했습니다.",
    category: "전술 가이드",
    tags: ["문볼", "상대 분석", "랠리", "전술", "한"],
  },
  {
    id: "tennis-windy-court-adjustment-beginner-checklist",
    title: "바람 부는 날 테니스, 코트 들어가기 전 체크리스트",
    excerpt: "바람 센 날 야외 코트에 나가기 전 기상청 강풍 특보 기준 확인, 풍속 단위 환산, 가방 점검, 도착 후 첫 10분에 볼 것, 그만둘 때의 기준을 순서대로 정리했습니다.",
    category: "상황별 팁",
    tags: ["바람", "강풍", "코트 환경", "체크리스트", "야외 테니스"],
    updatedAt: "2026-12-28T21:14:20+09:00",
  },
  {
    id: "tennis-windy-court-adjustment-common-mistakes",
    title: "바람 부는 날 자주 나오는 실수 7가지와 고치는 순서",
    excerpt: "바람 부는 날 동호인이 반복하는 기술 판단 실수 네 가지와 규칙 착각 세 가지를 USTA·Tennis Ireland 코치 조언과 ITF 2026 규칙에 붙여 정리하고, 고치는 순서를 제안합니다.",
    category: "상황별 팁",
    tags: ["바람", "테니스 실수", "규칙", "서브 토스", "코트 환경"],
    updatedAt: "2026-12-28T21:14:20+09:00",
  },
  {
    id: "tennis-windy-court-adjustment-practice-routine",
    title: "20분 바람 적응 연습 루틴: 방향 확인부터 서브까지 다섯 구간",
    excerpt: "바람 방향 확인, 등바람 엔드, 맞바람 엔드, 옆바람과 서브, 한 줄 정리의 다섯 구간으로 나눈 20분 연습 루틴입니다. 구간마다 바꿀 조정 하나를 Tennis Ireland 코칭 글과 ITF 규칙에 맞춰 정리하고, 시작하지 않거나 멈출 기상청 특보 기준도 함께 담았습니다.",
    category: "상황별 팁",
    tags: ["바람", "연습 루틴", "시간 배분", "서브 토스", "코트 환경"],
    updatedAt: "2026-12-28T21:09:53+09:00",
  },
  {
    id: "tennis-windy-court-adjustment-match-application",
    title: "바람 부는 날 실전 경기, 토스부터 중단까지 판단 기준",
    excerpt: "바람 부는 날 경기에서 토스로 고를 수 있는 것, 코트 교대 시점, 바람에 넘어간 공과 떨어진 모자 같은 규칙 상황, 경기를 멈출 기준을 ITF 2026 규칙과 USTA 해설로 정리했습니다.",
    category: "상황별 팁",
    tags: ["바람", "경기 운영", "테니스 규칙", "코트 체인지", "방해"],
    updatedAt: "2026-12-28T21:14:20+09:00",
  },
  {
    id: "tennis-windy-court-adjustment-comparison-guide",
    title: "맞바람·뒷바람·옆바람·돌풍, 상황별 대응 기준 비교",
    excerpt: "뒷바람은 길게, 맞바람은 짧게, 옆바람은 바깥으로, 돌풍은 토스를 흔듭니다. 네 가지 상황을 Tennis Ireland와 USTA 자료로 나란히 비교하고, 두 자료가 다르게 말하는 부분도 정리했습니다.",
    category: "상황별 팁",
    tags: ["바람", "바람 방향", "코트 환경", "전술", "비교"],
    updatedAt: "2026-12-28T21:14:20+09:00",
  },
  {
    id: "tennis-windy-court-adjustment-record-metrics",
    title: "바람 부는 날 경기력을 숫자로 기록하는 방법: 엔드별 실수 기록표",
    excerpt: "바람 부는 날의 실수를 네트·길게·옆으로 세 갈래로 나눠 코트 방향(엔드)별로 세고, 더블폴트와 토스를 잡은 횟수까지 남기는 기록표입니다. 세트 수와 상관없이 쓰는 양식, 비교할 때 지킬 기준, 기록을 다음 연습 과제로 바꾸는 표를 Tennis Ireland·ITF·기상청 자료와 함께 정리했습니다.",
    category: "상황별 팁",
    tags: ["바람", "경기 기록", "실수 분석", "기록표", "코트 환경"],
    updatedAt: "2026-12-28T21:09:53+09:00",
  },
  {
    id: "tennis-windy-court-adjustment-partner-drill",
    title: "파트너와 함께 하는 바람 적응 훈련법: 치는 사람과 세는 사람",
    excerpt: "한 사람은 치고 한 사람은 네트·길게·옆으로 실수만 세는 역할 분담으로, 등바람·맞바람·옆바람 조정을 공 10개 라운드씩 확인하는 파트너 드릴입니다. 흔들린 토스를 잡는 서브 짝 드릴과 드릴을 멈출 기준을 Tennis Ireland·ITF·기상청 자료로 정리했습니다.",
    category: "상황별 팁",
    tags: ["바람", "파트너 드릴", "연습 방법", "서브 토스", "코트 환경"],
    updatedAt: "2026-12-28T21:09:53+09:00",
  },
  {
    id: "tennis-windy-court-adjustment-equipment-setup",
    title: "바람 부는 날 장비 점검 기준: 바꿀 것과 그대로 둘 것",
    excerpt: "바람 때문에 스트링 텐션을 바꾸라는 근거는 찾지 못했습니다. 대신 모자·주머니 속 공·코트 위 공·그립처럼 규칙과 안전에 걸리는 장비를 Wilson·USTA·LTA 자료와 ITF 2026 규칙으로 정리했습니다.",
    category: "상황별 팁",
    tags: ["바람", "장비 점검", "스트링 텐션", "그립", "코트 환경"],
    updatedAt: "2026-12-28T21:14:20+09:00",
  },
  {
    id: "tennis-windy-court-adjustment-pressure-situation",
    title: "브레이크포인트에서 바람까지 겹칠 때: 미리 정할 한 줄과 규칙이 허락하는 선택",
    excerpt: "중요한 포인트에 바람이 겹칠 때 코트 체인지 90초 동안 엔드별 한 줄 계획을 정하는 방법과, 흔들린 토스 잡기·내 쪽 공 치우기·렛 이후 다시 시작하기처럼 ITF 2026 규칙이 허락하는 선택을 정리했습니다. 바람에 되돌아간 공 처리와 경기 중단 기준도 함께 담았습니다.",
    category: "상황별 팁",
    tags: ["바람", "압박 상황", "경기 규칙", "서브 토스", "경기 운영"],
    updatedAt: "2026-12-28T21:09:53+09:00",
  },
  {
    id: "tennis-windy-court-adjustment-monthly-review",
    title: "한 달간 바람 부는 날 경기를 돌아보는 점검법: 가장 자주 1위가 된 칸 찾기",
    excerpt: "실수 수를 그대로 더하지 않고, 기록한 날마다 가장 많았던 칸(네트·길게·옆으로와 엔드)을 세어 다음 달 과제 하나를 고르는 월간 점검법입니다. 기상청 특보로 쉰 날 처리, 기록이 적은 달의 기준, Tennis Ireland 조언으로 과제를 문장화하는 표를 정리했습니다.",
    category: "상황별 팁",
    tags: ["바람", "월간 점검", "경기 기록", "연습 계획", "코트 환경"],
    updatedAt: "2026-12-28T21:09:53+09:00",
  },
  {
    id: "tennis-clay-court-adjustment-beginner-checklist",
    title: "클레이 코트 처음 밟기 전 확인할 체크리스트",
    excerpt:
      "클레이 코트를 처음 경험하는 사람이 라인콜 방식, 신발, 바운스 차이까지 미리 확인해두면 좋은 항목을 정리했다.",
    category: "상황별 팁",
    tags: ["클레이코트", "풋워크", "코트 적응", "전술", "코트", "초보가"],
  },
  {
    id: "tennis-clay-court-adjustment-common-mistakes",
    title: "하드코트 습관 그대로 클레이에서 하면 안 되는 실수",
    excerpt:
      "하드코트에서 굳어진 습관을 클레이 코트에 그대로 가져오면 자주 나오는 실수를 짚고 바로잡는 법을 정리했다.",
    category: "상황별 팁",
    tags: ["클레이코트", "풋워크", "코트 적응", "전술", "코트", "자주"],
  },
  {
    id: "tennis-clay-court-adjustment-practice-routine",
    title: "클레이 코트 연습, 슬라이드 스텝부터 순서대로",
    excerpt:
      "클레이 코트 적응을 위한 연습 세션을 슬라이드 스텝, 긴 랠리, 드롭샷 순서로 나눠 시간 배분을 정리했다.",
    category: "상황별 팁",
    tags: ["클레이코트", "풋워크", "코트 적응", "전술", "코트", "20분"],
  },
  {
    id: "tennis-clay-court-adjustment-match-application",
    title: "클레이 코트 실전에서 랠리를 길게 가져가는 전략",
    excerpt:
      "실제 클레이 코트 경기에서 랠리를 길게 이어가고 드롭샷으로 상대 체력을 소모시키는 실전 전략을 정리했다.",
    category: "상황별 팁",
    tags: ["클레이코트", "풋워크", "코트 적응", "전술", "코트", "실제"],
  },
  {
    id: "tennis-clay-court-adjustment-comparison-guide",
    title: "클레이·하드·잔디 코트별 대응 기준 비교",
    excerpt:
      "클레이, 하드, 잔디 코트가 바운스와 속도, 필요한 풋워크에서 어떻게 다른지 나란히 비교해 정리했다.",
    category: "상황별 팁",
    tags: ["클레이코트", "풋워크", "코트 적응", "전술", "코트", "초보와"],
  },
  {
    id: "tennis-clay-court-adjustment-record-metrics",
    title: "클레이 시즌 기록으로 확인하는 풋워크 변화",
    excerpt:
      "클레이 코트 적응 과정을 감이 아니라 랠리 길이와 슬라이드 안정감 기록으로 몇 주에 걸쳐 확인하는 방법을 정리했다.",
    category: "상황별 팁",
    tags: ["클레이코트", "풋워크", "코트 적응", "전술", "코트", "기록으로"],
  },
  {
    id: "tennis-clay-court-adjustment-partner-drill",
    title: "파트너와 함께 하는 클레이 코트 풋워크 드릴",
    excerpt:
      "혼자 익히기 어려운 클레이 코트 슬라이드 스텝과 균형 감각을 파트너와 함께 확인하고 교정하는 드릴을 정리했다.",
    category: "상황별 팁",
    tags: ["클레이코트", "풋워크", "코트 적응", "전술", "코트", "파트너와"],
  },
  {
    id: "tennis-clay-court-adjustment-equipment-setup",
    title: "클레이 코트 전용 신발과 장비 세팅 기준",
    excerpt:
      "클레이 코트에 맞는 신발 밑창 패턴부터 볼 관리, 스트링 선택까지 장비 세팅 기준을 정리했다.",
    category: "상황별 팁",
    tags: ["클레이코트", "풋워크", "코트 적응", "전술", "코트", "장비"],
  },
  {
    id: "tennis-clay-court-adjustment-pressure-situation",
    title: "클레이 코트 타이브레이크에서 인내심을 지키는 기준",
    excerpt:
      "클레이 코트 특유의 긴 랠리 속에서 압박 상황에 몰렸을 때 서두르지 않고 인내심을 유지하는 판단 기준을 정리했다.",
    category: "상황별 팁",
    tags: ["클레이코트", "풋워크", "코트 적응", "전술", "코트", "긴장되는"],
  },
  {
    id: "tennis-clay-court-adjustment-monthly-review",
    title: "클레이 시즌 한 달 점검, 다음 시즌 목표 잡기",
    excerpt:
      "클레이 코트 시즌 한 달을 돌아보고 체력과 풋워크 변화를 점검한 뒤 다음 시즌 전환을 준비하는 방법을 정리했다.",
    category: "상황별 팁",
    tags: ["클레이코트", "풋워크", "코트 적응", "전술", "코트", "한"],
  },
  {
    id: "tennis-hardcourt-recovery-plan-beginner-checklist",
    title: "하드코트 처음 칠 때 체크리스트: 몸풀기·신발·다음 날 근육통 확인",
    excerpt: "하드코트를 처음 치거나 옮겨 온 분이 나가기 전, 치기 직전, 다음 날과 일주일 뒤에 확인할 것을 AAOS·호주스포츠의학회·Cleveland Clinic 자료로 정리하고 진료가 필요한 신호를 덧붙였습니다.",
    category: "건강 & 피트니스",
    tags: ["하드코트", "초보 체크리스트", "준비운동", "테니스화", "근육통"],
    updatedAt: "2026-12-25T07:00:00+09:00",
  },
  {
    id: "tennis-hardcourt-recovery-plan-common-mistakes",
    title: "하드코트 회복 실수 다섯 가지: 근육통과 삔 곳을 같은 방법으로 다루지 않기",
    excerpt: "아픈데 계속 치기, 근육통 다음 날 또 강하게 치기, 막 삔 곳을 데우거나 주무르기, 붓기만 빠지면 복귀하기 등 다섯 가지 실수를 NHS·Cleveland Clinic·AAOS 자료와 비교하고 진료 기준을 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["하드코트", "회복 실수", "근육통", "염좌", "PRICE"],
    updatedAt: "2026-12-25T07:00:00+09:00",
  },
  {
    id: "tennis-hardcourt-recovery-plan-practice-routine",
    title: "하드코트 경기 직후 20분: 정리운동 순서와 루틴을 멈출 신호",
    excerpt: "경기 직후 20분을 정리운동, 물 마시기, 몸 상태 확인으로 나눈 편집부 예시입니다. AAOS·SMA·Cleveland Clinic 자료로 근거를 달고, 다친 신호가 보이면 NHS 기준대로 진료로 넘어가는 법을 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["하드코트", "정리운동", "경기 후 루틴", "염좌", "진료 기준"],
    updatedAt: "2026-12-25T07:00:00+09:00",
  },
  {
    id: "tennis-hardcourt-recovery-plan-match-application",
    title: "하드코트 경기 중 몸 관리: 규칙 29의 쉬는 시간과 멈춰야 할 신호",
    excerpt: "포인트 사이 25초, 엔드 교체 90초(세트 첫 게임 뒤·타이브레이크 예외), 세트 사이 120초를 정한 ITF 규칙 29로 경기 중 점검 시간을 정리하고, 통증이 생기면 멈추는 기준과 응급·진료 신호를 호주스포츠의학회·NHS 자료로 덧붙였습니다.",
    category: "건강 & 피트니스",
    tags: ["하드코트", "경기 중 관리", "ITF 규칙 29", "체인지오버", "부상 대처"],
    updatedAt: "2026-12-25T07:00:00+09:00",
  },
  {
    id: "tennis-hardcourt-recovery-plan-comparison-guide",
    title: "하드코트와 클레이코트 회복 부담 비교: 공식 자료가 말하는 것과 모르는 것",
    excerpt: "ITF 코트 페이스 분류, AAOS의 딱딱한 코트 권고, 호주스포츠의학회의 위험 요인 목록으로 두 표면을 비교하고, 확인되지 않은 부분은 모른다고 적었습니다. 표면을 바꾼 뒤 무릎 진료 기준도 함께 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["하드코트", "클레이코트", "코트 표면", "ITF 코트 페이스", "무릎 통증"],
    updatedAt: "2026-12-25T07:00:00+09:00",
  },
  {
    id: "tennis-hardcourt-recovery-plan-record-metrics",
    title: "하드코트 회복 4주 기록: 주 단위로 셀 항목과 진료로 넘길 기준",
    excerpt: "하드코트에서 친 횟수와 시간, 쉰 날, 근육통이 이어진 일수를 주 단위로 합산해 몇 주 추세를 보는 기록표입니다. 점수 기준 대신 AAOS·NHS·Cleveland Clinic 자료에 맞춘 진료 기준을 함께 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["하드코트", "회복 기록", "근육통", "휴식일", "진료 기준"],
    updatedAt: "2026-12-25T07:00:00+09:00",
  },
  {
    id: "tennis-hardcourt-recovery-plan-partner-drill",
    title: "파트너와 함께 보는 하드코트 부상·회복 신호: 멈춤 약속과 응급 연락",
    excerpt: "혼자 놓치기 쉬운 신호를 파트너가 함께 보는 방법입니다. 치기 전에 멈출 기준, 연락할 사람, 운전할 사람을 정해 두고, 신호별로 그 자리에서 할 일을 NHS·AAOS·SMA 자료에 맞춰 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["하드코트", "파트너", "부상 신호", "응급처치", "진료 기준"],
    updatedAt: "2026-12-25T07:00:00+09:00",
  },
  {
    id: "tennis-hardcourt-recovery-plan-equipment-setup",
    title: "하드코트 장비 점검: 테니스화·양말·깔창·보호대, 자료가 말하는 범위",
    excerpt: "하드코트에서 쓰는 테니스화, 양말, 뒤꿈치 깔창, 보호대를 AAOS·호주스포츠의학회 자료로 점검하는 기록표와, 자료에 없는 교체 주기·제품 효과의 한계, 장비보다 진료가 먼저인 신호를 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["하드코트", "테니스화", "깔창", "양말", "장비 점검"],
    updatedAt: "2026-12-25T07:00:00+09:00",
  },
  {
    id: "tennis-hardcourt-recovery-plan-pressure-situation",
    title: "통증·근육통이 남은 채 중요한 경기 앞뒀을 때: 시점별 출전 판단 기준",
    excerpt: "근육통인지 다친 통증인지 먼저 나누고, 경기 며칠 전부터 워밍업까지 시점별로 출전 여부를 정하는 기준입니다. ITF Rule 29상 경기 중 회복 시간이 따로 없다는 점과 NHS·AAOS 진료 기준을 함께 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["하드코트", "경기 출전", "근육통", "ITF 규칙", "진료 기준"],
    updatedAt: "2026-12-25T07:00:00+09:00",
  },
  {
    id: "tennis-hardcourt-recovery-plan-monthly-review",
    title: "한 달 하드코트 회복 점검: 4주 기록으로 다음 달 계획 정하기",
    excerpt: "지난 4주의 하드코트 기록에서 쉬는 날, 늘린 양, 근육통 기간, 아팠던 부위를 꺼내 다음 달 계획을 정하는 결정표입니다. 표면별 부담 비교는 자료로 알 수 없다는 점과 한 달을 기다리지 말아야 할 진료 기준도 정리했습니다.",
    category: "건강 & 피트니스",
    tags: ["하드코트", "월간 점검", "회복 관리", "휴식일", "진료 기준"],
    updatedAt: "2026-12-25T07:00:00+09:00",
  },
  {
    id: "tennis-video-review-focus-beginner-checklist",
    title: "테니스 영상 복습, 처음 시작할 때 체크리스트 7가지",
    excerpt: "처음 영상 복습을 한다면 볼 것 하나 정하기, 찍히는 사람과 코트에 묻기, 서브로 시작하는 포인트 찍기, 날짜 붙여 보관하기부터 시작합니다. USTA·LTA 자료와 편집부 의견을 나눠 일곱 가지 점검표로 정리했습니다.",
    category: "훈련 가이드",
    tags: ["영상 복습", "체크리스트", "입문", "촬영 준비", "레슨"],
    updatedAt: "2026-12-28T22:12:46+09:00",
  },
  {
    id: "tennis-video-review-focus-common-mistakes",
    title: "영상 복습할 때 자주 하는 실수 6가지와 바로잡는 법",
    excerpt: "찍기는 하는데 복습이 남지 않는다면 찍는 장면, 보는 방식, 판단하는 방식을 점검할 때입니다. LTA 코치와 USTA 자료를 바탕으로 흔한 실수 여섯 가지와 바로잡는 법, 다음 복습 전 점검 문항을 정리했습니다.",
    category: "훈련 가이드",
    tags: ["영상 복습", "복습 실수", "연습 방법", "LTA", "USTA"],
    updatedAt: "2026-12-28T22:28:20+09:00",
  },
  {
    id: "tennis-video-review-focus-practice-routine",
    title: "연습 끝나고 20분 테니스 영상 복습 루틴: 목표 읽기, 클립 줄이기, 한 줄 기록",
    excerpt: "연습 직후 코트를 나와 20분 동안 목표 문장 다시 읽기, 목표 동작 클립만 고르기, 같은 장면에서 멈춰 보기, 세 줄 기록 순서로 영상을 보는 루틴입니다. 10분·30분일 때 나누는 법과 ITF·USTA 근거를 함께 적었습니다.",
    category: "훈련 가이드",
    tags: ["영상 복습", "연습 루틴", "연습 후 복습", "훈련 기록", "스윙 분석"],
    updatedAt: "2026-12-28T22:11:55+09:00",
  },
  {
    id: "tennis-video-review-focus-match-application",
    title: "경기 전·중·직후 영상 활용법: ITF 규칙과 촬영 동의부터",
    excerpt: "경기 영상은 경기 전 약속, 경기 중 한 문장, 경기 직후 세 장면으로 씁니다. ITF 2026 규칙의 코칭·선수 분석 기술·시간 규정과 ITF 18세 미만 대회 촬영 동의 절차를 바탕으로 동호회 경기에서 지킬 순서를 정리했습니다.",
    category: "훈련 가이드",
    tags: ["경기 영상", "실전 적용", "ITF 규칙", "촬영 동의", "경기 복습"],
    updatedAt: "2026-12-28T22:28:20+09:00",
  },
  {
    id: "tennis-video-review-focus-comparison-guide",
    title: "휴대폰 촬영, 분석 앱, 코치와 보기: 영상 복습 방식 고르는 기준",
    excerpt: "영상 복습 방식은 무엇을 보고 싶은지로 고릅니다. 휴대폰 기본 카메라, 분석·추적 앱, 코치와 함께 보기를 USTA·LTA·Tennis Australia 자료와 ITF 규칙을 바탕으로 같은 기준에서 비교했습니다.",
    category: "훈련 가이드",
    tags: ["영상 복습", "분석 앱", "촬영 방식 비교", "코치 피드백", "ITF 규칙"],
    updatedAt: "2026-12-28T22:28:20+09:00",
  },
  {
    id: "tennis-video-review-focus-record-metrics",
    title: "테니스 영상으로 몇 주 기록하기: 항목 하나, 같은 조건, 비율로 적는 주간표",
    excerpt: "영상에서 서브 성공률이나 더블폴트처럼 LTA 정의가 분명한 항목 하나를 골라, 매주 같은 방향·같은 구간에서 세고 비율과 점수 상황으로 적는 주간 기록표입니다. 4주 묶음을 읽는 법과 템플릿·기록장 사용법도 정리했습니다.",
    category: "훈련 가이드",
    tags: ["영상 복습", "훈련 기록", "경기 통계", "서브 성공률", "기록표"],
    updatedAt: "2026-12-28T22:28:20+09:00",
  },
  {
    id: "tennis-video-review-focus-partner-drill",
    title: "파트너와 서로 찍어 주는 테니스 영상 복습: 촬영 합의, 역할 교대, 피드백 한 줄",
    excerpt: "파트너와 서로 촬영할 때 찍기 전 동의·공유 범위·삭제 시점을 정하고, 치는 사람과 찍는 사람을 짧은 블록으로 바꾸며, 끝난 뒤 잘된 장면 하나와 볼 점 하나만 말하는 진행법입니다. LTA 촬영 정책과 ITF 코칭 학술지 글을 근거로 했습니다.",
    category: "훈련 가이드",
    tags: ["영상 복습", "파트너 연습", "촬영 동의", "피드백", "훈련 습관"],
    updatedAt: "2026-12-28T22:11:55+09:00",
  },
  {
    id: "tennis-video-review-focus-equipment-setup",
    title: "영상 복습용 휴대폰 촬영 세팅: 거치 위치, 슬로 모션, 화면 고정",
    excerpt: "촬영 세팅은 어디에 둘지, 무엇으로 찍을지, 화면을 어떻게 고정할지 순서로 정합니다. 아이폰 설명서와 삼성 지원 안내의 슬로 모션·고정 설정, ITF 규칙의 네트 기둥 부착 기준을 정리했습니다.",
    category: "훈련 가이드",
    tags: ["영상 복습", "촬영 세팅", "슬로 모션", "스마트폰 촬영", "ITF 규칙"],
    updatedAt: "2026-12-28T22:28:20+09:00",
  },
  {
    id: "tennis-video-review-focus-pressure-situation",
    title: "중요한 경기 전 영상 준비: 잘 칠 때의 클립으로 열쇠 세 개 정하고 머릿속 리허설",
    excerpt: "큰 경기를 앞두고 실수 장면 대신 잘 칠 때의 클립을 골라 '잘 칠 때의 나'를 적고, 오늘의 열쇠 세 개로 줄인 뒤 경기 전 5~10분 머릿속으로 그려 보는 준비법입니다. USTA 선수개발 자료의 멘탈 리허설 방법을 바탕으로 했습니다.",
    category: "훈련 가이드",
    tags: ["영상 복습", "경기 준비", "멘탈 리허설", "압박 상황", "상대 촬영 동의"],
    updatedAt: "2026-12-28T22:28:20+09:00",
  },
  {
    id: "tennis-video-review-focus-monthly-review",
    title: "한 달치 테니스 영상 월간 점검: 클립 두 개 비교하고 다음 달 목표 정하기",
    excerpt: "한 달 동안 찍은 영상에서 같은 방향의 월초·월말 클립 두 개만 골라 다섯 질문으로 비교하고, 다음 달 촬영 목표를 계속·바꿈·끝냄으로 정하는 월간 점검표입니다. ITF 코칭 자료를 근거로 하고 편집부 기준은 따로 표시했습니다.",
    category: "훈련 가이드",
    tags: ["영상 복습", "월간 점검", "목표 설정", "촬영 목표", "훈련 기록"],
    updatedAt: "2026-12-28T22:28:20+09:00",
  },
  {
    id: "tennis-lesson-homework-design-beginner-checklist",
    title: "레슨 숙제 설계, 시작 전 확인할 체크리스트 7가지",
    excerpt: "레슨을 막 시작했다면 숙제를 하나만 받고, 코치 표현 그대로 적고, 다음 레슨에 보여 주는 것부터 시작합니다. 코칭 기관 자료와 편집부 의견을 나눠 일곱 가지 점검 항목으로 정리했습니다.",
    category: "입문 가이드",
    tags: ["레슨", "레슨 숙제", "체크리스트", "입문", "레슨 메모"],
    updatedAt: "2026-12-28T21:53:41+09:00",
  },
  {
    id: "tennis-lesson-homework-design-common-mistakes",
    title: "레슨 숙제 설계에서 자주 나오는 실수 5가지",
    excerpt: "레슨을 받는데도 같은 지적이 반복된다면 숙제의 모양을 점검할 때입니다. 다섯 가지 흔한 실수를 Tennis Australia·USTA 지도자 조언과 함께 정리하고 바로잡는 방법을 붙였습니다.",
    category: "입문 가이드",
    tags: ["레슨", "레슨 숙제", "흔한 실수", "연습 목표", "범실"],
    updatedAt: "2026-12-28T21:35:46+09:00",
  },
  {
    id: "tennis-lesson-homework-design-practice-routine",
    title: "레슨 숙제를 위한 30분 자율 연습 루틴: 혼자·둘이 쓰는 구간표",
    excerpt: "레슨 사이 30분을 준비·숙제 반복·점수를 걸고 확인·한 줄 기록 네 구간으로 나눈 루틴입니다. 혼자 벽 앞에서, 또는 파트너와 할 때 구간마다 할 연습을 LTA 코치 자료와 USTA 선수개발 자료에 맞춰 정리했고, 분 단위 배분은 편집부 설계임을 밝힙니다.",
    category: "입문 가이드",
    tags: ["레슨 숙제", "자율 연습", "연습 루틴", "벽치기", "시간 배분"],
    updatedAt: "2026-12-28T21:53:41+09:00",
  },
  {
    id: "tennis-lesson-homework-design-match-application",
    title: "레슨 숙제를 실전 경기에서 적용하는 판단 기준",
    excerpt: "포인트 중에는 코칭을 받을 수 없으니 숙제를 경기에서 쓸 기준은 미리 정해야 합니다. ITF 규칙과 코칭 기관 조언을 바탕으로 숙제를 과정 목표로 바꾸고 점수 상황별로 시도 여부를 나누는 기준을 정리했습니다.",
    category: "입문 가이드",
    tags: ["레슨", "레슨 숙제", "실전 적용", "경기 운영", "과정 목표"],
    updatedAt: "2026-12-28T21:35:46+09:00",
  },
  {
    id: "tennis-lesson-homework-design-comparison-guide",
    title: "개인레슨과 그룹레슨, 숙제 설계 기준이 다른 이유",
    excerpt: "레슨 형태에 따라 숙제를 받는 방법도 달라집니다. 개인레슨, 주간 그룹 코스, 영상 복습 병행에서 숙제를 받고 확인하는 방법을 Tennis Australia·LTA 설명과 편집부 의견으로 나눠 비교했습니다.",
    category: "입문 가이드",
    tags: ["레슨", "레슨 숙제", "개인레슨", "그룹레슨", "비교"],
    updatedAt: "2026-12-28T21:35:46+09:00",
  },
  {
    id: "tennis-lesson-homework-design-record-metrics",
    title: "레슨 숙제 진행 기록법: 연습엔 +/-, 경기엔 통계 하나, 끝나고 한 줄",
    excerpt: "레슨 숙제가 실제로 나오고 있는지 보기 위해 연습 중 숙제 동작을 +와 -로 세고, 경기에서는 LTA 용어 정의에 맞춘 통계 하나만 세고, 끝난 뒤 한 줄을 적어 주 1회 묶어 보는 방법을 기록표 양식과 함께 정리했습니다.",
    category: "입문 가이드",
    tags: ["레슨 숙제", "연습 기록", "경기 기록", "테니스 통계", "기록표"],
    updatedAt: "2026-12-28T21:53:41+09:00",
  },
  {
    id: "tennis-lesson-homework-design-partner-drill",
    title: "레슨 숙제를 파트너와 연습하는 법: 관찰 부탁, 게임 고르기, 서로 세어 주기",
    excerpt: "파트너에게 봐 달라는 것을 한 문장으로 정하고, 숙제 종류에 맞는 LTA 코치 게임(라켓 앤 볼, 레벨 업, 파이브 앤 라이브, 팔로 더 리더, 8자 랠리, 딩글스)을 고른 뒤, USPTA 지도자의 +/- 기록 표기로 서로의 숙제를 세어 주는 방법을 정리했습니다.",
    category: "입문 가이드",
    tags: ["레슨 숙제", "파트너 연습", "랠리 게임", "복식 연습", "경기 기록"],
    updatedAt: "2026-12-28T21:53:41+09:00",
  },
  {
    id: "tennis-lesson-homework-design-equipment-setup",
    title: "레슨 숙제 연습 전 점검할 장비와 환경 기준",
    excerpt: "숙제 연습이 레슨과 다른 조건이면 동작보다 조건 차이가 먼저 느껴집니다. 공의 종류, 그립과 오버그립, 연습 장소, 복장을 점검하는 기준과 팔꿈치 통증이 이어질 때의 진료 기준을 정리했습니다.",
    category: "입문 가이드",
    tags: ["레슨", "레슨 숙제", "장비", "그립", "연습 환경"],
    updatedAt: "2026-12-28T21:53:41+09:00",
  },
  {
    id: "tennis-lesson-homework-design-pressure-situation",
    title: "긴장되는 포인트에서 레슨 숙제가 무너질 때: 포인트 사이 루틴과 압박 연습",
    excerpt: "중요한 포인트에서 숙제 동작이 사라질 때를 위해 USTA 멘탈 전문가의 포인트 사이 초록불 4단계(반응·회복·재집중·준비)와 실수 뒤 노란불 루틴, ITF 2026 규칙의 25초 제한, 연습에서 압박을 만드는 USTA·LTA 게임을 숙제와 연결해 정리했습니다.",
    category: "입문 가이드",
    tags: ["레슨 숙제", "압박 상황", "포인트 사이 루틴", "멘탈", "타이브레이크"],
    updatedAt: "2026-12-28T21:53:41+09:00",
  },
  {
    id: "tennis-lesson-homework-design-monthly-review",
    title: "레슨 숙제 한 달 점검: 목표 세 종류로 나누고 다음 달 숙제 다시 쓰기",
    excerpt: "한 달치 레슨 숙제 기록을 결과·수행·과정 목표로 나눠 보고, 다섯 질문으로 기록을 읽은 뒤 숙제를 계속·끝냄·바꿈으로 가르는 월간 점검표입니다. ITF, USTA 선수개발, WTA의 목표 설정 자료를 근거로 했고 한 달이라는 주기와 판단 기준은 편집부 제안입니다.",
    category: "입문 가이드",
    tags: ["레슨 숙제", "월간 점검", "목표 설정", "과정 목표", "레슨 관리"],
    updatedAt: "2026-12-28T21:53:41+09:00",
  },
  {
    id: "tennis-junior-senior-session-plan-beginner-checklist",
    title: "주니어·시니어 세션 시작 전 점검표: 상담 여부부터 멈춤 약속까지",
    excerpt: "주니어반과 시니어반 세션을 처음 여는 날, 코치와 보호자가 시작 전에 확인할 상담 여부·공과 코트·신발·워밍업·물·멈춤 약속·연락 체계를 표로 정리했습니다. 즉시 119에 연락할 증상은 NHS 안내를 그대로 옮겼습니다.",
    category: "훈련 가이드",
    tags: ["주니어 테니스", "시니어 테니스", "세션 점검표", "운동 전 상담", "안전"],
    updatedAt: "2026-12-25T04:00:00+09:00",
  },
  {
    id: "tennis-junior-senior-session-plan-common-mistakes",
    title: "주니어·시니어 세션 설계에서 피할 실수 다섯 가지: 성인반을 그대로 쓰지 않기",
    excerpt: "성인용 공과 코트, 워밍업 생략, 훈련량 급증, 쉬는 기간 없음, 통증 참게 하기. 주니어와 시니어 세션에서 각각 어떻게 나타나는지와 바꿀 방향을 ITF·AAOS·HealthyChildren·NHS·CDC 자료로 비교했습니다.",
    category: "훈련 가이드",
    tags: ["주니어 테니스", "시니어 테니스", "세션 설계", "흔한 실수", "과사용"],
    updatedAt: "2026-12-25T04:00:00+09:00",
  },
  {
    id: "tennis-junior-senior-session-plan-practice-routine",
    title: "주니어와 시니어, 연습 시간 배분이 다른 이유: 주간 활동 지침으로 짜는 한 주",
    excerpt: "주니어는 한 주 평균 하루 60분, 시니어는 가벼운 활동이라도 매일과 주 150분, 근력·균형·유연성 주 2일. 공식 지침의 틀 안에서 테니스를 어디에 둘지 한 주 예시와 60분 레슨 예시로 정리했습니다.",
    category: "훈련 가이드",
    tags: ["주니어", "시니어", "주간 계획", "연습 루틴", "안전", "신체활동"],
    updatedAt: "2026-12-25T04:00:00+09:00",
  },
  {
    id: "tennis-junior-senior-session-plan-match-application",
    title: "주니어·시니어 실전 경기 운영: ITF 규칙의 휴식 시간과 경기를 멈출 기준",
    excerpt: "ITF 2026년 테니스 규칙 29의 포인트 사이 25초, 체인지 90초(세트 첫 게임 뒤·타이브레이크 예외), 세트 사이 120초와 10세 이하 짧은 경기 방식을 바탕으로, 주니어·시니어 경기에서 미리 정할 것과 즉시 멈추고 119에 연락할 신호를 정리했습니다.",
    category: "훈련 가이드",
    tags: ["주니어 테니스", "시니어 테니스", "경기 운영", "테니스 규칙", "운동 중단 신호"],
    updatedAt: "2026-12-25T04:00:00+09:00",
  },
  {
    id: "tennis-junior-senior-session-plan-comparison-guide",
    title: "주니어 vs 시니어 세션 기준 비교: WHO·NHS 연령별 지침을 한 표로",
    excerpt: "어린이·청소년과 65세 이상에 대한 WHO·NHS·CDC 신체활동 지침을 활동량, 근력·뼈·균형, 다양성, 시작 전 상담 기준으로 나란히 비교하고, 주니어·시니어·혼합 세션 설계에 옮기는 방법을 정리했습니다.",
    category: "훈련 가이드",
    tags: ["주니어 테니스", "시니어 테니스", "신체활동 지침", "세션 비교", "균형 운동"],
    updatedAt: "2026-12-25T04:00:00+09:00",
  },
  {
    id: "tennis-junior-senior-session-plan-record-metrics",
    title: "주니어·시니어 세션 기록법: 매번 한 줄, 한 주에 한 번 합계",
    excerpt: "주니어는 흥미와 과사용 신호, 시니어는 대화로 본 강도와 넘어짐. 매 세션 한 줄 기록과 NHS 활동 지침에 맞춘 주간 합계 방법을 정리했습니다.",
    category: "훈련 가이드",
    tags: ["주니어", "시니어", "기록", "훈련량", "안전", "주간 합계"],
    updatedAt: "2026-12-25T04:00:00+09:00",
  },
  {
    id: "tennis-junior-senior-session-plan-partner-drill",
    title: "주니어와 시니어가 한 코트에서 칠 때: 느린 공, 역할 나누기, 보호 원칙",
    excerpt: "아이와 시니어가 함께 연습할 때 느린 공과 작은 코트에 맞추고, 이어지는 랠리를 목표로 역할을 나누며, 열린 코트에서 보호자에게 알리고 진행하는 방법을 정리했습니다.",
    category: "훈련 가이드",
    tags: ["주니어", "시니어", "혼합 세션", "파트너 연습", "안전", "느린 공"],
    updatedAt: "2026-12-25T04:00:00+09:00",
  },
  {
    id: "tennis-junior-senior-session-plan-equipment-setup",
    title: "주니어·시니어 세션 장비 점검: ITF 공·코트 규격과 공식 수치가 없는 것",
    excerpt: "ITF 2026년 테니스 규칙에 적힌 빨강·주황·초록 공 규격과 작은 코트 크기, 주니어 라켓 길이, NIA의 시니어 신발 기준을 정리했습니다. 라켓 무게·줄 장력·그립 두께는 확인한 자료에 연령별 수치가 없다는 점도 함께 밝힙니다.",
    category: "훈련 가이드",
    tags: ["주니어 테니스", "시니어 테니스", "장비 세팅", "느린 공", "ITF 규칙"],
    updatedAt: "2026-12-25T04:00:00+09:00",
  },
  {
    id: "tennis-junior-senior-session-plan-pressure-situation",
    title: "긴장되는 경기, 주니어와 시니어가 따로 챙길 것: 결과 압박과 멈출 기준",
    excerpt: "주니어는 결과 압박이 통증 신호를 가리지 않게, 시니어는 가슴·숨 신호를 긴장 탓으로 넘기지 않게. 경기 전·중·후에 정해 둘 것과 멈출 기준을 정리했습니다.",
    category: "훈련 가이드",
    tags: ["주니어", "시니어", "압박 상황", "시합 준비", "안전", "멘탈"],
    updatedAt: "2026-12-25T04:00:00+09:00",
  },
  {
    id: "tennis-junior-senior-session-plan-monthly-review",
    title: "주니어·시니어 한 달 점검: 4주 기록으로 다음 달 계획 고치기",
    excerpt: "진료 신호부터 확인하고, 주니어는 흥미·피로와 과사용 신호를, 시니어는 쉰 기간·통증·넘어짐을 본 뒤 다음 달에 한 가지만 바꾸는 월간 점검표입니다.",
    category: "훈련 가이드",
    tags: ["주니어", "시니어", "월간 점검", "과사용", "안전", "훈련 계획"],
    updatedAt: "2026-12-25T04:00:00+09:00",
  },
];

const SCHEDULE_START_TIME = Date.parse("2026-05-03T09:00:00+09:00");
const SCHEDULE_INTERVAL_MS = 5 * 60 * 60 * 1000;
const SEOUL_OFFSET_MS = 9 * 60 * 60 * 1000;

function formatScheduledPublishTime(index) {
  const seoulDate = new Date(
    SCHEDULE_START_TIME + index * SCHEDULE_INTERVAL_MS + SEOUL_OFFSET_MS,
  );

  return `${seoulDate.toISOString().slice(0, 19)}+09:00`;
}

const scheduledBlogPosts = [
  ...scheduledPostSeeds,
  ...scheduledPostSeedsPart2,
  ...scheduledPostSeedsPart3,
].map((post, index) => {
  const isGuide = post.category.includes("가이드");
  const scheduledAt = formatScheduledPublishTime(index);

  return {
    id: post.id,
    slug: post.id,
    tags: post.tags,
    title: post.title,
    excerpt: post.excerpt,
    ...(post.updatedAt ? { updatedAt: post.updatedAt } : {}),
    badge: isGuide ? "예약 가이드" : "예약 글",
    category: post.category,
    date: scheduledAt.slice(0, 10),
    readTime: "8분",
    scheduledAt,
    badgeColor: isGuide
      ? SCHEDULED_POST_BADGE_COLORS.guide
      : SCHEDULED_POST_BADGE_COLORS.blog,
    categoryColor:
      SCHEDULED_CATEGORY_COLORS[post.category] ||
      "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-300",
  };
});

const part16PostOverrideMap = new Map(
  articleWriterPart16PostOverrides.map((post) => [post.slug, post]),
);
const part17PostOverrideMap = new Map(
  articleWriterPart17PostOverrides.map((post) => [post.slug, post]),
);
const part18PostOverrideMap = new Map(
  articleWriterPart18PostOverrides.map((post) => [post.slug, post]),
);
const part19PostOverrideMap = new Map(
  articleWriterPart19PostOverrides.map((post) => [post.slug, post]),
);
const part20PostOverrideMap = new Map(
  articleWriterPart20PostOverrides.map((post) => [post.slug, post]),
);
const part21PostOverrideMap = new Map(
  articleWriterPart21PostOverrides.map((post) => [post.slug, post]),
);
const part22PostOverrideMap = new Map(
  articleWriterPart22PostOverrides.map((post) => [post.slug, post]),
);
const part23PostOverrideMap = new Map(
  articleWriterPart23PostOverrides.map((post) => [post.slug, post]),
);
const part24PostOverrideMap = new Map(
  articleWriterPart24PostOverrides.map((post) => [post.slug, post]),
);
const part25PostOverrideMap = new Map(
  articleWriterPart25PostOverrides.map((post) => [post.slug, post]),
);
const part26PostOverrideMap = new Map(
  articleWriterPart26PostOverrides.map((post) => [post.slug, post]),
);

function applyPostOverride(post) {
  const override =
    part26PostOverrideMap.get(post.slug) ||
    part25PostOverrideMap.get(post.slug) ||
    part24PostOverrideMap.get(post.slug) ||
    part23PostOverrideMap.get(post.slug) ||
    part22PostOverrideMap.get(post.slug) ||
    part21PostOverrideMap.get(post.slug) ||
    part20PostOverrideMap.get(post.slug) ||
    part19PostOverrideMap.get(post.slug) ||
    part18PostOverrideMap.get(post.slug) ||
    part17PostOverrideMap.get(post.slug) ||
    part16PostOverrideMap.get(post.slug);
  return override ? { ...post, ...override } : post;
}

/** @type {import("@/types/blog").BlogPostData[]} */
export const allBlogPosts = [
  ...november2026ScheduledPosts,
  ...october2026ScheduledPosts,
  ...beginnerSeries2026Posts,
  ...reviewedSeptember2026Posts,
  ...approvedAugust2026Posts,
  {
    "id": "racket-grip-size-and-overgrip-guide",
    "slug": "racket-grip-size-and-overgrip-guide",
    "tags": ["그립 사이즈", "오버그립", "라켓 관리", "테니스 엘보", "장비 가이드"],
    "title": "라켓 그립 사이즈 측정법과 오버그립 교체 주기: 손바닥 피로와 엘보 줄이기",
    "excerpt": "그립이 너무 굵거나 얇으면 손목과 팔꿈치에 무리가 옵니다. 손가락 한 마디(Index Finger) 검사법, 둘레 규격표, 원그립과 오버그립의 구분, 사용 시간별 교체 주기를 체계적으로 정리했습니다.",
    "badge": "장비 관리",
    "category": "장비 가이드",
    "date": "2026-10-20",
    "readTime": "8분",
    "badgeColor": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    "categoryColor": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
  },
  {
    "id": "tennis-western-grip-advantages",
    "slug": "tennis-western-grip-advantages",
    "tags": ["웨스턴 그립","그립","탑스핀","클레이코트"],
    "title": "웨스턴 그립의 장단점 — 언제 쓰고 언제 피하나",
    "excerpt": "웨스턴 그립의 장단점 — 언제 쓰고 언제 피하나에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    "badge": "최신 글",
    "category": "기술 가이드",
    "date": "2026-06-04",
    "readTime": "10분",
    "badgeColor": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    "categoryColor": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
  },
  {
    "id": "tennis-string-breaking-solution",
    "slug": "tennis-string-breaking-solution",
    "tags": ["스트링 절단","스트링","관리","장비 관리"],
    "title": "스트링 자주 끊기는 이유와 해결책",
    "excerpt": "스트링 자주 끊기는 이유와 해결책에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    "badge": "최신 글",
    "category": "장비 가이드",
    "date": "2026-06-03",
    "readTime": "10분",
    "badgeColor": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    "categoryColor": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
  },
  {
    "id": "tennis-beginner-equipment-guide",
    "slug": "tennis-beginner-equipment-guide",
    "tags": ["입문 장비","초보자","라켓 추천","예산별"],
    "title": "테니스 입문 장비 완전 가이드 — 예산별 추천",
    "excerpt": "테니스 입문 장비 완전 가이드 — 예산별 추천에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    "badge": "최신 글",
    "category": "초보자 가이드",
    "date": "2026-06-03",
    "readTime": "10분",
    "badgeColor": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    "categoryColor": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
  },
  {
    "id": "tennis-indoor-court-tips",
    "slug": "tennis-indoor-court-tips",
    "tags": ["실내 코트","바운드","조명","환경 적응"],
    "title": "실내 테니스 코트 팁 — 바운드·조명·적응 전략",
    "excerpt": "실내 테니스 코트 팁 — 바운드·조명·적응 전략에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    "badge": "최신 글",
    "category": "전술 가이드",
    "date": "2026-06-02",
    "readTime": "10분",
    "badgeColor": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    "categoryColor": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
  },
  {
    "id": "tennis-opponent-analysis-guide",
    "slug": "tennis-opponent-analysis-guide",
    "tags": ["상대 분석","약점 공략","전술","경기 분석"],
    "title": "상대 약점 파악과 공략법 — 경기 중 분석 기술",
    "excerpt": "상대 약점 파악과 공략법 — 경기 중 분석 기술에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    "badge": "최신 글",
    "category": "전술 가이드",
    "date": "2026-06-02",
    "readTime": "10분",
    "badgeColor": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    "categoryColor": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
  },
  {
    "id": "tennis-mental-toughness-building",
    "slug": "tennis-mental-toughness-building",
    "tags": ["멘탈 강화","자기 대화","집중력","루틴"],
    "title": "테니스 멘탈 강화 훈련 — 루틴·자기 대화·집중",
    "excerpt": "테니스 멘탈 강화 훈련 — 루틴·자기 대화·집중에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    "badge": "최신 글",
    "category": "멘탈 트레이닝",
    "date": "2026-06-01",
    "readTime": "10분",
    "badgeColor": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    "categoryColor": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
  },
  {
    "id": "tennis-tournament-preparation",
    "slug": "tennis-tournament-preparation",
    "tags": ["대회 준비", "토너먼트", "경기 준비", "대회 요강"],
    "title": "테니스 대회 준비 가이드 — 요강 확인부터 D-7·전날·당일 체크리스트",
    "excerpt": "대회 요강에서 확인할 세트 방식·공·몸 풀기 시간을 ITF 규칙으로 짚고, D-7부터 당일까지 할 일과 더운 날 질병관리청 안내를 정리했습니다(2026년 12월 26일 확인).",
    "badge": "최신 글",
    "category": "전략 가이드",
    "date": "2026-06-01",
    "readTime": "10분",
    "badgeColor": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    "categoryColor": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    "updatedAt": "2026-12-26"
  },
  ...articleWriterTitle100Posts,
  ...articleWriterPart12Posts,
  ...articleWriterBlogPosts,
  {
    "id": "tennis-club-selection-guide",
    "slug": "tennis-club-selection-guide",
    "tags": ["테니스 클럽","동호회","클럽 선택","테니스 문화"],
    "title": "테니스 클럽 선택법 | 수준·위치·시설 체크리스트",
    "excerpt": "테니스 클럽 선택 기준을 수준, 거리, 코트 상태, 회비, 운영 문화로 나눠 점검합니다.",
    "badge": "최신 글",
    "category": "테니스 문화",
    "date": "2026-05-26",
    "readTime": "10분",
    "badgeColor": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    "categoryColor": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
  },
  {
    "id": "tennis-coach-selection-guide",
    "slug": "tennis-coach-selection-guide",
    "tags": ["코치 선택","테니스 레슨","코치","레슨 팁"],
    "title": "테니스 코치 선택 가이드 | 레벨·목적별 기준",
    "excerpt": "테니스 코치 선택 기준을 초보, 중급, 상급, 비용, 자격, 소통 방식으로 점검합니다.",
    "badge": "최신 글",
    "category": "테니스 문화",
    "date": "2026-05-26",
    "readTime": "10분",
    "badgeColor": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    "categoryColor": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
  },
  {
    "id": "tennis-backhand-crosscourt",
    "slug": "tennis-backhand-crosscourt",
    "tags": ["백핸드","크로스코트","각도","회전"],
    "title": "백핸드 크로스코트 | 각도·회전·깊이 기준",
    "excerpt": "백핸드 크로스코트 성공률을 높이는 각도, 회전, 깊이, 풋워크와 실전 드릴 기준을 정리했습니다.",
    "badge": "최신 글",
    "category": "기술 가이드",
    "date": "2026-05-25",
    "readTime": "10분",
    "badgeColor": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    "categoryColor": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
  },
  {
    "id": "tennis-forehand-down-the-line",
    "slug": "tennis-forehand-down-the-line",
    "tags": ["다운더라인","포핸드","코스","공격"],
    "title": "포핸드 다운더라인 | 코스·타이밍·리스크 기준",
    "excerpt": "포핸드 다운더라인 성공률을 높이는 코스 선택, 타이밍, 리스크 관리와 실전 드릴을 정리했습니다.",
    "badge": "최신 글",
    "category": "기술 가이드",
    "date": "2026-05-25",
    "readTime": "10분",
    "badgeColor": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    "categoryColor": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
  },
  {
    "id": "tennis-second-serve-kick-topspin",
    "slug": "tennis-second-serve-kick-topspin",
    "tags": ["세컨드 서브","킥서브","탑스핀 서브","더블폴트"],
    "title": "세컨드 서브 킥·탑스핀 | 더블폴트 줄이는 기준",
    "excerpt": "세컨드 서브 킥·탑스핀 성공률을 높이는 토스, 스핀, 코스, 더블폴트 방지 드릴을 정리했습니다.",
    "badge": "최신 글",
    "category": "기술 가이드",
    "date": "2026-05-24",
    "readTime": "10분",
    "badgeColor": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    "categoryColor": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
  },
  {
    "id": "tennis-backhand-slice-low-ball",
    "slug": "tennis-backhand-slice-low-ball",
    "tags": ["낮은 공 슬라이스 백핸드","슬라이스 백핸드","낮은 공 처리","어프로치"],
    "title": "낮은 공 슬라이스 백핸드 | 어프로치·방어 기준",
    "excerpt": "낮은 공 슬라이스 백핸드 성공률을 높이는 라켓 면, 타점, 어프로치와 방어 전환 기준을 정리했습니다.",
    "badge": "최신 글",
    "category": "기술 가이드",
    "date": "2026-05-24",
    "readTime": "10분",
    "badgeColor": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    "categoryColor": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
  },
  {
    "id": "tennis-forehand-inside-in-guide",
    "slug": "tennis-forehand-inside-in-guide",
    "tags": ["인사이드인 포핸드","포핸드 코스","포핸드 위너","테니스 전술"],
    "title": "인사이드인 포핸드 | 코스 선택·타점·리스크 기준",
    "excerpt": "인사이드인 포핸드 성공률을 높이는 코스 선택, 앞쪽 타점, 풋워크, 실전 리스크 관리 기준을 정리했습니다.",
    "badge": "최신 글",
    "category": "기술 가이드",
    "date": "2026-05-23",
    "readTime": "10분",
    "badgeColor": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    "categoryColor": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
  },
  {
    "id": "tennis-slump-recovery-guide",
    "slug": "tennis-slump-recovery-guide",
    "tags": ["테니스 슬럼프","슬럼프 극복","테니스 멘탈","경기 기록"],
    "title": "테니스 슬럼프 2주 점검 | 기록으로 원인 나누고 작은 목표로 다시 시작",
    "excerpt": "경기력이 떨어진 느낌이 들 때 2주 동안 몸 상태, 기술, 경기 상황, 일상 기분을 나눠 기록하고 작은 목표로 다시 시작하는 방법과 NHS의 도움 요청 기준을 정리했습니다.",
    "badge": "최신 글",
    "category": "멘탈 트레이닝",
    "date": "2026-05-23",
    "readTime": "10분",
    updatedAt: "2026-12-25T11:00:00+09:00",
    "badgeColor": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    "categoryColor": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
  },
  {
    "id": "tennis-match-flow-reading",
    "slug": "tennis-match-flow-reading",
    "tags": ["테니스 경기 흐름","모멘텀","전환점","전술 변화"],
    "title": "테니스 경기 흐름 읽기 | 모멘텀·전환점·전술 변화",
    "excerpt": "테니스 경기 흐름을 읽는 모멘텀 신호, 전환점 판단, 전술 변화와 포인트 사이 루틴을 정리했습니다.",
    "badge": "최신 글",
    "category": "전술 가이드",
    "date": "2026-05-22",
    "readTime": "10분",
    "badgeColor": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    "categoryColor": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
  },
  {
    "id": "tennis-winner-production-guide",
    "slug": "tennis-winner-production-guide",
    "tags": ["테니스 위너","코스 공략","찬스볼","공격 타이밍"],
    "title": "테니스 위너 늘리기 | 코스 공략·타이밍·찬스볼 기준",
    "excerpt": "테니스 위너를 늘리는 코스 공략, 타이밍, 찬스볼 판단, 리스크 관리와 실전 드릴을 정리했습니다.",
    "badge": "최신 글",
    "category": "기술 가이드",
    "date": "2026-05-22",
    "readTime": "10분",
    "badgeColor": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    "categoryColor": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
  },
  {
    "id": "tennis-error-reduction-guide",
    "slug": "tennis-error-reduction-guide",
    "tags": ["언포스드 에러","테니스 실수 줄이기","에러 교정","경기 안정성"],
    "title": "언포스드 에러 줄이기 | 원인 분석·교정 루틴",
    "excerpt": "테니스 언포스드 에러를 줄이는 원인 분석, 기술·멘탈·전술 교정법과 경기 중 안정 루틴을 정리했습니다.",
    "badge": "최신 글",
    "category": "기술 가이드",
    "date": "2026-05-21",
    "readTime": "10분",
    "badgeColor": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    "categoryColor": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
  },
  {
    "id": "tennis-baseline-rally-strategy",
    "slug": "tennis-baseline-rally-strategy",
    "tags": ["베이스라인 랠리","테니스 랠리 전략","깊이 조절","템포 변화"],
    "title": "베이스라인 랠리 전략 | 깊이·방향·템포 변화",
    "excerpt": "테니스 베이스라인 랠리에서 깊이, 방향, 템포를 바꾸는 기준과 실전 패턴, 연습 드릴을 정리했습니다.",
    "badge": "최신 글",
    "category": "전술 가이드",
    "date": "2026-05-21",
    "readTime": "10분",
    "badgeColor": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    "categoryColor": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
  },
  {
    "id": "tennis-ntrp-35-to-40-guide",
    "slug": "tennis-ntrp-35-to-40-guide",
    "tags": ["NTRP 3.5","NTRP 4.0","테니스 레벨업","전술 전환"],
    "title": "NTRP 3.5→4.0 레벨업 | 전술 전환 가이드",
    "excerpt": "NTRP 3.5에서 4.0으로 올라가기 위한 서브+1, 리턴, 랠리 전술과 8주 드릴 기준입니다.",
    "badge": "최신 글",
    "category": "레벨업 가이드",
    "date": "2026-05-20",
    "readTime": "10분",
    "badgeColor": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    "categoryColor": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
  },
  {
    "id": "tennis-ntrp-30-to-35-guide",
    "slug": "tennis-ntrp-30-to-35-guide",
    "tags": ["NTRP 3.0","NTRP 3.5","테니스 레벨업","중급자 테니스"],
    "title": "NTRP 3.0→3.5 레벨업 | 중급 진입 기준",
    "excerpt": "NTRP 3.0에서 3.5로 올라가기 위한 일관성, 서브·리턴, 6주 훈련 기준입니다.",
    "badge": "최신 글",
    "category": "레벨업 가이드",
    "date": "2026-05-20",
    "readTime": "10분",
    "badgeColor": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    "categoryColor": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
  },
  {
    "id": "tennis-ntrp-25-to-30-guide",
    "slug": "tennis-ntrp-25-to-30-guide",
    "tags": ["NTRP 2.5","NTRP 3.0","테니스 초급","초급자 테니스"],
    "title": "NTRP 2.5→3.0 레벨업 | 초급 탈출 기준",
    "excerpt": "NTRP 2.5에서 3.0으로 올라가기 위한 랠리, 서브, 풋워크, 경기 경험 기준입니다.",
    "badge": "최신 글",
    "category": "레벨업 가이드",
    "date": "2026-05-19",
    "readTime": "10분",
    "badgeColor": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    "categoryColor": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
  },
  {
    "id": "tennis-night-match-tips",
    "slug": "tennis-night-match-tips",
    "tags": ["야간 테니스","야간 경기","조명 적응","테니스 집중력"],
    "title": "야간 테니스 경기 팁 | 시야·조명 적응 전략",
    "excerpt": "야간 테니스 경기에서 시야, 조명, 집중력, 준비 루틴을 조정하는 실전 팁입니다.",
    "badge": "최신 글",
    "category": "전술 가이드",
    "date": "2026-05-19",
    "readTime": "10분",
    "badgeColor": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    "categoryColor": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
  },
  {
    "id": "tennis-windy-day-strategy",
    "slug": "tennis-windy-day-strategy",
    "tags": ["바람 부는 날 테니스","테니스 바람 전략","탑스핀","서브 조정"],
    "title": "바람 부는 날 테니스 전략 | 탑스핀·로브·서브 조정",
    "excerpt": "바람 부는 날 테니스에서 맞바람, 뒷바람, 옆바람별 샷 선택과 서브 조정법을 정리했습니다.",
    "badge": "최신 글",
    "category": "전술 가이드",
    "date": "2026-05-18",
    "readTime": "10분",
    "badgeColor": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    "categoryColor": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
  },
  {
    "id": "tennis-hot-weather-performance",
    "slug": "tennis-hot-weather-performance",
    "tags": ["더운 날 테니스", "여름 테니스", "수분 보충", "온열질환"],
    "title": "더운 날 테니스 컨디션 관리 — 시간대, 마시는 법, 멈출 신호",
    "excerpt": "더운 날 테니스 시간대, 물 마시는 시점, 멈추고 119를 부를 신호를 질병관리청·NHS·CDC 안내로 확인해 정리했습니다(2026년 12월 25일 확인).",
    "badge": "최신 글",
    "category": "건강 가이드",
    "date": "2026-05-18",
    "readTime": "10분",
    "badgeColor": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    "categoryColor": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    "updatedAt": "2026-12-25T23:30:00+09:00"
  },
  {
    "id": "tennis-rainy-weather-tips",
    "slug": "tennis-rainy-weather-tips",
    "tags": ["비 오는 날 테니스","우천 테니스","미끄럼 방지","그립 관리"],
    "title": "비 오는 날 테니스 팁 | 미끄럼·그립·전술 조정",
    "excerpt": "비 오는 날 테니스에서 경기 여부 판단, 미끄럼 방지, 젖은 그립 관리와 전술 조정을 정리했습니다.",
    "badge": "최신 글",
    "category": "전술 가이드",
    "date": "2026-05-17",
    "readTime": "10분",
    "badgeColor": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    "categoryColor": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
  },
  {
    id: "tennis-etiquette-complete-guide",
    slug: "tennis-etiquette-complete-guide",
    tags: ["테니스 에티켓", "코트 매너", "규칙", "테니스 문화"],
    title: "테니스 에티켓 완전 가이드 — 코트 매너·규칙",
    excerpt:
      "테니스 에티켓 완전 가이드 — 코트 매너·규칙에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "테니스 문화",
    date: "2026-05-17",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-children-beginner-guide",
    slug: "tennis-children-beginner-guide",
    tags: ["어린이 테니스", "주니어", "입문", "나이별 훈련"],
    title: "어린이 테니스 입문 — 나이별 훈련과 장비 선택",
    excerpt:
      "어린이 테니스 입문 — 나이별 훈련과 장비 선택에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "초보자 가이드",
    date: "2026-05-16",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-women-beginner-guide",
    slug: "tennis-women-beginner-guide",
    tags: ["여성 테니스", "입문", "라켓 선택", "기초 기술"],
    title: "여성 테니스 입문 가이드 — 라켓 선택·기초 기술",
    excerpt:
      "여성 테니스 입문 가이드 — 라켓 선택·기초 기술에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "초보자 가이드",
    date: "2026-05-16",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-senior-guide",
    slug: "tennis-senior-guide",
    tags: ["시니어 테니스", "50대 테니스", "부상 예방", "페이스 조절"],
    title: "시니어 테니스 완전 가이드 — 부상 예방·페이스 조절",
    excerpt:
      "시니어 테니스 완전 가이드 — 부상 예방·페이스 조절에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "시니어 가이드",
    date: "2026-05-15",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-mixed-doubles-strategy",
    slug: "tennis-mixed-doubles-strategy",
    tags: ["혼합복식", "복식 전략", "포메이션", "역할 분담"],
    title: "혼합복식 전략 완전 가이드 — 포메이션·역할 분담",
    excerpt:
      "혼합복식 전략 완전 가이드 — 포메이션·역할 분담에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "복식 전략",
    date: "2026-05-15",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-cooldown-routine-guide",
    slug: "tennis-cooldown-routine-guide",
    tags: ["쿨다운", "정적 스트레칭", "근육 이완", "회복"],
    title: "테니스 쿨다운 루틴 — 근육 이완·정적 스트레칭",
    excerpt:
      "테니스 쿨다운 루틴 — 근육 이완·정적 스트레칭에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "훈련 가이드",
    date: "2026-05-14",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-warmup-routine-guide",
    slug: "tennis-warmup-routine-guide",
    tags: ["준비운동", "워밍업", "동적 스트레칭", "활성화"],
    title: "테니스 준비운동 완전 루틴 — 동적 스트레칭·활성화",
    excerpt:
      "테니스 준비운동 완전 루틴 — 동적 스트레칭·활성화에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "훈련 가이드",
    date: "2026-05-14",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-wrist-injury-prevention",
    slug: "tennis-wrist-injury-prevention",
    tags: ["손목 부상", "부상 예방", "손목 보호", "테니스 건강"],
    title: "테니스 손목 부상 예방 — 스윙·장비·보호대",
    excerpt:
      "테니스 손목 부상 예방 — 스윙·장비·보호대에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "부상 예방",
    date: "2026-05-13",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-ankle-injury-prevention",
    slug: "tennis-ankle-injury-prevention",
    tags: ["발목 부상", "테이핑", "부상 예방", "테니스 건강"],
    title: "테니스 발목 부상 예방 — 테이핑·강화 운동·신발",
    excerpt:
      "테니스 발목 부상 예방 — 테이핑·강화 운동·신발에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "부상 예방",
    date: "2026-05-13",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  ...scheduledBlogPosts,
  {
    id: "tennis-elbow-treatment-guide",
    slug: "tennis-elbow-treatment-guide",
    tags: ["테니스 엘보", "팔꿈치 통증", "재활", "부상 치료"],
    title: "테니스 엘보 치료와 예방 — 통증 원인과 재활",
    excerpt:
      "테니스 엘보 치료와 예방 — 통증 원인과 재활에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "부상 예방",
    date: "2026-05-12",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-string-pattern-16x19-vs-18x20",
    slug: "tennis-string-pattern-16x19-vs-18x20",
    tags: ["스트링 패턴", "16x19", "18x20", "라켓 선택", "장비"],
    title: "스트링 패턴 16x19 vs 18x20 — 차이점과 선택법",
    excerpt:
      "스트링 패턴 16x19 vs 18x20 — 차이점과 선택법에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "장비 가이드",
    date: "2026-05-12",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-restringing-timing-guide",
    slug: "tennis-restringing-timing-guide",
    tags: ["리스트링", "스트링 교체", "라켓 관리", "장비"],
    title: "라켓 리스트링 시기와 방법 — 언제 교체해야 하나",
    excerpt:
      "라켓 리스트링 시기와 방법 — 언제 교체해야 하나에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "장비 가이드",
    date: "2026-05-11",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-overgrip-replacement-guide",
    slug: "tennis-overgrip-replacement-guide",
    tags: ["오버그립", "그립", "교체", "테니스 장비"],
    title: "오버그립 교체 주기와 선택법 — 흡수력·두께·소재",
    excerpt:
      "오버그립 교체 주기와 선택법 — 흡수력·두께·소재에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "장비 가이드",
    date: "2026-05-11",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-shoe-selection-guide",
    slug: "tennis-shoe-selection-guide",
    tags: ["테니스화", "신발 선택", "코트별 신발", "장비"],
    title: "테니스화 선택 완전 가이드 — 코트별·발 유형별",
    excerpt:
      "테니스화 선택 완전 가이드 — 코트별·발 유형별에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "장비 가이드",
    date: "2026-05-10",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-backhand-error-correction",
    slug: "tennis-backhand-error-correction",
    tags: ["백핸드 교정", "에러", "테니스 교정", "드릴"],
    title: "백핸드 에러 줄이기 — 교정 포인트와 드릴",
    excerpt:
      "백핸드 에러 줄이기 — 교정 포인트와 드릴에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "기술 가이드",
    date: "2026-05-10",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-forehand-error-correction",
    slug: "tennis-forehand-error-correction",
    tags: ["포핸드 교정", "에러 줄이기", "테니스 실수", "스윙 교정"],
    title: "포핸드 에러 줄이기 — 흔한 실수와 교정법",
    excerpt:
      "포핸드 에러 줄이기 — 흔한 실수와 교정법에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "기술 가이드",
    date: "2026-05-09",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-serve-practice-routine",
    slug: "tennis-serve-practice-routine",
    tags: ["서브 연습", "루틴", "훈련", "서브 구조"],
    title: "서브 연습 루틴 — 50개 서브로 완성하는 구조화 훈련",
    excerpt:
      "서브 연습 루틴 — 50개 서브로 완성하는 구조화 훈련에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "훈련 가이드",
    date: "2026-05-09",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-ball-machine-drills",
    slug: "tennis-ball-machine-drills",
    tags: ["볼머신", "훈련", "드릴", "반복 연습"],
    title: "볼머신 활용 훈련법 — 반복·패턴·실전 드릴",
    excerpt:
      "볼머신 활용 훈련법 — 반복·패턴·실전 드릴에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "훈련 가이드",
    date: "2026-05-08",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-wall-practice-drills",
    slug: "tennis-wall-practice-drills",
    tags: ["벽치기", "혼자 연습", "테니스 훈련", "드릴"],
    title: "벽치기 테니스 훈련 — 혼자 하는 효과적인 연습법",
    excerpt:
      "벽치기 테니스 훈련 — 혼자 하는 효과적인 연습법에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "훈련 가이드",
    date: "2026-05-08",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-practice-planning",
    slug: "tennis-practice-planning",
    tags: ["연습 계획", "훈련 플랜", "테니스 연습", "체계적 훈련"],
    title: "효과적인 테니스 연습 계획 수립 — 주간·월간 플랜",
    excerpt:
      "효과적인 테니스 연습 계획 수립 — 주간·월간 플랜에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "훈련 가이드",
    date: "2026-05-07",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-video-analysis-guide",
    slug: "tennis-video-analysis-guide",
    tags: ["영상 분석", "경기 분석", "패턴", "자기 분석"],
    title: "내 경기 영상 분석법 — 포인트 패턴·약점 파악",
    excerpt:
      "내 경기 영상 분석법 — 포인트 패턴·약점 파악에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "전략 가이드",
    date: "2026-05-07",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-post-match-recovery",
    slug: "tennis-post-match-recovery",
    tags: ["회복", "쿨다운", "아이싱", "테니스 회복"],
    title: "경기 후 회복 루틴 — 쿨다운·아이싱·수면",
    excerpt:
      "경기 후 회복 루틴 — 쿨다운·아이싱·수면에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "건강 가이드",
    date: "2026-05-06",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-pre-match-routine",
    slug: "tennis-pre-match-routine",
    tags: ["경기 전 루틴", "워밍업", "멘탈 준비", "테니스 루틴"],
    title: "경기 전 루틴 완전 가이드 — 워밍업·멘탈 준비",
    excerpt:
      "경기 전 루틴 완전 가이드 — 워밍업·멘탈 준비에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "멘탈 트레이닝",
    date: "2026-05-06",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-hydration-guide",
    slug: "tennis-hydration-guide",
    tags: ["수분 보충", "테니스 건강", "전해질", "경기 컨디션"],
    title: "테니스 수분 보충 완전 가이드 — 경기 전·중·후",
    excerpt:
      "테니스 수분 보충 완전 가이드 — 경기 전·중·후에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "건강 가이드",
    date: "2026-05-05",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-nutrition-diet-guide",
    slug: "tennis-nutrition-diet-guide",
    tags: ["테니스 식단", "영양", "탄수화물", "단백질", "경기 전 식사"],
    title: "테니스 선수를 위한 영양 식단 가이드",
    excerpt:
      "테니스 선수를 위한 영양 식단 가이드에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "건강 가이드",
    date: "2026-05-05",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-shoulder-strengthening",
    slug: "tennis-shoulder-strengthening",
    tags: ["어깨 운동", "로테이터 커프", "부상 예방", "테니스 어깨"],
    title: "테니스 어깨 강화 운동 — 로테이터 커프·부상 예방",
    excerpt:
      "테니스 어깨 강화 운동 — 로테이터 커프·부상 예방에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "부상 예방",
    date: "2026-05-04",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-core-exercise-guide",
    slug: "tennis-core-exercise-guide",
    tags: ["코어 운동", "테니스 체력", "근력", "회전력"],
    title: "테니스를 위한 코어 운동 — 회전력·안정성·파워",
    excerpt:
      "테니스를 위한 코어 운동 — 회전력·안정성·파워에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "훈련 가이드",
    date: "2026-05-04",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-doubles-receive-formation",
    slug: "tennis-doubles-receive-formation",
    tags: ["복식 리시브", "포메이션", "복식 전술", "리시브"],
    title: "복식 리시브 포메이션 — I포메이션·호주 포메이션",
    excerpt:
      "복식 리시브 포메이션 — I포메이션·호주 포메이션에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "복식 전략",
    date: "2026-05-03",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-doubles-poach-strategy",
    slug: "tennis-doubles-poach-strategy",
    tags: ["포치", "복식", "네트 플레이", "복식 전술"],
    title: "복식 포치 전략 완전 가이드 — 타이밍·시그널·포지션",
    excerpt:
      "복식 포치 전략 완전 가이드 — 타이밍·시그널·포지션에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "복식 전략",
    date: "2026-05-03",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-ace-serve-placement",
    slug: "tennis-ace-serve-placement",
    tags: ["에이스", "서브 코스", "테니스 서브", "서브 전략"],
    title: "에이스 서브 코스 공략 — T존·와이드·보디 서브",
    excerpt:
      "에이스 서브 코스 공략 — T존·와이드·보디 서브에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "기술 가이드",
    date: "2026-05-02",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-serve-toss-technique",
    slug: "tennis-serve-toss-technique",
    tags: ["서브 토스", "서브", "테니스 기술", "서브 연습"],
    title: "서브 토스 완벽하게 — 높이·위치·일관성 잡기",
    excerpt:
      "서브 토스 완벽하게 — 높이·위치·일관성 잡기에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "기술 가이드",
    date: "2026-05-02",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-footwork-training",
    slug: "tennis-footwork-training",
    tags: ["풋워크", "훈련", "사이드스텝", "테니스 체력"],
    title: "테니스 풋워크 훈련 — 사이드스텝·크로스스텝·리커버리",
    excerpt:
      "테니스 풋워크 훈련 — 사이드스텝·크로스스텝·리커버리에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "훈련 가이드",
    date: "2026-05-01",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-split-step-guide",
    slug: "tennis-split-step-guide",
    tags: ["스플릿스텝", "풋워크", "테니스 기술", "반응속도"],
    title: "스플릿 스텝 완전 정복 — 타이밍·리듬·발 위치",
    excerpt:
      "스플릿 스텝 완전 정복 — 타이밍·리듬·발 위치에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "기술 가이드",
    date: "2026-05-01",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-ranking-improvement-plan",
    slug: "tennis-ranking-improvement-plan",
    tags: ["테니스 랭킹", "토너먼트", "포인트", "실력 향상", "대회 전략"],
    title: "테니스 랭킹 올리기 — 토너먼트 선택과 포인트 전략",
    excerpt:
      "테니스 랭킹 올리기 — 토너먼트 선택과 포인트 전략에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "전략 가이드",
    date: "2026-04-25",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-match-nerves-control",
    slug: "tennis-match-nerves-control",
    tags: ["멘탈", "경기 긴장", "루틴", "호흡법", "테니스 심리"],
    title: "테니스 경기 긴장감 컨트롤 — 루틴·호흡·집중력",
    excerpt:
      "테니스 경기 긴장감 컨트롤 — 루틴·호흡·집중력에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "멘탈 트레이닝",
    date: "2026-04-25",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-one-handed-backhand-guide",
    slug: "tennis-one-handed-backhand-guide",
    tags: ["한손백핸드", "백핸드", "원핸드", "테니스 기술", "클래식 백핸드"],
    title: "한손 백핸드 완전 마스터 — 그립·스윙·장단점",
    excerpt:
      "한손 백핸드 완전 마스터 — 그립·스윙·장단점에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "기술 가이드",
    date: "2026-04-24",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-hard-court-tactics",
    slug: "tennis-hard-court-tactics",
    tags: ["하드코트", "테니스 전술", "코트별 전략", "바운드", "포지셔닝"],
    title: "하드 코트 전술 완전 가이드 — 바운드·포지셔닝·템포",
    excerpt:
      "하드 코트 전술 완전 가이드 — 바운드·포지셔닝·템포에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "전술 가이드",
    date: "2026-04-24",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-korean-ntrp-mapping-guide",
    slug: "tennis-korean-ntrp-mapping-guide",
    tags: ["NTRP", "한국 동호회", "레벨"],
    title: "한국 동호회 레벨 ↔ NTRP 숫자 매핑 완전 가이드",
    excerpt:
      "한국 '초중·초고·중초' 구조를 NTRP 1.5~4.5로 정확히 환산하는 방법.",
    badge: "신규",
    category: "실력 진단",
    date: "2026-04-24",
    readTime: "7분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-korea-summer-humidity",
    slug: "tennis-korea-summer-humidity",
    tags: ["여름 테니스", "습도", "컨디셔닝"],
    title: "한국 여름 습도 테니스 가이드 — 70~90% 환경 대응",
    excerpt: "한국 6~8월 고습 환경에서 경기력 유지하는 체온·수분 관리.",
    badge: "신규",
    category: "한국 특화",
    date: "2026-04-24",
    readTime: "8분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-korea-winter-indoor-routine",
    slug: "tennis-korea-winter-indoor-routine",
    tags: ["겨울 테니스", "실내 코트", "훈련"],
    title: "한국 겨울 테니스 — 실내 코트 12주 훈련 플랜",
    excerpt: "영하 기온 시즌 실내 코트 특성 이해와 효과적 훈련 루틴.",
    badge: "신규",
    category: "한국 특화",
    date: "2026-04-24",
    readTime: "7분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-korea-spring-fine-dust",
    slug: "tennis-korea-spring-fine-dust",
    tags: ["봄 테니스", "미세먼지", "황사"],
    title: "한국 봄 미세먼지·황사와 실외 테니스 판단 기준",
    excerpt: "PM2.5 수치별 실외 경기 가이드와 호흡기 관리.",
    badge: "신규",
    category: "한국 특화",
    date: "2026-04-24",
    readTime: "6분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-office-worker-evening-routine",
    slug: "tennis-office-worker-evening-routine",
    tags: ["직장인 테니스", "평일 훈련", "1시간"],
    title: "직장인 평일 1시간 테니스 훈련 루틴",
    excerpt: "퇴근 후 1시간으로 NTRP 0.3~0.5 상승시키는 구조화된 훈련.",
    badge: "신규",
    category: "훈련",
    date: "2026-04-24",
    readTime: "7분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-racket-100k-beginner",
    slug: "tennis-racket-100k-beginner",
    tags: ["테니스 라켓", "입문자", "라켓 사양"],
    title: "10만원대 입문 라켓, 모델명보다 먼저 볼 사양 비교법",
    excerpt: "특정 모델이나 가격을 추천하지 않고, ITF 규격과 USTA·Tennis Australia 자료로 길이·헤드·무게·그립을 비교하는 순서와 후보 기록표를 정리했습니다.",
    badge: "신규",
    category: "장비",
    date: "2026-04-24",
    readTime: "6분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-ntrp-2-to-3",
    slug: "tennis-ntrp-2-to-3",
    tags: ["NTRP", "레벨업", "훈련 플랜"],
    title: "NTRP 2.0 → 3.0 레벨업 8주 훈련 플랜",
    excerpt: "입문자에서 중급자 진입 구간 — 실수 줄이기가 핵심.",
    badge: "신규",
    category: "실력 진단",
    date: "2026-04-24",
    readTime: "7분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-ntrp-3-to-3-5",
    slug: "tennis-ntrp-3-to-3-5",
    tags: ["NTRP", "전술", "중급자"],
    title: "NTRP 3.0 → 3.5 12주 전술 플랜",
    excerpt: "중급자 정체 구간 돌파 — 샷을 '고르는' 능력 기르기.",
    badge: "신규",
    category: "실력 진단",
    date: "2026-04-24",
    readTime: "8분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-doubles-partner-finding",
    slug: "tennis-doubles-partner-finding",
    tags: ["복식", "파트너", "동호회"],
    title: "복식 파트너 찾기 실전 가이드",
    excerpt: "실력보다 성향 궁합이 70% — 파트너십 오래 유지하는 법.",
    badge: "신규",
    category: "복식",
    date: "2026-04-24",
    readTime: "6분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-tennis-elbow-early-signs",
    slug: "tennis-tennis-elbow-early-signs",
    tags: ["테니스 엘보", "초기 신호", "통증 기록", "진료 기준"],
    title: "테니스 엘보 조기 발견 체크리스트 — 14일 기록표와 진료 기준",
    excerpt: "테니스 엘보는 서서히 시작됩니다. NHS·Mayo Clinic이 드는 증상으로 만든 14일 기록표와, 기다리지 말고 진료를 받아야 할 신호를 정리했습니다.",
    badge: "신규",
    category: "부상 관리",
    date: "2026-04-24",
    readTime: "8분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    updatedAt: "2026-12-25T09:00:00+09:00",
  },
  {
    id: "tennis-second-serve-strategy",
    slug: "tennis-second-serve-strategy",
    tags: ["세컨드서브", "서브", "킥서브", "안정성", "더블폴트 방지"],
    title: "세컨드 서브 전략 — 안정성과 파워의 균형 찾기",
    excerpt:
      "세컨드 서브 전략 — 안정성과 파워의 균형 찾기에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "기술 가이드",
    date: "2026-04-23",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-forehand-inside-out",
    slug: "tennis-forehand-inside-out",
    tags: ["인사이드아웃", "포핸드", "테니스 기술", "크로스코트", "다운더라인"],
    title: "인사이드아웃 포핸드 완전 정복 — 코스·파워·전술",
    excerpt:
      "인사이드아웃 포핸드 완전 정복 — 코스·파워·전술에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "기술 가이드",
    date: "2026-04-23",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-clay-court-tactics",
    slug: "tennis-clay-court-tactics",
    tags: ["테니스"],
    title:
      "클레이 코트 전술 완전 가이드 — 스핀·슬라이딩·포지셔닝 | TennisFriends",
    excerpt:
      "클레이 코트 전술 완전 가이드 — 스핀·슬라이딩·포지셔닝에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술과 전술을 상세히 설명합니다.",
    badge: "가이드",
    category: "기술 가이드",
    date: "2026-04-23",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-kick-serve-technique",
    slug: "tennis-kick-serve-technique",
    tags: ["테니스"],
    title: "킥 서브 완전 마스터 가이드 — 스핀·바운드·구사법 | TennisFriends",
    excerpt:
      "킥 서브 완전 마스터 가이드 — 스핀·바운드·구사법에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술과 전술을 상세히 설명합니다.",
    badge: "가이드",
    category: "기술 가이드",
    date: "2026-04-23",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-mental-pressure-points",
    slug: "tennis-mental-pressure-points",
    tags: ["테니스"],
    title:
      "중요한 포인트에서 멘탈 강화법 — 30-40·타이브레이크·챔피언십 포인트 | TennisFriends",
    excerpt:
      "중요한 포인트에서 멘탈 강화법 — 30-40·타이브레이크·챔피언십 포인트에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술과 전술을 상세히 설명합니다.",
    badge: "가이드",
    category: "기술 가이드",
    date: "2026-04-23",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-net-approach-shots",
    slug: "tennis-net-approach-shots",
    tags: ["테니스"],
    title: "어프로치샷 마스터 — 네트로 나가는 타이밍과 코스 | TennisFriends",
    excerpt:
      "어프로치샷 마스터 — 네트로 나가는 타이밍과 코스에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술과 전술을 상세히 설명합니다.",
    badge: "가이드",
    category: "기술 가이드",
    date: "2026-04-23",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-return-of-serve-guide",
    slug: "tennis-return-of-serve-guide",
    tags: ["테니스"],
    title: "서브 리턴 완전 가이드 — 위치·타이밍·전술 | TennisFriends",
    excerpt:
      "서브 리턴 완전 가이드 — 위치·타이밍·전술에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술과 전술을 상세히 설명합니다.",
    badge: "가이드",
    category: "기술 가이드",
    date: "2026-04-23",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-drop-shot-timing",
    slug: "tennis-drop-shot-timing",
    tags: ["드롭샷", "테니스 기술", "터치", "네트 앞 샷", "전술"],
    title: "드롭샷 완벽 타이밍 — 언제 어떻게 구사하는가",
    excerpt:
      "드롭샷 완벽 타이밍 — 언제 어떻게 구사하는가에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "기술 가이드",
    date: "2026-04-22",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-lob-shot-guide",
    slug: "tennis-lob-shot-guide",
    tags: ["로브", "테니스 기술", "수비 로브", "탑스핀 로브", "네트 공략"],
    title: "로브샷 마스터 가이드 — 수비 로브·공격 로브·타이밍",
    excerpt:
      "로브샷 마스터 가이드 — 수비 로브·공격 로브·타이밍에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "기술 가이드",
    date: "2026-04-22",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-beginner-first-month",
    slug: "tennis-beginner-first-month",
    tags: ["테니스 입문", "초보자", "테니스 기초", "처음 배우기", "NTRP 1.0"],
    title: "테니스 입문 첫 한 달 — 초보자가 꼭 배워야 할 기초",
    excerpt:
      "테니스 입문 첫 한 달 — 초보자가 꼭 배워야 할 기초에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "초보자 가이드",
    date: "2026-04-21",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-grass-court-strategy",
    slug: "tennis-grass-court-strategy",
    tags: ["잔디코트", "테니스 전술", "코트별 전략", "윔블던", "낮은 바운드"],
    title: "잔디 코트 전략 완전 가이드 — 낮은 바운드·서브·네트 전술",
    excerpt:
      "잔디 코트 전략 완전 가이드 — 낮은 바운드·서브·네트 전술에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "전술 가이드",
    date: "2026-04-21",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-injury-prevention-stretching",
    slug: "tennis-injury-prevention-stretching",
    tags: ["워밍업", "스트레칭", "경기 전 루틴", "부상 관리"],
    title: "테니스 전 워밍업과 스트레칭: 순서, 유지 시간, 그리고 한계",
    excerpt: "테니스 전에는 3~5분 몸을 데운 뒤 반동 없이 스트레칭하는 순서를 AAOS·Mayo Clinic 자료로 정리했습니다. 스트레칭이 어깨·팔꿈치·무릎 부상을 막아 준다고 약속하지 않으며, 아프면 멈추는 기준을 함께 담았습니다.",
    badge: "최신 글",
    category: "부상 예방",
    date: "2026-04-20",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    updatedAt: "2026-12-25T09:00:00+09:00",
  },
  {
    id: "tennis-fitness-training-guide",
    slug: "tennis-fitness-training-guide",
    tags: ["테니스 체력", "훈련", "스피드 훈련", "근력", "지구력"],
    title: "테니스 체력 훈련 완전 가이드 — 스피드·근력·지구력",
    excerpt:
      "테니스 체력 훈련 완전 가이드 — 스피드·근력·지구력에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "훈련 가이드",
    date: "2026-04-20",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-serve-and-volley-tactics",
    slug: "tennis-serve-and-volley-tactics",
    tags: ["서브앤발리", "네트 어프로치", "테니스 전술", "잔디코트"],
    title: "서브앤발리 전술 가이드 — 잔디·실내 코트 공략법",
    excerpt:
      "서브앤발리 전술 가이드 — 잔디·실내 코트 공략법에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "전술 가이드",
    date: "2026-04-19",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-grip-types-guide",
    slug: "tennis-grip-types-guide",
    tags: ["그립", "이스턴 그립", "웨스턴 그립", "컨티넨탈", "테니스 기본"],
    title: "테니스 그립 종류 완전 정리 — 이스턴·웨스턴·컨티넨탈",
    excerpt:
      "테니스 그립 종류 완전 정리 — 이스턴·웨스턴·컨티넨탈에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "기술 가이드",
    date: "2026-04-19",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "taylor-fritz",
    slug: "taylor-fritz",
    tags: ["선수 프로필", "ATP"],
    title: "테일러 프리츠 — 서브와 포핸드로 짜는 공격, 공식 기록과 동호인 연습 포인트",
    excerpt:
      "2022 인디언웰스 우승과 2024 US오픈 준우승 등 테일러 프리츠의 기록을 공식 자료로 확인하고, 서브와 포핸드로 포인트를 여는 흐름을 동호인 연습표로 정리했습니다.",
    badge: "최신 글",
    category: "선수 프로필",
    date: "2026-04-19",
    readTime: "8분",
    badgeColor:
      "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300",
    categoryColor:
      "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
  },
  {
    id: "frances-tiafoe",
    slug: "frances-tiafoe",
    tags: ["선수 프로필"],
    title: "프란시스 티아포 — 2026년 할레 우승과 US오픈 4강 3회, 공식 기록과 동호인 연습 포인트",
    excerpt:
      "2026년 할레 우승, US오픈 4강 세 번, 첫 ATP 파이널스 출전까지 프란시스 티아포의 기록을 ATP·롤랑가로스 공식 자료로 확인하고, 서브 게임 지키기와 타이브레이크 운영을 동호인 연습표로 정리했습니다.",
    badge: "최신 글",
    category: "선수 프로필",
    date: "2026-04-19",
    readTime: "8분",
    badgeColor:
      "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300",
    categoryColor:
      "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
  },
  {
    id: "tennis-string-tension-selection",
    slug: "tennis-string-tension-selection",
    tags: ["스트링", "테니스 줄", "폴리에스터", "텐션", "장비 선택"],
    title: "스트링 선택 완전 가이드 — 폴리·나일론·텐션별 특성",
    excerpt:
      "스트링 선택 완전 가이드 — 폴리·나일론·텐션별 특성에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "장비 가이드",
    date: "2026-04-18",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-tiebreak-strategy",
    slug: "tennis-tiebreak-strategy",
    tags: ["타이브레이크", "테니스 전술", "멘탈", "서브 전략"],
    title: "타이브레이크 전략 완전 가이드 — 멘탈·서브 순서·포인트 관리",
    excerpt:
      "타이브레이크 전략 완전 가이드 — 멘탈·서브 순서·포인트 관리에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "전술 가이드",
    date: "2026-04-18",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-doubles-communication",
    slug: "tennis-doubles-communication",
    tags: ["복식", "파트너 소통", "복식 전술", "복식 포메이션"],
    title: "복식 파트너 소통법 — 시그널·포메이션·전술 결정",
    excerpt:
      "복식 파트너 소통법 — 시그널·포메이션·전술 결정에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "복식 전략",
    date: "2026-04-17",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "tennis-topspin-forehand-guide",
    slug: "tennis-topspin-forehand-guide",
    tags: ["탑스핀", "포핸드", "회전", "테니스 기술", "포핸드 연습"],
    title: "탑스핀 포핸드 완전 분석 — 회전·파워·코스 컨트롤",
    excerpt:
      "탑스핀 포핸드 완전 분석 — 회전·파워·코스 컨트롤에 대한 전문 가이드. 실전에서 바로 적용할 수 있는 테니스 기술을 상세히 설명합니다.",
    badge: "최신 글",
    category: "기술 가이드",
    date: "2026-04-17",
    readTime: "10분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    id: "top-5-tennis-districts-seoul",
    slug: "top-5-tennis-districts-seoul",
    tags: ["서울 테니스", "공공 테니스장", "테니스 강습", "생활권"],
    title: "서울 테니스 생활권 고르기 — 공공 코트 5곳의 위치·교통·강습 안내 기준",
    excerpt: "올림픽공원, 목동, 서울어린이대공원, 한강 광나루·이촌 테니스장을 기준으로 생활권을 나누고 공식 페이지의 주소·교통·주차·강습·단체 이용 안내를 정리했습니다.",
    badge: "인기 글",
    category: "테니스 생활권",
    date: "2026-05-03",
    readTime: "8분",
    badgeColor:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
    categoryColor:
      "bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-300",
    updatedAt: "2026-12-26T07:53:32+09:00",
  },
  {
    id: "tennis-tiebreak-strategy-guide",
    slug: "tennis-tiebreak-strategy-guide",
    title: "타이브레이크 운영 가이드",
    excerpt:
      "타이브레이크에서 실수를 줄이고 득점 확률을 높이는 전술, 루틴, 리스크 관리 원칙을 정리했습니다.",
    badge: "신규",
    category: "테니스 전술",
    date: "2026-03-07",
    readTime: "6분",
    badgeColor:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
    categoryColor:
      "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-300",
  },
  {
    id: "tennis-second-serve-confidence-guide",
    slug: "tennis-second-serve-confidence-guide",
    title: "세컨드 서브 자신감 가이드",
    excerpt:
      "더블폴트를 줄이면서도 공격성을 잃지 않는 세컨드 서브 설계법을 다룹니다.",
    badge: "신규",
    category: "테니스 전술",
    date: "2026-03-07",
    readTime: "6분",
    badgeColor:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
    categoryColor:
      "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-300",
  },
  {
    id: "tennis-clay-court-sliding-guide",
    slug: "tennis-clay-court-sliding-guide",
    title: "클레이 코트 슬라이딩 입문",
    excerpt:
      "클레이 코트에서 미끄러지듯 움직이는 기본 원리와 안전하게 익히는 훈련법을 소개합니다.",
    badge: "신규",
    category: "테니스 기술",
    date: "2026-03-07",
    readTime: "6분",
    badgeColor:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
    categoryColor:
      "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-300",
  },
  {
    id: "tennis-hard-court-recovery-guide",
    slug: "tennis-hard-court-recovery-guide",
    title: "하드코트 경기 뒤 몸 점검표: 그날 밤부터 일주일까지",
    excerpt: "하드코트에서 친 뒤 그날 밤, 다음 날, 5일 이후에 확인할 것을 NHS·Cleveland Clinic·AAOS 자료로 정리했습니다. 회복을 앞당긴다고 약속하지 않으며, 다쳤을 때의 NHS 진료 기준을 함께 담았습니다.",
    badge: "신규",
    category: "테니스 회복",
    date: "2026-03-07",
    readTime: "6분",
    badgeColor:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
    categoryColor:
      "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-300",
    tags: ["하드코트", "경기 후 점검", "근육통", "테니스 회복"],
    updatedAt: "2026-12-25T09:00:00+09:00",
  },
  {
    id: "tennis-grass-court-movement-guide",
    slug: "tennis-grass-court-movement-guide",
    title: "잔디 코트 움직임 가이드",
    excerpt:
      "잔디 코트 특유의 낮은 바운드와 미끄러운 움직임에 적응하는 방법을 설명합니다.",
    badge: "신규",
    category: "테니스 기술",
    date: "2026-03-07",
    readTime: "6분",
    badgeColor:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
    categoryColor:
      "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-300",
  },
  {
    id: "tennis-doubles-serve-formation-guide",
    slug: "tennis-doubles-serve-formation-guide",
    title: "복식 서브 포메이션 가이드",
    excerpt:
      "복식에서 자주 쓰이는 서브 포메이션과 상황별 선택 기준을 실전 중심으로 다룹니다.",
    badge: "신규",
    category: "테니스 복식",
    date: "2026-03-07",
    readTime: "6분",
    badgeColor:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
    categoryColor:
      "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-300",
  },
  {
    id: "tennis-return-positioning-by-surface",
    slug: "tennis-return-positioning-by-surface",
    title: "코트별 리턴 포지션 가이드",
    excerpt:
      "하드, 클레이, 잔디 코트에서 리턴 위치를 어떻게 다르게 잡아야 하는지 정리했습니다.",
    badge: "신규",
    category: "테니스 전술",
    date: "2026-03-07",
    readTime: "6분",
    badgeColor:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
    categoryColor:
      "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-300",
  },
  {
    id: "tennis-matchday-warmup-routine",
    slug: "tennis-matchday-warmup-routine",
    title: "경기 당일 워밍업 루틴",
    excerpt:
      "경기 전 몸과 집중력을 함께 끌어올리는 워밍업 구성법을 소개합니다.",
    badge: "신규",
    category: "테니스 훈련",
    date: "2026-03-07",
    readTime: "6분",
    badgeColor:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
    categoryColor:
      "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-300",
  },
  {
    id: "tennis-cooldown-stretching-routine",
    slug: "tennis-cooldown-stretching-routine",
    title: "경기 후 쿨다운 스트레칭 루틴: 부위별 카드와 멈추는 기준",
    excerpt: "테니스 경기 뒤 걷기로 정리한 다음 종아리·허벅지·엉덩이·어깨를 반동 없이 늘리는 부위별 카드를 미국심장협회·Mayo Clinic 자료로 정리하고, NHS 기준으로 진료가 필요한 신호를 덧붙였습니다. 근육통이나 부상을 막는다고 약속하지 않습니다.",
    badge: "신규",
    category: "테니스 회복",
    date: "2026-03-07",
    readTime: "6분",
    badgeColor:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
    categoryColor:
      "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-300",
    tags: ["쿨다운", "경기 후 스트레칭", "정리운동", "테니스 회복"],
    updatedAt: "2026-12-25T08:00:00+09:00",
  },
  {
    id: "tennis-sleep-recovery-guide",
    slug: "tennis-sleep-recovery-guide",
    title: "테니스 친 날 잠자리 준비: CDC·NHS 수면 습관으로 정리한 저녁 경기 후 루틴",
    excerpt: "저녁이나 밤에 테니스를 친 날 잠자리까지 무엇을 하고 무엇을 피할지 CDC·NHS 수면 안내로 정리했습니다. 수면이 경기력이나 회복을 얼마나 높이는지는 약속하지 않으며, 진료가 필요한 기준을 함께 담았습니다.",
    badge: "신규",
    category: "테니스 회복",
    date: "2026-03-07",
    readTime: "6분",
    badgeColor:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
    categoryColor:
      "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-300",
    tags: ["수면", "야간 경기", "수면 습관", "테니스 회복"],
    updatedAt: "2026-12-25T08:00:00+09:00",
  },
  {
    id: "tennis-hydration-electrolyte-guide",
    slug: "tennis-hydration-electrolyte-guide",
    title: "테니스 수분·전해질 관리 — 물이 기본, 전해질은 언제, 내 땀 양 기록표",
    excerpt: "물과 전해질 음료를 언제 생각할지 NHS·질병관리청·CDC NIOSH·USTA 안내로 확인하고, 내 땀 양 기록표와 진료 기준을 정리했습니다(2026년 12월 25일 확인).",
    badge: "신규",
    category: "테니스 영양",
    date: "2026-03-07",
    readTime: "6분",
    badgeColor:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
    categoryColor:
      "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-300",
    updatedAt: "2026-12-25T23:30:00+09:00",
  },
  {
    id: "tennis-hot-weather-match-guide",
    slug: "tennis-hot-weather-match-guide",
    title: "폭염 경기 대처 가이드",
    excerpt:
      "더운 날씨에서 체력 손실을 줄이고 경기 운영을 안정시키는 방법을 다룹니다.",
    badge: "신규",
    category: "테니스 컨디셔닝",
    date: "2026-03-07",
    readTime: "6분",
    badgeColor:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
    categoryColor:
      "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-300",
  },
  {
    id: "tennis-cold-weather-match-guide",
    slug: "tennis-cold-weather-match-guide",
    title: "추운 날 경기 운영 가이드",
    excerpt:
      "기온이 낮은 환경에서 몸을 보호하고 감각을 유지하는 실전 팁을 소개합니다.",
    badge: "신규",
    category: "테니스 컨디셔닝",
    date: "2026-03-07",
    readTime: "6분",
    badgeColor:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
    categoryColor:
      "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-300",
  },
  {
    id: "tennis-practice-journal-guide",
    slug: "tennis-practice-journal-guide",
    title: "테니스 연습일지 작성 가이드",
    excerpt:
      "훈련 내용을 기록하고 개선 포인트를 찾는 연습일지 작성법을 정리했습니다.",
    badge: "신규",
    category: "테니스 훈련",
    date: "2026-03-07",
    readTime: "6분",
    badgeColor:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
    categoryColor:
      "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-300",
  },
  {
    id: "tennis-unforced-error-reduction-guide",
    slug: "tennis-unforced-error-reduction-guide",
    title: "범실 줄이기 훈련 가이드",
    excerpt:
      "불필요한 실수를 줄이기 위해 점검해야 할 전술, 루틴, 타점 원칙을 설명합니다.",
    badge: "신규",
    category: "테니스 기술",
    date: "2026-03-07",
    readTime: "6분",
    badgeColor:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
    categoryColor:
      "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-300",
  },
  {
    id: "tennis-approach-shot-guide",
    slug: "tennis-approach-shot-guide",
    title: "어프로치샷 가이드",
    excerpt:
      "상대를 밀어낸 뒤 네트 플레이로 연결하는 어프로치샷 운영법을 다룹니다.",
    badge: "신규",
    category: "테니스 기술",
    date: "2026-03-07",
    readTime: "6분",
    badgeColor:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
    categoryColor:
      "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-300",
  },
  {
    id: "tennis-split-step-timing-guide",
    slug: "tennis-split-step-timing-guide",
    title: "스플릿스텝 타이밍 가이드",
    excerpt:
      "풋워크의 출발점인 스플릿스텝 타이밍을 상황별로 이해할 수 있도록 정리했습니다.",
    badge: "신규",
    category: "테니스 풋워크",
    date: "2026-03-07",
    readTime: "6분",
    badgeColor:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
    categoryColor:
      "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-300",
  },
  {
    id: "tennis-serve-plus-one-patterns",
    slug: "tennis-serve-plus-one-patterns",
    title: "서브 플러스 원 패턴 가이드",
    excerpt:
      "서브 이후 다음 한 샷까지 설계하는 패턴 플레이의 기본 구조를 설명합니다.",
    badge: "신규",
    category: "테니스 전술",
    date: "2026-03-07",
    readTime: "6분",
    badgeColor:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
    categoryColor:
      "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-300",
  },
  {
    id: "tennis-mental-reset-between-points",
    slug: "tennis-mental-reset-between-points",
    title: "포인트 사이 멘탈 리셋 가이드",
    excerpt:
      "흐름이 흔들릴 때 짧은 루틴으로 감정과 집중을 회복하는 방법을 소개합니다.",
    badge: "신규",
    category: "테니스 멘탈",
    date: "2026-03-07",
    readTime: "6분",
    badgeColor:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
    categoryColor:
      "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-300",
  },
  {
    id: "tennis-junior-training-roadmap",
    slug: "tennis-junior-training-roadmap",
    title: "주니어 테니스 성장 로드맵: 공 단계별로 보는 순서와 멈춤 신호",
    excerpt: "ITF 규칙 부록 VIII의 빨간·주황·초록 공 단계와 코트·라켓 길이, NHS·AAP 활동 기준, AAOS 과사용 신호, AAP 응급실 신호로 주니어 테니스의 단계별 순서와 멈출 때를 정리했습니다. 단계별 기간이나 결과는 약속하지 않습니다.",
    badge: "신규",
    category: "테니스 훈련",
    date: "2026-03-07",
    readTime: "6분",
    badgeColor:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
    categoryColor:
      "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-300",
    tags: ["주니어 테니스", "공 단계", "ITF 규칙", "과사용 신호"],
  },
  {
    id: "tennis-adult-beginner-first-90-days",
    slug: "tennis-adult-beginner-first-90-days",
    title: "성인 입문자 90일 가이드",
    excerpt:
      "성인 초보가 첫 3개월 동안 안정적으로 실력을 올리는 학습 순서를 제안합니다.",
    badge: "신규",
    category: "테니스 초보자",
    date: "2026-03-07",
    readTime: "6분",
    badgeColor:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
    categoryColor:
      "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-300",
  },
  {
    id: "tennis-partner-practice-drills",
    slug: "tennis-partner-practice-drills",
    title: "파트너 연습 드릴 가이드",
    excerpt:
      "코치 없이도 둘이서 효율적으로 진행할 수 있는 파트너 드릴을 정리했습니다.",
    badge: "신규",
    category: "테니스 훈련",
    date: "2026-03-07",
    readTime: "6분",
    badgeColor:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
    categoryColor:
      "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-300",
  },
  {
    id: "tennis-wall-practice-guide",
    slug: "tennis-wall-practice-guide",
    title: "벽치기 연습: 목표 구역·포핸드/백핸드 전환·기록 방법",
    excerpt:
      "벽치기는 반복 접촉을 연습하는 도구입니다. 허용된 공간에서 목표 구역과 중단·재시작 기준을 정하고, 같은 조건의 기록과 파트너 연습을 구분해 활용하세요.",
    badge: "신규",
    category: "테니스 훈련",
    date: "2026-03-07",
    readTime: "6분",
    badgeColor:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
    categoryColor:
      "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-300",
    tags: ["벽치기", "혼자 연습", "연습 기록", "포핸드 백핸드"],
    updatedAt: "2026-10-20T15:34:30+09:00",
  },
  {
    id: "tennis-doubles-net-player-guide",
    slug: "tennis-doubles-net-player-guide",
    title: "복식 네트 플레이어 가이드",
    excerpt:
      "복식에서 네트 플레이어가 위치, 리액션, 마무리를 어떻게 가져가야 하는지 설명합니다.",
    badge: "신규",
    category: "테니스 복식",
    date: "2026-03-07",
    readTime: "6분",
    badgeColor:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
    categoryColor:
      "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-300",
  },
  {
    id: "tennis-kick-serve-guide",
    slug: "tennis-kick-serve-guide",
    title: "킥서브 입문 가이드",
    excerpt:
      "안정성과 바운드 변화를 동시에 노릴 수 있는 킥서브의 기본 원리를 정리했습니다.",
    badge: "신규",
    category: "테니스 서브",
    date: "2026-03-07",
    readTime: "6분",
    badgeColor:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
    categoryColor:
      "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-300",
  },
  {
    id: "tennis-slice-serve-guide",
    slug: "tennis-slice-serve-guide",
    title: "슬라이스 서브 가이드",
    excerpt:
      "코스와 리턴 각도를 흔드는 슬라이스 서브 활용법을 실전 중심으로 설명합니다.",
    badge: "신규",
    category: "테니스 서브",
    date: "2026-03-07",
    readTime: "6분",
    badgeColor:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
    categoryColor:
      "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-300",
  },
  {
    id: "tennis-forehand-depth-control-guide",
    slug: "tennis-forehand-depth-control-guide",
    title: "포핸드 깊이 조절 가이드",
    excerpt:
      "포핸드를 더 깊고 안정적으로 보내기 위한 스윙 길이, 타점, 목표 설정법을 다룹니다.",
    badge: "신규",
    category: "테니스 포핸드",
    date: "2026-03-07",
    readTime: "6분",
    badgeColor:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
    categoryColor:
      "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-300",
  },
  {
    id: "tennis-backhand-return-guide",
    slug: "tennis-backhand-return-guide",
    title: "백핸드 리턴 가이드",
    excerpt:
      "강한 서브를 백핸드로 안정적으로 받아내는 준비 자세와 리턴 패턴을 소개합니다.",
    badge: "신규",
    category: "테니스 백핸드",
    date: "2026-03-07",
    readTime: "6분",
    badgeColor:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
    categoryColor:
      "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-300",
  },
  {
    id: "tennis-match-video-review-guide",
    slug: "tennis-match-video-review-guide",
    title: "경기 영상 복기 가이드",
    excerpt:
      "경기 영상을 단순 시청이 아닌 개선 도구로 활용하는 리뷰 구조를 정리했습니다.",
    badge: "신규",
    category: "테니스 분석",
    date: "2026-03-07",
    readTime: "6분",
    badgeColor:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
    categoryColor:
      "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-300",
  },
  {
    id: "tennis-tournament-preparation-checklist",
    slug: "tennis-tournament-preparation-checklist",
    title: "대회 준비 체크리스트",
    excerpt:
      "대회 전 준비물을 포함해 일정, 루틴, 컨디션 점검 항목을 한 번에 정리했습니다.",
    badge: "신규",
    category: "테니스 대회",
    date: "2026-03-07",
    readTime: "6분",
    badgeColor:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
    categoryColor:
      "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-300",
  },
  {
    id: "tennis-racket-recommendation-guide-2026",
    slug: "tennis-racket-recommendation-guide-2026",
    tags: ["라켓 추천", "라켓 고르기", "장비"],
    title: "2026년 테니스 라켓 고르는 순서 — 모델 순위 대신 실력별 시작 범위와 시타 기록표",
    excerpt: "인기 모델 순위 대신, USTA·Wilson이 제시한 실력별 헤드 크기와 무게 범위에서 후보를 좁히고 LTA 방식으로 그립을 확인한 뒤, 시타 기록표로 결정하는 순서를 정리했습니다.",
    badge: "인기 글",
    category: "테니스 장비",
    date: "2026-03-01",
    readTime: "10분",
    badgeColor: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    categoryColor: "bg-sky-100 text-sky-800 dark:bg-sky-900 dark:text-sky-300",
    updatedAt: "2026-12-26T12:34:00+09:00",
  },
  {
    id: "tennis-starting-complete-guide",
    slug: "tennis-starting-complete-guide",
    tags: ["입문", "테린이", "가이드"],
    title: "테니스 시작하기 가이드 — 준비물, 라켓 사양, 레슨 고르기, 기본 용어",
    excerpt: "준비물, 라켓 사양 보는 법, 레슨장 확인 질문, ITF 규칙에 나오는 기본 용어와 코트 매너, 첫 게임까지의 단계별 체크를 정리했습니다.",
    badge: "필독",
    category: "테니스 초보자",
    date: "2026-02-20",
    readTime: "15분",
    badgeColor:
      "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300",
    categoryColor:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
  },
  {
    id: "tennis-lesson-cost-guide",
    slug: "tennis-lesson-cost-guide",
    tags: ["레슨비", "테니스 비용", "입문", "등록 전 확인"],
    title: "테니스 레슨 비용 확인법 — 개인·그룹·실내·실외 등록 전 질문표",
    excerpt: "레슨비는 금액보다 비교 단위가 먼저입니다. 1회 실제 레슨 시간, 코트비 포함 여부, 보강·환불 조건을 같은 질문으로 비교하는 방법과 첫 달 예산 기록표를 정리했습니다.",
    badge: "인기 글",
    category: "테니스 초보자",
    date: "2026-02-10",
    readTime: "8분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
  },
  {
    id: "tennis-string-guide",
    slug: "tennis-string-guide",
    tags: ["스트링", "텐션", "장비"],
    title: "테니스 스트링 가이드 — 재질 4가지와 텐션 범위, 제조사 안내로 정리",
    excerpt: "천연 거트, 멀티필라멘트, 폴리에스터, 나일론(인조 거트)의 차이와 재질별 텐션 출발 범위를 Wilson·Babolat 안내와 ITF 규칙으로 확인하고, 내 세팅을 기록하는 표를 붙였습니다.",
    badge: "최신 글",
    category: "테니스 장비",
    date: "2026-02-05",
    readTime: "9분",
    badgeColor:
      "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
    categoryColor: "bg-sky-100 text-sky-800 dark:bg-sky-900 dark:text-sky-300",
    updatedAt: "2026-12-26T12:34:00+09:00",
  },
  {
    id: "tennis-strategy-beat-pusher",
    slug: "tennis-strategy-beat-pusher",
    tags: ["테니스 전술"],
    title: "일명 '푸셔(Pusher)'를 이기는 5가지 전략",
    excerpt:
      "실수 없이 넘기기만 하는 상대에게 말려들지 않는 법. 인내심을 유지하며 결정적인 찬스를 만드는 푸셔 공략 가이드.",
    badge: "최신 글",
    category: "테니스 전술",
    date: "2026-01-24",
    readTime: "10분",
    badgeColor: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    categoryColor:
      "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300",
  },
  {
    id: "tennis-strategy-vs-lefty",
    slug: "tennis-strategy-vs-lefty",
    tags: ["테니스 전술"],
    title: "왼손잡이 상대 공략법 (Lefty 대응 전술)",
    excerpt:
      "반대 회전 서브와 낯선 각도. 왼손잡이(Lefty) 선수를 상대로 당황하지 않고 유리한 고지를 점하는 전술적 팁.",
    badge: "최신 글",
    category: "테니스 전술",
    date: "2026-01-24",
    readTime: "10분",
    badgeColor: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    categoryColor:
      "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300",
  },
  {
    id: "tennis-windy-condition-tips",
    slug: "tennis-windy-condition-tips",
    tags: ["테니스 전술"],
    title: "바람 부는 날 테니스 잘 치는 법",
    excerpt:
      "불규칙한 바람은 누구에게나 fair하지 않습니다. 바람을 이용하는 풋워크, 타점 조절, 그리고 심리적 우위를 점하는 방법.",
    badge: "최신 글",
    category: "테니스 전술",
    date: "2026-01-24",
    readTime: "10분",
    badgeColor: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    categoryColor:
      "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300",
  },
  {
    id: "tennis-drop-shot-mastery",
    slug: "tennis-drop-shot-mastery",
    tags: ["테니스 전술"],
    title: "드롭샷 마스터하기: 타이밍과 위장술",
    excerpt:
      "상대의 허를 찌르는 드롭샷. 성공률을 높이는 그립, 터치 감각, 그리고 무엇보다 중요한 타이밍과 위장(Disguise) 기술.",
    badge: "최신 글",
    category: "테니스 전술",
    date: "2026-01-24",
    readTime: "10분",
    badgeColor: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    categoryColor:
      "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300",
  },
  {
    id: "tennis-lob-defense-offense",
    slug: "tennis-lob-defense-offense",
    tags: ["테니스 기술"],
    title: "로브(Lob)의 기술: 수비형 로브와 공격형 탑스핀 로브",
    excerpt:
      "위기 탈출용 높은 로브부터, 네트 대시한 상대를 넘기는 공격적인 탑스핀 로브까지. 로브의 모든 것을 파헤칩니다.",
    badge: "최신 글",
    category: "테니스 기술",
    date: "2026-01-24",
    readTime: "10분",
    badgeColor: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    categoryColor:
      "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300",
  },
  {
    id: "tennis-overhead-smash-guide",
    slug: "tennis-overhead-smash-guide",
    tags: ["테니스 기술", "백핸드"],
    title: "스매싱 실수 줄이는 법 (오버헤드 스매시 가이드)",
    excerpt:
      "가장 강력하지만 가장 실수하기 쉬운 샷. 스매싱의 타점 잡기, 왼손의 역할, 그리고 자신감 있게 마무리하는 비결.",
    badge: "최신 글",
    category: "테니스 기술",
    date: "2026-01-24",
    readTime: "10분",
    badgeColor: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    categoryColor:
      "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300",
  },
  {
    id: "tennis-slice-backhand-mastery",
    slug: "tennis-slice-backhand-mastery",
    tags: ["테니스 기술", "서브"],
    title: "슬라이스 백핸드 제대로 구사하기 (방어와 리듬 뺏기)",
    excerpt:
      "낮게 깔리는 슬라이스는 최고의 수비이자 공격의 발판입니다. 언더스핀을 거는 요령과 체공 시간을 조절하는 노하우.",
    badge: "최신 글",
    category: "테니스 기술",
    date: "2026-01-24",
    readTime: "10분",
    badgeColor: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    categoryColor:
      "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300",
  },
  {
    id: "tennis-return-of-serve-strategy",
    slug: "tennis-return-of-serve-strategy",
    tags: ["테니스 전술"],
    title: "서브 리턴 전략: 서버의 구질 읽는 법",
    excerpt:
      "게임의 시작은 서브지만, 브레이크의 시작은 리턴입니다. 스플릿 스텝 타이밍, 그립 전환, 그리고 서버의 루틴을 읽는 법.",
    badge: "최신 글",
    category: "테니스 전술",
    date: "2026-01-24",
    readTime: "10분",
    badgeColor: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    categoryColor:
      "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300",
  },
  {
    id: "tennis-string-tension-guide",
    slug: "tennis-string-tension-guide",
    tags: ["테니스 장비", "스트링"],
    title: "스트링 텐션의 비밀: 높게? 낮게?",
    excerpt:
      "텐션이 높으면 컨트롤, 낮으면 파워? 반은 맞고 반은 틀립니다. 나에게 맞는 적정 텐션을 찾는 과학적인 접근법.",
    badge: "최신 글",
    category: "테니스 장비",
    date: "2026-01-24",
    readTime: "10분",
    badgeColor: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    categoryColor:
      "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300",
  },
  {
    id: "tennis-hybrid-string-setup",
    slug: "tennis-hybrid-string-setup",
    tags: ["하이브리드 스트링", "테니스 장비", "스트링 소재", "메인 크로스"],
    title: "하이브리드 스트링: 소재·메인/크로스 선택과 비교 기록",
    excerpt:
      "하이브리드는 서로 다른 스트링을 세로줄과 가로줄에 조합하는 방식입니다. 현재 셋업을 기준으로 소재·배치·작업 텐션을 구분해 상담하고 비교하세요.",
    badge: "최신 글",
    category: "테니스 장비",
    date: "2026-01-24",
    readTime: "10분",
    badgeColor: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    categoryColor:
      "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300",
    updatedAt: "2026-10-20T15:34:30+09:00",
  },
  {
    id: "tennis-grip-size-selection",
    slug: "tennis-grip-size-selection",
    tags: ["테니스 장비"],
    title: "그립 두께와 사이즈 선택의 중요성",
    excerpt:
      "너무 얇으면 라켓이 돌고, 너무 두꺼우면 손목이 아픕니다. 정확한 그립 사이즈 측정법과 튜닝 팁.",
    badge: "최신 글",
    category: "테니스 장비",
    date: "2026-01-24",
    readTime: "10분",
    badgeColor: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    categoryColor:
      "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300",
  },
  {
    id: "tennis-overgrip-guide",
    slug: "tennis-overgrip-guide",
    tags: ["테니스 장비"],
    title: "오버그립 교체 주기와 종류(건식/습식) 추천",
    excerpt:
      "손에 땀이 많다면? 쫀쫀한 그립감을 원한다면? 건식(Dry)과 습식(Tacky) 오버그립의 차이와 최적의 교체 타이밍.",
    badge: "최신 글",
    category: "테니스 장비",
    date: "2026-01-24",
    readTime: "10분",
    badgeColor: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    categoryColor:
      "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300",
  },
  {
    id: "tennis-dampener-effectiveness",
    slug: "tennis-dampener-effectiveness",
    tags: ["테니스 장비", "경기 운영"],
    title: "댐퍼(Dampener)의 효과: 진동 감소와 타구감",
    excerpt:
      "작은 고무 조각 하나가 타구감을 바꿉니다. 엘보 방지 효과에 대한 진실과 다양한 댐퍼 종류 비교.",
    badge: "최신 글",
    category: "테니스 장비",
    date: "2026-01-24",
    readTime: "10분",
    badgeColor: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    categoryColor:
      "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300",
  },
  {
    id: "tennis-wrist-knee-pain-care",
    slug: "tennis-wrist-knee-pain-care",
    tags: ["손목 통증", "무릎 통증", "진료 기준", "테니스 부상"],
    title: "테니스 후 손목·무릎 통증: NHS 기준으로 보는 자가관리와 진료 신호",
    excerpt: "테니스를 친 뒤 손목이나 무릎이 아플 때 NHS가 안내하는 자가관리와 진료 기준을 부위별 표로 정리했습니다. 원인을 진단하거나 보호대·스트레칭으로 막아 준다고 약속하지 않으며, 치는 도중 아프면 그날은 그만둡니다.",
    badge: "최신 글",
    category: "테니스 건강",
    date: "2026-01-24",
    readTime: "10분",
    badgeColor: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    categoryColor:
      "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300",
    updatedAt: "2026-12-25T09:00:00+09:00",
  },
  {
    id: "tennis-post-exercise-nutrition",
    slug: "tennis-post-exercise-nutrition",
    tags: ["영양", "회복", "식단"],
    title: "테니스 친 뒤 무엇을 먹을까 — 회복 식사의 시간·구성·수분 기준",
    excerpt: "친 뒤 언제, 무엇을, 얼마나 마시면 되는지 호주 빅토리아주 보건부 자료를 기준으로 정리했습니다. 개인 사정에 맞춘 조언은 스포츠 영양사에게 받으세요.",
    badge: "최신 글",
    category: "테니스 영양",
    date: "2026-01-20",
    readTime: "7분",
    badgeColor: "bg-lime-100 text-lime-800 dark:bg-lime-900 dark:text-lime-300",
    categoryColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  },
  {
    id: "tennis-elbow-prevention-guide",
    slug: "tennis-elbow-prevention-guide",
    tags: ["테니스 엘보", "팔꿈치 통증", "부상 관리"],
    title: "테니스 엘보 관리 가이드 — 팔꿈치 바깥쪽 통증, 쉬는 기준과 진료 시점",
    excerpt: "팔꿈치 바깥쪽이 아플 때 무엇을 점검하고, 집에서 무엇을 해 볼 수 있고, 언제 진료를 받아야 하는지 NHS와 AAOS 자료로 정리했습니다.",
    badge: "건강 정보",
    category: "테니스 부상",
    date: "2026-01-15",
    readTime: "10분",
    badgeColor: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
    categoryColor:
      "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300",
  },
  {
    id: "novak-djokovic",
    slug: "novak-djokovic",
    tags: ["선수 프로필","ATP"],
    title: "노박 조코비치 경기 스타일 정리: 공식 기록과 동호인이 배울 점(2026년 12월 기준)",
    excerpt:
      "그랜드슬램 단식 24회, 투어 단식 타이틀 102개(2026년 10월 ATP 기준)와 2024 파리 올림픽 금메달을 공식 자료로 확인하고, 리턴과 랠리 운영은 편집부 관찰로 구분해 동호인 연습 포인트로 정리했습니다.",
    badge: "인기 글",
    category: "선수 프로필",
    date: "2026-05-10",
    readTime: "12분",
    badgeColor: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    categoryColor:
      "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
  },
  {
    id: "jannik-sinner",
    slug: "jannik-sinner",
    tags: ["선수 프로필","ATP"],
    title: "야닉 시너 경기 스타일 정리: 공식 기록과 동호인이 배울 점(2026년 12월 기준)",
    excerpt:
      "이탈리아 선수 최초 세계 1위, 그랜드슬램 단식 5회 우승(2026년 12월 기준)을 ATP 공식 자료로 확인하고, 양쪽 스트로크 운영은 편집부 관찰로 구분해 동호인 연습 포인트로 정리했습니다.",
    badge: "인기 글",
    category: "선수 프로필",
    date: "2026-05-03",
    readTime: "10분",
    badgeColor: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
    categoryColor:
      "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
  },
  {
    id: "carlos-alcaraz",
    title: "카를로스 알카라스 경기 스타일 정리: 공식 기록과 동호인이 배울 점(2026년 12월 기준)",
    excerpt:
      "그랜드슬램 단식 7회 우승(2026년 12월 기준) 기록은 ATP 공식 바이오로 확인하고, 포핸드 전개와 드롭샷 섞기는 편집부 관찰로 구분해 동호인 연습 포인트와 영상 기록표로 정리했습니다.",
    badge: "최신 글",
    category: "선수 프로필",
    date: "2025-11-01",
    readTime: "6분",
    badgeColor:
      "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
    categoryColor:
      "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
    slug: "carlos-alcaraz",
    tags: ["선수 프로필","ATP"],
  },
  {
    id: "autumn-tennis-rhythm-guide",
    title: "가을 테니스 리듬 되찾기 | 스윙·풋워크·지역별 전략 완벽 가이드",
    excerpt:
      "가을 테니스 시즌에 흔들리는 리듬과 스윙 타이밍을 잡는 법. 지역별 코트 전략, 풋워크 훈련 루틴, 스트링 세팅 팁까지 한눈에 정리....",
    badge: "최신 글",
    category: "테니스 컨디셔닝",
    date: "2025-11-01",
    readTime: "10분",
    badgeColor: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    slug: "autumn-tennis-rhythm-guide",
    tags: ["백핸드", "라켓"],
  },
  {
    id: "backhand-accuracy-full-guide",
    title: "백핸드 정확도 향상 완전 가이드 | 원핸드·투핸드 타점·라켓면·리듬",
    excerpt:
      "백핸드 정확도를 높이려면 힘이 아니라 타점과 각도를 조정해야 한다. 원핸드·투핸드별 교정 루틴, 지역 코트별 전략, 20분 감각 회복 훈련까지....",
    badge: "최신 글",
    category: "테니스 백핸드",
    date: "2025-11-01",
    readTime: "10분",
    badgeColor: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    slug: "backhand-accuracy-full-guide",
    tags: ["테니스 지식"],
  },
  {
    id: "rainy-day-tennis-tips-guide",
    title:
      "비 오는 날 테니스 루틴 | 감각 유지·실내 훈련·장비 관리법 완전 가이드",
    excerpt:
      "비 오는 날 테니스 감각 유지법 6가지. 실내 대체 훈련, 스트링 관리, 리듬 감각 훈련까지 완벽 정리....",
    badge: "최신 글",
    category: "테니스 경기",
    date: "2025-11-01",
    readTime: "10분",
    badgeColor: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    slug: "rainy-day-tennis-tips-guide",
    tags: ["서브", "라켓"],
  },
  {
    id: "serve-return-prediction-guide",
    title: "테니스 서브 리턴 완전정복 | 토스 읽기·첫 스텝 타이밍·라켓 각도",
    excerpt:
      "서브 리턴은 예측의 기술이다. 토스 패턴, 발 리듬, 라켓 준비각, 코트별 리턴 전략과 훈련 루틴까지 완전 정리....",
    badge: "최신 글",
    category: "테니스 서브",
    date: "2025-11-01",
    readTime: "10분",
    badgeColor: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    slug: "serve-return-prediction-guide",
    tags: ["테니스 지식"],
  },
  {
    id: "tennis-advanced-pattern-analysis",
    title:
      "테니스 상급자의 경기 읽기 — 상대 패턴 분석과 카운터 전략 | 흐름을 읽고 이기는 플레이의 심리학",
    excerpt:
      "상급자는 공을 치지 않는다, 상대를 읽는다. 패턴 분석과 카운터 전략이 진짜 승부의 기술이다....",
    badge: "최신 글",
    category: "테니스 상급자",
    date: "2025-11-01",
    readTime: "10분",
    badgeColor: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    slug: "tennis-advanced-pattern-analysis",
    tags: ["백핸드"],
  },
  {
    id: "tennis-backhand-technique-guide",
    title: "테니스 백핸드의 기술 — 왼손의 리드로 완성하는 정확한 임팩트",
    excerpt:
      "백핸드는 힘이 아니라 밸런스의 기술이다. 왼손이 리드하고 오른손이 따라올 때 정확도와 파워가 동시에 완성된다.",
    badge: "최신 글",
    category: "테니스 백핸드",
    date: "2025-11-01",
    readTime: "10분",
    badgeColor: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    slug: "tennis-backhand-technique-guide",
    tags: ["테니스 지식"],
  },
  {
    id: "tennis-beginner-30day-growth-plan",
    title:
      "테니스 초보자 30일 성장 플랜 | 기초부터 경기 감각까지 체계적인 로드맵",
    excerpt:
      "초보자가 30일 만에 기초를 다지고 실제 경기 감각을 익히는 완벽한 성장 플랜. 매일 30분, 단계별 훈련 프로그램....",
    badge: "최신 글",
    category: "테니스 초보자",
    date: "2025-11-01",
    readTime: "10분",
    badgeColor: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    slug: "tennis-beginner-30day-growth-plan",
    tags: ["테니스 지식"],
  },
  {
    id: "tennis-beginner-30day-training-plan",
    title:
      "테니스 초보자 30일 훈련 플랜 | 기초부터 경기 감각까지 체계적인 로드맵",
    excerpt:
      "테니스에 처음 입문한 초보자를 위한 30일 훈련 프로그램. 매일 30분씩 투자하여 기초 기술부터 실제 경기 감각까지 단계적으로 습득하세요....",
    badge: "최신 글",
    category: "테니스 초보자",
    date: "2025-11-01",
    readTime: "10분",
    badgeColor: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    slug: "tennis-beginner-30day-training-plan",
    tags: ["복식"],
  },
  {
    id: "tennis-doubles-strategy-guide",
    title:
      "복식 경기 전략 완전 가이드 | 조화·커뮤니케이션·포지션·팀워크로 승부하는 듀오 플레이",
    excerpt:
      "복식은 기술이 아니라 '조화'의 경기다. 상대보다 먼저 '팀워크'를 완성할 때 비로소 승리가 시작된다. 포지션, 커뮤니케이션, 전략의 모든 것....",
    badge: "최신 글",
    category: "테니스 복식",
    date: "2025-11-01",
    readTime: "10분",
    badgeColor: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    slug: "tennis-doubles-strategy-guide",
    tags: ["복식"],
  },
  {
    id: "tennis-doubles-teamwork-strategy",
    title:
      "테니스 복식의 팀워크 전략 — 호흡·시선·커뮤니케이션으로 완성하는 듀오 플레이",
    excerpt:
      "복식은 기술이 아니라 호흡의 경기다. 시선, 커뮤니케이션, 포지션이 하나로 맞을 때 비로소 승리가 시작된다.",
    badge: "최신 글",
    category: "테니스 복식",
    date: "2025-11-01",
    readTime: "10분",
    badgeColor: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    slug: "tennis-doubles-teamwork-strategy",
    tags: ["테니스 지식"],
  },
  {
    id: "tennis-etiquette-and-manners",
    title: "테니스 코트 에티켓과 매너 | 진짜 실력을 보여주는 포츠맨십 기술",
    excerpt:
      "테니스의 진짜 실력은 스윙이 아니라 '에티켓'에서 드러난다. 코트 매너가 경기력과 인성을 동시에 높이는 이유와 실천 방법....",
    badge: "최신 글",
    category: "테니스 코트",
    date: "2025-11-01",
    readTime: "10분",
    badgeColor: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    slug: "tennis-etiquette-and-manners",
    tags: ["테니스 지식"],
  },
  {
    id: "tennis-footwork-balance-training-guide",
    title: "테니스 풋워크 밸런스 훈련 | 하체 중심 리듬·균형 이동 완전정복",
    excerpt:
      "테니스 풋워크 밸런스 향상 루틴. 하체 중심 이동과 리듬 훈련, 코트별 발 스텝 전략까지 완벽 가이드....",
    badge: "최신 글",
    category: "테니스 풋워크",
    date: "2025-11-01",
    readTime: "10분",
    badgeColor: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    slug: "tennis-footwork-balance-training-guide",
    tags: ["테니스 지식"],
  },
  {
    id: "tennis-footwork-science",
    title: "테니스 풋워크의 과학 — 발의 리듬이 경기의 리듬을 만든다",
    excerpt:
      "풋워크는 테니스의 심장이다. 발의 리듬이 곧 경기의 리듬이며, 좋은 스윙은 좋은 발에서 시작된다.",
    badge: "최신 글",
    category: "테니스 풋워크",
    date: "2025-11-01",
    readTime: "10분",
    badgeColor: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    slug: "tennis-footwork-science",
    tags: ["포핸드"],
  },
  {
    id: "tennis-forehand-impact-timing-guide",
    title: "테니스 포핸드 임팩트 완전 정복 | 타점·스윙 리듬·회전 타이밍 가이드",
    excerpt:
      "포핸드 임팩트 타이밍, 라켓 각도, 하체 리듬 조정까지 완전 정리. 코트별 포핸드 전략과 실전 훈련 루틴까지 한눈에....",
    badge: "최신 글",
    category: "테니스 포핸드",
    date: "2025-11-01",
    readTime: "10분",
    badgeColor: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    slug: "tennis-forehand-impact-timing-guide",
    tags: ["부상 예방"],
  },
  {
    id: "tennis-injury-prevention-full-guide",
    title: "테니스 부상 예방 체크리스트 — 치기 전·치는 중·친 뒤 점검할 것",
    excerpt: "부상을 완전히 막는 루틴은 없습니다. 대신 공식 자료가 공통으로 권하는 몸 데우기, 장비·코트 점검, 멈춰야 할 신호를 한 장으로 정리했습니다.",
    badge: "최신 글",
    category: "테니스 부상",
    date: "2025-11-01",
    readTime: "10분",
    badgeColor: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    slug: "tennis-injury-prevention-full-guide",
    tags: ["부상 예방"],
  },
  {
    id: "tennis-injury-prevention-recovery",
    title: "테니스 중 삐끗했을 때 — 첫 2~3일 관리와 진료·복귀 기준",
    excerpt: "발목이나 손목을 삐끗한 뒤 무엇을 하고, 무엇을 피하고, 언제 119나 진료가 필요한지 NHS 등 공식 건강 자료로 정리했습니다.",
    badge: "최신 글",
    category: "테니스 부상",
    date: "2025-11-01",
    readTime: "10분",
    badgeColor: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    slug: "tennis-injury-prevention-recovery",
    tags: ["테니스 지식"],
  },
  {
    id: "tennis-inmatch-condition-management",
    title: "테니스 경기 중 컨디션 유지법 — 체력과 집중력을 끝까지 지키는 루틴",
    excerpt:
      "테니스는 체력보다 '에너지 분배'의 싸움이다. 집중력과 리듬을 끝까지 유지하는 루틴이 승부를 결정한다.",
    badge: "최신 글",
    category: "테니스 경기",
    date: "2025-11-01",
    readTime: "10분",
    badgeColor: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    slug: "tennis-inmatch-condition-management",
    tags: ["테니스 지식"],
  },
  {
    id: "tennis-intermediate-match-strategy",
    title: "테니스 중급자 경기 전략 | 개인별 리듬 조절·기술로 승부하는 플레이",
    excerpt:
      "중급자는 기술로는 충분하지 않다. '개인별 리듬 조절'과 '기술'이 진짜 승부의 기술이다. 상대 패턴 읽기와 전략적 플레이....",
    badge: "최신 글",
    category: "테니스 중급자",
    date: "2025-11-01",
    readTime: "10분",
    badgeColor: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    slug: "tennis-intermediate-match-strategy",
    tags: ["테니스 지식"],
  },
  {
    id: "tennis-intermediate-to-advanced-transition",
    title: "중급자에서 상급자로 가는 전환 | 스윙의 일관성과 경기 운영의 분기점",
    excerpt:
      "중급자는 기술로는 충분하지 않다. '스윙의 일관성'과 '경기 운영'이 상급자의 문을 여는 열쇠다. 기술 정비와 멘탈 강화....",
    badge: "최신 글",
    category: "테니스 중급자",
    date: "2025-11-01",
    readTime: "10분",
    badgeColor: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    slug: "tennis-intermediate-to-advanced-transition",
    tags: ["멘탈 트레이닝"],
  },
  {
    id: "tennis-mental-focus-recovery",
    title: "실수 직후 다음 포인트까지: 25초 안에 쓰는 테니스 회복 루틴",
    excerpt: "ITF 규칙이 정한 포인트 사이 최대 25초 안에서 실수 뒤 호흡, 시선, 다음 포인트 계획 하나를 정리하는 루틴 예시와 경기 기록표입니다.",
    badge: "최신 글",
    category: "테니스 멘탈",
    date: "2025-11-01",
    readTime: "10분",
    badgeColor: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    slug: "tennis-mental-focus-recovery",
    tags: ["멘탈 트레이닝", "포인트 사이 루틴", "실수 후 회복"],
    updatedAt: "2026-12-25T11:00:00+09:00",
  },
  {
    id: "tennis-mental-routine-5steps",
    title: "멘탈 루틴 5단계 | 집중력 유지·긴장감 제어법 완전 가이드",
    excerpt:
      "테니스 경기 중 흔들리지 않는 멘탈 루틴. 호흡, 시선, 루틴, 리듬을 통해 자신감과 집중력을 높이는 심리 관리법....",
    badge: "최신 글",
    category: "테니스 멘탈",
    date: "2025-11-01",
    readTime: "10분",
    badgeColor: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    slug: "tennis-mental-routine-5steps",
    tags: ["멘탈 트레이닝"],
  },
  {
    id: "tennis-mental-routine-control-guide",
    title: "테니스 멘탈 루틴, 승부를 결정짓는 건 결국 마음이다",
    excerpt:
      "포핸드보다 어려운 게 멘탈이다. 경기 중 흔들리지 않고 집중력을 유지하는 루틴 5단계, 프로 선수들의 심리 컨트롤법을 해석한다.",
    badge: "최신 글",
    category: "테니스 멘탈",
    date: "2025-11-01",
    readTime: "10분",
    badgeColor: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    slug: "tennis-mental-routine-control-guide",
    tags: ["테니스 지식"],
  },
  {
    id: "tennis-postmatch-recovery-routine",
    title: "테니스 경기 후 24시간 회복 루틴: 코트에서 다음 날까지 시점별 확인",
    excerpt: "경기 직후, 집에 와서, 잠들기 전, 다음 날과 2~3일 뒤에 할 일과 확인할 것을 미국심장협회·Mayo Clinic·Cleveland Clinic·NHS·CDC 자료로 정리했습니다. 냉찜질은 다친 곳에 쓰는 방법으로만 소개하고, 회복 효과나 부상 예방은 약속하지 않습니다.",
    badge: "최신 글",
    category: "테니스 회복",
    date: "2025-11-01",
    readTime: "10분",
    badgeColor: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    slug: "tennis-postmatch-recovery-routine",
    tags: ["테니스 회복", "경기 후 루틴", "쿨다운", "근육통", "수면"],
    updatedAt: "2026-12-25T08:00:00+09:00",
  },
  {
    id: "tennis-power-of-routine",
    title: "테니스에서 루틴의 힘 — 일관된 습관이 경기력을 만든다",
    excerpt:
      "루틴은 단순한 습관이 아니다. 매일의 일관된 반복이 집중력, 안정감, 승부 감각을 만든다.",
    badge: "최신 글",
    category: "테니스 루틴",
    date: "2025-11-01",
    readTime: "10분",
    badgeColor: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    slug: "tennis-power-of-routine",
    tags: ["스트링", "라켓"],
  },
  {
    id: "tennis-racket-selection-guide",
    title: "테니스 라켓 선택 가이드 — 무게·헤드 크기·길이·밸런스·그립·줄 패턴이 각각 바꾸는 것",
    excerpt: "라켓 사양 여섯 가지가 스윙에 어떤 방향으로 영향을 주는지 USTA·Wilson·LTA·ITF 자료로 정리하고, 한 번에 한 가지만 바꿔 비교하는 기록법을 붙였습니다.",
    badge: "최신 글",
    category: "테니스 라켓",
    date: "2025-11-01",
    readTime: "10분",
    badgeColor: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    slug: "tennis-racket-selection-guide",
    tags: ["라켓 선택", "라켓 사양", "장비"],
    updatedAt: "2026-12-26T12:34:00+09:00",
  },
  {
    id: "tennis-scoring-system-guide",
    title:
      "테니스 점수 체계 완벽 이해 | 게임·세트·매치브레이크까지 한 번에 정리",
    excerpt:
      "15-30-40-게임, 순서대로 보이지 복잡한 규칙에 전략이 숨어 있다. 점수 체계를 이해하면 경기 흐름을 읽을 수 있다....",
    badge: "최신 글",
    category: "테니스 점수",
    date: "2025-11-01",
    readTime: "10분",
    badgeColor: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    slug: "tennis-scoring-system-guide",
    tags: ["서브"],
  },
  {
    id: "tennis-serve-rhythm-science",
    title:
      "테니스 서브 리듬 과학 | 타이밍·템포·회전으로 완성하는 서브 마스터리",
    excerpt:
      "서브는 힘이 아니라 '리듬'의 기술이다. 타이밍, 템포, 회전의 조화로 완성되는 서브 과학과 실전 적용법....",
    badge: "최신 글",
    category: "테니스 서브",
    date: "2025-11-01",
    readTime: "10분",
    badgeColor: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    slug: "tennis-serve-rhythm-science",
    tags: ["서브"],
  },
  {
    id: "tennis-serve-speed-science",
    title: "테니스 서브 속도의 과학 — 파워보다 타이밍이 만든다",
    excerpt:
      "서브는 힘이 아니라 타이밍이다. 근육의 순서, 무게 이동, 호흡의 리듬이 속도를 결정한다.",
    badge: "최신 글",
    category: "테니스 서브",
    date: "2025-11-01",
    readTime: "10분",
    badgeColor: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    slug: "tennis-serve-speed-science",
    tags: ["서브"],
  },
  {
    id: "tennis-serve-timing-and-spin-guide",
    title: "테니스 서브 완전 정복, 힘이 아닌 타이밍으로 승부하라",
    excerpt:
      "강한 서브는 팔힘이 아니라 리듬에서 나온다. 아마추어가 프로처럼 보이게 만드는 서브 타이밍과 스핀 컨트롤의 모든 것을 정리했다.",
    badge: "최신 글",
    category: "테니스 서브",
    date: "2025-11-01",
    readTime: "10분",
    badgeColor: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    slug: "tennis-serve-timing-and-spin-guide",
    tags: ["테니스 지식"],
  },
  {
    id: "tennis-shoes-balance-guide",
    title:
      "테니스 신발 밸런스 가이드 | 쿠션·지지력·안정성으로 완성하는 발의 균형",
    excerpt:
      "테니스 신발은 단순한 보호구가 아니다. 쿠션, 지지력, 안정성의 균형으로 발의 피로를 최소화하고 퍼포먼스를 극대화하는 선택 가이드....",
    badge: "최신 글",
    category: "테니스 신발",
    date: "2025-11-01",
    readTime: "10분",
    badgeColor: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    slug: "tennis-shoes-balance-guide",
    tags: ["테니스 지식"],
  },
  {
    id: "tennis-shoes-selection-guide",
    title:
      "테니스 신발 선택 가이드 | 코트별 특성에 맞는 쿠션·접지력·내구성 완벽 정리",
    excerpt:
      "테니스 신발은 코트의 특성에 따라 완전히 달라진다. 쿠션, 접지력, 내구성의 균형으로 최적의 퍼포먼스를 내는 선택 가이드....",
    badge: "최신 글",
    category: "테니스 신발",
    date: "2025-11-01",
    readTime: "10분",
    badgeColor: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    slug: "tennis-shoes-selection-guide",
    tags: ["테니스 지식"],
  },
  {
    id: "tennis-volley-technique-guide",
    title: "테니스 발리의 기술 — 네트 앞 1초 반응으로 결정되는 승부",
    excerpt:
      "발리는 힘이 아니라 반응의 기술이다. 네트 앞 1초 안에 리듬을 잡는 순간, 승부는 이미 결정된다.",
    badge: "최신 글",
    category: "테니스 발리",
    date: "2025-11-01",
    readTime: "10분",
    badgeColor: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    slug: "tennis-volley-technique-guide",
    tags: ["테니스 지식"],
  },
  {
    id: "winter-indoor-tennis-training-routine",
    title: "겨울 테니스 실내 훈련 루틴 | 스피드·감각 유지법 완벽 가이드",
    excerpt:
      "겨울 테니스 실내 코트에서 스윙 감각과 스피드를 유지하는 7가지 루틴. 장비, 워밍업, 리듬 훈련, 컨디션 관리까지 완벽 가이드....",
    badge: "최신 글",
    category: "테니스 컨디셔닝",
    date: "2025-11-01",
    readTime: "10분",
    badgeColor: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
    categoryColor:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    slug: "winter-indoor-tennis-training-routine",
    tags: ["선수 프로필"],
  },
  {
    id: "stefanos-tsitsipas",
    slug: "stefanos-tsitsipas",
    tags: ["선수 프로필", "ATP"],
    title: "스테파노스 치치파스 — 2019 ATP 파이널스 우승과 메이저 결승 2회, 동호인이 배울 첫 서브와 리드 운영",
    excerpt:
      "2019 ATP 파이널스 우승, 2021 롤랑가로스·2023 호주오픈 결승, 몬테카를로 3회 우승 등 치치파스의 기록을 ATP·롤랑가로스 공식 자료로 확인하고, 두 결승 장면에서 동호인이 가져갈 서브·리드 운영 연습을 정리했습니다.",
    badge: "최신 글",
    category: "선수 프로필",
    date: "2025-10-20",
    updatedAt: "2026-12-25T21:00:00+09:00",
    readTime: "9분",
    badgeColor: "bg-sky-100 text-sky-800 dark:bg-sky-900 dark:text-sky-300",
    categoryColor:
      "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
  },
  {
    id: "tommy-paul",
    slug: "tommy-paul",
    tags: ["선수 프로필", "ATP"],
    title: "토미 폴 — 2023 호주오픈 4강과 투어 타이틀 5개, 동호인이 배울 위기 관리",
    excerpt:
      "2023 호주오픈 4강, 커리어 최고 8위, 2024 퀸스·2026 휴스턴 우승 등 토미 폴의 기록을 ATP·롤랑가로스 공식 자료로 확인하고, 두 결승의 위기 장면에서 동호인이 연습할 점을 정리했습니다.",
    badge: "최신 글",
    category: "선수 프로필",
    date: "2025-10-18",
    updatedAt: "2026-12-25T21:00:00+09:00",
    readTime: "8분",
    badgeColor: "bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-300",
    categoryColor:
      "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
  },
  {
    id: "alex-de-minaur",
    title: "알렉스 드 미노 — 받아 내고 가운데로 돌아오는 수비, 공식 기록과 동호인 연습 포인트",
    excerpt:
      "2023 토론토 결승과 그랜드슬램 네 대회 연속 8강 등 알렉스 드 미노의 기록을 공식 자료로 확인하고, 받아 낸 뒤 가운데로 돌아오는 수비를 동호인 연습표로 정리했습니다.",
    badge: "최신 글",
    category: "선수 프로필",
    date: "2025-10-08",
    readTime: "8분",
    badgeColor:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    categoryColor:
      "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
    slug: "alex-de-minaur",
    tags: ["선수 프로필"],
  },
  {
    id: "hubert-hurkacz",
    title: "후베르트 후르카츠 — 마이애미·상하이 우승과 서브로 지키는 경기, 공식 기록과 동호인 연습 포인트",
    excerpt:
      "2021년 마이애미·2023년 상하이 마스터스 1000 우승과 2021년 윔블던 4강 등 후베르트 후르카츠의 기록을 ATP·대회 공식 자료로 확인하고, 2024년 에스토릴 결승 서브 기록과 결승 전환 장면을 동호인 연습표로 정리했습니다.",
    badge: "최신 글",
    category: "선수 프로필",
    date: "2025-10-02",
    readTime: "8분",
    badgeColor: "bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-300",
    categoryColor:
      "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
    slug: "hubert-hurkacz",
    tags: ["선수 프로필", "서브"],
  },
  {
    id: "casper-ruud",
    title: "카스페르 루드 — 클레이에서 쌓은 기록과 높고 깊은 포핸드, 동호인 연습 포인트",
    excerpt:
      "롤랑가로스 결승 2회와 US오픈 결승, 2025 마드리드 우승 등 카스페르 루드의 기록을 공식 자료로 확인하고, 높고 깊은 포핸드로 랠리를 운영하는 법을 동호인 연습표로 정리했습니다.",
    badge: "최신 글",
    category: "선수 프로필",
    date: "2025-09-29",
    readTime: "7분",
    badgeColor: "bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-300",
    categoryColor:
      "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
    slug: "casper-ruud",
    tags: ["선수 프로필"],
  },
  {
    id: "daniil-medvedev",
    title: "다닐 메드베데프 경기 스타일 정리: 공식 기록과 동호인이 배울 점(2026년 12월 기준)",
    excerpt:
      "2021년 US오픈 우승과 2022년 세계 1위 기록을 ATP 공식 자료로 확인하고, 깊은 리턴 위치와 낮은 랠리는 편집부 관찰로 구분해 동호인 연습 포인트로 정리했습니다.",
    badge: "최신 글",
    category: "선수 프로필",
    date: "2025-09-21",
    readTime: "8분",
    badgeColor:
      "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-300",
    categoryColor:
      "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
    slug: "daniil-medvedev",
    tags: ["선수 프로필","ATP"],
  },
  {
    id: "ben-shelton",
    slug: "ben-shelton",
    tags: ["선수 프로필"],
    title: "벤 쉘튼 — 왼손 서브와 전진 플레이, 공식 기록과 동호인 연습 포인트",
    excerpt:
      "2026 US오픈 준우승과 첫 ATP 파이널스 4강 등 벤 쉘튼의 기록을 공식 자료로 확인하고, 왼손 서브와 서브 다음 전진을 동호인 연습표로 정리했습니다.",
    badge: "최신 글",
    category: "선수 프로필",
    date: "2025-09-18",
    readTime: "8분",
    badgeColor: "bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-300",
    categoryColor:
      "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
  },
  {
    id: "andrey-rublev",
    title: "안드레이 루블레프 — 포핸드로 템포를 올리는 테니스, 공식 기록과 동호인 연습 포인트",
    excerpt:
      "마스터스 1000 2회 우승과 올림픽 혼합 복식 금메달 등 안드레이 루블레프의 기록을 공식 자료로 확인하고, 포핸드로 템포를 올리는 흐름을 동호인 연습표로 정리했습니다.",
    badge: "최신 글",
    category: "선수 프로필",
    date: "2025-09-07",
    readTime: "8분",
    badgeColor:
      "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300",
    categoryColor:
      "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
    slug: "andrey-rublev",
    tags: ["선수 프로필"],
  },
  {
    id: "grigor-dimitrov",
    slug: "grigor-dimitrov",
    tags: ["선수 프로필"],
    title: "그리고르 디미트로프 — 2017년 파이널스 우승과 슬라이스·네트 플레이, 공식 기록과 동호인 연습 포인트",
    excerpt:
      "2017년 신시내티·ATP 파이널스 우승과 커리어 최고 3위 등 그리고르 디미트로프의 기록을 ATP·롤랑가로스 공식 자료로 확인하고, 경기 기사에 나온 백핸드 슬라이스와 네트 플레이를 동호인 연습표로 정리했습니다.",
    badge: "최신 글",
    category: "선수 프로필",
    date: "2025-08-27",
    readTime: "8분",
    badgeColor: "bg-lime-100 text-lime-800 dark:bg-lime-900 dark:text-lime-300",
    categoryColor:
      "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
  },
  {
    id: "alexander-zverev",
    title: "알렉산더 즈베레프 경기 스타일 정리: 공식 기록과 동호인이 배울 점(2026년 12월 기준)",
    excerpt:
      "2026년 롤랑가로스·US오픈 우승과 2026년 연말 세계 1위를 ATP 공식 자료로 확인하고, 서브와 양손 백핸드 운영은 편집부 관찰로 구분해 동호인 연습 포인트로 정리했습니다.",
    badge: "최신 글",
    category: "선수 프로필",
    date: "2025-08-23",
    readTime: "8분",
    badgeColor: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    categoryColor:
      "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
    slug: "alexander-zverev",
    tags: ["선수 프로필","ATP"],
  },
  {
    id: "holger-rune",
    title: "홀거 루네(홀게르 루네) — 2022년 파리 우승을 숫자로 본 공격 패턴, 공식 기록과 동호인 연습 포인트",
    excerpt:
      "2022년 파리 마스터스 1000 우승과 2023년 커리어 최고 4위, 2025년 아킬레스건 부상 뒤 복귀까지 홀거 루네의 기록을 ATP·롤랑가로스 공식 자료로 확인하고, 파리 결승 분석 기사에 나온 베이스라인 안쪽 타구와 서브 다음 포핸드를 동호인 연습표로 정리했습니다.",
    badge: "최신 글",
    category: "선수 프로필",
    date: "2025-08-11",
    readTime: "8분",
    badgeColor:
      "bg-violet-100 text-violet-800 dark:bg-violet-900 dark:text-violet-300",
    categoryColor:
      "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
    slug: "holger-rune",
    tags: ["선수 프로필", "서브"],
  },
].map(applyPostOverride);
