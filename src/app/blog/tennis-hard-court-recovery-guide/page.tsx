import type { Metadata } from "next";
import YmylDisclaimer from "@/components/YmylDisclaimer";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://tennisfrens.com";

export const metadata: Metadata = {
  title: "하드코트 경기 뒤 몸 점검표: 그날 밤부터 일주일까지",
  description: "하드코트에서 친 뒤 그날 밤, 다음 날, 5일 이후에 무엇을 확인할지 NHS·Cleveland Clinic·AAOS 자료로 정리했습니다. 회복을 앞당긴다고 약속하지 않으며, 다쳤을 때의 NHS 111·999 기준을 함께 담았습니다.",
  alternates: {
    canonical: `${siteUrl}/blog/tennis-hard-court-recovery-guide`,
  },
  openGraph: {
    title: "하드코트 경기 뒤 몸 점검표: 그날 밤부터 일주일까지",
    description: "하드코트에서 친 뒤 그날 밤, 다음 날, 5일 이후에 무엇을 확인할지 NHS·Cleveland Clinic·AAOS 자료로 정리했습니다. 회복을 앞당긴다고 약속하지 않으며, 다쳤을 때의 NHS 111·999 기준을 함께 담았습니다.",
    url: `${siteUrl}/blog/tennis-hard-court-recovery-guide`,
    type: "article",
    siteName: "TennisFriends",
    locale: "ko_KR",
    modifiedTime: "2026-12-25T09:00:00+09:00",
  },
};

