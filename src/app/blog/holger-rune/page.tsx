import Link from "next/link";
import Article from "@/components/blog/Article";
import TOC from "@/components/blog/TOC";
import { FAQ } from "@/components/blog/FAQ";

export const metadata = {
  title: "홀거 루네(홀게르 루네) — 2022년 파리 우승을 숫자로 본 공격 패턴, 공식 기록과 동호인 연습 포인트",
  description:
    "홀거(홀게르) 루네의 커리어 최고 4위(2023년 8월), ATP 단식 타이틀 5개, 2022년 파리 마스터스 1000 우승을 ATP·롤랑가로스 공식 자료로 정리하고, 파리 결승 분석 기사에 나온 서브 다음 포핸드와 베이스라인 안쪽 타구를 동호인 연습으로 옮겼습니다.",
  keywords: [
    "홀거 루네",
    "홀게르 루네",
    "Holger Rune",
    "루네 경기 스타일",
    "파리 마스터스 2022",
  ],
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || "https://tennisfrens.com"}/blog/holger-rune`,
  },
  openGraph: {
    title: "홀거 루네 — 공식 기록과 동호인 연습 포인트",
    description: "2026년 12월 25일 확인한 공식 기록과, 2022 파리 결승 숫자에서 가져온 연습 3가지.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://tennisfrens.com"}/blog/holger-rune`,
    siteName: "TennisFriends",
    locale: "ko_KR",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "홀거 루네 — 공식 기록과 동호인 연습 포인트",
    description: "2026년 12월 25일 확인한 공식 기록과, 2022 파리 결승 숫자에서 가져온 연습 3가지.",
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
    q: "홀거 루네의 커리어 최고 랭킹은 몇 위인가요?",
    a: "ATP 프로필에 따르면 2023년 8월에 오른 단식 4위입니다.",
  },
  {
    q: "루네의 가장 큰 타이틀은 무엇인가요?",
    a: "2022년 파리 마스터스 1000 우승입니다. 결승에서 노박 조코비치를 3-6, 6-3, 7-5로 꺾었습니다(ATP 기사). ATP 단식 타이틀은 모두 5개입니다(2026년 12월 25일 확인).",
  },
  {
    q: "루네의 코치는 누구인가요?",
    a: "이 글에서 확인한 ATP 프로필과 기사에는 코치 이름이 적혀 있지 않아 따로 적지 않았습니다.",
  },
  {
    q: "부상에서 돌아왔나요?",
    a: "ATP 기사에 따르면 2025년 스톡홀름 4강에서 아킬레스건을 다쳐 수술 뒤 11개월 동안 실전에 나서지 못했고, 2026년 11월 스톡홀름 1회전에서 이겼지만 8강을 앞두고 오른쪽 다리 부상으로 기권했습니다. 그 뒤 소식은 ATP 공식 자료로 확인하세요.",
  },
];

