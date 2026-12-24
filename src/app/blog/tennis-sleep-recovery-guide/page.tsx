import type { Metadata } from "next";
import YmylDisclaimer from "@/components/YmylDisclaimer";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://tennisfrens.com";

export const metadata: Metadata = {
  title: "테니스 친 날 잠자리 준비: CDC·NHS 수면 습관으로 정리한 저녁 경기 후 루틴",
  description: "저녁이나 밤에 테니스를 친 날 잠자리까지 무엇을 하고 무엇을 피할지 CDC·NHS 수면 안내로 정리했습니다. 수면이 경기력이나 회복을 얼마나 높이는지는 약속하지 않으며, 진료가 필요한 기준을 함께 담았습니다.",
  alternates: {
    canonical: `${siteUrl}/blog/tennis-sleep-recovery-guide`,
  },
  openGraph: {
    title: "테니스 친 날 잠자리 준비: CDC·NHS 수면 습관으로 정리한 저녁 경기 후 루틴",
    description: "저녁이나 밤에 테니스를 친 날 잠자리까지 무엇을 하고 무엇을 피할지 CDC·NHS 수면 안내로 정리했습니다. 수면이 경기력이나 회복을 얼마나 높이는지는 약속하지 않으며, 진료가 필요한 기준을 함께 담았습니다.",
    url: `${siteUrl}/blog/tennis-sleep-recovery-guide`,
    type: "article",
    siteName: "TennisFriends",
    locale: "ko_KR",
  },
};

