import type { Metadata } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://tennisfrens.com";

export const metadata: Metadata = {
  title: "주니어 테니스 성장 로드맵: 공 단계별로 보는 순서와 멈춤 신호",
  description: "ITF 규칙 부록 VIII의 빨간·주황·초록 공 단계와 코트·라켓 길이, NHS·AAP 활동 기준, AAOS 과사용 신호로 주니어 테니스의 단계별 순서를 정리합니다. 단계별 기간이나 결과는 약속하지 않습니다.",
  alternates: {
    canonical: `${siteUrl}/blog/tennis-junior-training-roadmap`,
  },
  openGraph: {
    title: "주니어 테니스 성장 로드맵: 공 단계별로 보는 순서와 멈춤 신호",
    description: "ITF 규칙 부록 VIII의 빨간·주황·초록 공 단계와 코트·라켓 길이, NHS·AAP 활동 기준, AAOS 과사용 신호로 주니어 테니스의 단계별 순서를 정리합니다.",
    url: `${siteUrl}/blog/tennis-junior-training-roadmap`,
    type: "article",
    siteName: "TennisFriends",
    locale: "ko_KR",
  },
};

const content = {
  "intro": "주니어 테니스의 로드맵은 나이별 시간표가 아니라 공 단계의 순서입니다. 국제테니스연맹(ITF) 규칙은 10세 이하 테니스를 빨간 공, 주황 공, 초록 공 단계로 나누고 단계마다 코트 크기와 라켓 길이를 권장합니다. 이 글은 그 순서를 기준으로 부모와 코치가 단계마다 무엇을 볼지 정리합니다.",
  "summaryBox": "이번에 확인한 공식 자료에는 단계마다 몇 달이 걸리는지, 나이별로 몇 시간 훈련해야 하는지 정한 기준이 없습니다. 이 글도 그런 숫자나 실력·진학 결과를 약속하지 않습니다. 모든 자료는 2026년 12월 24일에 확인했습니다.",
  "keyPoints": [
    "ITF 규칙 부록 VIII: 빨간 공은 8세까지·23인치까지 라켓, 주황 공은 8~10세·23~25인치, 초록 공은 9~10세 상급 선수·25~26인치·정규 코트를 권장합니다(대회용 권장 범위).",
    "활동량은 NHS 기준으로 한 주 평균 하루 60분 이상이며 테니스만으로 채울 필요가 없습니다. AAP는 주 5~6일을 넘게 운동·훈련을 요구하지 말라고 합니다.",
    "단계를 올리는 것보다 아프면 멈추는 원칙이 먼저입니다. 증상이 계속되거나 운동 능력에 영향을 주면 진찰을 받으세요(AAOS)."
  ],
  "sections": [
    {
      "id": "principle",
      "title": "로드맵의 출발점: 느린 공과 작은 코트",
      "paragraphs": [
        "ITF 플레이 앤 스테이 캠페인은 처음 배우는 선수가 첫 수업부터 서브, 랠리, 점수 내기를 할 수 있게 하는 것을 목표로 하고, 코치가 느린 공을 쓰는 것을 핵심으로 꼽습니다. 같은 페이지는 빨간 공이 노란 공보다 75%, 주황 공이 50%, 초록 공이 25% 느리다고 추정치로 소개합니다.",
        "그래서 로드맵의 첫 질문은 '몇 살인가'가 아니라 '지금 어떤 공으로 치는가'입니다. 아래 표는 ITF 규칙 부록 VIII의 수치를 옮기고, 단계마다 부모가 볼 것을 편집부가 덧붙인 것입니다."
      ]
    },
    {
      "id": "moving-up",
      "title": "다음 단계로 옮기는 판단",
      "paragraphs": [
        "ITF 규칙의 나이는 대회용 권장 범위라서, 아이가 그 나이가 됐다고 반드시 다음 공으로 옮겨야 한다는 뜻은 아닙니다. 초록 공은 규칙에서도 '상급 선수'에게 권장됩니다. 단계를 옮기는 시점은 코치와 상의하세요(편집부 권고).",
        "단계가 바뀌면 코트가 크게 달라집니다. ITF 규칙 제1조의 정규 코트는 길이 23.77m, 단식 너비 8.23m입니다. 부록 VIII의 빨간 공 코트는 길이 10.97~12.80m로 정규 코트 길이의 절반 남짓이고, 주황 공 코트는 길이 17.68~18.29m이며, 초록 공부터는 정규 코트를 씁니다. 단계가 오를 때마다 아이가 뛰어서 커버해야 할 코트가 길어지므로, 공을 바꾼 직후에는 랠리가 몇 번 이어지는지보다 아이가 아프다고 하지 않는지, 여전히 즐거워하는지를 먼저 보세요(편집부 권고).",
        "편집부가 권하는 확인 순서는 이렇습니다. 첫째, 최근 아프다고 한 적이 있는지. 둘째, 지금 공으로 서브·랠리·점수 내기를 즐겁게 하는지. 셋째, 코치가 다음 공을 권하는지. 첫째에 해당하면 단계 이동보다 아래 멈춤 기준이 먼저입니다."
      ]
    },
    {
      "id": "weekly",
      "title": "한 주 활동 안에서 테니스의 자리",
      "paragraphs": [
        "NHS 5~18세 신체활동 지침은 한 주 동안 평균해서 하루 적어도 60분의 중강도 이상 활동을 권하고, 근육과 뼈를 튼튼하게 하는 운동을 포함해 두 종류의 활동을 매주 하라고 합니다(2024년 10월 23일 검토). 학교 체육, 놀이, 걷기도 함께 셉니다.",
        "상한선은 미국소아과학회(AAP) 보호자 안내가 분명합니다. 아이에게 일주일에 5~6일을 넘게 운동하거나 훈련하도록 요구하지 말고, 1년 중 적어도 2~3개월은 해당 종목에서 쉬게 하라고 합니다(2024년 1월 22일 갱신). 미국정형외과학회(AAOS)도 1년 내내 한 종목만 하게 두지 말라고 합니다. 단계가 올라가도 이 바깥선은 같습니다."
      ]
    },
    {
      "id": "stop",
      "title": "이럴 땐 운동을 멈추고 진료를 받으세요",
      "paragraphs": [
        "AAOS 어린 선수 안전 안내는 아이에게 통증을 참고 계속하라고 하거나 그렇게 하도록 두어서는 안 된다고 합니다. 부모와 코치가 알아 두어야 할 과사용 부상의 흔한 신호로는 활동할수록 심해지는 통증, 붓기, 자세나 기술의 변화, 연습에 대한 흥미 저하 네 가지를 듭니다.",
        "AAOS는 증상이 계속되거나, 증상이 운동 능력에 영향을 주는 아이는 의사에게 진찰받아야 한다고 안내합니다. 두 조건 가운데 하나만 해당해도 진찰 대상입니다.",
        "넘어지거나 세게 부딪힌 뒤에는 미국소아과학회(AAP) HealthyChildren의 스포츠 부상 안내(2024년 1월 17일 갱신)를 기준으로 삼으세요. 아래 일곱 가지 신호 가운데 하나라도 해당하면 가까운 응급실로 가라고 합니다. 원문은 응급실로 가라고만 안내하며, 한국에서 119에 연락하는 것은 편집부의 국내 적용입니다."
      ]
    }
  ],
  "emergencySigns": [
    "숨쉬기 힘들어할 때",
    "세게 부딪히거나 넘어진 뒤 의식이 없거나, 혼란스러워하거나, 힘이 빠졌을 때",
    "피를 많이 흘리거나, 기침할 때 피가 나올 때",
    "뼈, 이, 관절이 부러지거나 다친 신호가 보일 때",
    "어느 쪽 다리로도 체중을 싣지 못하거나, 통증 없이 걷지 못할 때",
    "몸 어딘가에 감각이 없거나, 저리거나, 힘이 빠지거나, 차가운 느낌이 있을 때",
    "빨리 뛰는 심장이 가라앉지 않을 때"
  ],
  "stageTable": [
    { "stage": "빨간 공(3단계)", "age": "8세까지", "court": "길이 10.97~12.80m, 너비 4.27~6.10m", "racket": "23인치(58.4cm)까지", "watch": "서브·랠리·점수 내기를 즐겁게 하는지" },
    { "stage": "주황 공(2단계)", "age": "8~10세", "court": "길이 17.68~18.29m, 너비 6.10~8.23m", "racket": "23~25인치(58.4~63.5cm)", "watch": "다른 운동·놀이와 균형이 맞는지" },
    { "stage": "초록 공(1단계)", "age": "9~10세 상급 선수", "court": "정규 코트", "racket": "25~26인치(63.5~66.0cm)", "watch": "일정이 늘어도 AAP 바깥선 안인지" },
    { "stage": "노란 공(일반)", "age": "부록 VIII에 나이 권장 없음", "court": "정규 코트", "racket": "전체 길이 29.0인치(73.7cm) 이하(부록 II)", "watch": "아프면 멈추는 원칙을 그대로 지키는지" }
  ],
  "sources": [
    { "label": "ITF, 2026 Rules of Tennis(영문, 새 창)", "url": "https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf", "note": "제1조 정규 코트 크기, 부록 VIII 공 단계별 권장 나이·코트·라켓 길이, 부록 II 라켓 길이·너비 상한" },
    { "label": "ITF, Tennis Play and Stay(영문, 새 창)", "url": "https://www.world.tennis/en/growing-the-game/itf-tennis-play-and-stay/", "note": "첫 수업부터 서브·랠리·점수, 느린 공, 공 속도 추정치(날짜 표기 없음)" },
    { "label": "NHS, Physical activity guidelines for children and young people(영문, 새 창)", "url": "https://www.nhs.uk/live-well/exercise/physical-activity-guidelines-children-and-young-people/", "note": "한 주 평균 하루 60분, 두 종류 활동(2024년 10월 23일 검토)" },
    { "label": "AAP HealthyChildren, Preventing Overuse Injuries in Young Athletes(영문, 새 창)", "url": "https://www.healthychildren.org/English/health-issues/injuries-emergencies/sports-injuries/pages/Preventing-Overuse-Injuries.aspx", "note": "주 5~6일 초과 요구 금지, 종목별 1년 2~3개월 휴식(2024년 1월 22일 갱신)" },
    { "label": "AAP HealthyChildren, After a Sports Injury: When to See the Doctor(영문, 새 창)", "url": "https://healthychildren.org/English/health-issues/injuries-emergencies/sports-injuries/Pages/After-a-Sports-Injury-When-to-See-the-Doctor.aspx", "note": "가까운 응급실로 가야 하는 일곱 가지 신호(2024년 1월 17일 갱신)" },
    { "label": "AAOS OrthoInfo, A Guide to Safety for Young Athletes(영문, 새 창)", "url": "https://www.orthoinfo.org/staying-healthy/a-guide-to-safety-for-young-athletes", "note": "1년 내내 한 종목 피하기, 통증 참게 하지 않기, 과사용 신호 네 가지, 진찰 기준(검토일 표기 없음)" }
  ],
  "checklist": [
    "아이가 지금 어떤 공 단계로 치는지 코치에게 확인했다.",
    "라켓 길이가 그 공 단계의 ITF 권장 범위 안인지 확인했다.",
    "한 주 활동에 테니스 말고 다른 운동이나 놀이도 들어 있다.",
    "아이가 아프다고 하면 그날은 멈추기로 코치와 약속했다."
  ],
  "faq": [
    { "question": "단계마다 몇 달씩 걸리나요?", "answer": "이번에 확인한 ITF·NHS·AAP·AAOS 자료에는 단계별 기간 기준이 없었습니다. 아이마다 다르니 코치와 상의하세요." },
    { "question": "나이별로 몇 시간 훈련해야 하나요?", "answer": "테니스 전용 공식 시간 기준은 확인하지 못했습니다. NHS는 한 주 평균 하루 60분 이상의 활동을 권하고, AAP는 주 5~6일을 넘게 운동·훈련을 요구하지 말라고 합니다." },
    { "question": "10살이면 초록 공으로 옮겨야 하나요?", "answer": "꼭 그렇지 않습니다. ITF 규칙은 초록 공을 9~10세 '상급 선수'에게 권장하며, 이는 대회용 권장 범위입니다." }
  ] as Array<{ question: string; answer: string }>,
  "nextAction": "이번 주에는 아이가 쓰는 공 단계와 라켓 길이를 위 표와 비교하고, 아플 때 멈추는 약속을 코치와 확인해 보세요. 위 응급 신호 일곱 가지는 코치와도 함께 공유해 두세요(편집부 권고)."
} as const;

