import Link from "next/link";
import Article from "@/components/blog/Article";
import TOC from "@/components/blog/TOC";
import { FAQ } from "@/components/blog/FAQ";

export const metadata = {
  title: "테일러 프리츠 — 서브와 포핸드로 짜는 공격, 공식 기록과 동호인 연습 포인트",
  description:
    "테일러 프리츠의 2022 인디언웰스 우승, 2024 US오픈·ATP 파이널스 결승, 커리어 최고 4위(2024년 11월)를 ATP·롤랑가로스·US오픈 공식 자료로 정리하고, 서브와 포핸드 중심의 경기 흐름을 동호인 연습으로 옮겼습니다.",
  keywords: [
    "테일러 프리츠",
    "Taylor Fritz",
    "프리츠 경기 스타일",
    "프리츠 US오픈",
    "테니스 선수 분석",
  ],
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || "https://tennisfrens.com"}/blog/taylor-fritz`,
  },
  openGraph: {
    title: "테일러 프리츠 — 공식 기록과 동호인 연습 포인트",
    description: "2026년 12월 25일 확인한 공식 기록과, 서브·포핸드 중심 경기 흐름을 따라 해 볼 연습 3가지.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://tennisfrens.com"}/blog/taylor-fritz`,
    siteName: "TennisFriends",
    locale: "ko_KR",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "테일러 프리츠 — 공식 기록과 동호인 연습 포인트",
    description: "2026년 12월 25일 확인한 공식 기록과, 서브·포핸드 중심 경기 흐름을 따라 해 볼 연습 3가지.",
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
    q: "테일러 프리츠의 커리어 최고 랭킹은 몇 위인가요?",
    a: "ATP 선수 프로필(2026년 8월 26일 갱신)에 따르면 2024년 11월에 기록한 4위입니다.",
  },
  {
    q: "프리츠는 그랜드슬램에서 우승한 적이 있나요?",
    a: "2026년 12월 25일 확인 기준으로 그랜드슬램 단식 우승은 없습니다. 최고 성적은 2024년 US오픈 준우승이며, 결승에서 야닉 시너에게 졌습니다.",
  },
  {
    q: "프리츠의 부모도 테니스 선수였나요?",
    a: "ATP 프로필에 따르면 아버지 가이는 테니스 코치이고, 어머니 캐시 메이는 여자 투어 톱10 선수였습니다.",
  },
  {
    q: "프리츠가 쓰는 라켓이나 서브 속도는 왜 안 적었나요?",
    a: "이 글에서 확인한 ATP·그랜드슬램 공식 자료에 라켓 모델과 서브 최고 속도가 없어서 적지 않았습니다.",
  },
];

