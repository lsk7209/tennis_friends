import Link from "next/link";
import Article from "@/components/blog/Article";
import TOC from "@/components/blog/TOC";
import { FAQ } from "@/components/blog/FAQ";

export const metadata = {
  title: "프란시스 티아포 — 2026년 할레 우승과 US오픈 4강 3회, 공식 기록과 동호인 연습 포인트",
  description:
    "프란시스 티아포의 커리어 최고 8위, ATP 단식 타이틀 4개, US오픈 4강(2022·2024·2026)을 ATP·롤랑가로스 공식 자료로 정리하고, 2026년 할레 결승과 ATP 파이널스 경기에서 본 서브 게임·타이브레이크 운영을 동호인 연습으로 옮겼습니다.",
  keywords: [
    "프란시스 티아포",
    "Frances Tiafoe",
    "티아포 경기 스타일",
    "US오픈 4강",
    "할레 오픈",
  ],
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || "https://tennisfrens.com"}/blog/frances-tiafoe`,
  },
  openGraph: {
    title: "프란시스 티아포 — 공식 기록과 동호인 연습 포인트",
    description: "2026년 12월 25일 확인한 공식 기록과, 할레 결승·ATP 파이널스 경기에서 가져온 연습 3가지.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://tennisfrens.com"}/blog/frances-tiafoe`,
    siteName: "TennisFriends",
    locale: "ko_KR",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "프란시스 티아포 — 공식 기록과 동호인 연습 포인트",
    description: "2026년 12월 25일 확인한 공식 기록과, 할레 결승·ATP 파이널스 경기에서 가져온 연습 3가지.",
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
    q: "프란시스 티아포의 커리어 최고 랭킹은 몇 위인가요?",
    a: "ATP 프로필(2026년 11월 18일 갱신)에 따르면 2026년 9월 세 번째 US오픈 4강 뒤 오른 8위입니다.",
  },
  {
    q: "티아포는 ATP 투어 단식 타이틀이 몇 개인가요?",
    a: "2026년 12월 25일 확인 기준 4개입니다. 2018년 델레이비치, 2023년 휴스턴·슈투트가르트, 2026년 할레입니다.",
  },
  {
    q: "티아포의 그랜드슬램 최고 성적은요?",
    a: "US오픈 4강(2022, 2024, 2026)입니다. 그랜드슬램 단식 결승에는 아직 오르지 못했습니다(롤랑가로스 선수 페이지, 2026년 12월 25일 확인).",
  },
  {
    q: "2026년 ATP 파이널스에서는 어땠나요?",
    a: "처음 출전해 코볼리를 7-6(6), 6-0으로 이겼지만, 메드베데프에게 3-6, 4-6으로 져 조별 리그에서 탈락했습니다(ATP 기사).",
  },
];

