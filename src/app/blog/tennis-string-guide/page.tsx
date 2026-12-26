import Link from "next/link";
import Article from "@/components/blog/Article";
import TOC from "@/components/blog/TOC";
import { FAQ } from "@/components/blog/FAQ";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://tennisfrens.com";

export const metadata = {
  title: "테니스 스트링 가이드 — 재질 4가지와 텐션 범위, 제조사 안내로 정리",
  description:
    "천연 거트, 멀티필라멘트, 폴리에스터, 나일론(인조 거트)의 차이와 재질별 텐션 출발 범위를 Wilson·Babolat 안내와 ITF 규칙으로 확인하고, 내 세팅을 기록하는 표를 붙였습니다.",
  keywords: ["테니스 스트링", "테니스 줄 종류", "스트링 텐션", "폴리 스트링", "멀티필라멘트", "천연 거트", "하이브리드 스트링"],
  alternates: {
    canonical: `${siteUrl}/blog/tennis-string-guide`,
  },
  openGraph: {
    title: "테니스 스트링 가이드 — 재질 4가지와 텐션 범위",
    description: "Wilson·Babolat 안내와 ITF 규칙으로 확인한 재질별 특성과 텐션 출발 범위, 내 세팅 기록표.",
    url: `${siteUrl}/blog/tennis-string-guide`,
    siteName: "TennisFriends",
    locale: "ko_KR",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "테니스 스트링 가이드 — 재질 4가지와 텐션 범위",
    description: "Wilson·Babolat 안내와 ITF 규칙으로 확인한 재질별 특성과 텐션 출발 범위, 내 세팅 기록표.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const tocItems: Array<{ id: string; text: string; depth: 2 | 3 }> = [
  { id: "materials", text: "1. 재질 네 가지, 제조사가 실제로 말하는 차이", depth: 2 },
  { id: "tension", text: "2. 텐션 출발 범위 — 숫자보다 방향을 먼저", depth: 2 },
  { id: "hybrid", text: "3. 하이브리드 세팅", depth: 2 },
  { id: "rules", text: "4. 규칙으로 정해진 것", depth: 2 },
  { id: "replace", text: "5. 언제 다시 매나", depth: 2 },
  { id: "arm", text: "6. 팔꿈치가 아플 때", depth: 2 },
  { id: "record", text: "7. 내 세팅 기록표", depth: 2 },
  { id: "references", text: "참고한 자료", depth: 2 },
];

const faqs = [
  {
    q: "텐션을 낮추면 컨트롤이 나빠지나요?",
    a: "Wilson 안내는 텐션이 높을수록 컨트롤, 느슨할수록 파워 쪽이라고 설명합니다. 다만 얼마나 달라지는지는 재질과 스윙에 따라 다르니, 한 번에 1~2lbs씩만 바꿔 공 길이를 기록해 보는 방법을 권합니다(편집부 의견).",
  },
  {
    q: "입문자는 어떤 줄로 시작하나요?",
    a: "Tennis Australia는 입문자가 라켓을 살 때 달려 온 줄로 시작해도 된다고 안내합니다. Babolat은 성장 단계 선수에게 멀티필라멘트나 천연 거트를 권하고, 폴리 계열 RPM은 13세 이상 경기 선수용으로 안내합니다.",
  },
  {
    q: "줄이 안 끊어졌는데 언제 다시 매나요?",
    a: "Wilson은 한 주에 치는 횟수만큼 1년에 다시 매라는 경험칙을 소개하면서, 이 경험칙이 주 1회 미만으로 치는 사람을 고려하지 않고 충분히 자주가 아니라고 덧붙입니다. Babolat은 3개월에 한 번을 권합니다. 두 기준과 내 기록을 함께 보는 법은 스트링 교체 주기 가이드에 정리했습니다.",
  },
  {
    q: "팔꿈치가 아픈데 부드러운 줄로 바꾸면 낫나요?",
    a: "줄을 바꾸는 것은 치료가 아닙니다. NHS는 통증을 악화시키는 활동을 줄이고, 쉬고 자가 관리를 해도 2주 넘게 아프면 진료를 받으라고 안내합니다. 아픈 동안 장비 선택은 의료진과 상담하세요.",
  },
];

export default function TennisStringGuidePage() {
  const title = "테니스 스트링 가이드 — 재질 4가지와 텐션 범위, 제조사 안내로 정리";
  const excerpt =
    "천연 거트, 멀티필라멘트, 폴리에스터, 나일론(인조 거트)의 차이와 재질별 텐션 출발 범위를 Wilson·Babolat 안내와 ITF 규칙으로 확인하고, 내 세팅을 기록하는 표를 붙였습니다.";

  return (
    <Article title={title} excerpt={excerpt} date="2026-01-27" slug="tennis-string-guide" author="TennisFriends">
      <div className="article-summary"><p><strong>핵심 요약</strong></p>
      <ul>
      <li>Wilson 안내 기준 첫 스트링 텐션 출발 범위는 나일론·거트 50~60lbs, 하이브리드 46~56lbs, 폴리에스터 44~54lbs이며, 폴리는 나일론보다 약 2lbs 느슨하게 매라고 권합니다.</li>
      <li>텐션이 높을수록 컨트롤, 낮을수록 파워 쪽이라는 것이 Wilson의 설명이고, Babolat은 얇은 게이지·낮은 텐션은 편안함과 파워, 굵은 게이지·높은 텐션은 컨트롤·스핀·내구성 쪽이라고 안내합니다.</li>
      <li>팔꿈치 바깥쪽 통증은 줄을 바꿔서 해결할 문제가 아닙니다. 쉬어도 2주 넘게 남으면 NHS 안내처럼 진료를 받으세요.</li>
      </ul>
      <p>이 글의 수치와 규칙은 2026년 12월 26일에 다시 연 제조사 안내와 ITF 2026 테니스 규칙 기준입니다. 특정 스트링 모델의 순위나 추천은 싣지 않았고, 표의 "편집부 메모"와 기록표는 TennisFriends 편집부 의견입니다.</p>
      </div>

      <TOC items={tocItems} />

      <section id="materials" className="mt-12">
        <h2>1. 재질 네 가지, 제조사가 실제로 말하는 차이</h2>
        <p>같은 라켓이라도 줄 재질이 바뀌면 타구감이 꽤 달라집니다. 다만 "이 줄이 최고"라는 말은 대부분 출처가 없습니다. 아래 표는 제조사가 자기 안내에 적어 둔 내용만 옮기고, 그 밖의 생각은 편집부 메모로 따로 표시했습니다.</p>
        <table>
        <caption>스트링 재질별 제조사 안내 요약(2026년 12월 26일 확인)</caption>
        <thead>
        <tr>
        <th scope="col">재질</th><th scope="col">제조사 안내에서 확인되는 점</th><th scope="col">편집부 메모</th></tr>
        </thead>
        <tbody>
        <tr>
        <th scope="row">천연 거트</th><td>Babolat: 탄성이 뛰어나고 힘이 좋으며 텐션을 잘 유지한다. Wilson: 습한 환경에서 수분을 빨리 흡수하고, 가는 섬유가 닳으며 보풀이 일어난다.</td><td>비 오는 날이나 습한 실내에 오래 두지 않는 편이 낫습니다.</td></tr>
        <tr>
        <th scope="row">멀티필라멘트</th><td>Babolat: 성장 단계 선수에게 맞고 내구성도 갖췄다. Wilson: 폴리보다 텐션이 천천히 빠지고, 섬유가 닳으면 보풀이 생긴다.</td><td>보풀이 눈에 띄게 일어나면 교체 시점을 기록해 둘 신호로 봅니다.</td></tr>
        <tr>
        <th scope="row">폴리에스터(모노필라멘트)</th><td>Wilson: 단일 섬유라 내구성이 좋지만 느낌이 단단하고, 멀티보다 텐션이 빨리 빠지며 열·햇볕에서 더 빨리 닳는다. 팔꿈치·팔이 불편한 사람에게는 최선이 아닐 수 있다. Babolat: RPM 계열은 세게 치고 줄을 자주 끊는 13세 이상 경기 선수용으로 안내.</td><td>스윙이 빠르지 않은 입문자가 굳이 먼저 고를 이유는 적다고 봅니다.</td></tr>
        <tr>
        <th scope="row">나일론(인조 거트)</th><td>Wilson 텐션 안내는 나일론·거트를 탄성 있는 재질로 묶어 50~60lbs 범위를 제시한다. Tennis Australia: 입문자는 라켓을 살 때 달려 온 줄로 시작해도 된다.</td><td>처음에는 기본 줄로 치면서 느낌을 기록하고, 바꿀 이유가 생길 때 바꾸면 충분합니다.</td></tr>
        </tbody>
        </table>
        <p>표의 "편집부 메모" 칸은 제조사 문서에 없는 내용입니다. 같은 재질이라도 제품마다 성격이 달라서, 실제로 살 제품이 있다면 그 제품의 제조사 페이지에서 재질과 게이지를 직접 확인하세요.</p>
      </section>

      <section id="tension" className="mt-12">
        <h2>2. 텐션 출발 범위 — 숫자보다 방향을 먼저</h2>
        <p>텐션은 줄을 당기는 힘으로, 보통 파운드(lbs)나 킬로그램으로 표시합니다. <a href="https://www.wilson.com/en-us/blogs/blog/what-string-tension-should-i-use-in-my-tennis-racket" target="_blank" rel="noopener noreferrer">Wilson의 텐션 안내</a>(2024년 5월 9일 갱신 표시)는 "텐션이 높을수록 컨트롤이 좋아지고, 느슨할수록 한 타마다 파워가 더 난다"고 설명합니다. 재질별 첫 스트링 출발 범위는 아래와 같습니다.</p>
        <table>
        <caption>Wilson이 제시한 재질별 첫 스트링 텐션 범위</caption>
        <thead>
        <tr>
        <th scope="col">재질</th><th scope="col">파운드(lbs)</th><th scope="col">킬로그램(kg)</th></tr>
        </thead>
        <tbody>
        <tr>
        <th scope="row">나일론·거트</th><td>50~60</td><td>22.5~27</td></tr>
        <tr>
        <th scope="row">하이브리드</th><td>46~56</td><td>21~25.5</td></tr>
        <tr>
        <th scope="row">폴리에스터</th><td>44~54</td><td>20~24.5</td></tr>
        </tbody>
        </table>
        <p>같은 안내는 폴리처럼 단단한 줄은 팔 부담 때문에 더 느슨하게 매라고 권하고, 폴리는 나일론보다 2lbs(1kg) 낮게 매라고 예를 듭니다. <a href="https://www.wilson.com/en-us/blogs/blog/how-to-choose-a-tennis-racket" target="_blank" rel="noopener noreferrer">Wilson의 라켓 고르기 안내</a>도 폴리 풀베드는 54lbs 위로 매지 말라고 적습니다.</p>
        <p><a href="https://help.babolat.com/hc/en-us/articles/16467763347613-How-to-choose-your-Tennis-String" target="_blank" rel="noopener noreferrer">Babolat 도움말</a>(2024년 11월 27일 표시)은 게이지(줄 굵기)까지 함께 봅니다. 얇은 게이지나 낮은 텐션은 편안함과 파워를, 굵은 게이지나 높은 텐션은 컨트롤과 스핀, 내구성을 얻는 쪽이라고 설명합니다.</p>
        <p>편집부가 권하는 사용법은 단순합니다. 처음에는 범위 가운데쯤에서 시작하고, 공이 자꾸 길면 다음에 1~2lbs 올리고 짧거나 팔이 무거우면 1~2lbs 내립니다. 한 번에 텐션과 재질을 같이 바꾸면 무엇 때문에 달라졌는지 알 수 없으니 한 가지씩만 바꾸세요. 텐션을 바꿔 가며 기록하는 데는 <Link href="/utility/string-tension">스트링 텐션 계산기</Link>를 함께 쓸 수 있습니다.</p>
      </section>

      <section id="hybrid" className="mt-12">
        <h2>3. 하이브리드 세팅</h2>
        <p>하이브리드는 세로줄(메인)과 가로줄(크로스)에 서로 다른 줄을 매는 방식입니다. Wilson 텐션 안내는 하이브리드를 따로 묶어 46~56lbs 범위를 제시하고, Babolat 도움말은 파워를 더 원하는 선수나 폴리 계열로 넘어가는 12~14세 주니어에게 하이브리드 구성을 권합니다.</p>
        <p>어느 줄을 세로에, 어느 줄을 가로에 둘지는 제조사마다 권하는 조합이 달라서 이 글에서는 정답을 정하지 않습니다. 시도해 본다면 아래 기록표에 메인과 크로스 줄을 따로 적어 두세요.</p>
      </section>

      <section id="rules" className="mt-12">
        <h2>4. 규칙으로 정해진 것</h2>
        <p><a href="https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf" target="_blank" rel="noopener noreferrer">ITF 2026 테니스 규칙</a> 부록 II는 타구면이 교차한 줄로 된 하나의 패턴이어야 하고, 줄은 교차점에서 번갈아 엮이거나 붙어 있어야 하며, 패턴은 대체로 고르고 가운데가 다른 곳보다 성기면 안 된다고 정합니다. 규칙 4의 사례 3은 진동 방지 장치(댐프너)를 교차한 줄 패턴 바깥에만 달 수 있다고 설명합니다.</p>
        <p>동호인이 일상에서 부딪힐 일은 거의 없지만, 댐프너를 줄 한가운데에 끼우는 것은 규칙에 맞지 않는다는 점은 알아 두면 좋습니다.</p>
      </section>

      <section id="replace" className="mt-12">
        <h2>5. 언제 다시 매나</h2>
        <p>Wilson의 <a href="https://www.wilson.com/en-us/blog/tennis/how-tos/how-often-should-i-re-string-my-tennis-racket" target="_blank" rel="noopener noreferrer">재스트링 안내</a>(2023년 2월 15일 갱신 표시)는 "줄은 스트링 머신에서 내려오는 순간부터 텐션이 빠지기 시작한다"고 설명하고, 한 주에 치는 횟수만큼 1년에 다시 매라는 오래된 경험칙을 소개합니다. Babolat 도움말은 성능 유지를 위해 3개월에 한 번 다시 매기를 권합니다. 두 기준이 다르기 때문에, 내 경우에 어떻게 적용할지는 <Link href="/blog/string-replacement-cycle-guide">스트링 교체 주기 가이드</Link>에서, 끊어지기 전에 알아차리는 신호는 <Link href="/blog/tennis-string-dead-feel-check">스트링 죽은 느낌 체크포인트</Link>에서 따로 정리했습니다.</p>
        <p>보관은 Wilson 안내를 따르면 됩니다. 폴리는 지나친 열과 햇볕에서 더 빨리 닳고 천연 거트는 습기를 빨리 먹으니, 여름 차 안이나 젖은 가방에 라켓을 오래 두지 않습니다.</p>
      </section>

      <section id="arm" className="mt-12">
        <h2>6. 팔꿈치가 아플 때</h2>
        <p>Wilson은 새로 맨 줄이 충격을 더 잘 흡수해 편안하다고 설명하지만, 이것은 장비의 느낌에 대한 이야기이지 통증 치료가 아닙니다. <a href="https://www.nhs.uk/conditions/tennis-elbow" target="_blank" rel="noopener noreferrer">NHS의 테니스 엘보 안내</a>는 주 증상을 팔꿈치 바깥쪽 통증으로 설명하고, 통증을 악화시키는 활동은 피하거나 줄이며, 쉬고 자가 관리를 해도 2주 넘게 통증이 남으면 GP(일차 진료 의사)를 만나라고 안내합니다. 보통 쉬면 나아지지만 1년 넘게 갈 수도 있다고 적습니다.</p>
        <ul>
        <li>치는 중에 팔꿈치나 손목이 아프면 그날은 멈춥니다. 줄을 바꾸고 바로 다시 치는 식으로 버티지 않습니다.</li>
        <li>쉬어도 2주 넘게 통증이 남거나 점점 심해지면 의료진에게 진료를 받고, 장비 이야기는 그때 함께 상담합니다.</li>
        </ul>
      </section>

      <section id="record" className="mt-12">
        <h2>7. 내 세팅 기록표</h2>
        <p>스트링 선택은 남의 추천보다 내 기록이 더 정확합니다. 새로 맬 때마다 한 줄씩 채워 두면 다음 선택이 쉬워집니다. 칸 구성은 편집부 예시입니다.</p>
        <table>
        <caption>스트링 세팅 기록표(빈칸은 직접 적기)</caption>
        <thead>
        <tr>
        <th scope="col">기록 칸</th><th scope="col">적는 예</th><th scope="col">1회차</th><th scope="col">2회차</th></tr>
        </thead>
        <tbody>
        <tr>
        <th scope="row">맨 날짜</th><td>2026-12-20</td><td></td><td></td></tr>
        <tr>
        <th scope="row">줄 이름·재질·게이지</th><td>제품명, 폴리, 1.25mm</td><td></td><td></td></tr>
        <tr>
        <th scope="row">텐션(메인/크로스)</th><td>50/48lbs</td><td></td><td></td></tr>
        <tr>
        <th scope="row">공 길이</th><td>베이스라인을 자주 넘는지, 짧은지</td><td></td><td></td></tr>
        <tr>
        <th scope="row">팔 상태</th><td>치고 난 다음 날 불편함 여부</td><td></td><td></td></tr>
        <tr>
        <th scope="row">교체 날짜와 이유</th><td>끊어짐, 보풀, 공이 날림 등</td><td></td><td></td></tr>
        </tbody>
        </table>
      </section>

      <section id="references" className="mt-12">
        <h2>참고한 자료</h2>
        <ul>
        <li><a href="https://www.wilson.com/en-us/blogs/blog/what-string-tension-should-i-use-in-my-tennis-racket" target="_blank" rel="noopener noreferrer">Wilson, What String Tension Should I Use in My Tennis Racket?</a> — 재질별 텐션 범위, 텐션과 파워·컨트롤의 관계, 폴리는 느슨하게(2024년 5월 9일 갱신 표시).</li>
        <li><a href="https://www.wilson.com/en-us/blog/tennis/how-tos/how-often-should-i-re-string-my-tennis-racket" target="_blank" rel="noopener noreferrer">Wilson, How Often Should I Re-String My Tennis Racket?</a> — 텐션 손실, 재질별 특성, 재스트링 경험칙, 열·습기, 새 줄의 충격 흡수(2023년 2월 15일 갱신 표시).</li>
        <li><a href="https://www.wilson.com/en-us/blogs/blog/how-to-choose-a-tennis-racket" target="_blank" rel="noopener noreferrer">Wilson, How to Choose a Tennis Racket</a> — 폴리 풀베드 54lbs 이하 안내.</li>
        <li><a href="https://help.babolat.com/hc/en-us/articles/16467763347613-How-to-choose-your-Tennis-String" target="_blank" rel="noopener noreferrer">Babolat Help Center, How to choose your Tennis String?</a> — 재질 계열 설명, 게이지·텐션 효과, 하이브리드, 3개월 재스트링 권장(2024년 11월 27일 표시).</li>
        <li><a href="https://www.tennis.com.au/play/equipment/choosing-a-tennis-racquet" target="_blank" rel="noopener noreferrer">Tennis Australia, Choosing a tennis racquet</a> — 입문자는 기본 장착 줄로 시작.</li>
        <li><a href="https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf" target="_blank" rel="noopener noreferrer">ITF, 2026 Rules of Tennis</a> — 규칙 4 사례 3(댐프너 위치), 부록 II(줄 패턴).</li>
        <li><a href="https://www.nhs.uk/conditions/tennis-elbow" target="_blank" rel="noopener noreferrer">NHS, Tennis elbow</a> — 증상, 자가 관리, 진료 시점.</li>
        </ul>
        <p>모든 자료는 2026년 12월 26일에 확인했습니다. kg 값은 Wilson 안내에 함께 적힌 수치입니다.</p>
      </section>

      <FAQ items={faqs} />
    </Article>
  );
}