export default function TaylorFritzBlogPage() {
  const title = "테일러 프리츠 — 서브와 포핸드로 짜는 공격, 공식 기록과 동호인 연습 포인트";
  const excerpt =
    "2022 인디언웰스 우승과 2024 US오픈 준우승 등 테일러 프리츠의 기록을 공식 자료로 확인하고, 서브와 포핸드로 포인트를 여는 흐름을 동호인 연습표로 정리했습니다.";

  return (
    <Article title={title} excerpt={excerpt} date="2026-01-24" slug="taylor-fritz" author="TennisFriends">
      <div className="article-summary">
        <p>
          <strong>핵심 요약</strong>
        </p>
        <ul>
          <li>테일러 프리츠는 2022년 인디언웰스 마스터스 1000에서 우승했고, 2024년 US오픈과 ATP 파이널스에서 결승에 올랐습니다.</li>
          <li>ATP 프로필 기준 커리어 최고 단식 랭킹은 4위(2024년 11월)이며, 2026년 11월 14일 스톡홀름 우승으로 투어 단식 타이틀이 12개가 됐습니다.</li>
          <li>동호인이 배울 점은 서브 다음 공을 미리 정하고, 버티는 샷과 끝내는 샷을 나눠 쓰는 습관입니다.</li>
        </ul>
        <p>
          기록은 2026년 12월 25일에 확인한 ATP·그랜드슬램 공식 자료 기준입니다. 그 뒤 대회 결과에 따라 타이틀 수와 랭킹은 달라질 수 있습니다. 경기 스타일 설명은 공식 기록이 아니라 TennisFriends 편집부가 중계 장면을 보고 정리한 관찰입니다.
        </p>
      </div>

      <TOC items={tocItems} />

      <section id="profile-facts" className="mt-12">
        <h2>1. 공식 자료로 본 기본 정보</h2>
        <table>
          <caption>테일러 프리츠 기본 정보(2026년 12월 25일 확인)</caption>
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
              <td>미국 캘리포니아주 랜초산타페</td>
              <td><a href="https://www.rolandgarros.com/en-us/players/34350-t.fritz" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a></td>
            </tr>
            <tr>
              <th scope="row">키·주로 쓰는 손</th>
              <td>1.95m, 오른손</td>
              <td><a href="https://www.rolandgarros.com/en-us/players/34350-t.fritz" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a></td>
            </tr>
            <tr>
              <th scope="row">커리어 최고 단식 랭킹</th>
              <td>4위(2024년 11월)</td>
              <td><a href="https://www.atptour.com/en/players/taylor-fritz/fb98/bio" target="_blank" rel="noopener noreferrer">ATP 선수 프로필(2026년 8월 26일 갱신)</a></td>
            </tr>
            <tr>
              <th scope="row">ATP 투어 단식 타이틀</th>
              <td>12개(2026년 11월 14일 스톡홀름 우승 시점)</td>
              <td><a href="https://www.atptour.com/en/news/fritz-tirante-stockholm-2026-final-saturday" target="_blank" rel="noopener noreferrer">ATP 기사, 2026년 11월 14일</a></td>
            </tr>
            <tr>
              <th scope="row">그랜드슬램 단식 최고 성적</th>
              <td>US오픈 준우승(2024), 윔블던 4강(2025), 호주오픈 8강(2024), 롤랑가로스 16강(2024)</td>
              <td><a href="https://www.rolandgarros.com/en-us/players/34350-t.fritz" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지 연도별 표</a></td>
            </tr>
          </tbody>
        </table>
        <p>ATP 프로필에는 부모가 모두 테니스를 해서 두 살 때 테니스를 시작했고, 아버지 가이는 테니스 코치, 어머니 캐시 메이는 여자 투어 톱10 선수였다고 적혀 있습니다. 이 프로필에는 현재 코치나 사용 라켓 정보가 없어서 이 글에서도 다루지 않습니다.</p>
        <p>더 자세한 기록은 <Link href="/players/taylor-fritz">테일러 프리츠 선수 프로필</Link>에서 볼 수 있습니다.</p>
      </section>

      <section id="career-timeline" className="mt-12">
        <h2>2. 연도별 주요 기록</h2>
        <ul>
          <li>2021년 6월 8일: 오른쪽 무릎 수술을 받고 3주 뒤 윔블던 1회전에서 이겼습니다(<a href="https://www.atptour.com/en/players/taylor-fritz/fb98/bio" target="_blank" rel="noopener noreferrer">ATP 프로필</a>).</li>
          <li>2022년: 인디언웰스 마스터스 1000 결승에서 라파엘 나달을 꺾고 우승했습니다. ATP 프로필은 준결승에서 발목을 다친 뒤 거둔 우승이라고 적고 있습니다(<a href="https://www.atptour.com/en/players/taylor-fritz/fb98/bio" target="_blank" rel="noopener noreferrer">ATP 프로필</a>).</li>
          <li>2024년 US오픈: 루드, 즈베레프, 티아포(5세트 역전)를 넘어 결승에 올랐고, 결승에서 야닉 시너에게 3-6, 4-6, 5-7로 졌습니다(<a href="https://www.usopen.org/amp/en_US/news/articles/2026-08-28/taylor_fritz_reflects_on_the_2024_final_ahead_of_the_2026_us_open.html" target="_blank" rel="noopener noreferrer">US오픈 공식 기사, 2026년 8월 28일</a>). ATP 프로필은 2009년 윔블던의 앤디 로딕 이후 첫 미국 남자 그랜드슬램 결승 진출이라고 적고 있습니다.</li>
          <li>2024년: 파리 올림픽 남자 복식에서 토미 폴과 동메달을 땄습니다(<a href="https://www.atptour.com/en/players/taylor-fritz/fb98/bio" target="_blank" rel="noopener noreferrer">ATP 프로필</a>).</li>
          <li>2024년 11월 17일: 니토 ATP 파이널스 결승에서 시너에게 4-6, 4-6으로 졌습니다(<a href="https://www.atptour.com/en/news/sinner-fritz-nitto-atp-finals-sunday-2" target="_blank" rel="noopener noreferrer">ATP 기사</a>).</li>
          <li>2026년 11월 14일: 스톡홀름 결승에서 티아고 아구스틴 티란테를 6-2, 4-6, 7-6(3)으로 꺾고 통산 12번째 투어 타이틀이자 첫 실내 타이틀을 얻었습니다. 기사 시점 라이브 랭킹은 9위였습니다(<a href="https://www.atptour.com/en/news/fritz-tirante-stockholm-2026-final-saturday" target="_blank" rel="noopener noreferrer">ATP 기사</a>).</li>
        </ul>
      </section>

      <section id="play-style" className="mt-12">
        <h2>3. 경기 스타일 — 편집부 관찰</h2>
        <p>아래 내용은 ATP나 그랜드슬램이 발표한 수치가 아니라, TennisFriends 편집부가 경기 중계를 보며 정리한 관찰입니다. 같은 선수라도 상대와 코트, 시즌에 따라 패턴은 달라집니다.</p>
        <p>ATP 프로필에 적힌 프리츠의 좋아하는 샷은 서브와 포핸드입니다. 편집부가 보기에도 그의 포인트는 이 두 샷에서 시작되는 경우가 많습니다.</p>
        <h3>서브와 3구 포핸드</h3>
        <p>첫 서브가 들어가면 짧게 돌아온 공을 포핸드로 바로 처리해 랠리를 길게 끌지 않으려는 장면이 자주 보입니다. 서브 속도 기록 같은 수치는 공식 프로필에 없어서 이 글에서는 적지 않습니다.</p>
        <h3>백핸드로 버티고 포핸드로 마무리</h3>
        <p>양손 백핸드로 크로스 랠리를 버티다가 포핸드 쪽으로 공이 오면 방향을 바꾸는 흐름이 많습니다. 동호인에게 의미 있는 부분은 “모든 공을 세게 치는 것”이 아니라 “버티는 샷과 끝내는 샷을 나눠 쓰는 것”입니다.</p>
      </section>

      <section id="club-practice" className="mt-12">
        <h2>4. 동호인이 따라 해 볼 연습</h2>
        <ol>
          <li>서브 후 첫 공 정하기: 서브를 넣기 전에 다음 공을 포핸드로 어디에 보낼지 한 곳만 정하고 칩니다.</li>
          <li>백핸드 크로스 버티기: 백핸드 크로스 랠리에서 네트 위 여유를 넉넉히 두고 5구 이상 이어 가는 연습을 합니다.</li>
          <li>포핸드로 방향 바꾸기: 크로스 랠리 중 포핸드 쪽 공이 오면 그때만 다운더라인으로 바꿉니다. 바꾸는 순간을 정해 두면 실수가 줄어드는지 기록해 보세요.</li>
        </ol>
        <table>
          <caption>프리츠식 패턴 연습 기록표(한 번에 10회 시도 기준, 빈칸은 직접 적기)</caption>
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
              <th scope="row">서브 + 포핸드 3구</th>
              <td>정한 쪽으로 3구가 들어가면 성공</td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <th scope="row">백핸드 크로스 5구</th>
              <td>실수 없이 5구 이어지면 성공</td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <th scope="row">포핸드 다운더라인 전환</th>
              <td>바꾼 공이 상대 코트 안에 들어가면 성공</td>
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
            <a href="https://www.atptour.com/en/players/taylor-fritz/fb98/bio" target="_blank" rel="noopener noreferrer">ATP, Taylor Fritz 선수 프로필</a> — 2026년 8월 26일 갱신 표시. 커리어 최고 4위(2024년 11월), 인디언웰스 2022 우승, 부모 정보, 무릎 수술, 올림픽 복식 동메달, 좋아하는 샷.
          </li>
          <li>
            <a href="https://www.rolandgarros.com/en-us/players/34350-t.fritz" target="_blank" rel="noopener noreferrer">롤랑가로스, Taylor Fritz 선수 페이지</a> — 출생지, 키, 오른손, 그랜드슬램 연도별 성적.
          </li>
          <li>
            <a href="https://www.usopen.org/amp/en_US/news/articles/2026-08-28/taylor_fritz_reflects_on_the_2024_final_ahead_of_the_2026_us_open.html" target="_blank" rel="noopener noreferrer">US오픈 공식 기사(2026년 8월 28일)</a> — 2024년 US오픈 결승 결과와 결승까지의 상대.
          </li>
          <li>
            <a href="https://www.atptour.com/en/news/sinner-fritz-nitto-atp-finals-sunday-2" target="_blank" rel="noopener noreferrer">ATP, 2024 니토 ATP 파이널스 결승 기사</a> — 2024년 11월 17일 결승 결과.
          </li>
          <li>
            <a href="https://www.atptour.com/en/news/fritz-tirante-stockholm-2026-final-saturday" target="_blank" rel="noopener noreferrer">ATP, 2026 스톡홀름 결승 기사</a> — 2026년 11월 14일 우승, 통산 12번째 타이틀, 라이브 9위.
          </li>
        </ul>
        <p>모든 자료는 2026년 12월 25일에 확인했습니다. ATP 선수 페이지의 표시 갱신일은 각 항목에 적었습니다.</p>
      </section>

      <FAQ items={faqs} />
    </Article>
  );
}
