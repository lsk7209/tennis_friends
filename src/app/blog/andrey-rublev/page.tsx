import Link from "next/link";
import Article from "@/components/blog/Article";
import TOC from "@/components/blog/TOC";
import { FAQ } from "@/components/blog/FAQ";

export const metadata = {
  title: "안드레이 루블레프 — 포핸드로 템포를 올리는 테니스, 공식 기록과 동호인 연습 포인트",
  description:
    "안드레이 루블레프의 2023 몬테카를로·2024 마드리드 마스터스 1000 우승, 도쿄 올림픽 혼합 복식 금메달, 커리어 최고 5위, ATP 단식 타이틀 18개를 ATP·롤랑가로스 공식 자료로 정리하고, 포핸드 중심 경기 흐름을 동호인 연습으로 옮겼습니다.",
  keywords: [
    "안드레이 루블레프",
    "Andrey Rublev",
    "루블레프 포핸드",
    "루블레프 경기 스타일",
    "테니스 선수 분석",
  ],
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || "https://tennisfrens.com"}/blog/andrey-rublev`,
  },
  openGraph: {
    title: "안드레이 루블레프 — 공식 기록과 동호인 연습 포인트",
    description: "2026년 12월 25일 확인한 공식 기록과, 포핸드로 템포를 올리는 흐름을 따라 해 볼 연습 3가지.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://tennisfrens.com"}/blog/andrey-rublev`,
    siteName: "TennisFriends",
    locale: "ko_KR",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "안드레이 루블레프 — 공식 기록과 동호인 연습 포인트",
    description: "2026년 12월 25일 확인한 공식 기록과, 포핸드로 템포를 올리는 흐름을 따라 해 볼 연습 3가지.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const tocItems: Array<{ id: string; text: string; depth: 2 | 3 }> = [
  { id: "profile-facts", text: "1. 공식 자료로 본 기본 정보", depth: 2 },
  { id: "career-timeline", text: "2. 연도별 주요 기록", depth: 2 },
  { id: "play-style", text: "3. 경기 스타일 — 편집부 관찰", depth: 2 },
  { id: "club-practice", text: "4. 동호인이 따라 해 볼 연습", depth: 2 },
  { id: "references", text: "참고한 자료", depth: 2 },
];

const faqs = [
  {
    q: "안드레이 루블레프의 커리어 최고 랭킹은 몇 위인가요?",
    a: "롤랑가로스 선수 페이지에 최고 5위로 표시돼 있고, ATP 프로필은 2021년 9월에 톱5에 들었다고 적고 있습니다.",
  },
  {
    q: "루블레프의 올림픽 성적은 무엇인가요?",
    a: "ATP 프로필에 따르면 2020 도쿄 올림픽(2021년 개최) 혼합 복식에서 아나스타시아 파블류첸코바와 금메달을 땄습니다.",
  },
  {
    q: "루블레프는 그랜드슬램에서 어디까지 갔나요?",
    a: "2026년 12월 25일 확인 기준으로 네 개 그랜드슬램 모두 최고 성적이 8강입니다.",
  },
  {
    q: "루블레프의 어머니가 테니스 코치인가요?",
    a: "ATP 프로필에 따르면 어머니 마리나는 테니스 코치이고, 아버지 안드레이는 전 복싱 선수입니다.",
  },
];