const content = {
  "intro": "하드코트에서 친 뒤에는 '언제, 어디가, 어떻게' 아픈지를 날짜별로 확인하는 것이 먼저입니다. 다음 날 뻐근함은 흔한 근육통일 수 있지만(Cleveland Clinic), 치는 도중 접질리거나 갑자기 아팠다면 NHS 염좌·근육 손상 기준을 따릅니다. AAOS는 바닥이 딱딱한 하드코트에 대해 별도의 주의를 적고 있습니다.",
  "summaryBox": "이 글은 하드코트 경기 뒤 회복을 빠르게 해 주는 방법을 약속하지 않습니다. 예전 글의 근거 없는 루틴과 수치는 뺐습니다. 모든 자료는 2026년 12월 24일에 확인했습니다.",
  "keyPoints": [
    "치는 도중 아프면 그날 테니스는 그만둡니다(편집부 원칙).",
    "근육통은 운동 뒤 1~3일에 시작되고 5일을 넘기는 경우가 드뭅니다(Cleveland Clinic).",
    "AAOS는 딱딱한 하드코트에서 칠 때 허리 부상을 막기 위해 충격을 흡수하는 뒤꿈치 깔창을 쓰라고 하고, 발목 부상을 막기 위해 잘 받쳐 주는 테니스화를 신으라고 합니다."
  ],
  "tableTitle": "날짜별 몸 점검표",
  "tableCaption": "하드코트 경기 뒤 날짜별 점검표(시점별 근거는 표의 근거 칸, 점검 문장은 편집부 정리)",
  "tableHead": [
    "시점",
    "확인할 것",
    "근거",
    "이렇다면"
  ],
  "tableRows": [
    [
      "경기 중",
      "접질림, '뚝' 소리, 갑자기 생긴 통증",
      "NHS 염좌·근육 손상",
      "그날은 그만두고 PRICE, 아래 111·999 기준 확인. 다음 경기는 진료 기준에 해당하는 항목이 없는지 먼저 확인한 뒤 정함(편집부 예시)"
    ],
    [
      "그날 밤",
      "붓기·멍, 체중을 실을 수 있는지",
      "NHS 염좌·근육 손상",
      "붓기나 멍이 많거나 점점 심해지거나, 체중을 전혀 싣지 못하거나 몇 걸음 넘게 걷지 못하면 111 기준에 해당"
    ],
    [
      "다음 날~3일",
      "허벅지·종아리 등의 뻐근함, 누르면 아픔, 뻣뻣함",
      "Cleveland Clinic 근육통",
      "근육통이면 휴식과 가벼운 움직임. 휴식해도 나아지지 않거나, 날카롭고 계속되는 통증, 심한 붓기, 진하거나 피가 섞인 소변이 있으면 진료. 다음 경기 전 걷기와 계단에서 아프지 않은지 확인(편집부 예시)"
    ],
    [
      "5일 이후",
      "뻐근함이 남아 있는지",
      "Cleveland Clinic 근육통",
      "일주일 넘게 가면 진료(부상일 수 있음). 남아 있는 동안은 다음 경기를 미루거나 짧게 잡음(편집부 예시)"
    ],
    [
      "다음 하드코트 전",
      "신발과 깔창, 코트 상태",
      "AAOS·SMA",
      "받쳐 주는 테니스화, 뒤꿈치 깔창, 코트 바닥 점검"
    ]
  ],
  "sections": [
    {
      "id": "surface",
      "title": "하드코트에 대해 자료가 말하는 것",
      "paragraphs": [
        "AAOS 테니스 부상 예방 안내는 시멘트, 아스팔트, 합성 코트처럼 탄력이 없는 딱딱한 코트에서는 가능하면 치지 말라고 하고, 하드코트에서 칠 때는 허리 부상을 막기 위해 충격을 흡수하는 뒤꿈치 깔창을 쓰라고 합니다. 또 발 앞쪽으로 착지하면 아킬레스건을 다칠 수 있으니 피하라고 합니다.",
        "호주스포츠의학회(SMA) 테니스 안내(1999년 작성, 2008년 개정)는 테니스에서 가장 흔한 부상을 발목·무릎·허벅지 같은 하체 부상으로 설명하고, 코트 바닥이 좋은 상태인지 점검하고 신발은 전문가의 조언을 받으라고 합니다. 하드코트가 다른 코트보다 몸에 얼마나 더 부담을 주는지 수치로 말하는 자료는 이번에 확인하지 못했습니다."
      ]
    },
    {
      "id": "soreness",
      "title": "다음 날 뻐근함이 근육통일 때",
      "paragraphs": [
        "Cleveland Clinic은 근육통만을 위한 특별한 치료는 없고 휴식이 기본이라고 하며, 온찜질이나 냉찜질, 마사지나 폼롤러, 가벼운 움직임, 일반의약품 진통제, 충분한 수분 섭취를 집에서 해 볼 수 있는 방법으로 듭니다. 근육통을 늘 막을 수는 없지만 워밍업, 천천히 시작하기, 쿨다운으로 위험을 낮출 수 있다고 설명합니다.",
        "Cleveland Clinic은 휴식해도 나아지지 않는 근육통이면 진료를 받으라고 하며, 특히 통증이 일주일 넘게 갈 때, 통증이 날카롭고 계속될 때, 근육 주변이 심하게 부을 때, 소변이 평소와 달리 진하거나 피가 섞여 있을 때의 네 가지를 진료 신호로 듭니다. 하나라도 해당하면 다음 경기를 잡기 전에 진료를 받으세요."
      ]
    },
    {
      "id": "injury",
      "title": "치는 도중 다쳤을 때",
      "paragraphs": [
        "NHS 염좌·근육 손상 안내는 첫 2~3일 동안 보호(보호대나 발목을 받쳐 주는 신발 등으로 다친 곳 보호), 휴식(운동과 활동을 멈추고 다친 곳에 체중을 싣지 않기), 냉찜질(얼음팩이나 냉동 채소를 수건에 싸서 한 번에 최대 20분, 2~3시간마다), 압박(낮 동안 붕대로 감아 받치기), 올리기(가능한 한 베개 위에 올려 두기)를 안내합니다. 대부분 2주 뒤면 나아지지만, 더 다칠 위험이 있으니 달리기 같은 힘든 운동은 최대 8주까지 피하라고 합니다. 스스로 처치했는데도 심해지거나 나아지지 않으면 GP(동네 의원)를 찾으라고 합니다.",
        "SMA는 다친 선수는 자격을 갖춘 응급처치 인력이나 스포츠의학 전문가에게 빨리 도움을 받고, 완전히 재활한 뒤 경기에 복귀하라고 합니다."
      ]
    }
  ],
  "careGroups": [
    {
      "title": "오늘 안에 진료를 받을 신호(NHS 111 기준, 다쳤을 때)",
      "lead": "NHS 염좌·근육 손상 안내는 다음 중 하나라도 해당하면 111에 연락하거나 긴급 치료 센터에 가라고 합니다. 한국에는 같은 제도가 없으니 당일 진료가 가능한 의료기관을 찾으세요(편집부 안내).",
      "items": [
        "많이 아프거나, 통증이 점점 심해진다",
        "붓기나 멍이 많거나, 붓기나 멍이 점점 심해진다",
        "다친 쪽에 체중을 전혀 싣지 못하거나, 몇 걸음 넘게 걷지 못한다",
        "매우 뻣뻣하거나, 움직이기 어렵다",
        "스스로 처치했는데도 나아지는 느낌이 없다",
        "다친 데다 체온이 매우 높거나, 덥거나 춥거나 떨린다(감염일 수 있음)"
      ],
      "note": ""
    },
    {
      "title": "바로 119에 전화하거나 응급실로 갈 신호(NHS 999 기준)",
      "lead": "같은 자료는 다음 중 하나라도 해당하면 999에 전화하거나 응급실로 가라고 합니다(한국은 119).",
      "items": [
        "다칠 때 '뚝' 하는 소리를 들었다",
        "다친 부위의 모양이 변했거나, 이상한 각도로 꺾여 있다",
        "다친 부위에 감각이 없거나, 따끔거리거나, 저린 느낌이 있다",
        "다친 부위 주변 피부색이 파랗거나 회색으로 변하는 등 달라졌거나, 만지면 차갑다"
      ],
      "note": "NHS는 이 경우 뼈가 부러졌을 수 있어 엑스레이가 필요하다고 덧붙입니다. 직접 운전해서 가지 말고 다른 사람에게 운전을 부탁하거나 구급차를 부르고, 복용 중인 약이 있으면 가져가라고 합니다."
    }
  ],
  "checklist": [
    "치는 도중 아프면 그날은 그만뒀다.",
    "그날 밤 붓기·멍과 체중을 실을 수 있는지 확인했다.",
    "다음 날 뻐근함이 5일 넘게 가는지, 날카로운 통증으로 바뀌는지 지켜봤다.",
    "다음 하드코트 전에 신발과 깔창 상태를 확인했다."
  ],
  "faq": [
    {
      "question": "하드코트에서 친 다음 날 종아리가 뻐근한데 또 쳐도 되나요?",
      "answer": "Cleveland Clinic은 근육통의 기본 대처를 휴식으로 설명합니다. 치는 도중 아프면 그날은 그만두세요. 휴식해도 나아지지 않거나, 날카롭고 계속되는 통증이나 심한 붓기가 있으면 치지 말고 진료를 받으세요."
    },
    {
      "question": "뒤꿈치 깔창을 쓰면 무릎이나 허리 부상이 안 생기나요?",
      "answer": "그렇게 약속할 수 없습니다. AAOS는 하드코트에서 허리 부상을 막기 위해 충격을 흡수하는 뒤꿈치 깔창을 쓰라고 권하지만, 효과의 크기는 설명하지 않습니다."
    },
    {
      "question": "얼음찜질은 얼마나 하나요?",
      "answer": "다쳤을 때 NHS는 얼음팩이나 냉동 채소를 수건에 싸서 한 번에 최대 20분, 2~3시간마다 대라고 합니다."
    }
  ],
  "sources": [
    {
      "label": "AAOS OrthoInfo, Tennis Injury Prevention(영문, 새 창)",
      "url": "https://www.orthoinfo.org/staying-healthy/sports-injury-prevention/tennis-injury-prevention",
      "note": "3~5분 몸 데우기 후 스트레칭 30초, 차가운 근육, 신발, 하드코트와 뒤꿈치 깔창, 서브 자세(검토일 표기 없음)"
    },
    {
      "label": "Cleveland Clinic, Delayed Onset Muscle Soreness(영문, 새 창)",
      "url": "https://my.clevelandclinic.org/health/diseases/delayed-onset-muscle-soreness",
      "note": "근육통의 시작 시점과 지속 기간, 휴식해도 나아지지 않을 때와 진료가 필요한 네 가지 신호(2025년 12월 19일 갱신)"
    },
    {
      "label": "NHS, Sprains and strains(영문, 새 창)",
      "url": "https://www.nhs.uk/conditions/sprains-and-strains/",
      "note": "PRICE, 회복 기간, 111·999 기준과 각주(2024년 4월 23일 검토, 다음 검토 2027년 4월)"
    },
    {
      "label": "호주스포츠의학회(SMA), Tennis(영문, 새 창)",
      "url": "https://sma.org.au/resources-advice/tennis",
      "note": "테니스에서 흔한 부상 부위, 워밍업·스트레칭·쿨다운, 테니스에 맞춘 컨디셔닝, 신발 조언, 코트 점검(1999년 작성, 2008년 개정)"
    }
  ],
  "sourceNote": "모든 자료는 2026년 12월 24일에 확인했습니다. 날짜별 점검 문장과 '편집부 원칙·예시' 문장은 위 자료를 바탕으로 한 편집부 정리입니다.",
  "nextAction": "다음 하드코트 경기 뒤에는 표의 시점별로 한 줄씩 적어 보고, 진료 기준에 해당하는 항목이 있으면 다음 경기보다 진료를 먼저 잡으세요(편집부 권고)."
} as const;

