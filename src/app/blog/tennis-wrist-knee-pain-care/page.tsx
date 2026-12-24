import type { Metadata } from "next";
import YmylDisclaimer from "@/components/YmylDisclaimer";

export const metadata: Metadata = {
  title: "테니스 후 손목·무릎 통증: NHS 기준으로 보는 자가관리와 진료 신호",
  description: "테니스를 친 뒤 손목이나 무릎이 아플 때 NHS가 안내하는 자가관리와 GP·111 진료 기준을 부위별 표로 정리했습니다. 원인을 진단하거나 보호대·스트레칭으로 막아 준다고 약속하지 않으며, 치는 도중 아프면 그날은 그만둡니다.",
  keywords: ["손목 통증", "무릎 통증", "테니스 부상", "진료 기준", "자가관리"],
  alternates: {
    canonical: 'https://tennisfrens.com/blog/tennis-wrist-knee-pain-care',
  },
  openGraph: {
    title: "테니스 후 손목·무릎 통증: NHS 기준으로 보는 자가관리와 진료 신호",
    description: "테니스를 친 뒤 손목이나 무릎이 아플 때 NHS가 안내하는 자가관리와 GP·111 진료 기준을 부위별 표로 정리했습니다. 원인을 진단하거나 보호대·스트레칭으로 막아 준다고 약속하지 않으며, 치는 도중 아프면 그날은 그만둡니다.",
    url: 'https://tennisfrens.com/blog/tennis-wrist-knee-pain-care',
    siteName: 'TennisFriends',
    locale: 'ko_KR',
    type: 'article',
    modifiedTime: '2026-12-25T09:00:00+09:00',
  },
  twitter: {
    card: 'summary_large_image',
    title: "테니스 후 손목·무릎 통증: NHS 기준으로 보는 자가관리와 진료 신호",
    description: "테니스를 친 뒤 손목이나 무릎이 아플 때 NHS가 안내하는 자가관리와 GP·111 진료 기준을 부위별 표로 정리했습니다. 원인을 진단하거나 보호대·스트레칭으로 막아 준다고 약속하지 않으며, 치는 도중 아프면 그날은 그만둡니다.",
  },
  robots: {
    index: false,
    follow: true,
  },
};