export default function AndreyRublevBlogPage() {
  const title = "안드레이 루블레프 — 포핸드로 템포를 올리는 테니스, 공식 기록과 동호인 연습 포인트";
  const excerpt =
    "마스터스 1000 2회 우승과 올림픽 혼합 복식 금메달 등 안드레이 루블레프의 기록을 공식 자료로 확인하고, 포핸드로 템포를 올리는 흐름을 동호인 연습표로 정리했습니다.";

  return (
    <Article title={title} excerpt={excerpt} date="2026-01-24" slug="andrey-rublev" author="TennisFriends">
      <div className="article-summary">
        <p>
          <strong>핵심 요약</strong>
        </p>
        <ul>
          <li>안드레이 루블레프는 2023년 몬테카를로와 2024년 마드리드에서 마스터스 1000 우승을 했고, 2020 도쿄 올림픽(2021년 개최) 혼합 복식 금메달을 땄습니다.</li>
          <li>커리어 최고 랭킹은 5위(2021년 9월 톱5 진입)이며, 2026년 7월 19일 바스타드 우승으로 투어 단식 타이틀이 18개가 됐습니다.</li>
          <li>동호인이 배울 점은 자신 있는 샷 하나를 정하고 그 샷을 칠 위치로 먼저 움직이는 습관입니다.</li>
        </ul>
        <p>
          기록은 2026년 12월 25일에 확인한 ATP·그랜드슬램 공식 자료 기준입니다. 그 뒤 대회 결과에 따라 타이틀 수와 랭킹은 달라질 수 있습니다. 경기 스타일 설명은 공식 기록이 아니라 TennisFriends 편집부가 중계 장면을 보고 정리한 관찰입니다.
        </p>
      </div>

      <TOC items={tocItems} />

      <section id="profile-facts" className="mt-12">
        <h2>1. 공식 자료로 본 기본 정보</h2>
        <table>
          <caption>안드레이 루블레프 기본 정보(2026년 12월 25일 확인)</caption>
          <thead>
            <tr>
              <th scope="col">항목</th>
              <th scope="col">내용</th>
              <th scope="col">출처</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">출생지</th>
              <td>러시아 모스크바(1997년생)</td>
              <td><a href="https://www.rolandgarros.com/en-us/players/31132-a.rublev" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a></td>
            </tr>
            <tr>
              <th scope="row">키·주로 쓰는 손</th>
              <td>1.87m, 오른손</td>
              <td><a href="https://www.rolandgarros.com/en-us/players/31132-a.rublev" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a></td>
            </tr>
            <tr>
              <th scope="row">커리어 최고 단식 랭킹</th>
              <td>5위(2021년 9월 톱5 진입)</td>
              <td><a href="https://www.atptour.com/en/players/andrey-rublev/re44/bio" target="_blank" rel="noopener noreferrer">ATP 선수 프로필(2026년 8월 26일 갱신)</a>, <a href="https://www.rolandgarros.com/en-us/players/31132-a.rublev" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a></td>
            </tr>
            <tr>
              <th scope="row">ATP 투어 타이틀</th>
              <td>단식 18개(2026년 7월 19일 바스타드 우승 시점), 복식 4개</td>
              <td><a href="https://www.atptour.com/en/news/rublev-darderi-bastad-2026-final" target="_blank" rel="noopener noreferrer">ATP 기사</a>, <a href="https://www.rolandgarros.com/en-us/players/31132-a.rublev" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a></td>
            </tr>
            <tr>
              <th scope="row">그랜드슬램 단식 최고 성적</th>
              <td>네 대회 모두 8강(호주오픈 2021·2023·2024, 롤랑가로스 2020·2022, 윔블던 2023, US오픈 2017·2020·2022·2023)</td>
              <td><a href="https://www.rolandgarros.com/en-us/players/31132-a.rublev" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지 연도별 표</a></td>
            </tr>
          </tbody>
        </table>
        <p>ATP 프로필에 따르면 아버지 안드레이는 전 복싱 선수, 어머니 마리나는 테니스 코치이고, 누나 아리나도 테니스 코치입니다. 좋아하는 샷은 포핸드로 적혀 있고, 2024년 3월에는 어린이 지원을 목표로 한 안드레이 루블레프 재단을 시작했습니다.</p>
        <p>더 자세한 기록은 <Link href="/players/andrey-rublev">안드레이 루블레프 선수 프로필</Link>에서 볼 수 있습니다.</p>
      </section>

      <section id="career-timeline" className="mt-12">
        <h2>2. 연도별 주요 기록</h2>
        <ul>
          <li>2020~2024년: 5년 연속 시즌을 톱10 안에서 마쳤습니다(<a href="https://www.atptour.com/en/players/andrey-rublev/re44/bio" target="_blank" rel="noopener noreferrer">ATP 프로필</a>).</li>
          <li>2020 도쿄 올림픽(2021년 개최): 아나스타시아 파블류첸코바와 혼합 복식 금메달을 땄습니다(<a href="https://www.atptour.com/en/players/andrey-rublev/re44/bio" target="_blank" rel="noopener noreferrer">ATP 프로필</a>).</li>
          <li>2022년: 니토 ATP 파이널스에서 4강에 올랐습니다(<a href="https://www.atptour.com/en/players/andrey-rublev/re44/bio" target="_blank" rel="noopener noreferrer">ATP 프로필</a>).</li>
          <li>2023년 4월 16일: 몬테카를로 결승에서 홀게르 루네를 5-7, 6-2, 7-5로 꺾고 첫 마스터스 1000 타이틀(통산 13번째 투어 타이틀)을 얻었습니다(<a href="https://www.atptour.com/en/news/rublev-rune-monte-carlo-2023-sunday-final" target="_blank" rel="noopener noreferrer">ATP 기사</a>).</li>
          <li>2024년 5월 5일: 마드리드 결승에서 펠릭스 오제알리아심을 4-6, 7-5, 7-5로 꺾고 두 번째 마스터스 1000 타이틀을 얻었습니다(<a href="https://www.atptour.com/en/news/rublev-felix-madrid-2024-sunday-final" target="_blank" rel="noopener noreferrer">ATP 기사</a>).</li>
          <li>2026년 7월 19일: 바스타드 결승에서 루치아노 다르데리를 6-4, 6-3으로 꺾고, 2025년 2월 도하 우승 뒤 약 17개월 만에 통산 18번째 투어 타이틀을 얻었습니다(<a href="https://www.atptour.com/en/news/rublev-darderi-bastad-2026-final" target="_blank" rel="noopener noreferrer">ATP 기사</a>).</li>
        </ul>
      </section>

      <section id="play-style" className="mt-12">
        <h2>3. 경기 스타일 — 편집부 관찰</h2>
        <p>아래 내용은 ATP나 그랜드슬램이 발표한 수치가 아니라, TennisFriends 편집부가 경기 중계를 보며 정리한 관찰입니다. 같은 선수라도 상대와 코트, 시즌에 따라 패턴은 달라집니다.</p>
        <h3>포핸드로 템포 올리기</h3>
        <p>ATP 프로필에 적힌 루블레프의 좋아하는 샷은 포핸드입니다. 중계에서는 베이스라인 가까이 서서 포핸드를 빠른 박자로 연속해 치며 상대에게 준비할 시간을 주지 않으려는 장면이 자주 보입니다.</p>
        <h3>같은 공을 반복하는 단순함</h3>
        <p>복잡한 변화보다 잘 들어가는 포핸드 패턴을 여러 번 반복하는 흐름이 많습니다. 동호인에게는 “내가 가장 자신 있는 샷 하나를 정하고, 그 샷을 칠 수 있는 위치로 먼저 움직이는 습관”이 참고할 부분입니다. 감정 표현이나 성격에 대한 이야기는 공식 자료로 확인할 수 없어 이 글에서 다루지 않습니다.</p>
      </section>

      <section id="club-practice" className="mt-12">
        <h2>4. 동호인이 따라 해 볼 연습</h2>
        <ol>
          <li>돌아서 포핸드: 백핸드 쪽 가운데로 오는 공을 발을 옮겨 포핸드로 치는 연습을 합니다. 돌아선 뒤 빈 쪽이 생기므로 다음 공 위치로 돌아오는 것까지 한 세트로 셉니다.</li>
          <li>베이스라인 가까이에서 치기: 평소보다 반 걸음 앞에서 포핸드 랠리를 하며, 실수가 늘면 원래 위치로 돌아갑니다. 어느 위치에서 실수가 적은지 기록합니다.</li>
          <li>자신 있는 패턴 하나 정하기: 서브부터 세 번째 공까지 자신 있는 순서 하나를 정하고 연습 경기에서 몇 번 성공했는지 셉니다.</li>
        </ol>
        <table>
          <caption>루블레프식 패턴 연습 기록표(한 번에 10회 시도 기준, 빈칸은 직접 적기)</caption>
          <thead>
            <tr>
              <th scope="col">연습 패턴</th>
              <th scope="col">성공으로 셀 기준</th>
              <th scope="col">1주차 성공 수</th>
              <th scope="col">4주차 성공 수</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">돌아서 포핸드 + 복귀</th>
              <td>포핸드가 들어가고 다음 공 위치로 돌아오면 성공</td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <th scope="row">반 걸음 앞 포핸드 랠리</th>
              <td>실수 없이 6구 이어지면 성공</td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <th scope="row">서브부터 3구 패턴</th>
              <td>정한 순서대로 3구까지 이어지면 성공</td>
              <td></td>
              <td></td>
            </tr>
          </tbody>
        </table>
      </section>

      <section id="references" className="mt-12">
        <h2>참고한 자료</h2>
        <ul>
          <li>
            <a href="https://www.atptour.com/en/players/andrey-rublev/re44/bio" target="_blank" rel="noopener noreferrer">ATP, Andrey Rublev 선수 프로필</a> — 2026년 8월 26일 갱신 표시. 톱5 진입(2021년 9월), 2020~2024 연말 톱10, 가족, 좋아하는 샷, 재단, 올림픽 혼합 복식 금메달, 2022 ATP 파이널스 4강.
          </li>
          <li>
            <a href="https://www.rolandgarros.com/en-us/players/31132-a.rublev" target="_blank" rel="noopener noreferrer">롤랑가로스, Andrey Rublev 선수 페이지</a> — 출생지, 키, 오른손, 최고 5위, 단식 18·복식 4 타이틀, 그랜드슬램 연도별 성적.
          </li>
          <li>
            <a href="https://www.atptour.com/en/news/rublev-rune-monte-carlo-2023-sunday-final" target="_blank" rel="noopener noreferrer">ATP, 2023 몬테카를로 결승 기사</a> — 2023년 4월 16일 첫 마스터스 1000 우승.
          </li>
          <li>
            <a href="https://www.atptour.com/en/news/rublev-felix-madrid-2024-sunday-final" target="_blank" rel="noopener noreferrer">ATP, 2024 마드리드 결승 기사</a> — 2024년 5월 5일 두 번째 마스터스 1000 우승.
          </li>
          <li>
            <a href="https://www.atptour.com/en/news/rublev-darderi-bastad-2026-final" target="_blank" rel="noopener noreferrer">ATP, 2026 바스타드 결승 기사</a> — 2026년 7월 19일 통산 18번째 타이틀.
          </li>
        </ul>
        <p>모든 자료는 2026년 12월 25일에 확인했습니다. ATP 선수 페이지의 표시 갱신일은 각 항목에 적었습니다.</p>
      </section>

      <FAQ items={faqs} />
    </Article>
  );
}