export default function Page() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-12">
      <article className="rounded-3xl border border-black/5 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-gray-900">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-emerald-600">Recovery</p>
        <h1 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white">하드코트 경기 뒤 몸 점검표: 그날 밤부터 일주일까지</h1>
        <YmylDisclaimer topic="medical" />
        <p className="mb-6 text-base leading-7 text-gray-600 dark:text-gray-300">하드코트에서 친 뒤 그날 밤부터 일주일까지 시점별로 무엇을 확인할지 정리했습니다.</p>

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
          <h2 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-white">{content.tableTitle}</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-700 dark:text-gray-300">
              <caption className="mb-2 text-left text-sm text-gray-600 dark:text-gray-400">{content.tableCaption}</caption>
              <thead>
                <tr>
                  {content.tableHead.map((head) => (
                    <th key={head} scope="col" className="border-b px-3 py-2">{head}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {content.tableRows.map((row) => (
                  <tr key={row[0]}>
                    <th scope="row" className="border-b px-3 py-2 font-semibold">{row[0]}</th>
                    {row.slice(1).map((cell) => (
                      <td key={cell} className="border-b px-3 py-2">{cell}</td>
                    ))}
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

        <section className="mt-10">
          <h2 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-white">이럴 땐 운동을 멈추고 진료를 받으세요</h2>
          {content.careGroups.map((group) => (
            <div key={group.title} className="mt-6 rounded-2xl border border-red-100 p-5 dark:border-red-900/40">
              <h3 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white">{group.title}</h3>
              <p className="mb-3 leading-7 text-gray-700 dark:text-gray-300">{group.lead}</p>
              <ul className="list-disc space-y-2 pl-5 text-gray-700 dark:text-gray-300">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {group.note ? <p className="mt-3 text-sm leading-6 text-gray-700 dark:text-gray-300">{group.note}</p> : null}
            </div>
          ))}
        </section>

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
          <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">{content.sourceNote}</p>
        </section>

        <div className="mt-10 rounded-2xl bg-emerald-50 p-5 dark:bg-emerald-950/30">
          <h2 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">다음 액션</h2>
          <p className="text-sm leading-6 text-gray-700 dark:text-gray-300">{content.nextAction}</p>
        </div>
      </article>
    </div>
  );
}
