import Link from "next/link";
import Article from "@/components/blog/Article";
import TOC from "@/components/blog/TOC";
import { FAQ } from "@/components/blog/FAQ";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://tennisfrens.com";

export const metadata = {
  title: "2026년 테니스 라켓 고르는 순서 — 모델 순위 대신 실력별 시작 범위와 시타 기록표",
  description:
    "인기 모델 순위 대신, USTA·Wilson이 제시한 실력별 헤드 크기와 무게 범위에서 후보를 좁히고 LTA 방식으로 그립을 확인한 뒤, 시타 기록표로 결정하는 순서를 정리했습니다.",
  keywords: ["테니스 라켓 추천 2026", "테니스 라켓 고르는 법", "입문자 테니스 라켓", "라켓 헤드 크기", "라켓 무게", "라켓 시타"],
  alternates: {
    canonical: `${siteUrl}/blog/tennis-racket-recommendation-guide-2026`,
  },
  openGraph: {
    title: "2026년 테니스 라켓 고르는 순서 — 실력별 시작 범위와 시타 기록표",
    description: "모델 순위 대신 USTA·Wilson 범위로 후보를 좁히고, 그립을 맞춘 뒤 시타 기록으로 결정하는 순서.",
    url: `${siteUrl}/blog/tennis-racket-recommendation-guide-2026`,
    siteName: "TennisFriends",
    locale: "ko_KR",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "2026년 테니스 라켓 고르는 순서 — 실력별 시작 범위와 시타 기록표",
    description: "모델 순위 대신 USTA·Wilson 범위로 후보를 좁히고, 그립을 맞춘 뒤 시타 기록으로 결정하는 순서.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const tocItems: Array<{ id: string; text: string; depth: 2 | 3 }> = [
  { id: "why-no-ranking", text: "1. 왜 모델 순위를 싣지 않나", depth: 2 },
  { id: "start-range", text: "2. 실력별 시작 범위로 후보 좁히기", depth: 2 },
  { id: "grip", text: "3. 그립 사이즈 먼저 맞추기", depth: 2 },
  { id: "spec-sheet", text: "4. 제조사 사양표 읽을 때 확인할 것", depth: 2 },
  { id: "demo", text: "5. 시타 기록표로 결정하기", depth: 2 },
  { id: "pain", text: "6. 시타 중 통증이 생기면", depth: 2 },
  { id: "references", text: "참고한 자료", depth: 2 },
];

const faqs = [
  {
    q: "2026년에 가장 좋은 라켓은 무엇인가요?",
    a: "이 글은 순위를 매기지 않습니다. 같은 모델도 연식마다 사양이 바뀔 수 있고 사람마다 맞는 라켓이 다릅니다. 실력별 범위로 후보를 좁힌 뒤 시타 기록으로 고르는 편이 정확합니다.",
  },
  {
    q: "입문자는 몇 그램 라켓으로 시작하나요?",
    a: "USTA는 입문자에게 9.5~11온스(약 269~312g)를 제시하고, 힘이 좋거나 운동 경험이 많으면 무거운 쪽을 고려하라고 합니다. Wilson은 입문자에게 가벼운 라켓을 권합니다.",
  },
  {
    q: "헤드 크기는 클수록 좋은가요?",
    a: "USTA는 헤드가 클수록 실수 여유와 파워가 커지고, 작을수록 다루기 쉽고 컨트롤 쪽이라고 설명합니다. Wilson은 입문 105~110, 중급 100~105, 상급 95~100제곱인치를 출발점으로 제시합니다.",
  },
  {
    q: "그립 사이즈가 두 사이즈 사이면 어떻게 하나요?",
    a: "LTA는 작은 쪽을 고르고 나중에 오버그립을 감아 조금 키우라고 안내합니다. Wilson도 확실하지 않으면 약간 작은 쪽을 권합니다.",
  },
];

export default function TennisRacketRecommendationGuide2026Page() {
  const title = "2026년 테니스 라켓 고르는 순서 — 모델 순위 대신 실력별 시작 범위와 시타 기록표";
  const excerpt =
    "인기 모델 순위 대신, USTA·Wilson이 제시한 실력별 헤드 크기와 무게 범위에서 후보를 좁히고 LTA 방식으로 그립을 확인한 뒤, 시타 기록표로 결정하는 순서를 정리했습니다.";

  return (
    <Article title={title} excerpt={excerpt} date="2026-01-25" slug="tennis-racket-recommendation-guide-2026" author="TennisFriends">
      <div className="article-summary"><p><strong>핵심 요약</strong></p>
      <ul>
      <li>이 글은 "2026년 BEST 모델"을 고르지 않습니다. 같은 이름의 라켓도 연식마다 사양이 바뀌고, 사람마다 맞는 라켓이 달라서입니다.</li>
      <li>후보를 좁히는 출발점: USTA는 입문자에게 헤드 100~115제곱인치, 무게 9.5~11온스, 표준 27인치 길이를, Wilson은 입문 105~110, 중급 100~105, 상급 95~100제곱인치를 제시합니다.</li>
      <li>그립은 LTA의 자 측정·검지 검사로 확인하고, LTA 안내대로 두 사이즈 사이면 작은 쪽을 고릅니다. 마지막 결정은 시타 기록으로 합니다.</li>
      </ul>
      <p>수치는 2026년 12월 26일에 다시 연 USTA·Wilson·LTA·ITF 자료 기준입니다. 그램·센티미터 환산값과 시타 기록표, 결정 규칙은 TennisFriends 편집부가 만든 것입니다. 가격은 다루지 않습니다.</p>
      </div>

      <TOC items={tocItems} />

      <section id="why-no-ranking" className="mt-12">
        <h2>1. 왜 모델 순위를 싣지 않나</h2>
        <p>라켓 추천 글은 대개 "올해의 베스트 5"로 시작합니다. 하지만 같은 모델 이름이라도 새 버전이 나오면 사양이 바뀔 수 있어서, 작년 글의 숫자를 올해 제품에 그대로 적용하기 어렵습니다. 또 누군가에게 편한 라켓이 다른 사람에게는 무겁거나 가볍습니다.</p>
        <p>그래서 이 글은 순서를 드립니다. 실력에 맞는 범위로 후보를 좁히고, 그립을 맞추고, 실제로 쳐 보고 기록한 뒤 결정합니다. 마음에 둔 모델이 있다면 그 모델의 2026년 판 사양을 제조사 공식 페이지에서 직접 확인하세요.</p>
      </section>

      <section id="start-range" className="mt-12">
        <h2>2. 실력별 시작 범위로 후보 좁히기</h2>
        <table>
        <caption>실력별 라켓 시작 범위(출처별, 2026년 12월 26일 확인)</caption>
        <thead>
        <tr>
        <th scope="col">항목</th><th scope="col">USTA(입문자)</th><th scope="col">Wilson(실력별)</th><th scope="col">편집부 환산</th></tr>
        </thead>
        <tbody>
        <tr>
        <th scope="row">헤드 크기</th><td>100~115제곱인치</td><td>입문 105~110, 중급 100~105, 상급 95~100제곱인치</td><td>100제곱인치는 약 645제곱센티미터</td></tr>
        <tr>
        <th scope="row">무게</th><td>9.5~11온스(힘이 좋거나 운동 경험이 많으면 무거운 쪽)</td><td>성인 라켓 대부분 줄을 맨 상태로 9~12온스</td><td>9.5~11온스는 약 269~312g, 9~12온스는 약 255~340g</td></tr>
        <tr>
        <th scope="row">길이</th><td>강점과 약점을 알기 전까지는 표준 27인치</td><td>표준 27인치, 연장형 27.25~27.5인치</td><td>27인치는 약 68.6cm</td></tr>
        </tbody>
        </table>
        <p><a href="https://www.usta.com/en/home/improve/gear-up/national/how-does-a-racquet-s-size--weight-and-length-affect-my-strokes-.html" target="_blank" rel="noopener noreferrer">USTA 안내</a>(TENNIS Magazine 제공, 2017년 6월 5일 게시)는 헤드가 작을수록 다루기 쉽고 컨트롤 쪽이며, 클수록 실수 여유와 파워가 크다고 설명합니다. 가벼운 라켓은 다루기 쉽고 무거운 라켓은 안정적이며, 긴 라켓은 서브에서 지렛대 효과와 발리에서 닿는 거리가 늘지만 짧은 라켓이 더 다루기 쉽다고 적습니다. <a href="https://www.wilson.com/en-us/blogs/blog/how-to-choose-a-tennis-racket" target="_blank" rel="noopener noreferrer">Wilson 안내</a>는 입문자에게 가볍고 헤드가 큰 라켓으로 시작하라고 권합니다.</p>
        <p>표의 범위는 출발점입니다. 범위 안에서 후보를 두세 자루로 줄인 뒤 다음 단계로 넘어가세요. 실력 단계가 애매하다면 낮은 단계의 범위부터 시작하는 편이 무리가 적다는 것이 편집부 의견입니다.</p>
      </section>

      <section id="grip" className="mt-12">
        <h2>3. 그립 사이즈 먼저 맞추기</h2>
        <p><a href="https://lta.org.uk/play/tennis-equipment-guide/understanding-tennis-racket-grip-sizes-and-overgrips" target="_blank" rel="noopener noreferrer">LTA의 그립 사이즈 안내</a>는 두 가지 확인법을 소개합니다. 자 측정은 손가락을 붙여 편 상태에서 손바닥 아래쪽 주름부터 약지 끝까지 잽니다. 검지 검사는 라켓을 쥐었을 때 손가락 끝과 손바닥 사이에 검지가 들어갈 공간이 있는지 봅니다. 공간이 너무 넓으면 그립이 크고, 없으면 작은 것입니다.</p>
        <p>LTA는 측정값이 두 사이즈 사이라면 작은 쪽을 고르고 나중에 오버그립을 감아 조금 키울 수 있다고 설명합니다. Wilson도 재는 법이 확실하지 않으면 약간 작은 쪽을 고르라고 안내합니다. 사이즈 표와 자세한 재는 법은 <Link href="/blog/grip-size-check-guide">그립 사이즈 확인법</Link>과 <Link href="/utility/grip-size-checker">그립 사이즈 확인 도구</Link>에 정리되어 있습니다.</p>
      </section>

      <section id="spec-sheet" className="mt-12">
        <h2>4. 제조사 사양표 읽을 때 확인할 것</h2>
        <ul>
        <li><strong>무게가 줄 포함인지:</strong> Wilson은 성인 라켓 무게를 줄을 맨 상태로 설명합니다. 사양표의 무게가 줄 없는 무게인지 줄 포함 무게인지 확인하고, 비교할 때는 같은 기준끼리 비교합니다.</li>
        <li><strong>밸런스 표시:</strong> Wilson 안내는 밸런스 숫자가 음수면 헤드 라이트, 양수면 헤드 헤비라고 설명하고, 헤드 라이트는 다루기 쉽고 헤드 헤비는 기본 파워가 더 실린다고 적습니다. 제조사마다 표시 방식이 다를 수 있으니 같은 단위인지 봅니다.</li>
        <li><strong>규격:</strong> <a href="https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf" target="_blank" rel="noopener noreferrer">ITF 2026 테니스 규칙</a> 부록 II는 라켓 전체 길이 73.7cm(29.0인치), 전체 폭 31.7cm(12.5인치), 타구면 길이 39.4cm(15.5인치)·폭 29.2cm(11.5인치)를 넘지 못하게 정합니다. 연장형 라켓을 볼 때 참고할 상한입니다.</li>
        </ul>
        <p>사양 숫자를 메모해 두면 시타 뒤 "왜 이 라켓이 편했는지"를 설명하기 쉬워집니다. 각 사양이 무엇을 바꾸는지는 <Link href="/blog/tennis-racket-selection-guide">테니스 라켓 선택 가이드</Link>에서 따로 풀었습니다.</p>
      </section>

      <section id="demo" className="mt-12">
        <h2>5. 시타 기록표로 결정하기</h2>
        <p>후보 두세 자루를 같은 날, 같은 공, 같은 코트에서 번갈아 쳐 보는 것이 가장 공정합니다. 아래 표는 편집부가 만든 기록 양식입니다. 점수 대신 짧은 메모를 적으세요.</p>
        <table>
        <caption>후보 라켓 시타 기록표(빈칸은 직접 적기)</caption>
        <thead>
        <tr>
        <th scope="col">확인 장면</th><th scope="col">무엇을 적나</th><th scope="col">후보 A</th><th scope="col">후보 B</th><th scope="col">후보 C</th></tr>
        </thead>
        <tbody>
        <tr>
        <th scope="row">사양 메모</th><td>헤드 크기, 무게(줄 포함 여부), 밸런스, 그립</td><td></td><td></td><td></td></tr>
        <tr>
        <th scope="row">짧은 랠리</th><td>준비 자세로 돌아오기가 편한지</td><td></td><td></td><td></td></tr>
        <tr>
        <th scope="row">베이스라인 랠리</th><td>공이 짧은지 긴지, 빗맞은 공의 느낌</td><td></td><td></td><td></td></tr>
        <tr>
        <th scope="row">서브 10개</th><td>끝까지 휘두르기 무겁지 않은지</td><td></td><td></td><td></td></tr>
        <tr>
        <th scope="row">발리</th><td>빠른 공에 라켓이 제때 올라오는지</td><td></td><td></td><td></td></tr>
        <tr>
        <th scope="row">팔 상태</th><td>치는 중·다음 날 손목·팔꿈치·어깨 불편함</td><td></td><td></td><td></td></tr>
        </tbody>
        </table>
        <p>결정 규칙(편집부 의견): 팔 상태 칸에 불편함이 적힌 후보는 다른 칸이 좋아도 보류합니다. 나머지 후보 중에서는 짧은 랠리와 발리에서 늦지 않은 라켓을 우선하고, 그다음 베이스라인 공 길이를 봅니다. 한 번 쳐 보고 확신이 없으면 다른 날 한 번 더 같은 순서로 비교합니다.</p>
        <p>새 라켓의 줄은 <a href="https://www.tennis.com.au/play/equipment/choosing-a-tennis-racquet" target="_blank" rel="noopener noreferrer">Tennis Australia</a> 안내처럼 입문자라면 달려 온 줄로 시작해도 됩니다. 줄 재질과 텐션은 <Link href="/blog/tennis-string-guide">테니스 스트링 가이드</Link>를 참고하세요.</p>
      </section>

      <section id="pain" className="mt-12">
        <h2>6. 시타 중 통증이 생기면</h2>
        <p>시타 중 팔꿈치, 손목, 어깨에 통증이 생기면 그날 시타는 멈춥니다. <a href="https://www.nhs.uk/conditions/tennis-elbow" target="_blank" rel="noopener noreferrer">NHS의 테니스 엘보 안내</a>는 통증을 악화시키는 활동을 피하거나 줄이고, 쉬고 자가 관리를 해도 2주 넘게 통증이 남으면 GP(일차 진료 의사)를 만나라고 안내합니다. 라켓을 바꾸는 것으로 통증이 해결된다고 기대하지 말고, 아픈 동안의 장비 선택은 진료와 함께 상담하세요.</p>
      </section>

      <section id="references" className="mt-12">
        <h2>참고한 자료</h2>
        <ul>
        <li><a href="https://www.usta.com/en/home/improve/gear-up/national/how-does-a-racquet-s-size--weight-and-length-affect-my-strokes-.html" target="_blank" rel="noopener noreferrer">USTA, How does a racquet's size affect my strokes?</a> — 입문자 헤드 크기·무게·길이, 각 사양의 효과(TENNIS Magazine 제공, 2017년 6월 5일).</li>
        <li><a href="https://www.wilson.com/en-us/blogs/blog/how-to-choose-a-tennis-racket" target="_blank" rel="noopener noreferrer">Wilson, How to Choose a Tennis Racket</a> — 실력별 헤드 크기, 성인 무게 범위, 밸런스 표시, 길이, 그립 선택.</li>
        <li><a href="https://lta.org.uk/play/tennis-equipment-guide/understanding-tennis-racket-grip-sizes-and-overgrips" target="_blank" rel="noopener noreferrer">LTA, Understanding tennis racket grip sizes and overgrips</a> — 자 측정·검지 검사, 사이즈 사이일 때, 오버그립.</li>
        <li><a href="https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf" target="_blank" rel="noopener noreferrer">ITF, 2026 Rules of Tennis</a> — 부록 II 라켓 크기 상한.</li>
        <li><a href="https://www.tennis.com.au/play/equipment/choosing-a-tennis-racquet" target="_blank" rel="noopener noreferrer">Tennis Australia, Choosing a tennis racquet</a> — 입문자 기본 줄.</li>
        <li><a href="https://www.nhs.uk/conditions/tennis-elbow" target="_blank" rel="noopener noreferrer">NHS, Tennis elbow</a> — 자가 관리와 진료 시점.</li>
        </ul>
        <p>모든 자료는 2026년 12월 26일에 확인했습니다. 온스→그램(1온스 약 28.35g), 인치→센티미터(1인치 2.54cm) 환산은 편집부가 했습니다.</p>
      </section>

      <FAQ items={faqs} />
    </Article>
  );
}