const content = {
  "intro": "저녁 리그나 야간 게임을 치고 나면 몸은 피곤한데 잠이 늦게 오는 날이 있습니다. 이 글은 그런 날 코트를 나와 잠들기까지 무엇을 하고 무엇을 피할지를 미국 질병통제예방센터(CDC)와 영국 NHS의 수면 안내로 정리합니다.",
  "summaryBox": "CDC는 18~60세 성인에게 하룻밤 7시간 이상을, NHS 불면증 안내는 성인에게 보통 7~9시간이 필요하다고 설명합니다. 이번에 확인한 자료에는 테니스를 친 날 잠을 더 자야 한다거나, 수면이 경기력을 얼마나 높인다는 기준이 없었으므로 이 글도 그런 숫자를 제시하지 않습니다. 자료는 2026년 12월 24~25일에 확인했습니다.",
  "keyPoints": [
    "NHS는 잠들기 전 4시간 안의 운동을 피하라고 합니다. 밤 경기가 잦다면 이 점이 걸린다는 것을 알고, 나머지 습관을 지키세요.",
    "CDC: 취침 최소 30분 전 전자기기 끄기, 잠들기 전 큰 식사와 술 피하기, 오후·저녁 카페인 피하기.",
    "치는 도중 아팠다면 그날 경기는 거기서 멈추세요(편집부 원칙, 호주스포츠의학회는 부상이나 몸 이상이 생기면 경기를 멈추라고 합니다).",
    "졸릴 때는 운전하지 말라고 NHS는 안내합니다. 밤 경기 뒤 귀갓길도 마찬가지입니다."
  ],
  "eveningTable": [
    {
      "when": "경기 전·중",
      "do": "오후·저녁에는 카페인 음료를 피하기",
      "source": "CDC: 오후·저녁 카페인 피하기 / NHS: 잠들기 전 6시간 안에 차·커피 피하기"
    },
    {
      "when": "경기 직후",
      "do": "5~10분 천천히 걸으며 정리하기",
      "source": "미국심장협회(AHA): 걷는 속도를 5~10분 줄여 심박을 낮추기"
    },
    {
      "when": "귀갓길",
      "do": "졸리면 직접 운전하지 않기",
      "source": "NHS: 졸릴 때 운전하지 않기"
    },
    {
      "when": "늦은 저녁 식사",
      "do": "늦은 밤 큰 식사, 술은 피하기",
      "source": "CDC: 잠들기 전 큰 식사와 술 피하기 / NHS: 잠들기 전 6시간 안에 술 피하기, 늦은 밤 큰 식사 피하기"
    },
    {
      "when": "잠들기 전 적어도 1시간",
      "do": "목욕이나 독서처럼 긴장을 푸는 시간, 화면 끄기",
      "source": "NHS: 자기 전 적어도 1시간 긴장 풀기 / CDC: 취침 최소 30분 전 전자기기 끄기"
    },
    {
      "when": "다음 날 아침",
      "do": "평소 시간에 일어나기, 늦잠·낮잠으로 메우지 않기",
      "source": "CDC·NHS: 매일 같은 시간에 일어나기 / NHS: 잠을 설친 다음 날 늦잠 자지 않기, 낮잠 피하기"
    }
  ],
  "sections": [
    {
      "id": "night-match",
      "title": "밤 경기와 'NHS 4시간 규칙'을 어떻게 볼까",
      "paragraphs": [
        "NHS 불면증 안내는 잠을 잘 자기 위해 하지 말아야 할 일로 잠들기 전 4시간 안의 운동을 꼽고, 낮 동안 규칙적으로 운동하라고 권합니다. 9시에 끝나는 야간 게임이라면 이 기준과 부딪힙니다. 이 자료는 테니스나 동호인 리그를 따로 다루지 않으므로, 밤 경기를 그만두라고 할 근거는 없습니다.",
        "편집부 제안은 이렇습니다. 밤 경기 뒤 잠이 늦게 오는 날이 잦다면 몇 주 동안 경기 끝난 시각, 잠든 시각, 일어난 시각을 적어 보세요. 그리고 카페인, 늦은 큰 식사, 술, 화면처럼 바꿀 수 있는 것을 줄여 보세요. 다만 아래 진료 기준 가운데 하나라도 해당하면, 습관을 다 바꿔 볼 때까지 기다리지 말고 진료를 받으세요."
      ]
    },
    {
      "id": "pain",
      "title": "아파서 잠을 설친다면",
      "paragraphs": [
        "경기 뒤 근육이 뻐근해 잠을 설치는 경우도 있습니다. NHS inform은 운동 후 근육통이 보통 2~5일 안에 가라앉고, 통증이 5일 넘게 계속되거나 심해지면 일반의(GP)에게 연락하라고 합니다.",
        "치는 도중 아팠다면 그날 경기는 거기서 멈추고, 아픈 부위와 아프기 시작한 때를 적어 두세요(편집부 원칙). 호주스포츠의학회(SMA) 테니스 안내(1999년 작성, 2008년 개정·재인쇄)는 부상이나 몸 이상(병)이 생기면 경기를 멈추고, 다친 선수는 자격을 갖춘 응급처치 인력이나 스포츠의학 전문가에게 빨리 도움을 받으라고 합니다. 치는 도중 바로 아팠던 곳은 경기 뒤에 서서히 오는 근육통이 아니라 부상일 수 있습니다(편집부 권고).",
        "이 글은 수면제, 보충제, 수면 시간을 늘리는 방법을 권하지 않습니다. 약이나 보충제를 생각한다면 의사나 약사와 상의하세요."
      ]
    }
  ],
  "gpSigns": [
    "수면 습관을 바꿨는데도 불면증이 나아지지 않았다",
    "몇 달째 잠을 제대로 자지 못하고 있다",
    "불면증이 일상생활에 영향을 줘서 견디기 힘들다"
  ],
  "checklist": [
    "경기 날 오후·저녁에는 카페인 음료를 마시지 않았다.",
    "졸리면 운전하지 않고 다른 방법으로 귀가했다.",
    "잠들기 최소 30분 전에는 휴대폰을 내려놓았다.",
    "다음 날 평소 시간에 일어났다."
  ],
  "faq": [
    {
      "question": "테니스를 친 날은 몇 시간 자야 하나요?",
      "answer": "이번에 확인한 자료에는 운동한 날 따로 정한 시간이 없었습니다. CDC는 18~60세 성인에게 7시간 이상, NHS는 성인에게 보통 7~9시간이 필요하다고 설명합니다."
    },
    {
      "question": "밤 경기 뒤 잠이 안 오면 경기를 그만둬야 하나요?",
      "answer": "그렇게 말할 근거는 찾지 못했습니다. NHS는 잠들기 전 4시간 안의 운동을 피하라고 하지만 테니스를 따로 다루지 않습니다. 다음 중 하나라도 해당하면 GP(한국에서는 가까운 의원) 진료를 받으라고 NHS는 안내합니다: 수면 습관을 바꿔도 불면증이 나아지지 않거나, 몇 달째 잠을 제대로 자지 못하거나, 불면증이 일상생활에 영향을 줘서 견디기 힘들 때."
    },
    {
      "question": "잠이 안 와서 다음 날 낮잠을 자도 되나요?",
      "answer": "NHS 불면증 안내는 낮잠을 피하고, 잠을 설친 다음 날에도 늦잠 없이 평소 시간을 지키라고 합니다."
    }
  ],
  "sources": [
    {
      "label": "CDC, About Sleep(영문, 새 창)",
      "url": "https://cdc.gov/sleep/about/",
      "note": "나이별 권장 수면 시간, 건강한 수면 습관, 수면 문제가 자주 있거나 흔한 수면장애의 징후나 증상이 보이면 의료진 상담(2024년 5월 15일자)"
    },
    {
      "label": "NHS, Insomnia(영문, 새 창)",
      "url": "https://www.nhs.uk/conditions/insomnia/",
      "note": "성인 7~9시간, 해야 할 일·하지 말아야 할 일, GP 진료 기준(2024년 3월 19일 검토, 다음 검토 2027년 3월 19일)"
    },
    {
      "label": "호주스포츠의학회(Sports Medicine Australia), Tennis(영문, 새 창)",
      "url": "https://sma.org.au/resources-advice/tennis",
      "note": "부상이나 몸 이상이 생기면 경기 중단, 다친 선수는 빨리 도움 받기(1999년 작성, 2008년 개정·재인쇄된 오래된 자료)"
    },
    {
      "label": "미국심장협회(AHA), Warm Up, Cool Down(영문, 새 창)",
      "url": "https://www.heart.org/en/healthy-living/fitness/fitness-basics/warm-up-cool-down",
      "note": "걷는 속도를 5~10분 줄이기(날짜 표기 없음)"
    },
    {
      "label": "NHS inform, Pain and injuries after exercise(영문, 새 창)",
      "url": "https://nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/pain-and-injuries-after-exercise",
      "note": "근육통 2~5일, 5일 넘거나 심해지면 GP(2024년 4월 29일 갱신)"
    }
  ],
  "nextAction": "다음 밤 경기 날에는 위 표의 여섯 줄 가운데 지키지 못한 것 하나만 골라 바꿔 보고, 잠든 시각과 일어난 시각을 적어 두세요(편집부 권고)."
} as const;