export default function HolgerRuneBlogPage() {
  const title = "홀거 루네(홀게르 루네) — 2022년 파리 우승을 숫자로 본 공격 패턴, 공식 기록과 동호인 연습 포인트";
  const excerpt =
    "2022년 파리 마스터스 1000 우승과 2023년 커리어 최고 4위, 2025년 아킬레스건 부상 뒤 복귀까지 홀거 루네의 기록을 ATP·롤랑가로스 공식 자료로 확인하고, 파리 결승 분석 기사에 나온 베이스라인 안쪽 타구와 서브 다음 포핸드를 동호인 연습표로 정리했습니다.";

  return (
    <Article title={title} excerpt={excerpt} date="2026-01-24" slug="holger-rune" author="TennisFriends">
      <div className="article-summary">
        <p>
          <strong>핵심 요약</strong>
        </p>
        <ul>
          <li>홀거 루네(ATP 표기 Holger Rune, 이 사이트 선수 페이지 표기는 홀게르 루네)는 덴마크 겐토프테 출신의 오른손잡이 선수로, 2022년 19세에 파리 마스터스 1000에서 노박 조코비치를 꺾고 우승했습니다.</li>
          <li>커리어 최고 랭킹은 2023년 8월의 4위, ATP 단식 타이틀은 5개입니다. 2025년 스톡홀름에서 아킬레스건을 다쳐 수술을 받고 11개월 동안 실전에 나서지 못했습니다.</li>
          <li>동호인이 가져갈 점은 파리 결승 분석 기사에 나온 서브 다음 포핸드로 공격하기와 베이스라인 안쪽에서 공을 맞히기입니다.</li>
        </ul>
        <p>
          이 글은 2026년 12월 25일에 ATP·롤랑가로스 공식 자료를 다시 열어 확인하고 고쳐 썼습니다. 페이지에 보이는 게시일(2026-01-24)은 처음 게시한 날짜이며, 기록은 확인일 기준이라 그 뒤 결과에 따라 달라질 수 있습니다. 경기 스타일 설명은 공식 기록이 아니라 TennisFriends 편집부가 아래 경기 기사와 중계를 보고 정리한 관찰입니다.
        </p>
      </div>

      <TOC items={tocItems} />

      <section id="profile-facts" className="mt-12">
        <h2>1. 공식 자료로 본 기본 정보</h2>
        <table>
          <caption>홀거 루네 기본 정보(2026년 12월 25일 확인)</caption>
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
              <td>덴마크 겐토프테</td>
              <td><a href="https://www.rolandgarros.com/en-us/players/43970-h.rune" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a></td>
            </tr>
            <tr>
              <th scope="row">키·주로 쓰는 손</th>
              <td>1.87m, 오른손</td>
              <td><a href="https://www.rolandgarros.com/en-us/players/43970-h.rune" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a></td>
            </tr>
            <tr>
              <th scope="row">커리어 최고 단식 랭킹</th>
              <td>4위(2023년 8월)</td>
              <td><a href="https://www.atptour.com/en/players/holger-rune/r0dg/bio" target="_blank" rel="noopener noreferrer">ATP 선수 프로필(2025년 8월 19일 갱신)</a></td>
            </tr>
            <tr>
              <th scope="row">ATP 투어 단식 타이틀</th>
              <td>5개(복식 0개)</td>
              <td><a href="https://www.rolandgarros.com/en-us/players/43970-h.rune" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a>, <a href="https://www.atptour.com/en/news/stockholm-2026-tuesday-report" target="_blank" rel="noopener noreferrer">ATP 2026 스톡홀름 기사</a></td>
            </tr>
            <tr>
              <th scope="row">그랜드슬램 단식 최고 성적</th>
              <td>8강: 롤랑가로스 2022·2023, 윔블던 2023</td>
              <td><a href="https://www.rolandgarros.com/en-us/players/43970-h.rune" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a></td>
            </tr>
            <tr>
              <th scope="row">표시된 현재 단식 랭킹</th>
              <td>321위(롤랑가로스 선수 페이지, 기준 주 미표시)</td>
              <td><a href="https://www.rolandgarros.com/en-us/players/43970-h.rune" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a></td>
            </tr>
          </tbody>
        </table>
        <p>ATP 프로필에 따르면 그는 누나를 따라 여섯 살에 테니스를 시작했고, 좋아하는 샷은 포핸드, 좋아하는 코트는 클레이와 하드입니다. 같은 프로필은 그가 1973년 이후 ATP 랭킹 역사에서 가장 높은 순위의 덴마크 선수이며, 2022년 롤랑가로스 8강으로 오픈 시대 덴마크 남자 선수 최초의 그랜드슬램 8강 진출자가 됐다고 적었습니다. 이 프로필의 표시 갱신일은 2025년 8월 19일이라 그 뒤 기록은 아래 ATP 기사로 따로 확인했습니다.</p>
        <p>더 자세한 기록은 <Link href="/players/holger-rune">홀게르 루네 선수 프로필</Link>에서 볼 수 있습니다.</p>
      </section>

      <section id="career-timeline" className="mt-12">
        <h2>2. 연도별 주요 기록</h2>
        <ul>
          <li>2022년 롤랑가로스: 2021년 준우승자 스테파노스 치치파스를 꺾고 8강에 올랐습니다(<a href="https://www.atptour.com/en/players/holger-rune/r0dg/bio" target="_blank" rel="noopener noreferrer">ATP 프로필</a>).</li>
          <li>2022년 11월 6일: 파리 마스터스 1000 결승에서 조코비치를 3-6, 6-3, 7-5로 꺾고 첫 마스터스 1000 타이틀을 땄습니다. 이 대회에서 후르카츠, 루블레프, 알카라스, 오제알리아심, 조코비치까지 톱10 선수를 다섯 번 이겼고, 다음 날 랭킹에서 처음 10위에 오른다고 ATP 기사는 적었습니다(<a href="https://www.atptour.com/en/news/djokovic-rune-paris-2022-sunday-final" target="_blank" rel="noopener noreferrer">ATP 결승 기사</a>).</li>
          <li>2023년: 몬테카를로와 로마 마스터스 1000에서 준우승했고, 로마에서 세계 1위 조코비치를 이겼습니다. 롤랑가로스(카스페르 루드에게 패)와 윔블던(우승자 카를로스 알카라스에게 패)에서 8강에 올랐고, 8월 커리어 최고 4위가 됐습니다(<a href="https://www.atptour.com/en/players/holger-rune/r0dg/bio" target="_blank" rel="noopener noreferrer">ATP 프로필</a>).</li>
          <li>2025년 3월 16일: 인디언웰스 마스터스 1000 결승에서 잭 드레이퍼에게 2-6, 2-6으로 졌습니다(<a href="https://www.atptour.com/en/news/draper-rune-indian-wells-2025-final" target="_blank" rel="noopener noreferrer">ATP 기사</a>).</li>
          <li>2025년 스톡홀름 4강: 포핸드를 쫓다 아킬레스건을 크게 다쳐 수술을 받았고 11개월 동안 실전에 나서지 못했습니다(<a href="https://www.atptour.com/en/news/stockholm-2026-tuesday-report" target="_blank" rel="noopener noreferrer">ATP 기사</a>).</li>
          <li>2026년 11월 10일: 세계 406위로 나선 스톡홀름 1회전에서 8번 시드 지주 베르흐스를 6-3, 6-4로 이겼고(<a href="https://www.atptour.com/en/news/stockholm-2026-tuesday-report" target="_blank" rel="noopener noreferrer">ATP 기사</a>), 11월 12일 테일러 프리츠와의 8강을 앞두고 오른쪽 다리 부상으로 기권했습니다(<a href="https://www.atptour.com/en/news/stockholm-2026-thursday-report-qfs" target="_blank" rel="noopener noreferrer">ATP 기사</a>). 롤랑가로스 선수 페이지에는 2026년 그랜드슬램 본선 기록이 없습니다.</li>
        </ul>
        <p>부상 경과나 다음 대회 출전 여부는 이 글에서 다루지 않습니다. 최신 소식은 선수 프로필과 ATP 공식 기사를 확인하세요.</p>
      </section>

      <section id="play-style" className="mt-12">
        <h2>3. 경기 스타일 — 편집부 관찰</h2>
        <p>아래 내용은 ATP가 발표한 기술 평가가 아니라, TennisFriends 편집부가 2022년 파리 결승의 공식 분석 기사와 중계를 함께 보며 정리한 관찰입니다. 숫자는 모두 그 한 경기의 기록이며 루네의 모든 경기에 해당한다는 뜻이 아닙니다.</p>
        <h3>서브 다음 포핸드로 바로 공격하기</h3>
        <p><a href="https://www.atptour.com/en/news/rune-brain-game-paris-2022" target="_blank" rel="noopener noreferrer">ATP 파리 결승 분석 기사</a>에 따르면 루네는 서브 뒤 포핸드로 공격해 들어간 포인트 18개 중 16개(89%)를 이겼고, 서브 앤 발리는 8번 시도해 5번 이겼습니다. 반면 서브 뒤 백핸드로 들어간 포인트는 8번 중 3번(38%)만 이겼습니다. 편집부는 이 숫자를 자기 포핸드 쪽으로 세 번째 공을 끌어오는 패턴이 잘 통한 경기로 읽었습니다.</p>
        <h3>베이스라인 안쪽에서 공 맞히기</h3>
        <p>같은 기사는 루네가 전체 타구의 38%를 베이스라인 안쪽에서 맞혀 조코비치(33%)보다 앞으로 서 있었고, 백핸드만 보면 37% 대 26%였다고 적었습니다. 긴 랠리에서는 백핸드 위너가 17개로 조코비치(6개)보다 많았습니다. 편집부는 뒤로 물러나 버티기보다 한 발 앞에서 공을 일찍 맞힌 경기로 봤습니다.</p>
        <h3>마지막 서브 게임에서 버티기</h3>
        <p><a href="https://www.atptour.com/en/news/djokovic-rune-paris-2022-sunday-final" target="_blank" rel="noopener noreferrer">ATP 결승 기사</a>는 그가 3세트 6-5로 앞선 마지막 서브 게임에서 브레이크 포인트 여섯 개를 막고 경기를 끝냈다고 적었습니다. 같은 기사에 따르면 첫 세트에는 더블폴트 두 개로 브레이크를 내줬습니다. 공격적인 선택과 실수가 같은 경기 안에 함께 있었다는 점도 함께 볼 만합니다.</p>
      </section>

      <section id="club-practice" className="mt-12">
        <h2>4. 동호인이 따라 해 볼 연습</h2>
        <ol>
          <li>서브 다음 포핸드: 서브를 넣은 뒤 리턴이 오면 돌아서서라도 포핸드로 세 번째 공을 치는 연습을 합니다.</li>
          <li>한 발 앞에서 맞히기: 랠리 중 베이스라인을 밟거나 그 안쪽에서 공을 맞힌 횟수를 파트너가 세어 줍니다.</li>
          <li>마지막 서브 게임 연습: 연습 경기에서 5-4, 6-5처럼 세트를 끝낼 서브 게임을 만들어 놓고, 듀스까지 가도 같은 준비 동작으로 서브합니다.</li>
        </ol>
        <table>
          <caption>루네식 패턴 연습 기록표(한 번에 10회 시도 기준, 빈칸은 직접 적기)</caption>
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
              <th scope="row">서브 다음 포핸드 세 번째 공</th>
              <td>세 번째 공을 포핸드로 치고 그 포인트를 따면 성공</td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <th scope="row">베이스라인 안쪽 타구</th>
              <td>베이스라인 위나 안쪽에서 맞히고 공이 들어가면 성공</td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <th scope="row">세트를 끝내는 서브 게임</th>
              <td>그 게임을 이기면 성공</td>
              <td></td>
              <td></td>
            </tr>
          </tbody>
        </table>
        <p>경기 영상을 볼 때는 아래 표를 쓰면 됩니다. 3세트 경기는 1~3세트만, 5세트 경기(그랜드슬램)는 다섯 줄을 모두 채우면 됩니다.</p>
        <table>
          <caption>루네 경기 관찰 기록표(3세트·5세트 경기 공용, 빈칸은 직접 적기)</caption>
          <thead>
            <tr>
              <th scope="col">세트</th>
              <th scope="col">세트 점수</th>
              <th scope="col">서브 다음 포핸드로 공격한 포인트 승/패</th>
              <th scope="col">더블폴트 수</th>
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
          <li><a href="https://www.atptour.com/en/players/holger-rune/r0dg/bio" target="_blank" rel="noopener noreferrer">ATP, Holger Rune 선수 프로필</a> — 2025년 8월 19일 갱신 표시. 최고 4위(2023년 8월), 시작 계기, 2022·2023 기록, 덴마크 최초 기록, 좋아하는 샷·코트.</li>
          <li><a href="https://www.rolandgarros.com/en-us/players/43970-h.rune" target="_blank" rel="noopener noreferrer">롤랑가로스, Holger Rune 선수 페이지</a> — 출생지, 키, 오른손, 현재·최고 랭킹, 타이틀 수, 그랜드슬램 연도별 성적.</li>
          <li><a href="https://www.atptour.com/en/news/djokovic-rune-paris-2022-sunday-final" target="_blank" rel="noopener noreferrer">ATP, 2022 파리 결승 기사</a> — 2022년 11월 6일, 3-6, 6-3, 7-5, 톱10 5승, 마지막 게임 브레이크 포인트 6개 방어.</li>
          <li><a href="https://www.atptour.com/en/news/rune-brain-game-paris-2022" target="_blank" rel="noopener noreferrer">ATP, 2022 파리 결승 분석 기사</a> — 서브 다음 포핸드 16/18, 서브 앤 발리 5/8, 베이스라인 안쪽 타구 비율, 백핸드 위너 17개.</li>
          <li><a href="https://www.atptour.com/en/news/draper-rune-indian-wells-2025-final" target="_blank" rel="noopener noreferrer">ATP, 2025 인디언웰스 결승 기사</a> — 2025년 3월 16일, 드레이퍼 6-2, 6-2 승.</li>
          <li><a href="https://www.atptour.com/en/news/stockholm-2026-tuesday-report" target="_blank" rel="noopener noreferrer">ATP, 2026 스톡홀름 1회전 기사</a> — 2026년 11월 10일, 406위, 5개 타이틀, 2025년 아킬레스건 부상·수술·11개월 결장.</li>
          <li><a href="https://www.atptour.com/en/news/stockholm-2026-thursday-report-qfs" target="_blank" rel="noopener noreferrer">ATP, 2026 스톡홀름 8강 기사</a> — 2026년 11월 12일, 오른쪽 다리 부상 기권.</li>
        </ul>
        <p>모든 자료는 2026년 12월 25일에 확인했습니다.</p>
      </section>

      <FAQ items={faqs} />
    </Article>
  );
}