export default function FrancesTiafoeBlogPage() {
  const title = "프란시스 티아포 — 2026년 할레 우승과 US오픈 4강 3회, 공식 기록과 동호인 연습 포인트";
  const excerpt =
    "2026년 할레 우승, US오픈 4강 세 번, 첫 ATP 파이널스 출전까지 프란시스 티아포의 기록을 ATP·롤랑가로스 공식 자료로 확인하고, 서브 게임 지키기와 타이브레이크 운영을 동호인 연습표로 정리했습니다.";

  return (
    <Article title={title} excerpt={excerpt} date="2026-01-24" slug="frances-tiafoe" author="TennisFriends">
      <div className="article-summary">
        <p>
          <strong>핵심 요약</strong>
        </p>
        <ul>
          <li>프란시스 티아포는 미국 메릴랜드주 하이엇츠빌 출신의 오른손잡이 선수로, US오픈 단식 4강에 2022년·2024년·2026년 세 번 올랐습니다.</li>
          <li>ATP 단식 타이틀은 4개(2018 델레이비치, 2023 휴스턴·슈투트가르트, 2026 할레)이고, 커리어 최고 랭킹은 2026년 9월의 8위입니다.</li>
          <li>동호인이 가져갈 점은 2026년 할레 결승처럼 서브 게임을 깔끔하게 지키는 것, 그리고 2026년 ATP 파이널스 코볼리전처럼 타이브레이크에서 긴 랠리를 버티는 것입니다.</li>
        </ul>
        <p>
          이 글은 2026년 12월 25일에 ATP·롤랑가로스 공식 자료를 다시 열어 확인하고 고쳐 썼습니다. 페이지에 보이는 게시일(2026-01-24)은 처음 게시한 날짜이며, 기록은 확인일 기준이라 그 뒤 대회 결과에 따라 달라질 수 있습니다. 경기 스타일 설명은 공식 기록이 아니라 TennisFriends 편집부가 아래에 적은 경기 기사와 중계를 보고 정리한 관찰입니다.
        </p>
      </div>

      <TOC items={tocItems} />

      <section id="profile-facts" className="mt-12">
        <h2>1. 공식 자료로 본 기본 정보</h2>
        <table>
          <caption>프란시스 티아포 기본 정보(2026년 12월 25일 확인)</caption>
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
              <td>미국 메릴랜드주 하이엇츠빌</td>
              <td><a href="https://www.rolandgarros.com/en-us/players/35361-f.tiafoe" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a></td>
            </tr>
            <tr>
              <th scope="row">키·주로 쓰는 손</th>
              <td>1.87m, 오른손</td>
              <td><a href="https://www.rolandgarros.com/en-us/players/35361-f.tiafoe" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a></td>
            </tr>
            <tr>
              <th scope="row">커리어 최고 단식 랭킹</th>
              <td>8위(2026년 9월, 세 번째 US오픈 4강 뒤)</td>
              <td><a href="https://www.atptour.com/en/players/frances-tiafoe/td51/bio" target="_blank" rel="noopener noreferrer">ATP 선수 프로필(2026년 11월 18일 갱신)</a></td>
            </tr>
            <tr>
              <th scope="row">ATP 투어 단식 타이틀</th>
              <td>4개: 2018 델레이비치, 2023 휴스턴, 2023 슈투트가르트, 2026 할레</td>
              <td><a href="https://www.atptour.com/en/players/frances-tiafoe/td51/bio" target="_blank" rel="noopener noreferrer">ATP 선수 프로필</a>, <a href="https://www.rolandgarros.com/en-us/players/35361-f.tiafoe" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a></td>
            </tr>
            <tr>
              <th scope="row">그랜드슬램 단식 최고 성적</th>
              <td>US오픈 4강(2022, 2024, 2026), 호주오픈 8강(2019), 롤랑가로스 8강(2025), 윔블던 4회전(2022)</td>
              <td><a href="https://www.rolandgarros.com/en-us/players/35361-f.tiafoe" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지 연도별 표</a></td>
            </tr>
          </tbody>
        </table>
        <p>롤랑가로스 선수 페이지는 2026년 12월 25일 확인 시점에 현재 단식 랭킹을 8위로 보여 주지만, 그 순위가 어느 주 기준인지는 적혀 있지 않습니다. ATP 프로필에는 좋아하는 코트가 클레이, 좋아하는 샷이 포핸드, 어릴 적 우상이 후안 마르틴 델 포트로라고 적혀 있습니다.</p>
        <p>더 자세한 기록은 <Link href="/players/frances-tiafoe">프란시스 티아포 선수 프로필</Link>에서 볼 수 있습니다.</p>
      </section>

      <section id="career-timeline" className="mt-12">
        <h2>2. 연도별 주요 기록</h2>
        <ul>
          <li>2018년: 20세에 델레이비치에서 첫 ATP 투어 타이틀을 땄고, 대회 중 델 포트로를 이겼습니다(<a href="https://www.atptour.com/en/players/frances-tiafoe/td51/bio" target="_blank" rel="noopener noreferrer">ATP 프로필</a>).</li>
          <li>2022년: US오픈에서 라파엘 나달을 꺾고 4강에 올랐습니다. ATP 프로필은 2006년 앤디 로딕 이후 이 대회 첫 미국 남자 4강 진출자라고 적었습니다(<a href="https://www.atptour.com/en/players/frances-tiafoe/td51/bio" target="_blank" rel="noopener noreferrer">ATP 프로필</a>).</li>
          <li>2023년: 6월 처음 톱10에 들었고 휴스턴과 슈투트가르트에서 우승했습니다(<a href="https://www.atptour.com/en/players/frances-tiafoe/td51/bio" target="_blank" rel="noopener noreferrer">ATP 프로필</a>).</li>
          <li>2024년: 신시내티 마스터스 1000 결승에 올랐고, US오픈 4강에서 테일러 프리츠에게 졌습니다(<a href="https://www.atptour.com/en/players/frances-tiafoe/td51/bio" target="_blank" rel="noopener noreferrer">ATP 프로필</a>). 타이틀 목록에 신시내티는 없습니다.</li>
          <li>2025년: 롤랑가로스 8강에 올랐습니다(<a href="https://www.rolandgarros.com/en-us/players/35361-f.tiafoe" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a>).</li>
          <li>2026년 6월 21일: 할레(ATP 500) 결승에서 테일러 프리츠를 6-4, 6-4로 꺾었습니다. ATP 기사는 커리어 최대 타이틀이며, 그전까지 ATP 250보다 높은 등급의 결승 4번을 모두 졌다고 적었습니다(<a href="https://www.atptour.com/en/news/fritz-tiafoe-halle-2026-final" target="_blank" rel="noopener noreferrer">ATP 할레 결승 기사</a>).</li>
          <li>2026년 US오픈: 4강에서 벤 셸턴에게 6-4, 3-6, 3-6, 5-7로 졌습니다(<a href="https://www.atptour.com/en/news/shelton-tiafoe-us-open-2026-sf-friday" target="_blank" rel="noopener noreferrer">ATP 기사</a>). 같은 해 신시내티 결승에도 올랐습니다(<a href="https://www.atptour.com/en/players/frances-tiafoe/td51/bio" target="_blank" rel="noopener noreferrer">ATP 프로필</a>).</li>
          <li>2026년 11월: 니토 ATP 파이널스에 처음 나가 11월 18일 플라비오 코볼리를 7-6(6), 6-0으로 꺾어 대회 첫 승을 올렸고, 11월 20일 다닐 메드베데프에게 3-6, 4-6으로 져 조별 리그에서 탈락했습니다. ATP 기사는 그의 2026년 시즌 성적을 45승 23패로 적었습니다(<a href="https://www.atptour.com/en/news/cobolli-tiafoe-nitto-atp-finals-2026-wednesday" target="_blank" rel="noopener noreferrer">코볼리전 ATP 기사</a>, <a href="https://www.atptour.com/en/news/medvedev-tiafoe-nitto-atp-finals-2026-friday" target="_blank" rel="noopener noreferrer">메드베데프전 ATP 기사</a>).</li>
        </ul>
      </section>

      <section id="play-style" className="mt-12">
        <h2>3. 경기 스타일 — 편집부 관찰</h2>
        <p>아래 내용은 ATP가 발표한 기술 평가가 아니라, TennisFriends 편집부가 각 경기의 공식 기사와 중계를 함께 보며 정리한 관찰입니다. 기사에 적힌 사실과 편집부 해석을 문장마다 나눠 적었습니다.</p>
        <h3>서브 게임을 흔들리지 않고 지키기 — 2026 할레 결승</h3>
        <p><a href="https://www.atptour.com/en/news/fritz-tiafoe-halle-2026-final" target="_blank" rel="noopener noreferrer">ATP 할레 결승 기사</a>는 인포시스 ATP 통계를 인용해 티아포가 결승에서 자기 서브 포인트를 7개만 내줬다고 적었습니다. 첫 세트는 4-3에서 브레이크했고, 둘째 세트는 첫 게임에서 브레이크한 뒤 그대로 지켰습니다. 편집부는 이 경기를 한 번 앞서면 서브 게임에서 무리한 시도를 줄이고 지키는 데 집중한 사례로 읽었습니다.</p>
        <h3>타이브레이크에서 긴 랠리를 버티기 — 2026 ATP 파이널스 코볼리전</h3>
        <p><a href="https://www.atptour.com/en/news/cobolli-tiafoe-nitto-atp-finals-2026-wednesday" target="_blank" rel="noopener noreferrer">ATP 코볼리전 기사</a>에 따르면 그는 첫 세트 타이브레이크 4-6에서 세트 포인트 두 개를 막았고, 베이스라인 뒤로 밀린 상태에서 20구 랠리를 이겨 흐름을 바꿨습니다. 편집부가 보기에 동호인에게 쓸 만한 점은 밀린 상황에서 한 방을 노리기보다 깊게 넘겨 랠리를 이어 간 선택입니다.</p>
        <h3>긴 랠리와 마지막 서브 게임에서 흔들린 장면 — 2026 US오픈 4강</h3>
        <p><a href="https://www.atptour.com/en/news/shelton-tiafoe-us-open-2026-sf-friday" target="_blank" rel="noopener noreferrer">ATP US오픈 4강 기사</a>는 셋째 세트 2-2에서 셸턴이 28구 랠리를 이겼고, 넷째 세트 5-6 뒤 티아포의 서브 게임이 흔들려 경기가 끝났다고 적었습니다. 같은 선수도 긴 랠리와 마지막 서브 게임에서는 흔들릴 수 있다는 점을 보여 주는 경기로, 편집부는 위 두 경기와 함께 비교해 보길 권합니다.</p>
      </section>

      <section id="club-practice" className="mt-12">
        <h2>4. 동호인이 따라 해 볼 연습</h2>
        <ol>
          <li>브레이크 뒤 지키기: 연습 경기에서 한 번 브레이크하면 다음 서브 게임은 첫 서브를 넣는 것만 목표로 삼고, 그 게임을 지켰는지 적습니다.</li>
          <li>타이브레이크 랠리 버티기: 타이브레이크 연습에서 지고 있는 점수(예: 4-6)부터 시작해, 세 번째 공까지는 상대 베이스라인 쪽 깊은 곳으로만 보냅니다.</li>
          <li>마지막 서브 게임 루틴: 세트를 끝내는 서브 게임에서 매 포인트 전에 같은 준비 동작을 하고, 첫 서브 성공 여부를 기록합니다.</li>
        </ol>
        <table>
          <caption>티아포식 패턴 연습 기록표(한 번에 10회 시도 기준, 빈칸은 직접 적기)</caption>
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
              <th scope="row">브레이크 뒤 서브 게임 지키기</th>
              <td>그 게임을 이기면 성공</td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <th scope="row">지는 점수에서 타이브레이크 시작</th>
              <td>깊은 공 3구 뒤 포인트를 따면 성공</td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <th scope="row">세트를 끝내는 서브 게임 첫 서브</th>
              <td>첫 서브가 들어가면 성공</td>
              <td></td>
              <td></td>
            </tr>
          </tbody>
        </table>
        <p>경기 영상을 볼 때는 아래 표를 쓰면 됩니다. 3세트 경기는 1~3세트만, 5세트 경기(그랜드슬램)는 다섯 줄을 모두 채우면 됩니다.</p>
        <table>
          <caption>티아포 경기 관찰 기록표(3세트·5세트 경기 공용, 빈칸은 직접 적기)</caption>
          <thead>
            <tr>
              <th scope="col">세트</th>
              <th scope="col">세트 점수</th>
              <th scope="col">서브 게임에서 내준 포인트 수</th>
              <th scope="col">10구 넘는 랠리 승/패</th>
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
          <li><a href="https://www.atptour.com/en/players/frances-tiafoe/td51/bio" target="_blank" rel="noopener noreferrer">ATP, Frances Tiafoe 선수 프로필</a> — 2026년 11월 18일 갱신 표시. 커리어 최고 8위(2026년 9월), 타이틀 목록, 연도별 기록, 좋아하는 코트·샷.</li>
          <li><a href="https://www.rolandgarros.com/en-us/players/35361-f.tiafoe" target="_blank" rel="noopener noreferrer">롤랑가로스, Frances Tiafoe 선수 페이지</a> — 출생지, 키, 오른손, 현재·최고 랭킹, 타이틀 수, 그랜드슬램 연도별 성적.</li>
          <li><a href="https://www.atptour.com/en/news/fritz-tiafoe-halle-2026-final" target="_blank" rel="noopener noreferrer">ATP, 2026 할레 결승 기사</a> — 2026년 6월 21일, 6-4, 6-4, 서브 포인트 7개 실점, 커리어 최대 타이틀.</li>
          <li><a href="https://www.atptour.com/en/news/shelton-tiafoe-us-open-2026-sf-friday" target="_blank" rel="noopener noreferrer">ATP, 2026 US오픈 4강 기사</a> — 셸턴전 점수, 28구 랠리, 넷째 세트 마지막 서브 게임.</li>
          <li><a href="https://www.atptour.com/en/news/cobolli-tiafoe-nitto-atp-finals-2026-wednesday" target="_blank" rel="noopener noreferrer">ATP, 2026 ATP 파이널스 코볼리전 기사</a> — 2026년 11월 18일, 세트 포인트 2개 방어, 20구 랠리.</li>
          <li><a href="https://www.atptour.com/en/news/medvedev-tiafoe-nitto-atp-finals-2026-friday" target="_blank" rel="noopener noreferrer">ATP, 2026 ATP 파이널스 메드베데프전 기사</a> — 2026년 11월 20일, 조별 리그 탈락, 시즌 45승 23패.</li>
        </ul>
        <p>모든 자료는 2026년 12월 25일에 확인했습니다.</p>
      </section>

      <FAQ items={faqs} />
    </Article>
  );
}
