import type { Metadata } from 'next';
import Link from 'next/link';
import { getSiteUrl } from '@/lib/site';
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema';
import YmylDisclaimer from "@/components/YmylDisclaimer";

export const metadata: Metadata = {
  title: '테니스 전 워밍업과 스트레칭: 순서, 유지 시간, 그리고 한계 | TennisFriends',
  description: '테니스 전에는 3~5분 몸을 데운 뒤 반동 없이 스트레칭하는 순서를 AAOS·Mayo Clinic·호주스포츠의학회 자료로 정리했습니다. 스트레칭이 어깨·팔꿈치·무릎 부상을 막아 준다고 약속하지 않으며, 아프면 멈추는 기준을 함께 담았습니다.',
  keywords: ["워밍업","스트레칭","테니스 준비운동","부상 관리","경기 전 루틴"],
  alternates: { canonical: `${getSiteUrl()}/blog/tennis-injury-prevention-stretching` },
  openGraph: { title: '테니스 전 워밍업과 스트레칭: 순서, 유지 시간, 그리고 한계', type: 'article', locale: 'ko_KR', siteName: 'TennisFriends', modifiedTime: '2026-12-25T09:00:00+09:00' },
};

const content = {
  "intro": "테니스 전에는 먼저 3~5분 가볍게 몸을 데우고, 그다음 반동 없이 아프지 않은 범위에서 스트레칭합니다. AAOS는 제자리 걷기·뛰기나 고정식 자전거로 3~5분 몸을 데운 뒤 한 동작을 30초 유지하라고 하고, Mayo Clinic은 스트레칭을 워밍업 대신 쓰지 말라고 합니다.",
  "summaryBox": "Mayo Clinic은 스트레칭이 관절 가동 범위를 넓히고 부상 위험을 줄이는 데 도움이 될 수 있다고 하면서도, 스트레칭의 이점에 관한 연구 결과는 엇갈린다고 적습니다. 또 스트레칭을 한다고 다치지 않는 것은 아니며, 예를 들어 과사용 부상은 막지 못한다고 설명합니다. 그래서 이 글은 스트레칭으로 어깨·팔꿈치·무릎 부상을 막을 수 있다고 약속하지 않습니다. 모든 자료는 2026년 12월 24일에 확인했습니다.",
  "keyPoints": [
    "순서: 몸 데우기 3~5분(AAOS) → 스트레칭. Mayo Clinic은 5~10분 가벼운 활동을 권합니다.",
    "방법: 한 동작 30초 정도, 반동 없이, 당기되 아프지 않게(AAOS·Mayo Clinic).",
    "이미 다친 근육은 스트레칭하지 않습니다. Mayo Clinic은 근육이 다친 상태에서 늘리면 더 다칠 수 있다고 합니다."
  ],
  "tableTitle": "경기 전 순서표",
  "tableCaption": "테니스 전 워밍업과 스트레칭 순서(시간과 방법은 AAOS·Mayo Clinic 기준, 부위별 동작은 편집부 예시)",
  "tableHead": [
    "단계",
    "무엇을",
    "근거",
    "이럴 때 그만"
  ],
  "tableRows": [
    [
      "1. 몸 데우기",
      "제자리 걷기나 뛰기, 팔벌려뛰기, 고정식 자전거 3~5분",
      "AAOS(3~5분), Mayo Clinic(5~10분 가벼운 활동)",
      "몸을 데우는 동안 어딘가 아프면 그날은 치지 않음(편집부 원칙)"
    ],
    [
      "2. 어깨",
      "한 팔을 가슴 앞으로 뻗어 반대 팔로 가볍게 당기기, 30초 정도. 서브·스매시처럼 팔을 머리 위로 휘두르는 샷에서 많이 쓰는 부위(편집부 예시)",
      "유지 시간·반동 금지: AAOS·Mayo Clinic / 동작: 편집부 예시",
      "어깨 안쪽이 아프거나 힘이 빠지면 그만"
    ],
    [
      "3. 아래팔",
      "팔을 앞으로 뻗고 반대 손으로 손등이나 손바닥 쪽을 부드럽게 젖히기, 30초 정도. 라켓을 쥐고 포핸드·백핸드·발리를 칠 때 계속 쓰는 부위(편집부 예시)",
      "유지 시간·반동 금지: AAOS·Mayo Clinic / 동작: 편집부 예시",
      "팔꿈치 바깥쪽이나 손목이 아프면 그만"
    ],
    [
      "4. 허벅지·종아리",
      "벽 짚고 종아리 늘리기, 발목 잡고 허벅지 앞 늘리기, 30초 정도. 스플릿 스텝, 방향 전환, 멈추기에서 많이 쓰는 부위(편집부 예시)",
      "유지 시간·반동 금지: AAOS·Mayo Clinic / 동작: 편집부 예시",
      "무릎에 통증이 오면 그만"
    ],
    [
      "5. 가볍게 치기",
      "서비스 라인 안쪽 짧은 랠리부터 속도를 천천히 올리기",
      "Mayo Clinic(운동과 비슷한 가벼운 동작으로 시작해 속도와 강도를 서서히 올리는 동적 워밍업) / 테니스 적용: 편집부 예시",
      "치는 도중 아프면 그날은 그만"
    ]
  ],
  "sections": [
    {
      "id": "evidence",
      "title": "스트레칭에 기대할 것과 기대하지 말 것",
      "paragraphs": [
        "AAOS 테니스 부상 예방 안내는 항상 시간을 내 몸을 데우고 스트레칭하라고 하며, 연구에서 차가운 근육이 더 다치기 쉬운 것으로 나타났다고 설명합니다. 호주스포츠의학회(SMA) 테니스 안내(1999년 작성, 2008년 개정)도 항상 워밍업, 스트레칭, 쿨다운을 하라고 합니다.",
        "Mayo Clinic은 스트레칭이 관절 가동 범위를 넓히고 부상 위험을 줄이는 데 도움이 될 수 있다고 설명하면서도, 스트레칭의 이점에 관한 연구 결과는 엇갈린다고 적습니다. 또 스트레칭을 한다고 다치지 않는 것은 아니며, 예를 들어 과사용 부상은 막지 못한다고 합니다. 전력 질주 같은 강도 높은 활동 직전의 스트레칭은 수행 능력을 떨어뜨릴 수 있다는 연구가 있다고 적고 있습니다. 세 자료를 함께 보면, 스트레칭은 몸을 데운 뒤 짧고 부드럽게 하는 준비 과정으로 생각하고, 부상을 막아 주는 장치로 기대하지 않는 편이 정확합니다(편집부 해석)."
      ]
    },
    {
      "id": "more",
      "title": "스트레칭 말고 자료가 함께 권하는 것",
      "paragraphs": [
        "SMA는 테니스의 신체적 요구에 맞춘 컨디셔닝과 훈련, 신발에 대한 전문가 조언, 코트 바닥 점검, 자격을 갖춘 코치에게 기술 배우기를 권합니다. AAOS는 발목 부상을 막기 위해 잘 받쳐 주는 테니스화를 신고, 서브나 스매시 때 허리를 불필요하게 젖히지 말라고 합니다.",
        "Mayo Clinic은 자신의 운동에서 많이 쓰는 근육을 스트레칭하는 것이 도움이 될 수 있다는 근거가 일부 있다고 설명합니다. 위 표의 부위는 이 설명을 참고해 편집부가 테니스에서 많이 쓰는 부위를 고른 예시이며, 테니스용으로 공식 자료가 정한 동작 목록은 확인하지 못했습니다."
      ]
    },
    {
      "id": "skip",
      "title": "오늘은 스트레칭 대신 쉬어야 할 때",
      "paragraphs": [
        "치는 도중이나 전날 근육이 '찡' 했다면 그 부위는 스트레칭하지 않습니다(Mayo Clinic). 발목을 접질렸다면 NHS 염좌·근육 손상 안내의 PRICE, 곧 보호(보호대나 발목을 받쳐 주는 신발 등으로 다친 곳 보호), 휴식(운동과 활동을 멈추고 다친 곳에 체중을 싣지 않기), 냉찜질(얼음팩이나 냉동 채소를 수건에 싸서 한 번에 최대 20분, 2~3시간마다), 압박(낮 동안 붕대로 감아 받치기), 올리기(가능한 한 베개 위에 올려 두기)를 첫 2~3일 동안 따릅니다.",
        "Mayo Clinic은 건강상 걱정이 있으면 어떻게 스트레칭할지 의사나 물리치료사와 상의하라고 합니다. 아래 기준에 하나라도 해당하면 스트레칭 대신 진료를 받으세요."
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
    "스트레칭 전에 3~5분 이상 몸을 데웠다.",
    "한 동작을 반동 없이 30초 정도 유지했다.",
    "당김이 아니라 통증이 난 동작은 그만뒀다.",
    "다친 부위는 스트레칭하지 않고 따로 적어 뒀다."
  ],
  "faq": [
    {
      "question": "스트레칭을 꾸준히 하면 테니스 엘보나 어깨 부상이 안 생기나요?",
      "answer": "그렇게 약속할 수 없습니다. Mayo Clinic은 스트레칭이 부상 위험을 줄이는 데 도움이 될 수 있다고 하면서도, 스트레칭의 이점에 관한 연구 결과는 엇갈린다고 적습니다. 또 스트레칭을 한다고 다치지 않는 것은 아니며, 예를 들어 과사용 부상은 막지 못한다고 설명합니다. 꾸준히 스트레칭하더라도 치는 도중 아프면 그날은 그만두세요."
    },
    {
      "question": "경기 전에 스트레칭을 몇 분 해야 하나요?",
      "answer": "확인한 자료에 테니스 전 스트레칭의 총 시간 기준은 없습니다. AAOS는 3~5분 몸을 데운 뒤 한 동작을 30초 유지하라고 하고, Mayo Clinic은 30초 정도(문제가 있는 부위는 60초 정도)를 권합니다."
    },
    {
      "question": "스트레칭하다가 아프면 참고 더 늘려야 하나요?",
      "answer": "아니요. Mayo Clinic은 당기는 긴장은 느껴도 통증은 없어야 하며, 아프면 너무 늘린 것이니 통증이 사라질 때까지 풀라고 합니다."
    }
  ],
  "sources": [
    {
      "label": "AAOS OrthoInfo, Tennis Injury Prevention(영문, 새 창)",
      "url": "https://www.orthoinfo.org/staying-healthy/sports-injury-prevention/tennis-injury-prevention",
      "note": "3~5분 몸 데우기 후 스트레칭 30초, 차가운 근육, 신발, 하드코트와 뒤꿈치 깔창, 서브 자세(검토일 표기 없음)"
    },
    {
      "label": "Mayo Clinic, Stretching: Focus on flexibility(영문, 새 창)",
      "url": "https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/stretching/art-20047931",
      "note": "부상 위험 감소에 도움이 될 수 있음, 이점에 관한 연구 결과는 엇갈림, 스트레칭해도 다칠 수 있음, 워밍업 먼저, 30초·60초 유지, 반동 금지, 아프면 너무 늘린 것, 과사용 부상은 막지 못함, 다친 근육 주의(2023년 11월 18일자)"
    },
    {
      "label": "호주스포츠의학회(SMA), Tennis(영문, 새 창)",
      "url": "https://sma.org.au/resources-advice/tennis",
      "note": "테니스에서 흔한 부상 부위, 워밍업·스트레칭·쿨다운, 테니스에 맞춘 컨디셔닝, 신발 조언, 코트 점검(1999년 작성, 2008년 개정)"
    },
    {
      "label": "NHS, Sprains and strains(영문, 새 창)",
      "url": "https://www.nhs.uk/conditions/sprains-and-strains/",
      "note": "PRICE, 회복 기간, 111·999 기준과 각주(2024년 4월 23일 검토, 다음 검토 2027년 4월)"
    }
  ],
  "sourceNote": "모든 자료는 2026년 12월 24일에 확인했습니다. 부위별 동작과 '편집부 예시·해석·안내' 문장은 위 자료를 바탕으로 한 편집부 정리입니다.",
  "nextAction": "다음 경기 전에는 3~5분 몸 데우기부터 시작해 표의 순서대로 해 보고, 통증이 난 동작이 있었다면 그 부위와 시점을 적어 두세요(편집부 권고)."
} as const;

export default function Page() {
  const siteUrl = getSiteUrl();
  return (
    <div className="min-h-screen bg-gray-50">
      <BreadcrumbSchema items={[
        { name: 'TennisFriends', item: siteUrl },
        { name: '블로그', item: `${siteUrl}/blog` },
        { name: '테니스 전 워밍업과 스트레칭: 순서, 유지 시간, 그리고 한계', item: `${siteUrl}/blog/tennis-injury-prevention-stretching` },
      ]} />
      <article className="container mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">테니스 전 워밍업과 스트레칭: 순서, 유지 시간, 그리고 한계</h1>
        <YmylDisclaimer topic="fitness" />
        <p className="mb-6 text-base leading-7 text-gray-600">2026년 4월 20일 게시, 2026년 12월 25일 업데이트. 몸 데우기와 스트레칭의 순서, 유지 시간, 자료가 말하는 한계를 정리했습니다.</p>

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
        <div className="mt-12 p-6 bg-blue-50 rounded-xl">
          <p className="font-semibold text-blue-900 mb-2">내 테니스 실력 측정하기</p>
          <Link href="/utility/ntrp-test" className="text-blue-600 underline">
            무료 NTRP 실력 테스트 →
          </Link>
        </div>
      </article>
    </div>
  );
}
