import Link from "next/link";
import Article from "@/components/blog/Article";
import TOC from "@/components/blog/TOC";
import { FAQ } from "@/components/blog/FAQ";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://tennisfrens.com";

export const metadata = {
  title: "테니스 라켓 선택 가이드 — 무게·헤드 크기·길이·밸런스·그립·줄 패턴이 각각 바꾸는 것",
  description:
    "라켓 사양 여섯 가지가 스윙에 어떤 방향으로 영향을 주는지 USTA·Wilson·LTA·ITF 자료로 정리하고, 한 번에 한 가지만 바꿔 비교하는 기록법을 붙였습니다.",
  keywords: ["테니스 라켓 선택", "라켓 무게", "라켓 밸런스", "헤드 크기", "그립 사이즈", "스트링 패턴"],
  alternates: {
    canonical: `${siteUrl}/blog/tennis-racket-selection-guide`,
  },
  openGraph: {
    title: "테니스 라켓 선택 가이드 — 사양 여섯 가지가 바꾸는 것",
    description: "USTA·Wilson·LTA·ITF 자료로 본 무게·헤드 크기·길이·밸런스·그립·줄 패턴의 영향과 비교 기록표.",
    url: `${siteUrl}/blog/tennis-racket-selection-guide`,
    siteName: "TennisFriends",
    locale: "ko_KR",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "테니스 라켓 선택 가이드 — 사양 여섯 가지가 바꾸는 것",
    description: "USTA·Wilson·LTA·ITF 자료로 본 무게·헤드 크기·길이·밸런스·그립·줄 패턴의 영향과 비교 기록표.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const tocItems: Array<{ id: string; text: string; depth: 2 | 3 }> = [
  { id: "six-specs", text: "1. 사양 여섯 가지, 한 표로 보기", depth: 2 },
  { id: "weight-head", text: "2. 무게와 헤드 크기", depth: 2 },
  { id: "balance-length", text: "3. 밸런스와 길이", depth: 2 },
  { id: "grip-pattern", text: "4. 그립 사이즈와 줄 패턴", depth: 2 },
  { id: "strings", text: "5. 라켓과 줄은 따로 바꿔 본다", depth: 2 },
  { id: "one-change", text: "6. 한 번에 한 가지만 바꾸는 비교 기록", depth: 2 },
  { id: "pain", text: "7. 통증이 있을 때", depth: 2 },
  { id: "references", text: "참고한 자료", depth: 2 },
];

const faqs = [
  {
    q: "라켓 무게는 어떻게 고르나요?",
    a: "USTA는 가벼운 라켓이 다루기 쉽고 무거운 라켓이 안정적이라고 설명하며, 입문자에게 9.5~11온스(약 269~312g)를 제시합니다. 지금 라켓과 비교해 한 가지씩 바꿔 쳐 보는 것을 권합니다.",
  },
  {
    q: "헤드 라이트와 헤드 헤비는 무엇이 다른가요?",
    a: "Wilson은 헤드 라이트가 다루기 쉽고 헤드 헤비는 기본 파워가 더 실린다고 설명합니다. 밸런스 표시 방식은 제조사마다 다를 수 있으니 같은 방식끼리 비교하세요.",
  },
  {
    q: "16x19와 18x20 패턴 중 무엇을 골라야 하나요?",
    a: "이 글에서 확인한 공식 자료로는 두 패턴의 차이를 수치로 말할 수 없습니다. Wilson은 상급자용 컨트롤 라켓 설명에 촘촘한 패턴을 연결합니다. 두 패턴을 같은 조건에서 쳐 보고 기록해 비교하세요.",
  },
  {
    q: "계절이나 지역에 따라 텐션을 바꿔야 하나요?",
    a: "그렇게 정해진 공식 기준은 확인하지 못해, 이 글에서는 지역별·계절별 텐션 수치를 싣지 않습니다. 공 길이가 달라졌다고 느끼면 기록을 보고 한 번에 1~2lbs씩 조정해 보는 정도를 권합니다(편집부 의견).",
  },
];

export default function TennisRacketSelectionGuidePage() {
  const title = "테니스 라켓 선택 가이드 — 무게·헤드 크기·길이·밸런스·그립·줄 패턴이 각각 바꾸는 것";
  const excerpt =
    "라켓 사양 여섯 가지가 스윙에 어떤 방향으로 영향을 주는지 USTA·Wilson·LTA·ITF 자료로 정리하고, 한 번에 한 가지만 바꿔 비교하는 기록법을 붙였습니다.";

  return (
    <Article title={title} excerpt={excerpt} date="2024-01-15" slug="tennis-racket-selection-guide" author="TennisFriends" image="/images/blog/tennis-racket-selection-guide.png">
      <div className="article-summary"><p><strong>핵심 요약</strong></p>
      <ul>
      <li>USTA: 헤드가 클수록 실수 여유와 파워, 작을수록 다루기 쉽고 컨트롤 쪽. 가벼우면 다루기 쉽고 무거우면 안정적. 길면 서브 지렛대와 발리 거리, 짧으면 다루기 쉬움.</li>
      <li>Wilson: 헤드 라이트는 다루기 쉽고 헤드 헤비는 기본 파워가 더 실림. 표준 길이 27인치. 상급자용 설명에 촘촘한 줄 패턴과 컨트롤을 연결.</li>
      <li>사양을 고를 때는 한 번에 한 가지만 바꾸고 기록하는 것이 이 글의 제안입니다. 퍼센트로 경기력이 얼마 달라진다는 식의 수치는 근거가 없어 싣지 않았습니다.</li>
      </ul>
      <p>자료는 2026년 12월 26일에 다시 열어 확인했습니다. 비교 기록표와 "한 가지씩 바꾸기" 규칙은 TennisFriends 편집부 의견입니다. 가격과 모델 추천은 다루지 않습니다.</p>
      </div>

      <TOC items={tocItems} />

      <section id="six-specs" className="mt-12">
        <h2>1. 사양 여섯 가지, 한 표로 보기</h2>
        <p>라켓 사양표에는 숫자가 많지만, 동호인이 고를 때 실제로 영향을 크게 느끼는 것은 몇 가지입니다. 아래 표는 각 사양이 커지거나 작아질 때 어떤 방향으로 달라지는지를 공식 안내에서 옮긴 것입니다. 얼마나 달라지는지는 사람마다 달라서 숫자로 적지 않았습니다.</p>
        <table>
        <caption>라켓 사양별 영향 방향(2026년 12월 26일 확인)</caption>
        <thead>
        <tr>
        <th scope="col">사양</th><th scope="col">한쪽으로 가면</th><th scope="col">반대쪽으로 가면</th><th scope="col">출처</th></tr>
        </thead>
        <tbody>
        <tr>
        <th scope="row">헤드 크기</th><td>크면: 실수 여유와 파워가 큼</td><td>작으면: 다루기 쉽고 컨트롤 쪽</td><td>USTA</td></tr>
        <tr>
        <th scope="row">무게</th><td>무거우면: 더 안정적</td><td>가벼우면: 다루기 쉬움</td><td>USTA</td></tr>
        <tr>
        <th scope="row">길이</th><td>길면: 서브 지렛대, 발리에서 닿는 거리</td><td>짧으면: 다루기 쉬움</td><td>USTA, Wilson(표준 27인치, 연장형 27.25~27.5인치)</td></tr>
        <tr>
        <th scope="row">밸런스</th><td>헤드 헤비: 기본 파워가 더 실림</td><td>헤드 라이트: 다루기 쉬움</td><td>Wilson</td></tr>
        <tr>
        <th scope="row">그립 사이즈</th><td>크면: 검지 검사에서 공간이 너무 넓음</td><td>작으면: 공간이 없음</td><td>LTA</td></tr>
        <tr>
        <th scope="row">줄 패턴</th><td>촘촘하면: Wilson은 상급자용 컨트롤 라켓 설명에 촘촘한 패턴을 연결</td><td>성기면: 이 글에서 확인한 공식 자료에 직접 설명 없음</td><td>Wilson, ITF</td></tr>
        </tbody>
        </table>
      </section>

      <section id="weight-head" className="mt-12">
        <h2>2. 무게와 헤드 크기</h2>
        <p><a href="https://www.usta.com/en/home/improve/gear-up/national/how-does-a-racquet-s-size--weight-and-length-affect-my-strokes-.html" target="_blank" rel="noopener noreferrer">USTA 안내</a>(TENNIS Magazine 제공, 2017년 6월 5일 게시)는 무게를 보통 온스로 표시하고, 가벼운 라켓은 다루기 쉽고 무거운 라켓은 안정적이라고 설명합니다. 입문자에게는 9.5~11온스(편집부 환산 약 269~312g)를, 힘이 좋거나 운동 경험이 많으면 무거운 쪽을 권합니다. 헤드 크기는 줄이 있는 면적으로, 입문자에게 100~115제곱인치를 권하면서 협응력이 좋거나 길고 부드러운 스윙을 만들고 싶은 사람은 작은 쪽을 고려하라고 합니다.</p>
        <p><a href="https://www.wilson.com/en-us/blogs/blog/how-to-choose-a-tennis-racket" target="_blank" rel="noopener noreferrer">Wilson 안내</a>는 성인 라켓 대부분이 줄을 맨 상태로 9~12온스(약 255~340g)이고, 106제곱인치 미만을 미드·미드플러스, 106제곱인치 이상을 오버사이즈로 나눕니다. 실력별 시작 범위를 어떻게 쓰는지는 <Link href="/blog/tennis-racket-recommendation-guide-2026">2026년 테니스 라켓 고르는 순서</Link>에 따로 정리했습니다.</p>
      </section>

      <section id="balance-length" className="mt-12">
        <h2>3. 밸런스와 길이</h2>
        <p>밸런스는 라켓 무게가 헤드 쪽에 쏠렸는지 손잡이 쪽에 쏠렸는지를 말합니다. Wilson 안내는 밸런스 숫자가 음수면 헤드 라이트, 양수면 헤드 헤비라고 설명하고, 헤드 라이트는 다루기 쉽고 헤드 헤비는 기본 파워가 더 실린다고 적습니다. 제조사마다 밸런스를 밀리미터나 포인트로 다르게 표시할 수 있으니, 비교할 때는 같은 방식의 숫자끼리 보세요.</p>
        <p>길이는 손잡이 끝에서 헤드 끝까지입니다. Wilson은 표준을 27인치(약 68.6cm), 연장형을 27.25~27.5인치로 설명하고, USTA는 자신의 강점과 약점을 알기 전까지는 표준 27인치를 쓰라고 권합니다. <a href="https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf" target="_blank" rel="noopener noreferrer">ITF 2026 테니스 규칙</a> 부록 II는 라켓 전체 길이가 73.7cm(29.0인치)를 넘지 못하게 정합니다.</p>
      </section>

      <section id="grip-pattern" className="mt-12">
        <h2>4. 그립 사이즈와 줄 패턴</h2>
        <p><a href="https://lta.org.uk/play/tennis-equipment-guide/understanding-tennis-racket-grip-sizes-and-overgrips" target="_blank" rel="noopener noreferrer">LTA 안내</a>는 손가락을 붙여 편 상태에서 손바닥 아래 주름부터 약지 끝까지 재는 방법과, 라켓을 쥐고 손가락 끝과 손바닥 사이에 검지가 들어갈 공간을 보는 방법을 소개합니다. 두 사이즈 사이면 작은 쪽을 고르고, 나중에 오버그립으로 조금 키울 수 있다고 설명합니다. 자세한 표는 <Link href="/blog/grip-size-check-guide">그립 사이즈 확인법</Link>에 있습니다.</p>
        <p>줄 패턴은 세로줄과 가로줄의 개수입니다. ITF 규칙 부록 II는 줄이 교차하며 번갈아 엮인 하나의 패턴이어야 하고, 대체로 고르며 가운데가 다른 곳보다 성기면 안 된다고 정합니다. 성긴 패턴과 촘촘한 패턴이 스핀이나 컨트롤에 얼마나 차이를 주는지는 이 글에서 확인한 공식 자료로는 수치로 말할 수 없어서, 시타 기록으로 직접 비교하기를 권합니다.</p>
      </section>

      <section id="strings" className="mt-12">
        <h2>5. 라켓과 줄은 따로 바꿔 본다</h2>
        <p>라켓을 바꾸면서 줄과 텐션까지 한꺼번에 바꾸면 무엇 때문에 느낌이 달라졌는지 알기 어렵습니다. <a href="https://www.wilson.com/en-us/blogs/blog/what-string-tension-should-i-use-in-my-tennis-racket" target="_blank" rel="noopener noreferrer">Wilson의 텐션 안내</a>는 텐션이 높을수록 컨트롤, 느슨할수록 파워 쪽이라고 설명하고, 재질별 출발 범위를 제시합니다. 줄 이야기는 <Link href="/blog/tennis-string-guide">테니스 스트링 가이드</Link>에서 이어 보세요.</p>
      </section>

      <section id="one-change" className="mt-12">
        <h2>6. 한 번에 한 가지만 바꾸는 비교 기록</h2>
        <p>편집부가 권하는 비교 방법은 지금 쓰는 라켓을 기준으로 두고, 후보 라켓이 기준과 어떤 사양에서 다른지 먼저 적는 것입니다. 다른 사양이 하나일수록 느낌의 차이를 그 사양 탓으로 읽기 쉽습니다.</p>
        <table>
        <caption>사양 비교 기록표(빈칸은 직접 적기)</caption>
        <thead>
        <tr>
        <th scope="col">항목</th><th scope="col">지금 라켓</th><th scope="col">후보 라켓</th><th scope="col">친 뒤 느낌</th></tr>
        </thead>
        <tbody>
        <tr>
        <th scope="row">헤드 크기</th><td></td><td></td><td></td></tr>
        <tr>
        <th scope="row">무게(줄 포함 여부)</th><td></td><td></td><td></td></tr>
        <tr>
        <th scope="row">밸런스 표시</th><td></td><td></td><td></td></tr>
        <tr>
        <th scope="row">길이</th><td></td><td></td><td></td></tr>
        <tr>
        <th scope="row">그립 사이즈</th><td></td><td></td><td></td></tr>
        <tr>
        <th scope="row">줄 패턴·줄·텐션</th><td></td><td></td><td></td></tr>
        <tr>
        <th scope="row">팔 상태</th><td></td><td></td><td>치는 중·다음 날</td></tr>
        </tbody>
        </table>
        <p>읽는 법(편집부 의견): 준비 자세로 돌아오기가 늦었다면 무게와 밸런스 칸을, 빗맞은 공이 많았다면 헤드 크기 칸을, 손에서 라켓이 돌았다면 그립 칸을 먼저 봅니다. 팔 상태 칸에 불편함이 있으면 그 후보는 보류합니다.</p>
      </section>

      <section id="pain" className="mt-12">
        <h2>7. 통증이 있을 때</h2>
        <p>치는 중 팔꿈치, 손목, 어깨에 통증이 생기면 그날은 멈춥니다. <a href="https://www.nhs.uk/conditions/tennis-elbow" target="_blank" rel="noopener noreferrer">NHS의 테니스 엘보 안내</a>는 통증을 악화시키는 활동을 피하거나 줄이고, 쉬고 자가 관리를 해도 2주 넘게 통증이 남으면 GP(일차 진료 의사)를 만나라고 안내합니다. 라켓 사양을 바꾸는 것은 치료가 아니니, 아픈 동안의 장비 선택은 진료와 함께 상담하세요.</p>
      </section>

      <section id="references" className="mt-12">
        <h2>참고한 자료</h2>
        <ul>
        <li><a href="https://www.usta.com/en/home/improve/gear-up/national/how-does-a-racquet-s-size--weight-and-length-affect-my-strokes-.html" target="_blank" rel="noopener noreferrer">USTA, How does a racquet's size affect my strokes?</a> — 헤드 크기·무게·길이의 효과와 입문자 범위(TENNIS Magazine 제공, 2017년 6월 5일).</li>
        <li><a href="https://www.wilson.com/en-us/blogs/blog/how-to-choose-a-tennis-racket" target="_blank" rel="noopener noreferrer">Wilson, How to Choose a Tennis Racket</a> — 헤드 크기 구분, 성인 무게 범위, 밸런스 표시, 길이, 상급자용 촘촘한 패턴.</li>
        <li><a href="https://lta.org.uk/play/tennis-equipment-guide/understanding-tennis-racket-grip-sizes-and-overgrips" target="_blank" rel="noopener noreferrer">LTA, Understanding tennis racket grip sizes and overgrips</a> — 그립 재는 법, 사이즈 사이일 때, 오버그립.</li>
        <li><a href="https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf" target="_blank" rel="noopener noreferrer">ITF, 2026 Rules of Tennis</a> — 부록 II 라켓 크기 상한과 줄 패턴 요건.</li>
        <li><a href="https://www.wilson.com/en-us/blogs/blog/what-string-tension-should-i-use-in-my-tennis-racket" target="_blank" rel="noopener noreferrer">Wilson, What String Tension Should I Use in My Tennis Racket?</a> — 텐션과 파워·컨트롤(2024년 5월 9일 갱신 표시).</li>
        <li><a href="https://www.nhs.uk/conditions/tennis-elbow" target="_blank" rel="noopener noreferrer">NHS, Tennis elbow</a> — 자가 관리와 진료 시점.</li>
        </ul>
        <p>모든 자료는 2026년 12월 26일에 확인했습니다. 온스→그램, 인치→센티미터 환산과 비교 기록표, 읽는 법은 편집부가 만든 것입니다.</p>
      </section>

      <FAQ items={faqs} />
    </Article>
  );
}
