import Link from "next/link";
import Article from "@/components/blog/Article";
import TOC from "@/components/blog/TOC";
import { FAQ } from "@/components/blog/FAQ";

export const metadata = {
  title: "벤 쉘튼 — 왼손 서브와 전진 플레이, 공식 기록과 동호인 연습 포인트",
  description:
    "벤 쉘튼의 2026 US오픈 준우승, 2026년 4개 대회 우승, 커리어 최고 4위(2026년 9월), NCAA 기록을 ATP·롤랑가로스 공식 자료로 정리하고, 왼손 서브와 전진 플레이를 동호인 연습으로 옮겼습니다.",
  keywords: [
    "벤 쉘튼",
    "벤 셸턴",
    "Ben Shelton",
    "쉘튼 서브",
    "왼손잡이 테니스",
  ],
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || "https://tennisfrens.com"}/blog/ben-shelton`,
  },
  openGraph: {
    title: "벤 쉘튼 — 공식 기록과 동호인 연습 포인트",
    description: "2026년 12월 25일 확인한 공식 기록과, 왼손 서브·전진 플레이를 따라 해 볼 연습 3가지.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://tennisfrens.com"}/blog/ben-shelton`,
    siteName: "TennisFriends",
    locale: "ko_KR",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "벤 쉘튼 — 공식 기록과 동호인 연습 포인트",
    description: "2026년 12월 25일 확인한 공식 기록과, 왼손 서브·전진 플레이를 따라 해 볼 연습 3가지.",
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
    q: "벤 쉘튼은 왼손잡이인가요?",
    a: "네. 롤랑가로스 선수 페이지에 왼손으로 친다고 표시돼 있습니다.",
  },
  {
    q: "쉘튼은 대학 선수 출신인가요?",
    a: "ATP 프로필에 따르면 플로리다 대학 소속으로 2021년 NCAA 단체전 우승과 2022년 NCAA 단식 우승을 했고, 2022년 6월 프로로 전향했습니다.",
  },
  {
    q: "쉘튼의 그랜드슬램 최고 성적은 무엇인가요?",
    a: "2026년 12월 25일 확인 기준으로 2026년 US오픈 준우승입니다. 결승에서 알렉산더 즈베레프에게 졌습니다.",
  },
  {
    q: "쉘튼의 코치는 누구인가요?",
    a: "ATP 프로필에 따르면 아버지 브라이언이 코치입니다. 브라이언은 ATP 랭킹 최고 55위를 기록한 전 선수입니다.",
  },
];

