import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import { getSiteUrl } from "@/lib/site";

const siteUrl = getSiteUrl();
const title = "테니스 슬럼프 2주 점검 | 기록으로 원인 나누고 작은 목표로 다시 시작";
const description =
  "경기력이 떨어진 느낌이 들 때 2주 동안 몸 상태, 기술, 경기 상황, 일상 기분을 나눠 기록하고 작은 목표로 다시 시작하는 방법과 NHS의 도움 요청 기준을 정리했습니다.";

const faqItems = [
  {
    question: "슬럼프가 오면 훈련량을 줄여야 하나요?",
    answer:
      "치는 중에 통증이 있으면 그날은 멈추고, 피곤한 날이 이어지면 강도나 시간 중 하나를 줄여 보세요(편집부 권고). 얼마나 줄일지에 대한 공식 수치는 이 글이 확인하지 못했습니다.",
  },
  {
    question: "슬럼프와 실력 부족은 어떻게 구분하나요?",
    answer:
      "이 글로 정확히 구분할 수는 없습니다. 예전에 되던 샷이 최근 흔들리는지, 처음부터 불안정하던 기술인지 기록으로 나눠 보고 코치와 함께 판단하세요.",
  },
  {
    question: "얼마나 지나야 회복되나요?",
    answer:
      "정해진 기간은 없습니다. 이 글의 2주는 기록을 모으는 기간일 뿐입니다. NHS는 기분이 가라앉은 상태가 2주 넘게 이어지면 GP(일반의)를 만나 보라고 안내합니다.",
  },
  {
    question: "테니스 생각만 하면 너무 힘들고 일상도 버거워요.",
    answer:
      "경기 루틴보다 도움을 받는 것이 먼저입니다. 의료진이나 상담 기관과 이야기하고, 스스로를 해칠 생각이 들면 자살예방상담전화 109나 119에 바로 연락하세요.",
  },
];

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "테니스 슬럼프",
    "슬럼프 극복",
    "테니스 멘탈",
    "경기 기록",
    "경기력 회복",
  ],
  alternates: { canonical: `${siteUrl}/blog/tennis-slump-recovery-guide` },
  openGraph: {
    title,
    description,
    type: "article",
    locale: "ko_KR",
    siteName: "TennisFriends",
    url: `${siteUrl}/blog/tennis-slump-recovery-guide`,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function Page() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-slate-50">
      <BreadcrumbSchema
        items={[
          { name: "TennisFriends", item: siteUrl },
          { name: "블로그", item: `${siteUrl}/blog` },
          { name: title, item: `${siteUrl}/blog/tennis-slump-recovery-guide` },
        ]}
      />
      <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-14">
        <header className="mb-10">
          <p className="mb-3 text-sm font-semibold text-teal-700 dark:text-teal-300">
            테니스 멘탈·회복 가이드
          </p>
          <h1 className="mb-4 text-3xl font-bold leading-tight sm:text-4xl">
            {title}
          </h1>
          <p className="article-summary text-lg leading-8 text-slate-700 dark:text-slate-300">
            요즘 공이 안 맞는다고 느낄 때는 더 많이 치기 전에 2주 동안 무엇이 흔들리는지
            기록으로 나눠 보세요. 몸 상태, 기술, 경기 상황, 일상 기분 가운데 어디서
            시작됐는지에 따라 다음 연습이 달라집니다. 이 글은 진단이 아니며, 기분이 오래
            가라앉아 있다면 테니스 루틴보다 도움을 받는 것이 먼저입니다.
          </p>
        </header>

        <section className="mb-10 rounded-lg border border-teal-200 bg-teal-50 p-5 dark:border-teal-800 dark:bg-teal-950/40">
          <h2 className="mb-3 text-xl font-bold">먼저 결론</h2>
          <ul className="space-y-2 text-slate-700 dark:text-slate-300">
            <li>2주 동안 경기 결과보다 무엇이 흔들렸는지를 기록합니다.</li>
            <li>원인은 몸 상태, 기술, 경기 상황, 일상 기분으로 나눠 봅니다(편집부 분류).</li>
            <li>다시 시작할 때는 쉽게 이룰 수 있는 작은 목표 하나부터 정합니다.</li>
            <li>치는 중에 통증이 있으면 그날은 멈춥니다.</li>
            <li>기분이 가라앉은 상태가 2주 넘게 이어지면 NHS 기준대로 의료진을 만나 보세요.</li>
          </ul>
        </section>

        <section className="prose prose-lg max-w-none dark:prose-invert">
          <h2>1. 슬럼프를 네 갈래로 나눠 보기</h2>
          <p>
            아래 분류는 기록을 정리하기 위한 편집부의 틀이며, 의학적이거나 심리학적인 진단
            기준이 아닙니다. 두 갈래 이상이 겹치는 경우도 흔하니, 가장 자주 적힌 갈래부터
            다루세요.
          </p>
          <table>
            <caption>슬럼프 기록 분류와 첫 조치 (편집부 예시, 진단 기준이 아님)</caption>
            <thead>
              <tr>
                <th scope="col">갈래</th>
                <th scope="col">기록에 자주 보이는 내용</th>
                <th scope="col">첫 조치</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">몸 상태</th>
                <td>피곤함, 잠이 부족함, 치는 중이나 다음 날의 통증</td>
                <td>치는 중 통증이 있으면 그날은 멈춤. 피곤한 날이 이어지면 강도나 시간 하나를 줄임</td>
              </tr>
              <tr>
                <th scope="row">기술</th>
                <td>특정 샷에서 같은 실수가 반복됨</td>
                <td>그 샷 하나만 느린 공으로 다시 점검하고 코치에게 보여 줌</td>
              </tr>
              <tr>
                <th scope="row">경기 상황</th>
                <td>연습에서는 되는데 점수가 걸리면 무너짐</td>
                <td>경기 중 목표를 하나로 줄이고 포인트 사이 루틴을 정함</td>
              </tr>
              <tr>
                <th scope="row">일상 기분</th>
                <td>테니스 밖에서도 기분이 가라앉고 즐거움이 줄어듦</td>
                <td>아래 NHS 기준을 확인하고, 필요하면 테니스보다 도움 요청을 먼저</td>
              </tr>
            </tbody>
          </table>

          <h2>2. 2주 기록표</h2>
          <p>
            연습이나 경기가 끝나면 아래 다섯 줄을 짧게 적습니다. 2주는 기록을 모으는
            기간이며, 이 기간 안에 회복된다는 뜻이 아닙니다(편집부 예시).
          </p>
          <ol>
            <li>오늘 가장 많이 나온 실수와 그때의 점수 상황</li>
            <li>잠, 피로, 통증 같은 몸 상태</li>
            <li>테니스 밖의 하루 기분 (괜찮음, 가라앉음, 매우 힘듦 중 하나)</li>
            <li>잘 된 장면 하나</li>
            <li>다음에 지킬 작은 목표 하나</li>
          </ol>

          <h2>3. 작은 목표로 다시 시작하기</h2>
          <p>
            NHS의 <a href="https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/low-mood-sadness-depression/" target="_blank" rel="noopener noreferrer">기분 저하 안내</a>(2026년 7월 29일 검토)는
            기분이 가라앉을 때 한꺼번에 모든 것을 하려 하지 말고 쉽게 이룰 수 있는 작은 목표를
            세우라고 하고, 규칙적인 운동이 기분을 나아지게 하고 잠을 잘 자는 데 도움이 될 수
            있다고 설명합니다. 친구나 가족, 의료진이나 상담사에게 감정을 이야기해 보라는
            조언도 함께 있습니다. 이를 코트에 옮기면 다음과 같습니다(편집부 예시).
          </p>
          <ul>
            <li>목표는 결과가 아니라 행동으로 정합니다. 예: "랠리에서 크로스로 깊게 다섯 번"</li>
            <li>한 번 연습에 목표는 하나만 둡니다.</li>
            <li>함께 치는 사람이나 코치에게 요즘 무엇이 흔들리는지 말해 둡니다.</li>
          </ul>

          <h2>4. 경기 중에는 목표를 하나로</h2>
          <p>
            경기 중에 포핸드, 서브, 전술을 한꺼번에 바꾸려 하면 무엇이 효과가 있었는지 알 수
            없습니다. "리턴은 가운데 깊게"처럼 바로 실행할 수 있는 목표 하나만 정하고, 경기
            뒤 기록표에 지켰는지만 적으세요(편집부 권고). 실수 뒤 포인트 사이에 할 일은 
            <Link href="/blog/aw-076-mental">더블폴트 직후 멘탈 복구와 다음 포인트 리셋 루틴</Link>
            에서도 볼 수 있습니다.
          </p>

          <h2>5. 테니스보다 도움이 먼저일 때 (NHS 기준)</h2>
          <p>
            NHS는 기분 저하가 며칠이나 몇 주 지나면 나아지는 경우가 많다고 하면서도, 가라앉은
            기분이 사라지지 않고 스스로 해 보는 것이 도움이 되지 않으면 의학적 도움이 필요할 수
            있다고 안내합니다. 아래 가운데 하나라도 해당하면 GP를 만나 보라고 합니다. 한국에서는
            가까운 의원이나 정신건강의학과 진료로 옮겨 읽었습니다(편집부 적용).
          </p>
          <ul>
            <li>기분이 가라앉은 상태가 2주 넘게 이어졌다</li>
            <li>가라앉은 기분을 감당하기 힘들다</li>
            <li>스스로 해 보는 방법이 도움이 되지 않는다</li>
            <li>GP를 통해 다른 서비스로 의뢰받는 쪽을 원한다</li>
          </ul>
          <p>
            NHS의 <a href="https://www.nhs.uk/every-mind-matters/mental-health-issues/low-mood/" target="_blank" rel="noopener noreferrer">Every Mind Matters 기분 저하 안내</a>도 가라앉은
            기분이 일상생활에 영향을 주거나 괴로움을 준다면 NHS 111에 전화하거나 GP와 이야기하라고 합니다.
            스스로를 해칠 생각이 들거나 위기라고 느끼면 기다리지 말고 바로 도움을 받으세요.
            한국에서는 보건복지부가 운영을 안내하는 자살예방상담전화 
            <a href="https://www.korea.kr/news/policyNewsView.do?newsId=148975374" target="_blank" rel="noopener noreferrer">109</a>에 전화할 수 있고, 위급하면 119에 연락하세요.
          </p>

          <h2>마무리</h2>
          <p>
            슬럼프를 벗어나는 정해진 기간이나 방법은 없습니다. 2주 동안 기록으로 흔들리는 곳을
            나누고, 작은 목표 하나로 다시 시작하고, 몸이나 마음이 보내는 신호가 테니스의 문제를
            넘어설 때는 도움을 받는 것. 이 글이 제안하는 것은 그 순서입니다.
          </p>

          <h2>참고한 자료</h2>
          <ul>
            <li>
              <a href="https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/low-mood-sadness-depression/" target="_blank" rel="noopener noreferrer">NHS, Low mood, sadness and depression (2026년 7월 29일 검토)</a>: 작은 목표 세우기, 규칙적인 운동, 감정 이야기하기, GP를 만나 볼 기준
            </li>
            <li>
              <a href="https://www.nhs.uk/every-mind-matters/mental-health-issues/low-mood/" target="_blank" rel="noopener noreferrer">NHS Every Mind Matters, Low mood and depression</a>: 일상생활에 영향을 주면 의료진과 상의
            </li>
            <li>
              <a href="https://www.korea.kr/news/policyNewsView.do?newsId=148975374" target="_blank" rel="noopener noreferrer">대한민국 정책브리핑, 보건복지부 보도 (2026년 11월 10일)</a>: 자살예방상담전화 109 운영
            </li>
          </ul>
          <p>
            자료는 2026년 12월 24일에 확인했습니다. 네 갈래 분류, 2주 기록표, "편집부
            예시"·"편집부 권고"로 표시한 내용은 편집부의 제안이며 진단이나 치료가 아닙니다.
          </p>
        </section>

        <section className="mt-12 rounded-lg bg-white p-6 shadow-sm dark:bg-slate-900">
          <h2 className="mb-4 text-2xl font-bold">자주 묻는 질문</h2>
          <div className="space-y-3">
            {faqItems.map((item) => (
              <details
                key={item.question}
                className="rounded-md border border-slate-200 p-4 dark:border-slate-700"
              >
                <summary className="cursor-pointer font-semibold">
                  {item.question}
                </summary>
                <p className="mt-3 text-slate-700 dark:text-slate-300">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
          />
        </section>
      </article>
    </div>
  );
}
