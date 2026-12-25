import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import AuthorByline from "@/components/AuthorByline";
import { getSiteUrl } from "@/lib/site";

const siteUrl = getSiteUrl();
const title = "더운 날 테니스 컨디션 관리 — 시간대, 마시는 법, 멈출 신호";
const description =
  "더운 날 테니스를 언제 치고, 물을 어떻게 마시고, 어떤 신호에서 멈추고 119를 불러야 하는지 질병관리청·NHS·CDC 안내로 확인해 정리했습니다(2026년 12월 25일 확인).";
const publishedAt = "2026-05-18";
const updatedAt = "2026-12-25";

const faqItems = [
  {
    question:
      "더운 날 테니스는 몇 시에 치는 게 좋나요?",
    answer:
      "질병관리청은 가장 더운 시간대(오후 2~5시)의 활동을 피하고 가장 힘든 활동은 그날 가장 시원한 시간에 하라고 안내합니다. NHS는 오전 11시~오후 3시에 햇볕을 피하라고 하고, CDC는 연습을 기온이 낮은 이른 시간이나 늦은 시간으로 잡으라고 합니다.",
  },
  {
    question:
      "물은 얼마나 마셔야 하나요?",
    answer:
      "질병관리청 예시는 활동 전 약 2컵(1/2리터), 활동 중 20분마다 한 컵이며 갈증을 기다리지 말라고 합니다. 일반 안내이므로 질환 때문에 의료진에게 물 섭취 지침을 받았다면 그 지침을 따르세요.",
  },
  {
    question:
      "경기 중 다리에 쥐가 났어요. 스트레칭하고 계속해도 되나요?",
    answer:
      "CDC는 근육 경련이 열 관련 질환의 초기 신호일 수 있다고 합니다. 더운 날에는 그 게임에서 멈추고 시원한 곳에서 쉬며 물을 마시고, 열탈진 신호가 함께 있으면 NHS 처치 순서를 따르세요. 땀이 나지 않는 뜨거운 피부, 혼란, 의식 저하가 보이면 물을 주지 말고 바로 119에 연락합니다.",
  },
  {
    question:
      "땀을 흘리다가 멈췄고 말이 어눌해요. 물을 먹이면 되나요?",
    answer:
      "아닙니다. 질병관리청은 의식이 저하되거나 땀이 나지 않는 등 열사병이 의심되면 물을 먹이지 말고 즉시 119에 연락하라고 합니다. 기다리는 동안 그늘이나 냉방이 되는 곳으로 옮기고 몸을 식혀 주세요.",
  },
];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${siteUrl}/blog/tennis-hot-weather-performance` },
  openGraph: {
    title,
    description,
    type: "article",
    locale: "ko_KR",
    siteName: "TennisFriends",
    url: `${siteUrl}/blog/tennis-hot-weather-performance`,
    publishedTime: publishedAt,
    modifiedTime: updatedAt,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function TennisHotWeatherPerformancePage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-slate-50">
      <BreadcrumbSchema
        items={[
          { name: "TennisFriends", item: siteUrl },
          { name: "블로그", item: `${siteUrl}/blog` },
          { name: title, item: `${siteUrl}/blog/tennis-hot-weather-performance` },
        ]}
      />
      <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-14">
        <header className="mb-6">
          <p className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-300">
            여름 경기·건강 가이드
          </p>
          <h1 className="mb-4 text-3xl font-bold leading-tight sm:text-4xl">
            {title}
          </h1>
          <AuthorByline publishedAt={publishedAt} updatedAt={updatedAt} />
        </header>

        <section className="prose prose-lg max-w-none dark:prose-invert">
          <div className="article-summary">
          <p><strong>먼저 정리하면</strong></p>
          <ul>
          <li>더운 날 운동 일정은 시간대부터 고릅니다. 질병관리청은 가장 더운 시간대(오후 2~5시)의 외출과 활동을 피하고 가장 힘든 활동은 그날 가장 시원한 시간에 하라고 안내합니다.</li>
          <li>물은 갈증을 기다리지 않고 마십니다. 질병관리청 예시는 활동 전 약 2컵(1/2리터), 활동 중 20분마다 한 컵입니다.</li>
          <li>어지럽거나 힘이 빠지면 점수와 관계없이 멈추고 시원한 곳으로 갑니다. 땀이 나지 않는 뜨거운 피부, 혼란, 발작, 의식 저하 같은 열사병 신호가 보이면 물을 먹이지 말고 바로 119에 연락합니다.</li>
          </ul>
          <p>이 글은 2026년 12월 25일 질병관리청, 영국 NHS, 미국 CDC 자료를 직접 열어 확인해 다시 썼습니다. 일반 건강 정보이며 진단이나 치료를 대신하지 않습니다. 코트 운영 제안은 편집부 의견으로 따로 표시했습니다.</p>
          </div>
          <h2>1. 경기 시간부터 고르기</h2>
          <p>더운 날 컨디션 관리는 코트에 서기 전, 시간을 정할 때 시작됩니다. 출처마다 표현하는 시간대가 조금 다릅니다.</p>
          <ul>
          <li>질병관리청 <a href="https://health.kdca.go.kr/healthinfo/biz/health/gnrlzHealthInfo/gnrlzHealthInfo/gnrlzHealthInfoView.do?cntnts_sn=3848" target="_blank" rel="noopener noreferrer">폭염 건강 안내</a>: 가장 더운 시간대(오후 2~5시)의 외출과 활동을 피하고, 가장 힘든 육체 활동은 그날 가장 시원한 시간대에 합니다.</li>
          <li>NHS <a href="https://www.nhs.uk/conditions/heat-exhaustion-and-heatstroke/" target="_blank" rel="noopener noreferrer">열탈진·열사병 안내</a>: 오전 11시부터 오후 3시 사이에는 햇볕을 피하고, 격한 운동을 피하라고 합니다.</li>
          <li>CDC <a href="https://www.cdc.gov/heat-health/risk-factors/heat-and-athletes.html" target="_blank" rel="noopener noreferrer">운동선수 더위 안내</a>: 해가 가장 뜨거운 한낮의 야외 활동을 줄이고, 연습은 기온이 낮은 이른 시간이나 늦은 시간으로 잡으라고 합니다.</li>
          </ul>
          <p>동호회 정기 모임이 한낮에 잡혀 있다면 아침이나 저녁으로 옮기거나 실내 코트를 고르는 것이 이 안내들과 맞는 선택입니다(편집부 정리). 오늘 날씨가 경보 수준인지는 출발 전에 기상청 예보나 특보를 확인하세요.</p>
          <h2>2. 마시는 방법: 갈증보다 먼저</h2>
          <p>질병관리청은 폭염 속 활동 전에 약 2컵(1/2리터), 활동 중에는 20분마다 한 컵을 마시고, 갈증이 날 때까지 기다리지 말라고 안내합니다. CDC도 운동선수에게 평소보다 더 마시고 목이 마를 때까지 기다리지 말라고 합니다. NHS는 더운 날이나 운동할 때 더 마시고, 하루 동안 소변이 옅은 색으로 유지될 만큼 마시라고 합니다.</p>
          <p>이 수치는 더운 날 활동 전반에 대한 일반 안내이며 개인의 땀 양이나 테니스 강도에 맞춘 처방은 아닙니다. 심장·신장 질환 등으로 의료진에게 물 섭취 지침을 받았다면 그 지침을 따르세요(편집부 권고). 땀을 많이 흘리는 날의 전해질 이야기는 <Link href="/blog/tennis-hydration-electrolyte-guide">수분·전해질 관리 가이드</Link>에 따로 정리했습니다.</p>
          <h2>3. 코트에서 할 일: 출처 원칙과 편집부 적용</h2>
          <table>
          <caption>더운 날 테니스 운영표 (CDC·NHS·질병관리청 원칙과 편집부 적용 예시, 2026년 12월 25일 확인)</caption>
          <thead><tr><th scope="col">장면</th><th scope="col">출처가 말하는 것</th><th scope="col">코트에 옮긴 예 (편집부)</th></tr></thead>
          <tbody>
          <tr><th scope="row">몸 풀기와 첫 게임</th><td>천천히 시작해 속도를 서서히 올린다(CDC)</td><td>첫 10분은 미니 랠리와 서브 연습만 하고, 전력 질주가 들어가는 드릴은 뒤로 미룬다</td></tr>
          <tr><th scope="row">옷차림</th><td>헐렁하고 가볍고 밝은 색의 옷(CDC), 가볍고 헐렁한 옷(NHS)</td><td>밝은 색 기능성 상의와 챙 있는 모자를 고른다</td></tr>
          <tr><th scope="row">쉬는 시간</th><td>갈증을 기다리지 않고 마신다(질병관리청·CDC)</td><td>체인지오버마다 그늘로 가서 몇 모금씩 마신다. 질병관리청의 20분마다 한 컵을 기준으로 삼아도 된다</td></tr>
          <tr><th scope="row">서로 살피기</th><td>동료의 상태를 지켜보고, 누군가 나를 지켜보게 한다(CDC)</td><td>복식 파트너와 세트마다 어지럼·두통·메스꺼움이 있는지 한마디씩 묻는다</td></tr>
          <tr><th scope="row">근육 경련</th><td>근육 경련은 열 관련 질환의 초기 신호일 수 있다(CDC). 경련은 NHS 열탈진 신호에도 있다</td><td>경련이 오면 그 게임에서 멈추고 아래 4장의 열탈진 처치로 넘어간다</td></tr>
          <tr><th scope="row">어지럼이나 힘 빠짐</th><td>어지럽거나 힘이 빠지면 모든 활동을 멈추고 시원한 곳으로 간다(CDC)</td><td>점수와 관계없이 그 자리에서 경기를 끝낸다</td></tr>
          </tbody>
          </table>
          <p>표의 오른쪽 칸은 편집부가 출처의 원칙을 코트 장면에 옮긴 예시입니다. 이렇게 하면 더위 속에서도 안전하다거나 경기력이 유지된다는 근거는 없습니다. 몸이 이상하다고 느끼면 쉬는 쪽을 고르세요.</p>
          <h2>4. 이럴 땐 운동을 멈추고 도움을 받으세요</h2>
          <h3>열탈진 신호가 보이면: 그날 경기는 멈추고 식히기</h3>
          <p>NHS가 꼽는 열탈진 신호는 피로, 어지럼, 두통, 메스꺼움이나 구토, 땀을 많이 흘리며 창백하고 축축한 피부(갈색이나 검은 피부에서는 색 변화가 잘 보이지 않을 수 있음), 경련, 높은 체온, 심한 갈증, 짜증입니다. NHS가 안내하는 처치는 네 가지입니다.</p>
          <ol>
          <li>시원한 곳으로 옮기고 불필요한 옷을 벗깁니다.</li>
          <li>물을 충분히 마시게 합니다. 땀으로 잃은 염분을 보충하는 스포츠음료(등장성 음료)나 수분 보충 분말도 됩니다.</li>
          <li>시원한 물을 뿌리거나 적시고 부채질하거나, 천으로 감싼 냉찜질팩을 겨드랑이나 목에 댑니다.</li>
          <li>회복될 때까지 곁에 있습니다. 30분 안에 나아지기 시작해야 합니다.</li>
          </ol>
          <p>NHS는 30분 안에 몸이 식으면 열탈진은 대개 응급 도움이 필요하지 않다고 합니다. 처치하기 어렵거나 조언이 필요하면 진료나 상담을 받으세요(영국 기준 NHS 111). 30분은 기다리는 시간이 아니라 처치하며 지켜보는 시간입니다. 그 사이 아래 열사병 신호가 하나라도 나오면 30분을 채우지 말고 바로 119에 연락하세요.</p>
          <h3>열사병이 의심되면: 물을 먹이지 말고 바로 119</h3>
          <p>질병관리청 <a href="https://health.kdca.go.kr/healthinfo/biz/health/gnrlzHealthInfo/gnrlzHealthInfo/gnrlzHealthInfoView.do?cntnts_sn=3848" target="_blank" rel="noopener noreferrer">폭염 건강 안내</a>는 의식이 저하되거나 땀이 나지 않는 등 열사병이 의심되면 물을 먹이지 말고 즉시 119에 연락하는 것이 가장 중요하다고 안내합니다. 물은 부르는 말에 분명하게 대답하고 의식이 있을 때에만 줍니다. 의식이 없는 사람에게 물을 먹이면 기도로 흘러 들어가 질식할 수 있기 때문입니다.</p>
          <p><a href="https://www.nhs.uk/conditions/heat-exhaustion-and-heatstroke/" target="_blank" rel="noopener noreferrer">NHS 열탈진·열사병 안내</a>가 응급 번호(영국 999, 국내 119)로 바로 연락하라고 꼽는 경우입니다. 하나라도 있으면 119에 연락하세요.</p>
          <ul>
          <li>시원한 곳에서 30분 동안 쉬고, 몸을 식히고, 수분을 마셨는데도 여전히 몸이 좋지 않다</li>
          <li>체온이 매우 높다</li>
          <li>피부가 뜨겁고 땀이 나지 않는다(붉게 보일 수 있음)</li>
          <li>심장이 빨리 뛴다</li>
          <li>숨이 빠르거나 숨이 차다</li>
          <li>혼란스러워하거나 몸을 제대로 가누지 못한다</li>
          <li>발작(경련 발작)을 일으킨다</li>
          <li>의식을 잃었다</li>
          </ul>
          <p>구급대를 기다리는 동안에는 NHS 안내대로 시원하고 젖은 천으로 감싸거나, 부채질하거나, 찬물로 적셔 줍니다. 질병관리청은 통풍이 잘 되는 그늘이나 냉방이 되는 실내로 옮기고, 옷을 벗겨 드러난 피부에 물을 뿌리며 부채나 선풍기로 식히라고 합니다. 의식을 잃으면 회복 자세로 눕히고 구급대에 알리며, 호흡과 맥박을 확인해 생명 징후가 없으면 심폐소생술을 시작합니다. NHS는 응급실에 직접 차로 데려가지 말고 상담원의 안내를 따르라고 합니다.</p>
          <p>한국에서는 응급 신호가 있으면 119에 연락하고, 서둘러 진료가 필요하면 당일 진료가 되는 의료기관이나 응급실을 이용하세요. NHS의 111·999는 영국 기준 연락처입니다.</p>
          <p>신호를 탈수·열탈진·열사병으로 나눠 보는 판단표는 <Link href="/blog/aw-140-tennis-guide">더운 날 코트 신호 판단표</Link>에도 있습니다.</p>
          <h2>참고한 자료</h2>
          <ul>
          <li><a href="https://health.kdca.go.kr/healthinfo/biz/health/gnrlzHealthInfo/gnrlzHealthInfo/gnrlzHealthInfoView.do?cntnts_sn=3848" target="_blank" rel="noopener noreferrer">질병관리청 국가건강정보포털, 기후변화에 의한 폭염</a>: 2026년 8월 3일 업데이트. 활동 전 약 2컵(1/2리터), 활동 중 20분마다 한 컵, 갈증을 기다리지 않기, 가장 더운 시간대(오후 2~5시) 활동 피하기, 열사병 의심 시 물을 먹이지 않고 즉시 119, 응급조치</li>
          <li><a href="https://www.nhs.uk/conditions/heat-exhaustion-and-heatstroke/" target="_blank" rel="noopener noreferrer">NHS, Heat exhaustion and heatstroke</a>: 2026년 5월 28일 검토, 다음 검토 2029년 5월 28일. 열탈진 신호와 네 단계 처치, 30분 기준, 111 기준, 열사병 999 기준, 기다리는 동안 할 일, 예방 수칙(오전 11시~오후 3시 햇볕 피하기 등)</li>
          <li><a href="https://www.cdc.gov/heat-health/risk-factors/heat-and-athletes.html" target="_blank" rel="noopener noreferrer">CDC, Heat and Athletes</a>: 2024년 6월 25일 검토. 평소보다 더 마시기, 한낮 활동 줄이기, 서서히 속도 올리기, 헐렁하고 밝은 옷, 경련은 초기 신호일 수 있음, 어지럽거나 힘이 빠지면 멈추기, 동료 서로 살피기</li>
          <li><a href="https://www.nhs.uk/conditions/dehydration" target="_blank" rel="noopener noreferrer">NHS, Dehydration</a>: 2026년 5월 1일 검토, 다음 검토 2029년 5월 1일. 탈수 신호, 소변이 옅은 색이 될 만큼 마시기, 더운 날과 운동 때 더 마시기, 서둘러 진료 기준과 999 기준</li>
          </ul>
          <p>모든 자료는 2026년 12월 25일에 직접 열어 확인했습니다. 네 자료 모두 더운 날의 일반 건강 안내이며 테니스만을 대상으로 한 자료는 아닙니다.</p>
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
        </section>

        <section className="mt-10 rounded-lg bg-slate-900 p-6 text-white">
          <h2 className="mb-3 text-2xl font-bold">다음에 해 볼 것</h2>
          <p className="mb-4 text-white">
            다음 여름 모임 전에 경기 시간대와 쉬는 시간마다 마실 계획을 적어 두세요. 몸에 이상 신호가 있으면 계획보다 멈추는 것이 먼저입니다.
          </p>
          <Link
            href="/utility/hydration-planner"
            className="inline-flex rounded-md bg-white px-4 py-2 font-semibold text-slate-900"
          >
            수분 섭취 플래너 열기
          </Link>
        </section>
      </article>
    </div>
  );
}
