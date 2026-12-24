import type { Metadata } from "next";
import YmylDisclaimer from "@/components/YmylDisclaimer";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://tennisfrens.com";

export const metadata: Metadata = {
  title: "경기 후 쿨다운 스트레칭 루틴: 부위별 카드와 멈추는 기준",
  description: "테니스 경기 뒤 걷기로 정리한 다음 종아리·허벅지·엉덩이·어깨를 반동 없이 늘리는 부위별 카드를 미국심장협회·Mayo Clinic 자료로 정리하고, NHS 기준으로 진료가 필요한 신호를 덧붙였습니다. 근육통이나 부상을 막는다고 약속하지 않습니다.",
  alternates: {
    canonical: `${siteUrl}/blog/tennis-cooldown-stretching-routine`,
  },
  openGraph: {
    title: "경기 후 쿨다운 스트레칭 루틴: 부위별 카드와 멈추는 기준",
    description: "테니스 경기 뒤 걷기로 정리한 다음 종아리·허벅지·엉덩이·어깨를 반동 없이 늘리는 부위별 카드를 미국심장협회·Mayo Clinic 자료로 정리하고, NHS 기준으로 진료가 필요한 신호를 덧붙였습니다. 근육통이나 부상을 막는다고 약속하지 않습니다.",
    url: `${siteUrl}/blog/tennis-cooldown-stretching-routine`,
    type: "article",
    siteName: "TennisFriends",
    locale: "ko_KR",
  },
};

