import Link from "next/link";
import Article from "@/components/blog/Article";
import TOC from "@/components/blog/TOC";
import { FAQ } from "@/components/blog/FAQ";

export const metadata = {
  title: "카스페르 루드 — 클레이에서 쌓은 기록과 높고 깊은 포핸드, 동호인 연습 포인트",
  description:
    "카스페르 루드의 그랜드슬램 결승 3회, 2025 마드리드 마스터스 1000 우승, 커리어 최고 2위, ATP 단식 타이틀 14개를 ATP·롤랑가로스 공식 자료로 정리하고, 클레이 랠리 운영을 동호인 연습으로 옮겼습니다.",
  keywords: [
    "카스페르 루드",
    "카스퍼 루드",
    "Casper Ruud",
    "루드 경기 스타일",
    "클레이 코트 테니스",
  ],
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || "https://tennisfrens.com"}/blog/casper-ruud`,
  },
  openGraph: {
    title: "카스페르 루드 — 공식 기록과 동호인 연습 포인트",
    description: "2026년 12월 25일 확인한 공식 기록과, 높고 깊은 포핸드 랠리를 따라 해 볼 연습 3가지.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://tennisfrens.com"}/blog/casper-ruud`,
    siteName: "TennisFriends",
    locale: "ko_KR",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "카스페르 루드 — 공식 기록과 동호인 연습 포인트",
    description: "2026년 12월 25일 확인한 공식 기록과, 높고 깊은 포핸드 랠리를 따라 해 볼 연습 3가지.",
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
    q: "카스페르 루드의 커리어 최고 랭킹은 몇 위인가요?",
    a: "ATP 프로필에 따르면 2022년 US오픈 결승 뒤 7위에서 올라간 2위입니다.",
  },
  {
    q: "루드는 그랜드슬램에서 우승한 적이 있나요?",
    a: "2026년 12월 25일 확인 기준으로 그랜드슬램 단식 우승은 없습니다. 2022년과 2023년 롤랑가로스, 2022년 US오픈에서 준우승했습니다.",
  },
  {
    q: "루드의 코치는 누구인가요?",
    a: "ATP 프로필에는 아버지 크리스티안이 코치라고 적혀 있고, 2026년 11월 8일 ATP 기사는 다비드 페레르가 다음 시즌부터 팀에 합류한다고 전했습니다.",
  },
  {
    q: "루드는 나달 아카데미 출신인가요?",
    a: "ATP 프로필에 따르면 어릴 적 우상이 라파엘 나달이었고, 이후 라파 나달 아카데미에서 훈련했습니다.",
  },
];

