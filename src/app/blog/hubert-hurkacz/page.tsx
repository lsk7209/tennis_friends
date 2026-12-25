import Link from "next/link";
import Article from "@/components/blog/Article";
import TOC from "@/components/blog/TOC";
import { FAQ } from "@/components/blog/FAQ";

export const metadata = {
  title: "후베르트 후르카츠 — 마이애미·상하이 우승과 서브로 지키는 경기, 공식 기록과 동호인 연습 포인트",
  description:
    "후베르트 후르카츠의 커리어 최고 6위(2024년 8월), ATP 단식 타이틀 8개, 2021 마이애미·2023 상하이 마스터스 1000 우승을 ATP·대회 공식 자료로 정리하고, 2024 에스토릴 결승 서브 기록과 마이애미·상하이 결승 장면을 동호인 연습으로 옮겼습니다.",
  keywords: [
    "후베르트 후르카츠",
    "Hubert Hurkacz",
    "후르카츠 서브",
    "마이애미 오픈 2021",
    "상하이 마스터스 2023",
  ],
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || "https://tennisfrens.com"}/blog/hubert-hurkacz`,
  },
  openGraph: {
    title: "후베르트 후르카츠 — 공식 기록과 동호인 연습 포인트",
    description: "2026년 12월 25일 확인한 공식 기록과, 첫 서브로 지키는 게임을 따라 해 볼 연습 3가지.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://tennisfrens.com"}/blog/hubert-hurkacz`,
    siteName: "TennisFriends",
    locale: "ko_KR",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "후베르트 후르카츠 — 공식 기록과 동호인 연습 포인트",
    description: "2026년 12월 25일 확인한 공식 기록과, 첫 서브로 지키는 게임을 따라 해 볼 연습 3가지.",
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
    q: "후르카츠의 커리어 최고 랭킹은 몇 위인가요?",
    a: "ATP 프로필(2026년 8월 28일 갱신)에 따르면 2024년 8월에 오른 6위입니다.",
  },
  {
    q: "후르카츠의 마스터스 1000 우승은 언제인가요?",
    a: "2021년 마이애미(결승 시너전 7-6(4), 6-4)와 2023년 상하이(결승 루블레프전 6-3, 3-6, 7-6(8))입니다(대회 공식 기사).",
  },
  {
    q: "후르카츠의 키는 몇 cm인가요?",
    a: "호주오픈 선수 프로필은 196cm, 롤랑가로스 선수 페이지는 1.95m로 적어 1cm 차이가 납니다(2026년 12월 25일 확인).",
  },
  {
    q: "후르카츠의 그랜드슬램 최고 성적은요?",
    a: "2021년 윔블던 4강입니다. ATP 프로필에 따르면 그 대회에서 로저 페더러를 6-3, 7-6(4), 6-0으로 꺾고 첫 그랜드슬램 4강에 올랐습니다.",
  },
];