const content = {
  "intro": "경기 후 쿨다운 스트레칭은 걷기로 심박을 먼저 내린 뒤, 경기에서 많이 쓴 부위를 반동 없이 아프지 않은 범위에서 늘리는 순서로 합니다. 미국심장협회(AHA)는 걷는 속도를 5~10분 동안 줄이라고 하고, Mayo Clinic은 근육이 따뜻한 운동 뒤에 스트레칭하라고 합니다. 이 글은 그 방법을 테니스에서 많이 쓰는 부위별 카드로 옮겼습니다.",
  "summaryBox": "Mayo Clinic은 스트레칭이 운동 뒤 근육통을 줄이지 못한다는 연구도 있다고 설명합니다. 그래서 이 루틴은 다음 날 통증을 줄이거나 부상을 막아 준다고 약속하지 않습니다. 모든 자료는 2026년 12월 24일에 확인했습니다.",
  "keyPoints": [
    "순서: 먼저 5~10분 천천히 걷고(AHA·Mayo Clinic), 그다음 스트레칭합니다.",
    "방법: 한 동작 10~30초(AHA) 또는 30초 정도(Mayo Clinic), 반동 없이, 당기되 아프지 않게.",
    "치는 도중 다친 곳은 스트레칭하지 않습니다. 근육이 찡했다면 다친 근육을 늘리면 더 다칠 수 있고(Mayo Clinic), 발목을 접질렸다면 보호하고 쉽니다(NHS PRICE)."
  ],
  "stretchTable": [
    {
      "part": "종아리",
      "how": "벽을 짚고 한 발을 뒤로 빼 뒤꿈치를 바닥에 붙인 채 몸을 앞으로",
      "hold": "10~30초, 좌우",
      "stop": "당김이 아니라 찌르는 통증이면 그만"
    },
    {
      "part": "허벅지 뒤",
      "how": "한 발 뒤꿈치를 낮은 곳에 올리고 허리를 편 채 상체를 살짝 숙이기",
      "hold": "10~30초, 좌우",
      "stop": "허리나 다리가 저리면 그만"
    },
    {
      "part": "허벅지 앞",
      "how": "한 손으로 벽을 짚고 다른 손으로 발목을 잡아 뒤꿈치를 엉덩이 쪽으로",
      "hold": "10~30초, 좌우",
      "stop": "무릎에 통증이 오면 그만"
    },
    {
      "part": "엉덩이",
      "how": "앉아서 한쪽 발목을 반대쪽 무릎 위에 올리고 상체를 천천히 앞으로",
      "hold": "10~30초, 좌우",
      "stop": "고관절 앞쪽이 아프면 그만"
    },
    {
      "part": "어깨 뒤",
      "how": "한 팔을 가슴 앞으로 뻗어 반대 팔로 가볍게 당기기",
      "hold": "10~30초, 좌우",
      "stop": "어깨 안쪽이 아프거나 힘이 빠지면 그만"
    }
  ],
  "sections": [
    {
      "id": "why",
      "title": "쿨다운 스트레칭에 기대할 것과 기대하지 말 것",
      "paragraphs": [
        "AHA는 운동 직후에는 심장이 평소보다 빨리 뛰고 체온이 높으며 혈관이 넓어져 있어서, 갑자기 멈추면 심박과 혈압이 빠르게 떨어져 어지러울 수 있다고 설명합니다. Cleveland Clinic은 운동 뒤 스트레칭과 정리운동이 몸을 활동 상태에서 쉬는 상태로 옮기고 근육이 회복할 시간을 준다고 합니다.",
        "하지만 같은 Cleveland Clinic 자료는 근육통을 늘 막을 수는 없다고 적고, Mayo Clinic은 스트레칭이 운동 뒤 근육통을 줄이지 못한다는 연구도 있다고 설명합니다. 쿨다운 스트레칭은 몸을 천천히 정리하는 습관으로 생각하고, 다음 날 근육통이 없을 거라는 기대는 하지 않는 편이 정확합니다."
      ]
    },
    {
      "id": "how",
      "title": "카드를 쓰는 방법",
      "paragraphs": [
        "부위 선택과 동작 설명은 편집부가 테니스에서 많이 쓰는 부위를 골라 정리한 예시이며, 공식 자료가 테니스용으로 정한 동작 목록은 확인하지 못했습니다. 유지 시간은 AHA(10~30초)와 Mayo Clinic(30초 정도, 문제가 있는 부위는 60초 정도)을 따랐습니다.",
        "AHA는 늘릴 때 숨을 내쉬고 유지하는 동안 들이쉬라고 하고, 두 자료 모두 반동을 주지 말라고 합니다. Mayo Clinic은 당기는 긴장은 느껴도 통증은 없어야 하며 아프면 너무 늘린 것이라고 합니다. 다섯 부위를 다 하면 좌우 합쳐 5분 안팎이 걸립니다(편집부 계산, 동작당 30초 기준)."
      ]
    },
    {
      "id": "skip",
      "title": "오늘은 스트레칭을 건너뛸 때",
      "paragraphs": [
        "치는 도중 근육이 '찡' 했다면 그 근육은 스트레칭하지 않습니다. Mayo Clinic은 다친 근육을 스트레칭하면 더 다칠 수 있다고 경고합니다. 발목을 접질렸다면 스트레칭 대신 NHS 염좌 안내의 PRICE 첫 두 단계를 따릅니다. 보호대나 발목을 받쳐 주는 신발 등으로 다친 곳을 보호하고(보호), 운동과 활동을 멈추고 다친 곳에 체중을 싣지 않습니다(휴식). 호주스포츠의학회(SMA) 테니스 안내(1999년 작성, 2008년 개정)는 부상이나 몸 이상이 생기면 경기를 멈추고, 다친 선수는 자격을 갖춘 응급처치 인력이나 스포츠의학 전문가에게 빨리 도움을 받으라고 합니다.",
        "NHS 염좌·근육 손상 안내는 이런 경우 첫 2~3일 동안 보호, 휴식, 냉찜질, 압박, 올리기(PRICE)를 안내합니다. 아래 기준에 하나라도 해당하면 스트레칭 대신 진료를 받으세요."
      ]
    }
  ],
  "urgentSigns": [
    "많이 아프거나, 통증이 점점 심해진다",
    "붓기나 멍이 크거나, 붓기나 멍이 점점 심해진다",
    "다친 쪽에 체중을 전혀 싣지 못하거나, 몇 걸음 넘게 걷지 못한다",
    "매우 뻣뻣하거나, 움직이기 어렵다",
    "스스로 처치했는데도 나아지는 느낌이 없다",
    "다친 데다 체온이 매우 높거나, 덥거나 춥거나 떨린다(감염일 수 있음)"
  ],
  "emergencySigns": [
    "다칠 때 '뚝' 하는 소리를 들었다",
    "다친 부위의 모양이 변했거나, 이상한 각도로 꺾여 있다",
    "다친 부위에 감각이 없거나, 따끔거리거나, 저린 느낌이 있다",
    "다친 부위 주변 피부색이 파랗거나 회색으로 변하는 등 달라졌거나, 만져서 차갑다"
  ],
  "emergencyNote": "NHS는 이 경우 뼈가 부러졌을 수 있어 엑스레이가 필요하다고 덧붙입니다. 직접 운전해서 가지 말고 다른 사람에게 운전을 부탁하거나 구급차를 부르고, 복용 중인 약이 있으면 가져가라고 합니다.",
  "checklist": [
    "스트레칭 전에 5분 이상 천천히 걸었다.",
    "한 동작을 반동 없이 10~30초 유지했다.",
    "당김이 아니라 통증이 난 동작은 그만뒀다.",
    "치는 도중 다친 곳은 스트레칭하지 않고 따로 적어 뒀다."
  ],
  "faq": [
    {
      "question": "스트레칭을 하면 다음 날 근육통이 없나요?",
      "answer": "그렇게 약속할 수 없습니다. Mayo Clinic은 스트레칭이 운동 뒤 근육통을 줄이지 못한다는 연구도 있다고 하고, Cleveland Clinic은 근육통을 늘 막을 수는 없다고 합니다."
    },
    {
      "question": "경기 끝나고 바로 스트레칭해도 되나요?",
      "answer": "먼저 걸으세요. AHA는 걷는 속도를 5~10분 줄이라고 하고, Mayo Clinic은 스트레칭을 정리운동 뒤 근육이 따뜻할 때 하라고 합니다."
    },
    {
      "question": "한 동작을 60초씩 해도 되나요?",
      "answer": "Mayo Clinic은 30초 정도, 문제가 있는 부위는 60초 정도까지 유지하라고 합니다. 길게 유지해도 아프지 않은 범위여야 합니다."
    }
  ],
  "sources": [
    {
      "label": "미국심장협회(AHA), Warm Up, Cool Down(영문, 새 창)",
      "url": "https://www.heart.org/en/healthy-living/fitness/fitness-basics/warm-up-cool-down",
      "note": "걷기 5~10분, 갑자기 멈추면 어지러울 수 있음, 스트레칭 10~30초·아프지 않게·반동 금지·호흡(날짜 표기 없음)"
    },
    {
      "label": "Mayo Clinic, Aerobic exercise: How to warm up and cool down(영문, 새 창)",
      "url": "https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/exercise/art-20045517",
      "note": "정리운동 5분 정도, 걷기 5~10분 예시, 스트레칭은 정리운동 뒤(2023년 8월 31일자)"
    },
    {
      "label": "Mayo Clinic, Stretching: Focus on flexibility(영문, 새 창)",
      "url": "https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/stretching/art-20047931",
      "note": "근육통 감소 근거가 엇갈림, 30초·60초 유지, 아프면 너무 늘린 것, 다친 근육 주의(2023년 11월 18일자)"
    },
    {
      "label": "Cleveland Clinic, Delayed Onset Muscle Soreness(영문, 새 창)",
      "url": "https://my.clevelandclinic.org/health/diseases/delayed-onset-muscle-soreness",
      "note": "정리운동의 역할, 근육통은 늘 막을 수는 없음(2025년 12월 19일 갱신)"
    },
    {
      "label": "호주스포츠의학회(SMA), Tennis(영문, 새 창)",
      "url": "https://sma.org.au/resources-advice/tennis",
      "note": "다치면 멈추고 빨리 도움 받기(1999년 작성, 2008년 개정)"
    },
    {
      "label": "NHS, Sprains and strains(영문, 새 창)",
      "url": "https://www.nhs.uk/conditions/sprains-and-strains/",
      "note": "PRICE, 111·999 기준과 각주(2024년 4월 23일 검토, 다음 검토 2027년 4월)"
    }
  ],
  "nextAction": "다음 경기 뒤에는 5분 걷기부터 시작해 위 카드의 다섯 부위를 한 번씩 해 보고, 통증이 난 동작이 있었다면 그 부위와 시점을 적어 두세요(편집부 권고)."
} as const;

