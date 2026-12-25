import Link from "next/link";
import Article from "@/components/blog/Article";
import TOC from "@/components/blog/TOC";
import { FAQ } from "@/components/blog/FAQ";

export const metadata = {
  title: "그리고르 디미트로프 — 2017년 파이널스 우승과 슬라이스·네트 플레이, 공식 기록과 동호인 연습 포인트",
  description:
    "그리고르 디미트로프의 커리어 최고 3위(2017), ATP 단식 타이틀 9개, 2017년 신시내티·ATP 파이널스 우승을 ATP·롤랑가로스 공식 자료로 정리하고, 2017 신시내티 결승과 2026 윔블던 4회전에서 본 슬라이스·네트 플레이를 동호인 연습으로 옮겼습니다.",
  keywords: [
    "그리고르 디미트로프",
    "Grigor Dimitrov",
    "디미트로프 경기 스타일",
    "백핸드 슬라이스",
    "ATP 파이널스 2017",
  ],
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || "https://tennisfrens.com"}/blog/grigor-dimitrov`,
  },
  openGraph: {
    title: "그리고르 디미트로프 — 공식 기록과 동호인 연습 포인트",
    description: "2026년 12월 25일 확인한 공식 기록과, 슬라이스로 버티고 네트로 끝내는 연습 3가지.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://tennisfrens.com"}/blog/grigor-dimitrov`,
    siteName: "TennisFriends",
    locale: "ko_KR",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "그리고르 디미트로프 — 공식 기록과 동호인 연습 포인트",
    description: "2026년 12월 25일 확인한 공식 기록과, 슬라이스로 버티고 네트로 끝내는 연습 3가지.",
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
    q: "디미트로프의 커리어 최고 랭킹은 몇 위인가요?",
    a: "ATP 프로필(2026년 8월 29일 갱신)에 따르면 2017년 말 오른 3위입니다.",
  },
  {
    q: "디미트로프의 가장 큰 타이틀은 무엇인가요?",
    a: "2017년 ATP 파이널스 우승입니다. 결승에서 다비드 고팽을 7-5, 4-6, 6-3으로 꺾었고, 같은 해 신시내티 마스터스 1000에서도 우승했습니다(ATP 기사).",
  },
  {
    q: "디미트로프는 원핸드 백핸드인가요?",
    a: "롤랑가로스·호주오픈 선수 페이지에는 백핸드 유형이 표시되지 않습니다. 중계 화면에서는 한 손 백핸드를 치며, 2017 신시내티 결승과 2026 윔블던 4회전 ATP 기사에는 백핸드 슬라이스를 활용했다고 적혀 있습니다.",
  },
  {
    q: "지금 랭킹은 몇 위인가요?",
    a: "호주오픈 선수 프로필(2026년 12월 9일 멜버른 시간 갱신)과 롤랑가로스 선수 페이지(2026년 12월 25일 확인)는 137위로 표시합니다. 이후 대회 결과에 따라 달라집니다.",
  },
];