const content = {
  "intro": "테니스를 친 뒤 손목이나 무릎이 아프면 먼저 그날 테니스를 멈추고, NHS가 안내하는 자가관리를 하면서 진료가 필요한 신호가 있는지 확인합니다. 이 글은 NHS 손목 통증·무릎 통증 안내를 부위별 표로 옮겼고, 치다가 접질리거나 다친 경우는 NHS 염좌·근육 손상 기준을 따로 적었습니다.",
  "summaryBox": "통증의 원인은 이 글로 판단할 수 없습니다. 예전 글에 있던 특정 질환 이름 추정, 보호대 추천, '응급 처치가 재활 기간을 절반으로 줄인다' 같은 문장은 근거를 확인하지 못해 뺐습니다. 모든 자료는 2026년 12월 24일에 확인했습니다.",
  "keyPoints": [
    "치는 도중 손목이나 무릎이 아프면 그날 테니스는 그만둡니다(편집부 원칙).",
    "NHS는 손목 통증에 휴식, 수건에 싼 얼음팩(최대 20분, 2~3시간마다), 무거운 물건 들기와 꽉 쥐기 피하기를 안내합니다.",
    "NHS는 무릎 통증에 체중을 최대한 덜 싣기, 수건에 싼 얼음팩(최대 20분, 2~3시간마다), 진통제(파라세타몰, 이부프로펜 젤이나 알약)를 안내합니다."
  ],
  "tableTitle": "부위별 자가관리와 진료 기준",
  "tableCaption": "손목·무릎 통증의 자가관리와 진료 기준(NHS Wrist pain·Knee pain 안내 요약, GP·111 칸의 목록은 항목 하나만 해당해도 그 기준에 해당)",
  "tableHead": [
    "부위",
    "NHS가 안내하는 자가관리",
    "GP(동네 의원) 상담",
    "바로 111에 연락"
  ],
  "tableRows": [
    {
      "part": "손목",
      "selfCare": "가능하면 쉬기, 수건에 싼 얼음팩 최대 20분씩 2~3시간마다, 살살 움직이기, 진통제(파라세타몰·이부프로펜) 고려, 손이 부었으면 반지 등 빼기, 악화시키는 활동 줄이기, 특히 밤에 받쳐 주는 부목. 다친 뒤 첫 2~3일은 온찜질·뜨거운 목욕 피하기, 무거운 물건 들기와 꽉 쥐기 피하기",
      "gp": [
        "통증 때문에 평소 활동을 못 함",
        "통증이 심해지거나 자꾸 다시 생김",
        "집에서 2주 관리해도 나아지지 않음",
        "손이나 손목이 따끔거리거나 감각이 떨어짐",
        "당뇨가 있음(NHS는 당뇨가 있으면 손 문제가 더 심각할 수 있다고 설명)",
        "손목이 아프면서 열이 나고 몸이 좋지 않음",
        "손목이 아프고 따뜻하고 붓고 뻣뻣함"
      ],
      "urgent": [
        "손목 통증이 심함",
        "통증 때문에 쓰러질 것 같거나 어지럽거나 속이 메스꺼움, 또는 몸이 좋지 않거나 덥거나 춥거나 떨림",
        "다칠 때 뚝·툭 하는 소리나 갈리는 소리가 났음",
        "손목을 움직이거나 물건을 쥘 수 없음",
        "손목 모양이나 색이 변함",
        "손목에 매우 아프거나 뜨겁거나 붉은 혹이 있음(갈색·검은 피부에서는 붉은 기가 잘 보이지 않을 수 있음)",
        "손 일부나 전체의 감각이 없어짐"
      ]
    },
    {
      "part": "무릎",
      "selfCare": "무릎에 체중을 최대한 덜 싣기(오래 서 있지 않기 등), 수건에 싼 얼음팩이나 냉동 완두콩을 최대 20분씩 2~3시간마다, 파라세타몰이나 이부프로펜 젤·알약 같은 진통제",
      "gp": [
        "무릎 통증이 몇 주 안에 나아지지 않음"
      ],
      "urgent": [
        "무릎이 매우 아픔",
        "무릎을 움직이지 못하거나 체중을 전혀 싣지 못함",
        "무릎이 심하게 붓거나 모양이 변함",
        "무릎이 걸리거나, 힘이 빠지며 꺾이거나, 아프게 딸깍거림(아프지 않은 딸깍거림은 정상)",
        "체온이 매우 높거나 덥거나 춥거나 떨리면서, 무릎 주변이 붉거나 뜨거움(감염일 수 있음)"
      ]
    }
  ],
  "sections": [
    {
      "id": "why",
      "title": "테니스에서 손목·무릎이 자주 거론되는 이유",
      "paragraphs": [
        "호주스포츠의학회(SMA) 테니스 안내(1999년 작성, 2008년 개정)는 테니스에서 가장 흔한 부상을 발목·무릎·허벅지 같은 하체 부상으로 설명하며, 전력 질주와 멈추기, 방향 전환, 반복되는 충격이 원인이라고 합니다. 팔꿈치·어깨·손목 같은 상체 부상은 빠르고 반복되는 팔 동작에서 오는 과사용 부상이 많다고 설명합니다.",
        "NHS 무릎 통증 안내의 원인 표에는 '무릎뼈와 정강이 사이의 통증, 흔히 반복적인 달리기나 점프로 생김'이 건염(힘줄염)의 예로, '운동 중 과하게 늘리거나 많이 쓰거나 비틀어 생긴 통증'이 염좌와 근육 손상의 예로 나옵니다. NHS 손목 통증 안내의 원인 표에는 통증·붓기·멍과 함께 손목을 움직이거나 쥐기 어려운 경우가 손목 염좌의 예로 나옵니다. 이 표들은 가능성을 보여 줄 뿐이고, 원인은 진료를 통해 확인해야 합니다."
      ]
    },
    {
      "id": "record",
      "title": "부위별로 적어 둘 것(편집부 예시)",
      "paragraphs": [
        "손목: 어떤 샷(포핸드, 백핸드, 서브)에서 아팠는지, 라켓을 쥐기만 해도 아픈지, 넘어지며 손을 짚었는지, 아픈 시점이 치는 도중인지 다음 날인지를 적습니다.",
        "무릎: 방향 전환, 멈추기, 점프 뒤 착지 가운데 어느 때 아팠는지, 계단을 오르내릴 때도 아픈지, 붓기나 딸깍거림이 있었는지, 아픈 시점이 치는 도중인지 다음 날인지를 적습니다. 이 기록은 원인을 판단하는 도구가 아니라, 진료를 받을 때 설명하기 위한 메모입니다."
      ]
    },
    {
      "id": "injury",
      "title": "치다가 접질리거나 다쳤다면",
      "paragraphs": [
        "넘어지면서 손을 짚었거나 무릎을 비틀었다면 그날 테니스는 그만두고 NHS 염좌·근육 손상 안내를 따릅니다. NHS는 첫 2~3일 동안 보호(보호대나 발목을 받쳐 주는 신발 등으로 다친 곳 보호), 휴식(운동과 활동을 멈추고 다친 곳에 체중을 싣지 않기), 냉찜질(얼음팩이나 냉동 채소를 수건에 싸서 한 번에 최대 20분, 2~3시간마다), 압박(낮 동안 붕대로 감아 받치기), 올리기(가능한 한 베개 위에 올려 두기)를 안내합니다. 또 처음 이틀 정도는 붓기를 줄이기 위해 온찜질·뜨거운 목욕, 술, 마사지를 피하라고 합니다.",
        "NHS는 대부분의 염좌와 근육 손상이 2주 뒤면 나아지지만, 더 다칠 위험이 있으니 달리기 같은 힘든 운동은 최대 8주까지 피하라고 합니다. 심한 경우는 몇 달이 걸릴 수 있다고 합니다. 아래 111·999 기준은 이렇게 다쳤을 때의 기준입니다."
      ]
    },
    {
      "id": "return",
      "title": "다시 코트에 나갈 때",
      "paragraphs": [
        "SMA는 부상은 완전히 재활한 뒤에 경기에 복귀하라고 합니다. 복귀 시점은 진료를 받았다면 의료진과 정하고, 첫날은 짧게 쳐 보면서 통증이 다시 나면 그날은 그만두는 편이 안전합니다(편집부 권고).",
        "보호대, 그립 두께, 풋워크가 손목·무릎 통증을 막아 준다는 근거는 이번에 확인한 자료에 없습니다. NHS 손목 통증 안내는 받쳐 주는 부목을 자가관리 방법으로 들고, 어떤 부목이 맞는지는 약사에게 물어보라고 합니다."
      ]
    }
  ],
  "careGroups": [
    {
      "title": "손목·무릎 통증의 진료 기준(NHS)",
      "lead": "위 표의 GP·111 칸이 NHS 손목 통증·무릎 통증 안내의 진료 기준입니다. 하나라도 해당하면 그 기준을 따르세요. 한국에는 111 같은 제도가 없으니 111 칸에 해당하면 당일 진료가 가능한 의료기관을 찾으세요(편집부 안내). 두 안내 모두 999 목록은 따로 없습니다.",
      "items": [
        "손목: 표의 GP 칸 7가지, 111 칸 7가지 중 하나라도 해당",
        "무릎: 표의 GP 칸 1가지, 111 칸 5가지 중 하나라도 해당"
      ],
      "note": ""
    },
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
    "치는 도중 손목이나 무릎이 아프면 그날은 그만뒀다.",
    "얼음팩은 수건에 싸서 한 번에 20분을 넘기지 않았다.",
    "표의 GP·111 칸에 해당하는 항목이 있는지 확인했다.",
    "다쳤다면 언제, 어떤 동작에서 아팠는지 적어 진료 때 설명할 수 있게 했다."
  ],
  "faq": [
    {
      "question": "손목이 시큰거리는데 보호대를 차고 계속 쳐도 되나요?",
      "answer": "치는 도중 아프면 그날은 그만두세요. NHS 손목 통증 안내는 받쳐 주는 부목을 자가관리 방법으로 들지만, 통증을 참고 계속 치라는 뜻은 아닙니다. 집에서 2주 관리해도 나아지지 않으면 GP 상담 기준에 해당합니다."
    },
    {
      "question": "무릎에서 딸깍 소리가 나요. 병원에 가야 하나요?",
      "answer": "NHS는 아프지 않은 딸깍거림은 정상이라고 하고, 무릎이 걸리거나 힘이 빠지며 꺾이거나 아프게 딸깍거리면 바로 111에 연락하라고 합니다."
    },
    {
      "question": "냉찜질과 온찜질 중 무엇을 하나요?",
      "answer": "NHS는 손목과 무릎 모두 수건에 싼 얼음팩을 최대 20분씩 2~3시간마다 대라고 하고, 손목은 다친 뒤 첫 2~3일 동안 온찜질과 뜨거운 목욕을 피하라고 합니다."
    }
  ],
  "sources": [
    {
      "label": "NHS, Wrist pain(영문, 새 창)",
      "url": "https://www.nhs.uk/symptoms/hand-pain/wrist-pain/",
      "note": "원인 표, 스스로 할 수 있는 일과 피할 일, GP·111 기준(2025년 11월 5일 검토)"
    },
    {
      "label": "NHS, Knee pain(영문, 새 창)",
      "url": "https://www.nhs.uk/symptoms/knee-pain/",
      "note": "원인 표, 스스로 할 수 있는 일, GP·111 기준(2023년 12월 21일 검토, 다음 검토 예정일 2026년 12월 21일)"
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
  "sourceNote": "모든 자료는 2026년 12월 24일에 확인했습니다. NHS 무릎 통증 안내는 다음 검토 예정일(2026년 12월 21일)이 지났지만 확인 시점에 게시된 내용을 따랐습니다. '편집부 원칙·권고·안내' 문장은 위 자료를 바탕으로 한 편집부 정리입니다.",
  "nextAction": "다음에 손목이나 무릎이 아프면 표에서 해당 부위 줄을 먼저 보고, GP·111 칸에 해당하는 항목이 없을 때만 자가관리를 하세요. 아픈 날짜와 동작을 적어 두면 진료 때 도움이 됩니다(편집부 권고)."
} as const;

export default function BlogPost() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-12">
      <article className="rounded-3xl border border-black/5 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-gray-900">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-emerald-600">Health</p>
        <h1 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white">테니스 후 손목·무릎 통증: NHS 기준으로 보는 자가관리와 진료 신호</h1>
        <YmylDisclaimer topic="medical" />
        <p className="mb-6 text-base leading-7 text-gray-600 dark:text-gray-300">2026년 1월 24일 게시, 2026년 12월 25일 업데이트. 손목과 무릎을 나눠 NHS 자가관리와 진료 기준을 한 표에 모았습니다.</p>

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
                  <tr key={row.part}>
                    <th scope="row" className="border-b px-3 py-2 align-top font-semibold">{row.part}</th>
                    <td className="border-b px-3 py-2 align-top">{row.selfCare}</td>
                    <td className="border-b px-3 py-2 align-top">
                      <ul className="list-disc space-y-1 pl-4">
                        {row.gp.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </td>
                    <td className="border-b px-3 py-2 align-top">
                      <ul className="list-disc space-y-1 pl-4">
                        {row.urgent.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </td>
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