export default function Page() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-12">
      <article className="rounded-3xl border border-black/5 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-gray-900">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-emerald-600">Recovery</p>
        <h1 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white">경기 후 쿨다운 스트레칭 루틴: 부위별 카드와 멈추는 기준</h1>
        <YmylDisclaimer topic="fitness" />
        <p className="mb-6 text-base leading-7 text-gray-600 dark:text-gray-300">걷기로 먼저 정리하고, 많이 쓴 부위를 반동 없이 아프지 않게 늘리는 순서를 부위별 카드로 정리했습니다.</p>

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
          <h2 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-white">부위별 스트레칭 카드</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-700 dark:text-gray-300">
              <caption className="mb-2 text-left text-sm text-gray-600 dark:text-gray-400">부위별 쿨다운 스트레칭 카드 (부위·동작·부위별 중단 신호는 편집부 예시, 유지 시간과 아프면 그만하는 원칙은 AHA·Mayo Clinic 기준)</caption>
              <thead>
                <tr>
                  <th scope="col" className="border-b px-3 py-2">부위</th>
                  <th scope="col" className="border-b px-3 py-2">동작(편집부 예시)</th>
                  <th scope="col" className="border-b px-3 py-2">유지</th>
                  <th scope="col" className="border-b px-3 py-2">이럴 때 그만</th>
                </tr>
              </thead>
              <tbody>
                {content.stretchTable.map((row) => (
                  <tr key={row.part}>
                    <th scope="row" className="border-b px-3 py-2 font-semibold">{row.part}</th>
                    <td className="border-b px-3 py-2">{row.how}</td>
                    <td className="border-b px-3 py-2">{row.hold}</td>
                    <td className="border-b px-3 py-2">{row.stop}</td>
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
        <div className="mt-6 rounded-2xl border border-red-100 p-5 dark:border-red-900/40">
          <h3 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white">오늘 안에 진료를 받을 신호(NHS 111 기준)</h3>
          <p className="mb-3 leading-7 text-gray-700 dark:text-gray-300">NHS 염좌·근육 손상 안내는 다음 중 하나라도 해당하면 111에 연락하거나 긴급 치료 센터에 가라고 합니다. 한국에는 같은 제도가 없으니 당일 진료가 가능한 의료기관을 찾으세요(편집부 안내).</p>
          <ul className="list-disc space-y-2 pl-5 text-gray-700 dark:text-gray-300">
            {content.urgentSigns.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="mt-6 rounded-2xl border border-red-100 p-5 dark:border-red-900/40">
          <h3 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white">바로 119에 전화하거나 응급실로 갈 신호(NHS 999 기준)</h3>
          <p className="mb-3 leading-7 text-gray-700 dark:text-gray-300">같은 자료는 다음 중 하나라도 해당하면 999에 전화하거나 응급실로 가라고 합니다(한국은 119).</p>
          <ul className="list-disc space-y-2 pl-5 text-gray-700 dark:text-gray-300">
            {content.emergencySigns.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-3 text-sm leading-6 text-gray-700 dark:text-gray-300">{content.emergencyNote}</p>
        </div>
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
          <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">모든 자료는 2026년 12월 24일에 확인했습니다. 부위별 동작 설명과 '편집부 권고' 문장은 위 자료를 바탕으로 한 편집부 정리입니다.</p>
        </section>

        <div className="mt-10 rounded-2xl bg-emerald-50 p-5 dark:bg-emerald-950/30">
          <h2 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">다음 액션</h2>
          <p className="text-sm leading-6 text-gray-700 dark:text-gray-300">{content.nextAction}</p>
        </div>
      </article>
    </div>
  );
}