export default function GrigorDimitrovBlogPage() {
  const title = "그리고르 디미트로프 — 2017년 파이널스 우승과 슬라이스·네트 플레이, 공식 기록과 동호인 연습 포인트";
  const excerpt =
    "2017년 신시내티·ATP 파이널스 우승과 커리어 최고 3위 등 그리고르 디미트로프의 기록을 ATP·롤랑가로스 공식 자료로 확인하고, 경기 기사에 나온 백핸드 슬라이스와 네트 플레이를 동호인 연습표로 정리했습니다.";

  return (
    <Article title={title} excerpt={excerpt} date="2026-01-24" slug="grigor-dimitrov" author="TennisFriends">
      <div className="article-summary">
        <p>
          <strong>핵심 요약</strong>
        </p>
        <ul>
          <li>그리고르 디미트로프는 불가리아 하스코보 출신의 오른손잡이 선수로, 2017년 신시내티 마스터스 1000과 ATP 파이널스에서 우승하고 그해 말 커리어 최고 3위에 올랐습니다.</li>
          <li>ATP 단식 타이틀은 9개이고, 그랜드슬램 단식은 윔블던(2014)·호주오픈(2017)·US오픈(2019) 4강이 최고입니다.</li>
          <li>동호인이 가져갈 점은 2017 신시내티 결승 기사에 나온 백핸드 슬라이스로 버티기, 2026 윔블던 4회전 기사에 나온 잦은 네트 대시입니다.</li>
        </ul>
        <p>
          이 글은 2026년 12월 25일에 ATP·롤랑가로스·호주오픈 공식 자료를 다시 열어 확인하고 고쳐 썼습니다. 페이지에 보이는 게시일(2026-01-24)은 처음 게시한 날짜이며, 기록은 확인일 기준이라 그 뒤 결과에 따라 달라질 수 있습니다. 경기 스타일 설명은 공식 기록이 아니라 TennisFriends 편집부가 아래 경기 기사와 중계를 보고 정리한 관찰입니다.
        </p>
      </div>

      <TOC items={tocItems} />

      <section id="profile-facts" className="mt-12">
        <h2>1. 공식 자료로 본 기본 정보</h2>
        <table>
          <caption>그리고르 디미트로프 기본 정보(2026년 12월 25일 확인)</caption>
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
              <td>불가리아 하스코보</td>
              <td><a href="https://www.rolandgarros.com/en-us/players/19689-g.dimitrov" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a></td>
            </tr>
            <tr>
              <th scope="row">키·주로 쓰는 손</th>
              <td>1.90m(호주오픈 프로필은 191cm), 오른손</td>
              <td><a href="https://www.rolandgarros.com/en-us/players/19689-g.dimitrov" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a>, <a href="https://ausopen.com/players/bulgaria/grigor-dimitrov" target="_blank" rel="noopener noreferrer">호주오픈 선수 프로필</a></td>
            </tr>
            <tr>
              <th scope="row">커리어 최고 단식 랭킹</th>
              <td>3위(2017년 말)</td>
              <td><a href="https://www.atptour.com/en/players/grigor-dimitrov/d875/bio" target="_blank" rel="noopener noreferrer">ATP 선수 프로필(2026년 8월 29일 갱신)</a></td>
            </tr>
            <tr>
              <th scope="row">ATP 투어 단식 타이틀</th>
              <td>9개</td>
              <td><a href="https://www.rolandgarros.com/en-us/players/19689-g.dimitrov" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a>, <a href="https://www.atptour.com/en/players/grigor-dimitrov/d875/bio" target="_blank" rel="noopener noreferrer">ATP 선수 프로필</a></td>
            </tr>
            <tr>
              <th scope="row">그랜드슬램 단식 최고 성적</th>
              <td>4강: 윔블던 2014, 호주오픈 2017, US오픈 2019 / 롤랑가로스 8강 2024</td>
              <td><a href="https://www.rolandgarros.com/en-us/players/19689-g.dimitrov" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a></td>
            </tr>
            <tr>
              <th scope="row">표시된 현재 단식 랭킹</th>
              <td>137위(호주오픈 프로필 2026년 12월 9일 멜버른 시간 갱신)</td>
              <td><a href="https://ausopen.com/players/bulgaria/grigor-dimitrov" target="_blank" rel="noopener noreferrer">호주오픈 선수 프로필</a></td>
            </tr>
          </tbody>
        </table>
        <p>ATP 프로필은 그를 불가리아 역사상 최고 순위 선수로 소개하고, 좋아하는 샷을 백핸드 다운더라인, 좋아하는 코트를 하드와 잔디, 좋아하는 대회를 윔블던으로 적었습니다. 테니스는 코치인 아버지 디미타르에게서 시작했다고 적혀 있습니다. 공식 프로필 페이지들에는 백핸드 유형이 표시되지 않으며, 중계 화면에서 한 손 백핸드를 치는 것은 편집부 관찰입니다.</p>
        <p>더 자세한 기록은 <Link href="/players/grigor-dimitrov">그리고르 디미트로프 선수 프로필</Link>에서 볼 수 있습니다.</p>
      </section>

      <section id="career-timeline" className="mt-12">
        <h2>2. 연도별 주요 기록</h2>
        <ul>
          <li>2014년: 윔블던에서 첫 그랜드슬램 단식 4강에 올랐습니다(<a href="https://www.rolandgarros.com/en-us/players/19689-g.dimitrov" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a>).</li>
          <li>2017년 8월 20일: 신시내티 결승에서 닉 키리오스를 6-3, 7-5로 꺾고 첫 마스터스 1000 타이틀을 땄습니다. ATP 기사는 그가 대회 내내 한 세트도 내주지 않았다고 적었습니다(<a href="https://www.atptour.com/en/news/dimitrov-kyrgios-cincinnati-2017-final" target="_blank" rel="noopener noreferrer">ATP 기사</a>).</li>
          <li>2017년 11월 19일: ATP 파이널스 결승에서 다비드 고팽을 7-5, 4-6, 6-3으로 꺾고 5전 전승으로 우승했습니다. 그해 네 번째, 통산 여덟 번째 타이틀이었고 연말 3위에 오를 예정이라고 기사는 적었습니다(<a href="https://www.atptour.com/en/news/dimitrov-goffin-nitto-atp-finals-2017-sunday-final-atp/" target="_blank" rel="noopener noreferrer">ATP 기사</a>).</li>
          <li>2019년 US오픈: 세계 78위로 8강에서 로저 페더러를 꺾고 4강에 올랐습니다. ATP 프로필은 1991년 174위 지미 코너스 다음으로 낮은 순위의 이 대회 남자 4강 진출자라고 적었습니다(<a href="https://www.atptour.com/en/players/grigor-dimitrov/d875/bio" target="_blank" rel="noopener noreferrer">ATP 프로필</a>).</li>
          <li>2023년 파리, 2024년 마이애미: 마스터스 1000 결승에 올랐습니다. ATP 프로필 기준 마스터스 1000 4강은 12번입니다(<a href="https://www.atptour.com/en/players/grigor-dimitrov/d875/bio" target="_blank" rel="noopener noreferrer">ATP 프로필</a>).</li>
          <li>2026년 7월: 세계 146위 와일드카드로 윔블던에 나서 7월 4일 3회전에서 마테오 베레티니를 6-3, 6-4, 3-6, 5-7, 6-3으로 이겼고(<a href="https://www.atptour.com/en/news/dimitrov-berrettini-wimbledon-2026-saturday" target="_blank" rel="noopener noreferrer">ATP 기사</a>), 7월 6일 4회전에서 와일드카드 아서 페리에게 졌습니다(<a href="https://www.atptour.com/en/news/dimitrov-fery-wimbledon-2026-r4-monday" target="_blank" rel="noopener noreferrer">ATP 기사</a>). 롤랑가로스 선수 페이지의 2026년 그랜드슬램 단식 성적은 호주오픈 1회전, 윔블던 4회전, US오픈 1회전이고 롤랑가로스는 본선 기록이 없습니다.</li>
        </ul>
      </section>

      <section id="play-style" className="mt-12">
        <h2>3. 경기 스타일 — 편집부 관찰</h2>
        <p>아래 내용은 ATP가 발표한 기술 평가가 아니라, TennisFriends 편집부가 각 경기의 공식 기사와 중계를 함께 보며 정리한 관찰입니다. 기사에 적힌 사실과 편집부 해석을 나눠 적었습니다.</p>
        <h3>백핸드 슬라이스로 강한 공을 늦추기 — 2017 신시내티 결승</h3>
        <p><a href="https://www.atptour.com/en/news/dimitrov-kyrgios-cincinnati-2017-final" target="_blank" rel="noopener noreferrer">ATP 신시내티 결승 기사</a>는 디미트로프가 백핸드 슬라이스와 빠른 발로 키리오스를 무력화했고, 키리오스가 위너 21개에 범실 31개를 기록했다고 적었습니다. 첫 세트 브레이크 포인트 두 개를 모두 막았고, 대회 전체 서브 게임 53개 중 52개를 지켰다는 기록도 있습니다. 편집부는 이 경기를 상대의 강한 포핸드를 낮고 느린 슬라이스로 돌려보내 상대 범실을 기다린 사례로 읽었습니다.</p>
        <h3>네트로 자주 나가 포인트 끝내기 — 2026 윔블던 4회전 페리전</h3>
        <p><a href="https://www.atptour.com/en/news/dimitrov-fery-wimbledon-2026-r4-monday" target="_blank" rel="noopener noreferrer">ATP 페리전 기사</a>에 따르면 그는 이 경기에서 올코트 플레이를 했고, 백핸드 슬라이스로 상대를 코트 밖으로 끌어낸 뒤 네트에 62번 나가 그중 74%를 이겼습니다. 경기는 5세트 타이브레이크 끝에 졌습니다. 편집부는 슬라이스로 상대 자세를 무너뜨린 다음 네트로 들어가는 순서를 동호인 복식·단식 모두에 옮길 만한 패턴으로 봤습니다.</p>
        <h3>서브로 주도권 잡기 — 2026 윔블던 3회전 베레티니전</h3>
        <p><a href="https://www.atptour.com/en/news/dimitrov-berrettini-wimbledon-2026-saturday" target="_blank" rel="noopener noreferrer">ATP 베레티니전 기사</a>는 공격적인 서브와 깔끔한 타구로 첫 두 세트를 가져갔고, 5세트에서 한 번 브레이크해 이겼다고 적었습니다. 세부 서브 통계는 기사에 없어 편집부도 숫자를 덧붙이지 않습니다.</p>
      </section>

      <section id="club-practice" className="mt-12">
        <h2>4. 동호인이 따라 해 볼 연습</h2>
        <ol>
          <li>낮은 백핸드 슬라이스: 상대가 세게 친 공을 백핸드 슬라이스로 네트 위 낮게, 베이스라인 쪽 깊게 돌려보냅니다.</li>
          <li>슬라이스 뒤 전진: 슬라이스 어프로치를 친 뒤 서비스라인 근처까지 들어가 첫 발리를 깊게 보냅니다.</li>
          <li>네트 포인트 세기: 연습 경기 한 세트 동안 네트에 나간 횟수와 그 포인트의 승패를 적어, 기사 속 숫자처럼 내 비율을 직접 확인합니다.</li>
        </ol>
        <table>
          <caption>디미트로프식 패턴 연습 기록표(한 번에 10회 시도 기준, 빈칸은 직접 적기)</caption>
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
              <th scope="row">낮고 깊은 백핸드 슬라이스</th>
              <td>서비스라인 뒤에 낮게 떨어지면 성공</td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <th scope="row">슬라이스 어프로치 뒤 첫 발리</th>
              <td>첫 발리가 상대 서비스라인 뒤에 떨어지면 성공</td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <th scope="row">네트 대시 포인트</th>
              <td>네트에 나간 포인트를 이기면 성공</td>
              <td></td>
              <td></td>
            </tr>
          </tbody>
        </table>
        <p>경기 영상을 볼 때는 아래 표를 쓰면 됩니다. 3세트 경기는 1~3세트만, 5세트 경기(그랜드슬램)는 다섯 줄을 모두 채우면 됩니다.</p>
        <table>
          <caption>디미트로프 경기 관찰 기록표(3세트·5세트 경기 공용, 빈칸은 직접 적기)</caption>
          <thead>
            <tr>
              <th scope="col">세트</th>
              <th scope="col">세트 점수</th>
              <th scope="col">네트에 나간 횟수/이긴 횟수</th>
              <th scope="col">백핸드 슬라이스 횟수</th>
              <th scope="col">메모</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">1세트</th>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <th scope="row">2세트</th>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <th scope="row">3세트</th>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <th scope="row">4세트(5세트 경기만)</th>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <th scope="row">5세트(5세트 경기만)</th>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
            </tr>
          </tbody>
        </table>
      </section>

      <section id="references" className="mt-12">
        <h2>참고한 자료</h2>
        <ul>
          <li><a href="https://www.atptour.com/en/players/grigor-dimitrov/d875/bio" target="_blank" rel="noopener noreferrer">ATP, Grigor Dimitrov 선수 프로필</a> — 2026년 8월 29일 갱신 표시. 2017년 최고 3위, 9개 타이틀, 마스터스 1000 결승·4강, 2019 US오픈, 좋아하는 샷·코트·대회, 아버지.</li>
          <li><a href="https://www.rolandgarros.com/en-us/players/19689-g.dimitrov" target="_blank" rel="noopener noreferrer">롤랑가로스, Grigor Dimitrov 선수 페이지</a> — 출생지, 키, 오른손, 타이틀 수, 그랜드슬램 최고·연도별 성적.</li>
          <li><a href="https://ausopen.com/players/bulgaria/grigor-dimitrov" target="_blank" rel="noopener noreferrer">호주오픈, Grigor Dimitrov 선수 프로필</a> — 2026년 12월 9일(멜버른 시간) 갱신, 현재 137위, 최고 3위, 키 191cm.</li>
          <li><a href="https://www.atptour.com/en/news/dimitrov-kyrgios-cincinnati-2017-final" target="_blank" rel="noopener noreferrer">ATP, 2017 신시내티 결승 기사</a> — 2017년 8월 20일, 슬라이스와 발, 키리오스 범실, 서브 게임 53개 중 52개.</li>
          <li><a href="https://www.atptour.com/en/news/dimitrov-goffin-nitto-atp-finals-2017-sunday-final-atp/" target="_blank" rel="noopener noreferrer">ATP, 2017 ATP 파이널스 결승 기사</a> — 2017년 11월 19일, 5전 전승, 통산 8번째 타이틀.</li>
          <li><a href="https://www.atptour.com/en/news/dimitrov-berrettini-wimbledon-2026-saturday" target="_blank" rel="noopener noreferrer">ATP, 2026 윔블던 3회전 베레티니전 기사</a> — 2026년 7월 4일, 146위 와일드카드.</li>
          <li><a href="https://www.atptour.com/en/news/dimitrov-fery-wimbledon-2026-r4-monday" target="_blank" rel="noopener noreferrer">ATP, 2026 윔블던 4회전 페리전 기사</a> — 2026년 7월 6일, 네트 62회 74%, 5세트 타이브레이크 패.</li>
        </ul>
        <p>모든 자료는 2026년 12월 25일에 확인했습니다.</p>
      </section>

      <FAQ items={faqs} />
    </Article>
  );
}