export default function BenSheltonBlogPage() {
  const title = "벤 쉘튼 — 왼손 서브와 전진 플레이, 공식 기록과 동호인 연습 포인트";
  const excerpt =
    "2026 US오픈 준우승과 첫 ATP 파이널스 4강 등 벤 쉘튼의 기록을 공식 자료로 확인하고, 왼손 서브와 서브 다음 전진을 동호인 연습표로 정리했습니다.";

  return (
    <Article title={title} excerpt={excerpt} date="2026-01-24" slug="ben-shelton" author="TennisFriends">
      <div className="article-summary">
        <p>
          <strong>핵심 요약</strong>
        </p>
        <ul>
          <li>벤 쉘튼은 2026년 US오픈에서 준우승했고, 같은 해 댈러스·뮌헨·슈투트가르트·몬트리올에서 우승했습니다.</li>
          <li>ATP 프로필(2026년 11월 15일 갱신) 기준 커리어 최고 랭킹은 4위(2026년 9월)이며, 2026년 ATP 파이널스에서 처음 4강에 올랐습니다.</li>
          <li>동호인이 배울 점은 서브가 잘 들어간 다음 한 걸음 안으로 들어가 다음 공을 처리하는 습관입니다.</li>
        </ul>
        <p>
          기록은 2026년 12월 25일에 확인한 ATP·그랜드슬램 공식 자료 기준입니다. 그 뒤 대회 결과에 따라 타이틀 수와 랭킹은 달라질 수 있습니다. 경기 스타일 설명은 공식 기록이 아니라 TennisFriends 편집부가 중계 장면을 보고 정리한 관찰입니다.
        </p>
      </div>

      <TOC items={tocItems} />

      <section id="profile-facts" className="mt-12">
        <h2>1. 공식 자료로 본 기본 정보</h2>
        <table>
          <caption>벤 쉘튼 기본 정보(2026년 12월 25일 확인)</caption>
          <thead>
            <tr>
              <th scope="col">항목</th>
              <th scope="col">내용</th>
              <th scope="col">출처</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">출생일·출생지</th>
              <td>2002년 10월 9일, 미국 조지아주 애틀랜타</td>
              <td><a href="https://www.rolandgarros.com/en-us/players/47345-b.shelton" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a></td>
            </tr>
            <tr>
              <th scope="row">키·주로 쓰는 손</th>
              <td>1.93m, 왼손</td>
              <td><a href="https://www.rolandgarros.com/en-us/players/47345-b.shelton" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a></td>
            </tr>
            <tr>
              <th scope="row">커리어 최고 단식 랭킹</th>
              <td>4위(2026년 9월, US오픈 결승 진출 뒤)</td>
              <td><a href="https://www.atptour.com/en/players/ben-shelton/s0s1/bio" target="_blank" rel="noopener noreferrer">ATP 선수 프로필(2026년 11월 15일 갱신)</a></td>
            </tr>
            <tr>
              <th scope="row">ATP 투어 타이틀</th>
              <td>단식 7개, 복식 1개</td>
              <td><a href="https://www.rolandgarros.com/en-us/players/47345-b.shelton" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지(2026년 10월 12일 저장본)</a></td>
            </tr>
            <tr>
              <th scope="row">그랜드슬램 단식 최고 성적</th>
              <td>US오픈 준우승(2026), 호주오픈 4강(2025), 윔블던 8강(2025), 롤랑가로스 16강(2025)</td>
              <td><a href="https://www.rolandgarros.com/en-us/players/47345-b.shelton" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지 연도별 표</a></td>
            </tr>
          </tbody>
        </table>
        <p>ATP 프로필에 따르면 쉘튼은 플로리다 대학 소속으로 2021년 NCAA 남자 단체전 우승과 2022년 NCAA 단식 우승을 했고, 2022년 6월 프로로 전향했습니다. 아버지 브라이언은 ATP 랭킹 최고 55위를 기록한 전 선수로, 2023년 6월 플로리다 대학을 떠나 아들의 코치로 투어에 동행하고 있습니다.</p>
        <p>더 자세한 기록은 <Link href="/players/ben-shelton">벤 쉘튼 선수 프로필</Link>에서 볼 수 있습니다.</p>
      </section>

      <section id="career-timeline" className="mt-12">
        <h2>2. 연도별 주요 기록</h2>
        <ul>
          <li>2023년: 스무 살에 호주오픈 8강에 올랐습니다(<a href="https://www.atptour.com/en/players/ben-shelton/s0s1/bio" target="_blank" rel="noopener noreferrer">ATP 프로필</a>).</li>
          <li>2025년: 호주오픈 4강, 윔블던 8강, 롤랑가로스 16강을 기록했습니다(<a href="https://www.rolandgarros.com/en-us/players/47345-b.shelton" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a>).</li>
          <li>2026년: 댈러스, 뮌헨, 슈투트가르트, 몬트리올에서 우승했습니다(<a href="https://www.atptour.com/en/players/ben-shelton/s0s1/bio" target="_blank" rel="noopener noreferrer">ATP 프로필</a>).</li>
          <li>2026년 9월 13일: US오픈 결승에서 알렉산더 즈베레프에게 3-6, 6-7(2), 7-5, 2-6으로 져 준우승했습니다(<a href="https://www.atptour.com/en/news/us-open-2026-results" target="_blank" rel="noopener noreferrer">ATP 기사</a>). 이 대회 뒤 커리어 최고 4위가 됐습니다.</li>
          <li>2026년 11월 21일: 니토 ATP 파이널스 첫 4강에서 카를로스 알카라스에게 6-3, 3-6, 6-7(1)로 졌고, 이 시즌을 47승 21패로 마쳤습니다(<a href="https://www.atptour.com/en/news/alcaraz-shelton-nitto-atp-finals-2026-saturday" target="_blank" rel="noopener noreferrer">ATP 기사</a>).</li>
        </ul>
      </section>

      <section id="play-style" className="mt-12">
        <h2>3. 경기 스타일 — 편집부 관찰</h2>
        <p>아래 내용은 ATP나 그랜드슬램이 발표한 수치가 아니라, TennisFriends 편집부가 경기 중계를 보며 정리한 관찰입니다. 같은 선수라도 상대와 코트, 시즌에 따라 패턴은 달라집니다.</p>
        <h3>왼손 서브의 각도</h3>
        <p>쉘튼은 왼손잡이입니다. 왼손 서버가 애드 코트에서 바깥쪽으로 휘어 나가는 서브를 넣으면 오른손 리시버는 백핸드 쪽 바깥으로 끌려 나가게 됩니다. 쉘튼의 경기에서도 이 서브로 리턴을 밀어낸 뒤 빈 쪽으로 다음 공을 보내는 장면이 자주 보입니다. 서브 최고 속도 같은 수치는 이 글에서 확인한 공식 프로필에 없어서 적지 않습니다.</p>
        <h3>서브 다음 공에서 앞으로</h3>
        <p>리턴이 짧게 뜨면 포핸드로 공격한 뒤 네트 쪽으로 다가가 발리로 끝내려는 흐름도 보입니다. 동호인에게는 “좋은 서브가 들어간 다음 한 걸음 안으로 들어가는 습관”이 참고할 부분입니다.</p>
      </section>

      <section id="club-practice" className="mt-12">
        <h2>4. 동호인이 따라 해 볼 연습</h2>
        <ol>
          <li>왼손 상대 리턴 연습: 클럽에 왼손잡이 회원이 있다면 애드 코트 바깥쪽 서브를 받아 크로스로 깊게 돌려보내는 연습을 부탁해 보세요. 리턴 위치를 반 걸음 바깥으로 옮겼을 때 결과가 어떻게 달라지는지 기록합니다.</li>
          <li>서브 다음 한 걸음: 서브 후 짧은 공이 오면 베이스라인 안으로 한 걸음 들어가 치는 연습을 합니다.</li>
          <li>어프로치 후 발리: 짧은 공을 상대 백핸드 쪽 깊게 보내고 네트로 나가 첫 발리를 빈 곳으로 보냅니다.</li>
        </ol>
        <table>
          <caption>쉘튼식 패턴 연습 기록표(한 번에 10회 시도 기준, 빈칸은 직접 적기)</caption>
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
              <th scope="row">왼손 서버 상대 리턴</th>
              <td>크로스로 서비스라인 뒤에 떨어지면 성공</td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <th scope="row">서브 후 한 걸음 안에서 치기</th>
              <td>베이스라인 안에서 친 공이 들어가면 성공</td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <th scope="row">어프로치 + 첫 발리</th>
              <td>첫 발리가 상대 코트 안에 들어가면 성공</td>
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
            <a href="https://www.atptour.com/en/players/ben-shelton/s0s1/bio" target="_blank" rel="noopener noreferrer">ATP, Ben Shelton 선수 프로필</a> — 2026년 11월 15일 갱신 표시. 커리어 최고 4위(2026년 9월), NCAA 기록, 프로 전향, 아버지 브라이언, 2026 타이틀, 2023 호주오픈 8강.
          </li>
          <li>
            <a href="https://www.rolandgarros.com/en-us/players/47345-b.shelton" target="_blank" rel="noopener noreferrer">롤랑가로스, Ben Shelton 선수 페이지</a> — 2026년 10월 12일 저장본. 출생일·출생지, 키, 왼손, 단식 7·복식 1 타이틀, 그랜드슬램 연도별 성적.
          </li>
          <li>
            <a href="https://www.atptour.com/en/news/us-open-2026-results" target="_blank" rel="noopener noreferrer">ATP, 2026 US오픈 결과 기사</a> — 2026년 9월 13일 결승 결과.
          </li>
          <li>
            <a href="https://www.atptour.com/en/news/alcaraz-shelton-nitto-atp-finals-2026-saturday" target="_blank" rel="noopener noreferrer">ATP, 2026 니토 ATP 파이널스 4강 기사</a> — 2026년 11월 21일 결과, 2026년 타이틀 4개, 47승 21패.
          </li>
        </ul>
        <p>모든 자료는 2026년 12월 25일에 확인했습니다. ATP 선수 페이지의 표시 갱신일은 각 항목에 적었습니다.</p>
      </section>

      <FAQ items={faqs} />
    </Article>
  );
}