export default function HubertHurkaczBlogPage() {
  const title = "후베르트 후르카츠 — 마이애미·상하이 우승과 서브로 지키는 경기, 공식 기록과 동호인 연습 포인트";
  const excerpt =
    "2021년 마이애미·2023년 상하이 마스터스 1000 우승과 2021년 윔블던 4강 등 후베르트 후르카츠의 기록을 ATP·대회 공식 자료로 확인하고, 2024년 에스토릴 결승 서브 기록과 결승 전환 장면을 동호인 연습표로 정리했습니다.";

  return (
    <Article title={title} excerpt={excerpt} date="2026-01-24" slug="hubert-hurkacz" author="TennisFriends">
      <div className="article-summary">
        <p>
          <strong>핵심 요약</strong>
        </p>
        <ul>
          <li>후베르트 후르카츠는 폴란드 브로츠와프 출신의 오른손잡이 선수로, 2021년 마이애미에서 폴란드 선수 첫 마스터스 1000 우승을 했고 2023년 상하이에서 두 번째 마스터스 1000 타이틀을 땄습니다.</li>
          <li>커리어 최고 랭킹은 2024년 8월의 6위, ATP 단식 타이틀은 8개입니다. 2024년 윔블던에서 다친 오른쪽 무릎 때문에 2025년 7월 수술을 받았습니다.</li>
          <li>동호인이 가져갈 점은 2024 에스토릴 결승처럼 첫 서브를 넣어 서브 게임을 지키는 것, 그리고 2023 상하이 결승처럼 매치 포인트 위기에서도 끝까지 버티는 것입니다.</li>
        </ul>
        <p>
          이 글은 2026년 12월 25일에 ATP·호주오픈·롤랑가로스·대회 공식 자료를 다시 열어 확인하고 고쳐 썼습니다. 페이지에 보이는 게시일(2026-01-24)은 처음 게시한 날짜이며, 기록은 확인일 기준이라 그 뒤 결과에 따라 달라질 수 있습니다. 경기 스타일 설명은 공식 기록이 아니라 TennisFriends 편집부가 아래 경기 기사와 중계를 보고 정리한 관찰입니다.
        </p>
      </div>

      <TOC items={tocItems} />

      <section id="profile-facts" className="mt-12">
        <h2>1. 공식 자료로 본 기본 정보</h2>
        <table>
          <caption>후베르트 후르카츠 기본 정보(2026년 12월 25일 확인)</caption>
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
              <td>폴란드 브로츠와프</td>
              <td><a href="https://ausopen.com/players/poland/hubert-hurkacz" target="_blank" rel="noopener noreferrer">호주오픈 선수 프로필</a>, <a href="https://www.rolandgarros.com/en-us/players/31976-h.hurkacz" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a></td>
            </tr>
            <tr>
              <th scope="row">키·주로 쓰는 손</th>
              <td>196cm(호주오픈) / 1.95m(롤랑가로스), 오른손</td>
              <td><a href="https://ausopen.com/players/poland/hubert-hurkacz" target="_blank" rel="noopener noreferrer">호주오픈 선수 프로필</a>, <a href="https://www.rolandgarros.com/en-us/players/31976-h.hurkacz" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a></td>
            </tr>
            <tr>
              <th scope="row">커리어 최고 단식 랭킹</th>
              <td>6위(2024년 8월)</td>
              <td><a href="https://www.atptour.com/en/players/hubert-hurkacz/hb71/bio" target="_blank" rel="noopener noreferrer">ATP 선수 프로필(2026년 8월 28일 갱신)</a></td>
            </tr>
            <tr>
              <th scope="row">ATP 투어 단식 타이틀</th>
              <td>8개(호주오픈 프로필은 복식 타이틀 4개도 표시)</td>
              <td><a href="https://ausopen.com/players/poland/hubert-hurkacz" target="_blank" rel="noopener noreferrer">호주오픈 선수 프로필</a></td>
            </tr>
            <tr>
              <th scope="row">표시된 현재 단식 랭킹·2026년 성적</th>
              <td>30위, 2026년 28승 22패(2026년 12월 9일 멜버른 시간 갱신)</td>
              <td><a href="https://ausopen.com/players/poland/hubert-hurkacz" target="_blank" rel="noopener noreferrer">호주오픈 선수 프로필</a></td>
            </tr>
          </tbody>
        </table>
        <p>공식 자료끼리 키가 1cm 다르게 적혀 있어 두 값을 함께 적었습니다. ATP 프로필에는 좋아하는 샷이 서브, 좋아하는 코트가 하드라고 적혀 있습니다. ATP 프로필의 에이스 통계 칸은 비어 있어, 이 글은 서브 순위나 속도 같은 숫자를 쓰지 않았습니다.</p>
        <p>더 자세한 기록은 <Link href="/players/hubert-hurkacz">후베르트 후르카츠 선수 프로필</Link>에서 볼 수 있습니다.</p>
      </section>

      <section id="career-timeline" className="mt-12">
        <h2>2. 연도별 주요 기록</h2>
        <ul>
          <li>2021년 4월 4일: 마이애미 결승에서 야닉 시너를 7-6(4), 6-4로 꺾었습니다. 8강에서 스테파노스 치치파스, 4강에서 안드레이 루블레프를 이겼고, 폴란드 선수 첫 마스터스 1000 우승이었습니다. 같은 해 1월 델레이비치에서도 우승했습니다(<a href="https://www.miamiopen.com/latest-news/hurkacz-keeps-shining-in-florida-with-miami-open-title/" target="_blank" rel="noopener noreferrer">마이애미 오픈 공식 기사</a>).</li>
          <li>2021년 윔블던: 로저 페더러를 6-3, 7-6(4), 6-0으로 꺾고 첫 그랜드슬램 4강에 올랐습니다(<a href="https://www.atptour.com/en/players/hubert-hurkacz/hb71/bio" target="_blank" rel="noopener noreferrer">ATP 프로필</a>). 2021년과 2023년은 ATP 파이널스에 나가 9위로 마쳤습니다.</li>
          <li>2022년: 할레 결승에서 세계 1위 다닐 메드베데프를 이기고 우승했습니다(<a href="https://www.atptour.com/en/players/hubert-hurkacz/hb71/bio" target="_blank" rel="noopener noreferrer">ATP 프로필</a>).</li>
          <li>2023년 상하이: 결승에서 루블레프를 6-3, 3-6, 7-6(8)로 꺾었습니다. 상하이 마스터스 공식 기사는 그가 매치 포인트 하나를 막고 두 번째 마스터스 1000 타이틀을 땄다고 적었습니다(<a href="https://en.rolexshanghaimasters.com/en/media/news/hurkacz-delayed-title-defence" target="_blank" rel="noopener noreferrer">상하이 마스터스 공식 기사</a>).</li>
          <li>2024년 4월 7일: 에스토릴 결승에서 페드로 마르티네스를 6-3, 6-4로 꺾고 여덟 번째 투어 타이틀이자 첫 클레이 타이틀을 땄습니다(<a href="https://www.atptour.com/en/news/hurkacz-martinez-estoril-2024-sunday-final" target="_blank" rel="noopener noreferrer">ATP 기사</a>). 같은 해 8월 커리어 최고 6위에 올랐습니다(<a href="https://www.atptour.com/en/players/hubert-hurkacz/hb71/bio" target="_blank" rel="noopener noreferrer">ATP 프로필</a>).</li>
          <li>2024~2025년: 2024년 윔블던에서 오른쪽 무릎을 처음 다쳤고, 2025년 6월 마지막 경기 뒤 7월 수술을 받았습니다(<a href="https://en.rolexshanghaimasters.com/en/media/news/hurkacz-delayed-title-defence" target="_blank" rel="noopener noreferrer">상하이 마스터스 공식 기사</a>).</li>
          <li>2026년: 유나이티드컵에서 알렉산더 즈베레프·테일러 프리츠를 이겨 폴란드 우승에 힘을 보탰고, 청두 결승과 베이징 4강(알렉스 드 미노와의 경기 중 부상 기권)에 올랐습니다. 이 내용은 2026년 10월 7일 게시 기사 기준입니다(<a href="https://en.rolexshanghaimasters.com/en/media/news/hurkacz-delayed-title-defence" target="_blank" rel="noopener noreferrer">상하이 마스터스 공식 기사</a>).</li>
        </ul>
        <p>몸 상태나 다음 대회 출전 여부는 이 글에서 다루지 않습니다. 최신 소식은 선수 프로필과 공식 기사를 확인하세요.</p>
      </section>

      <section id="play-style" className="mt-12">
        <h2>3. 경기 스타일 — 편집부 관찰</h2>
        <p>아래 내용은 ATP나 대회가 발표한 기술 평가가 아니라, TennisFriends 편집부가 각 경기의 공식 기사와 중계를 함께 보며 정리한 관찰입니다. 숫자는 그 경기의 기록이며 모든 경기에 해당한다는 뜻이 아닙니다.</p>
        <h3>첫 서브로 서브 게임 지키기 — 2024 에스토릴 결승</h3>
        <p><a href="https://www.atptour.com/en/news/hurkacz-martinez-estoril-2024-sunday-final" target="_blank" rel="noopener noreferrer">ATP 에스토릴 결승 기사</a>에 따르면 그는 결승에서 에이스 15개를 기록했고, 첫 서브가 들어간 포인트 35개 중 29개(83%)를 이겼습니다. 편집부는 이 경기를 첫 서브를 넣으면 대부분 포인트를 가져간 경기로 읽었고, 동호인에게는 첫 서브 성공률을 먼저 챙기라는 메시지로 옮겼습니다.</p>
        <h3>상대 범실을 기다리는 꾸준함 — 2021 마이애미 결승</h3>
        <p><a href="https://www.miamiopen.com/latest-news/hurkacz-keeps-shining-in-florida-with-miami-open-title/" target="_blank" rel="noopener noreferrer">마이애미 오픈 공식 기사</a>는 시너가 첫 세트에만 범실 28개를 했고, 후르카츠가 꾸준함을 유지하며 그 실수를 살렸다고 적었습니다. 둘째 세트는 두 번 브레이크해 4-0으로 앞섰다가 4-3까지 쫓겼지만 다시 달아났습니다. 편집부는 큰 서브만이 아니라 랠리에서 무리하지 않은 점이 결승을 가른 장면으로 봤습니다.</p>
        <h3>매치 포인트를 막고 타이브레이크 이기기 — 2023 상하이 결승</h3>
        <p><a href="https://en.rolexshanghaimasters.com/en/media/news/hurkacz-delayed-title-defence" target="_blank" rel="noopener noreferrer">상하이 마스터스 공식 기사</a>는 그가 매치 포인트 하나를 막고 마지막 세트 타이브레이크를 10-8로 이겼다고 적었습니다. 기사에 서브 통계는 없어 편집부도 서브 숫자를 덧붙이지 않습니다.</p>
      </section>

      <section id="club-practice" className="mt-12">
        <h2>4. 동호인이 따라 해 볼 연습</h2>
        <ol>
          <li>첫 서브 우선: 연습 서브 20개 중 첫 서브 성공 수를 세고, 속도보다 성공 수를 먼저 올립니다.</li>
          <li>첫 서브 다음 첫 공: 첫 서브가 들어간 뒤 돌아오는 공을 상대 코트 깊은 곳으로 보내 포인트를 이어 갑니다.</li>
          <li>4-0에서 지키기: 연습 경기를 4-0이나 4-1처럼 앞선 점수에서 시작해, 쫓기는 상황에서도 서브 게임을 지키는지 확인합니다.</li>
        </ol>
        <table>
          <caption>후르카츠식 패턴 연습 기록표(한 번에 10회 시도 기준, 빈칸은 직접 적기)</caption>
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
              <th scope="row">첫 서브 넣기</th>
              <td>첫 서브가 서비스 박스에 들어가면 성공</td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <th scope="row">첫 서브 뒤 첫 공 깊게</th>
              <td>첫 서브 뒤 첫 공이 상대 서비스라인 뒤에 떨어지면 성공</td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <th scope="row">앞선 점수에서 서브 게임 지키기</th>
              <td>그 서브 게임을 이기면 성공</td>
              <td></td>
              <td></td>
            </tr>
          </tbody>
        </table>
        <p>경기 영상을 볼 때는 아래 표를 쓰면 됩니다. 3세트 경기는 1~3세트만, 5세트 경기(그랜드슬램)는 다섯 줄을 모두 채우면 됩니다.</p>
        <table>
          <caption>후르카츠 경기 관찰 기록표(3세트·5세트 경기 공용, 빈칸은 직접 적기)</caption>
          <thead>
            <tr>
              <th scope="col">세트</th>
              <th scope="col">세트 점수</th>
              <th scope="col">첫 서브 성공 수/시도 수</th>
              <th scope="col">첫 서브 포인트 승리 수</th>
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
          <li><a href="https://www.atptour.com/en/players/hubert-hurkacz/hb71/bio" target="_blank" rel="noopener noreferrer">ATP, Hubert Hurkacz 선수 프로필</a> — 2026년 8월 28일 갱신 표시. 최고 6위(2024년 8월), 2021 윔블던 페더러전, 2022 할레, 2021·2023 연말 9위, 좋아하는 샷·코트.</li>
          <li><a href="https://ausopen.com/players/poland/hubert-hurkacz" target="_blank" rel="noopener noreferrer">호주오픈, Hubert Hurkacz 선수 프로필</a> — 2026년 12월 9일(멜버른 시간) 갱신, 현재 30위, 최고 6위, 단식 8·복식 4 타이틀, 2026년 28승 22패, 196cm, 브로츠와프, 오른손.</li>
          <li><a href="https://www.rolandgarros.com/en-us/players/31976-h.hurkacz" target="_blank" rel="noopener noreferrer">롤랑가로스, Hubert Hurkacz 선수 페이지</a> — 1.95m, 브로츠와프, 오른손.</li>
          <li><a href="https://www.miamiopen.com/latest-news/hurkacz-keeps-shining-in-florida-with-miami-open-title/" target="_blank" rel="noopener noreferrer">마이애미 오픈, 2021 결승 기사</a> — 2021년 4월 4일, 7-6(4), 6-4, 치치파스·루블레프, 폴란드 첫 마스터스 1000.</li>
          <li><a href="https://en.rolexshanghaimasters.com/en/media/news/hurkacz-delayed-title-defence" target="_blank" rel="noopener noreferrer">상하이 마스터스, 2026년 10월 7일 기사</a> — 2023 결승 매치 포인트 방어, 이후 타이틀, 무릎 부상·수술, 2026년 결과.</li>
          <li><a href="https://www.atptour.com/en/news/hurkacz-martinez-estoril-2024-sunday-final" target="_blank" rel="noopener noreferrer">ATP, 2024 에스토릴 결승 기사</a> — 2024년 4월 7일, 에이스 15개, 첫 서브 포인트 83%, 여덟 번째 타이틀.</li>
        </ul>
        <p>모든 자료는 2026년 12월 25일에 확인했습니다.</p>
      </section>

      <FAQ items={faqs} />
    </Article>
  );
}