export default function Page() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-12">
      <article className="rounded-3xl border border-black/5 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-gray-900">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-emerald-600">Recovery</p>
        <h1 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white">테니스 친 날 잠자리 준비: CDC·NHS 수면 습관으로 정리한 저녁 경기 후 루틴</h1>
        <YmylDisclaimer topic="fitness" />
        <p className="mb-6 text-base leading-7 text-gray-600 dark:text-gray-300">저녁·밤 경기 날 코트를 나와 잠들기까지 할 일과 피할 일을 CDC·NHS 수면 안내로 정리했습니다.</p>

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
          <h2 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-white">경기 날 저녁 시간대별 표</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-700 dark:text-gray-300">
              <caption className="mb-2 text-left text-sm text-gray-600 dark:text-gray-400">저녁·밤 경기 날 시간대별 수면 준비 (시간대 구분은 편집부 정리, 근거 열은 확인한 자료)</caption>
              <thead>
                <tr>
                  <th scope="col" className="border-b px-3 py-2">시간대</th>
                  <th scope="col" className="border-b px-3 py-2">할 일</th>
                  <th scope="col" className="border-b px-3 py-2">근거</th>
                </tr>
              </thead>
              <tbody>
                {content.eveningTable.map((row) => (
                  <tr key={row.when}>
                    <th scope="row" className="border-b px-3 py-2 font-semibold">{row.when}</th>
                    <td className="border-b px-3 py-2">{row.do}</td>
                    <td className="border-b px-3 py-2">{row.source}</td>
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
          <h2 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-white">이럴 땐 진료를 받으세요</h2>
        <div className="mt-6 rounded-2xl border border-red-100 p-5 dark:border-red-900/40">
          <h3 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white">일반의(GP) 진료를 받을 때(NHS 불면증 안내)</h3>
          <p className="mb-3 leading-7 text-gray-700 dark:text-gray-300">NHS는 다음 중 하나라도 해당하면 GP에게 진료를 받으라고 합니다. CDC는 수면 문제가 자주 있거나, 흔한 수면장애의 징후나 증상이 보이면 의료진과 상담하라고 합니다.</p>
          <ul className="list-disc space-y-2 pl-5 text-gray-700 dark:text-gray-300">
            {content.gpSigns.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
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
          <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">자료는 2026년 12월 24일에 확인했고, CDC·NHS 불면증·호주스포츠의학회 자료는 2026년 12월 25일에 다시 확인했습니다. 시간대 구분과 '편집부 권고'·'편집부 원칙' 문장은 위 자료를 바탕으로 한 편집부 정리입니다.</p>
        </section>

        <div className="mt-10 rounded-2xl bg-emerald-50 p-5 dark:bg-emerald-950/30">
          <h2 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">다음 액션</h2>
          <p className="text-sm leading-6 text-gray-700 dark:text-gray-300">{content.nextAction}</p>
        </div>
      </article>
    </div>
  );
}