export default function CasperRuudBlogPage() {
  const title = "카스페르 루드 — 클레이에서 쌓은 기록과 높고 깊은 포핸드, 동호인 연습 포인트";
  const excerpt =
    "롤랑가로스 결승 2회와 US오픈 결승, 2025 마드리드 우승 등 카스페르 루드의 기록을 공식 자료로 확인하고, 높고 깊은 포핸드로 랠리를 운영하는 법을 동호인 연습표로 정리했습니다.";

  return (
    <Article title={title} excerpt={excerpt} date="2026-01-24" slug="casper-ruud" author="TennisFriends">
      <div className="article-summary">
        <p>
          <strong>핵심 요약</strong>
        </p>
        <ul>
          <li>카스페르 루드는 롤랑가로스(2022, 2023)와 US오픈(2022)에서 단식 결승에 올랐고, 2025년 마드리드에서 노르웨이 선수 첫 마스터스 1000 우승을 했습니다.</li>
          <li>ATP 프로필(2026년 8월 26일 갱신) 기준 커리어 최고 랭킹은 2위, 투어 단식 타이틀은 14개입니다.</li>
          <li>동호인이 배울 점은 높고 깊은 공으로 랠리를 이어 가다 짧은 공에서만 공격하는 규칙입니다.</li>
        </ul>
        <p>
          기록은 2026년 12월 25일에 확인한 ATP·그랜드슬램 공식 자료 기준입니다. 그 뒤 대회 결과에 따라 타이틀 수와 랭킹은 달라질 수 있습니다. 경기 스타일 설명은 공식 기록이 아니라 TennisFriends 편집부가 중계 장면을 보고 정리한 관찰입니다.
        </p>
      </div>

      <TOC items={tocItems} />

      <section id="profile-facts" className="mt-12">
        <h2>1. 공식 자료로 본 기본 정보</h2>
        <table>
          <caption>카스페르 루드 기본 정보(2026년 12월 25일 확인)</caption>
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
              <td>노르웨이 오슬로</td>
              <td><a href="https://www.rolandgarros.com/en-us/players/36389-c.ruud" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a></td>
            </tr>
            <tr>
              <th scope="row">키·주로 쓰는 손</th>
              <td>1.82m, 오른손</td>
              <td><a href="https://www.rolandgarros.com/en-us/players/36389-c.ruud" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a></td>
            </tr>
            <tr>
              <th scope="row">커리어 최고 단식 랭킹</th>
              <td>2위(2022년 US오픈 결승 뒤 7위에서 2위로 상승)</td>
              <td><a href="https://www.atptour.com/en/players/casper-ruud/rh16/bio" target="_blank" rel="noopener noreferrer">ATP 선수 프로필(2026년 8월 26일 갱신)</a></td>
            </tr>
            <tr>
              <th scope="row">ATP 투어 단식 타이틀</th>
              <td>14개</td>
              <td><a href="https://www.atptour.com/en/players/casper-ruud/rh16/bio" target="_blank" rel="noopener noreferrer">ATP 선수 프로필(2026년 8월 26일 갱신)</a></td>
            </tr>
            <tr>
              <th scope="row">그랜드슬램 단식 최고 성적</th>
              <td>롤랑가로스 준우승(2022, 2023), US오픈 준우승(2022), 호주오픈 16강(2021, 2026), 윔블던 2회전(2022~2024)</td>
              <td><a href="https://www.rolandgarros.com/en-us/players/36389-c.ruud" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지 연도별 표</a></td>
            </tr>
          </tbody>
        </table>
        <p>ATP 프로필에 따르면 루드는 네 살 때 아버지와 테니스를 시작했고, 아버지 크리스티안은 ATP 투어 최고 39위를 기록한 전 선수이자 현재 코치입니다. 어릴 적 우상은 라파엘 나달이었고, 이후 라파 나달 아카데미에서 훈련했습니다. 좋아하는 코트는 클레이, 좋아하는 샷은 포핸드라고 적혀 있습니다.</p>
        <p>더 자세한 기록은 <Link href="/players/casper-ruud">카스페르 루드 선수 프로필</Link>에서 볼 수 있습니다.</p>
      </section>

      <section id="career-timeline" className="mt-12">
        <h2>2. 연도별 주요 기록</h2>
        <ul>
          <li>2022년: 롤랑가로스와 US오픈에서 단식 결승에 올랐고, US오픈 결승 뒤 커리어 최고 2위가 됐습니다(<a href="https://www.atptour.com/en/players/casper-ruud/rh16/bio" target="_blank" rel="noopener noreferrer">ATP 프로필</a>).</li>
          <li>2021·2022·2024년: 니토 ATP 파이널스에서 각각 4강, 결승, 4강에 올랐습니다(<a href="https://www.atptour.com/en/players/casper-ruud/rh16/bio" target="_blank" rel="noopener noreferrer">ATP 프로필</a>).</li>
          <li>2023년: 롤랑가로스에서 두 번째로 단식 결승에 올랐습니다(<a href="https://www.rolandgarros.com/en-us/players/36389-c.ruud" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a>).</li>
          <li>2025년 5월 4일: 마드리드 마스터스 1000 결승에서 잭 드레이퍼를 7-5, 3-6, 6-4로 꺾고 노르웨이 선수 첫 마스터스 1000 타이틀을 얻었습니다. 당시 통산 13번째 투어 타이틀이었습니다(<a href="https://www.atptour.com/en/news/draper-ruud-madrid-2025-final" target="_blank" rel="noopener noreferrer">ATP 기사</a>).</li>
          <li>2026년 11월 8일: ATP는 다비드 페레르가 다음 시즌부터 팀에 합류하고 아버지 크리스티안도 팀에 남는다고 전했습니다. 기사 시점 2026년 성적은 36승 20패, 라이브 랭킹은 18위였습니다(<a href="https://www.atptour.com/en/news/ruud-ferrer-november-2026" target="_blank" rel="noopener noreferrer">ATP 기사</a>).</li>
        </ul>
      </section>

      <section id="play-style" className="mt-12">
        <h2>3. 경기 스타일 — 편집부 관찰</h2>
        <p>아래 내용은 ATP나 그랜드슬램이 발표한 수치가 아니라, TennisFriends 편집부가 경기 중계를 보며 정리한 관찰입니다. 같은 선수라도 상대와 코트, 시즌에 따라 패턴은 달라집니다.</p>
        <p>ATP 프로필은 루드가 2020년 시즌 시작부터 기준으로 클레이 코트 승수(147승), 결승(18회), 타이틀(12개)에서 투어 1위라고 적고 있습니다(2026년 8월 26일 갱신 기준). 아래 관찰은 이 기록이 나온 클레이 경기를 중심으로 본 것입니다.</p>
        <h3>회전을 많이 건 포핸드로 깊이 만들기</h3>
        <p>포핸드에 회전을 넉넉히 걸어 네트 위로 높게 넘기고, 바운드 뒤 공이 상대 어깨 높이까지 올라가게 만드는 장면이 자주 보입니다. 상대를 베이스라인 뒤로 밀어낸 뒤 짧은 공이 오면 그때 각을 줍니다.</p>
        <h3>서두르지 않는 랠리</h3>
        <p>위너를 일찍 노리기보다 실수 없이 랠리를 이어 가다 확실한 기회에만 속도를 올리는 흐름이 많습니다. 동호인 경기에서도 높고 깊은 공을 꾸준히 보내는 것만으로 상대의 실수를 끌어낼 수 있다는 점에서 참고할 만합니다.</p>
      </section>

      <section id="club-practice" className="mt-12">
        <h2>4. 동호인이 따라 해 볼 연습</h2>
        <ol>
          <li>높고 깊은 포핸드: 네트 위로 라켓 하나 이상 높게 넘겨 서비스라인과 베이스라인 사이에 떨어뜨리는 공을 연속으로 칩니다.</li>
          <li>기회 공 기다리기: 상대 공이 서비스라인 안쪽에 떨어질 때만 각을 주거나 속도를 올린다는 규칙을 정하고 랠리합니다.</li>
          <li>클레이 코트 연습 메모: 클레이에서 칠 기회가 있다면 하드 코트와 비교해 바운드 높이와 미끄러짐이 어떻게 다른지 적어 둡니다.</li>
        </ol>
        <table>
          <caption>루드식 패턴 연습 기록표(한 번에 10회 시도 기준, 빈칸은 직접 적기)</caption>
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
              <th scope="row">높고 깊은 포핸드</th>
              <td>서비스라인 뒤에 떨어지면 성공</td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <th scope="row">기회 공에서만 공격</th>
              <td>짧은 공일 때만 공격하고 그 공이 들어가면 성공</td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <th scope="row">포핸드 크로스 랠리 8구</th>
              <td>실수 없이 8구 이어지면 성공</td>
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
            <a href="https://www.atptour.com/en/players/casper-ruud/rh16/bio" target="_blank" rel="noopener noreferrer">ATP, Casper Ruud 선수 프로필</a> — 2026년 8월 26일 갱신 표시. 14개 타이틀, 커리어 최고 2위, 아버지·코치, 나달 아카데미, 좋아하는 코트·샷, 2020년 이후 클레이 기록, ATP 파이널스 성적.
          </li>
          <li>
            <a href="https://www.rolandgarros.com/en-us/players/36389-c.ruud" target="_blank" rel="noopener noreferrer">롤랑가로스, Casper Ruud 선수 페이지</a> — 출생지, 키, 오른손, 그랜드슬램 연도별 성적.
          </li>
          <li>
            <a href="https://www.atptour.com/en/news/draper-ruud-madrid-2025-final" target="_blank" rel="noopener noreferrer">ATP, 2025 마드리드 결승 기사</a> — 2025년 5월 4일 우승, 노르웨이 첫 마스터스 1000 타이틀.
          </li>
          <li>
            <a href="https://www.atptour.com/en/news/ruud-ferrer-november-2026" target="_blank" rel="noopener noreferrer">ATP, 2026년 11월 8일 코치진 기사</a> — 페레르 합류 예정, 2026년 36승 20패, 라이브 18위.
          </li>
        </ul>
        <p>모든 자료는 2026년 12월 25일에 확인했습니다. ATP 선수 페이지의 표시 갱신일은 각 항목에 적었습니다.</p>
      </section>

      <FAQ items={faqs} />
    </Article>
  );
}