export default function Page() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-12">
      <article className="rounded-3xl border border-black/5 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-gray-900">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-emerald-600">Training</p>
        <h1 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white">주니어 테니스 성장 로드맵: 공 단계별로 보는 순서와 멈춤 신호</h1>
        <p className="mb-6 text-base leading-7 text-gray-600 dark:text-gray-300">ITF 규칙의 공 단계, NHS·AAP 활동 기준, AAOS 과사용 신호로 주니어 테니스의 순서를 정리합니다.</p>

        <div className="mb-8 rounded-2xl bg-emerald-50 p-6 dark:bg-emerald-950/30">
          <h2 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white">핵심 요약</h2>
          <p className="leading-7 text-gray-700 dark:text-gray-300">{content.intro}</p>
          <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-400">{content.summaryBox}</p>
        </div>

        <section className="mb-10">
          <h2 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-white">이 글에서 먼저 가져갈 것</h2>
          <ul className="space-y-3 text-gray-700 dark:text-gray-300">
            {content.keyPoints.map((item) => (
              <li key={item} className="rounded-xl border border-gray-100 px-4 py-3 dark:border-gray-800">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-white">공 단계별 로드맵 표</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-700 dark:text-gray-300">
              <caption className="mb-2 text-left text-sm text-gray-600 dark:text-gray-400">ITF 2026년 규칙 부록 VIII·II 수치와 편집부가 덧붙인 확인 항목</caption>
              <thead>
                <tr>
                  <th scope="col" className="border-b px-3 py-2">공 단계</th>
                  <th scope="col" className="border-b px-3 py-2">규칙상 권장 나이</th>
                  <th scope="col" className="border-b px-3 py-2">코트</th>
                  <th scope="col" className="border-b px-3 py-2">라켓 길이</th>
                  <th scope="col" className="border-b px-3 py-2">부모가 볼 것(편집부)</th>
                </tr>
              </thead>
              <tbody>
                {content.stageTable.map((row) => (
                  <tr key={row.stage}>
                    <th scope="row" className="border-b px-3 py-2 font-semibold">{row.stage}</th>
                    <td className="border-b px-3 py-2">{row.age}</td>
                    <td className="border-b px-3 py-2">{row.court}</td>
                    <td className="border-b px-3 py-2">{row.racket}</td>
                    <td className="border-b px-3 py-2">{row.watch}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="space-y-10">
          {content.sections.map((section) => (
            <section key={section.id} id={section.id}>
              <h2 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-white">{section.title}</h2>
              <div className="space-y-4">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="leading-7 text-gray-700 dark:text-gray-300">
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-red-100 p-5 dark:border-red-900/40">
          <h3 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white">가까운 응급실로 가야 하는 신호(AAP)</h3>
          <ul className="list-disc space-y-2 pl-5 text-gray-700 dark:text-gray-300">
            {content.emergencySigns.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-400">이 글은 진단이나 치료를 대신하지 않습니다.</p>
        </div>

        <section className="mt-10 rounded-2xl border border-emerald-100 bg-white p-6 dark:border-emerald-900/40 dark:bg-gray-950">
          <h2 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-white">실전 체크리스트</h2>
          <ul className="space-y-3 text-gray-700 dark:text-gray-300">
            {content.checklist.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-emerald-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {content.faq.length > 0 && (
          <section className="mt-10">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-white">자주 묻는 질문</h2>
            <div className="space-y-4">
              {content.faq.map((item) => (
              <div key={item.question} className="rounded-2xl border border-gray-100 p-5 dark:border-gray-800">
                <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">{item.question}</h3>
                <p className="leading-7 text-gray-700 dark:text-gray-300">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>
        )}

        <section className="mt-10">
          <h2 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-white">참고한 자료</h2>
          <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
            {content.sources.map((source) => (
              <li key={source.url}>
                <a href={source.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-emerald-700 underline dark:text-emerald-400">
                  {source.label}
                </a>
                : {source.note}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">모든 자료는 2026년 12월 24일에 확인했습니다. '부모가 볼 것' 열과 '편집부 권고' 문장은 위 자료를 옮긴 편집부 판단입니다.</p>
        </section>

        <div className="mt-10 rounded-2xl bg-emerald-50 p-5 dark:bg-emerald-950/30">
          <h2 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">다음 액션</h2>
          <p className="text-sm leading-6 text-gray-700 dark:text-gray-300">{content.nextAction}</p>
        </div>
      </article>
    </div>
  );
}
