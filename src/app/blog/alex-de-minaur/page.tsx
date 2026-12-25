import Link from "next/link";
import Article from "@/components/blog/Article";
import TOC from "@/components/blog/TOC";
import { FAQ } from "@/components/blog/FAQ";

export const metadata = {
  title: "알렉스 드 미노 — 받아 내고 가운데로 돌아오는 수비, 공식 기록과 동호인 연습 포인트",
  description:
    "알렉스 드 미노의 2023 토론토 마스터스 1000 결승, 그랜드슬램 네 대회 연속 8강, 커리어 최고 5위(2026년 7월), ATP 단식 타이틀 11개를 ATP·롤랑가로스 공식 자료로 정리하고, 수비에서 공격으로 넘어가는 흐름을 동호인 연습으로 옮겼습니다.",
  keywords: [
    "알렉스 드 미노",
    "Alex de Minaur",
    "드 미노 경기 스타일",
    "테니스 수비",
    "테니스 선수 분석",
  ],
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || "https://tennisfrens.com"}/blog/alex-de-minaur`,
  },
  openGraph: {
    title: "알렉스 드 미노 — 공식 기록과 동호인 연습 포인트",
    description: "2026년 12월 25일 확인한 공식 기록과, 받아 내고 가운데로 돌아오는 수비를 따라 해 볼 연습 3가지.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://tennisfrens.com"}/blog/alex-de-minaur`,
    siteName: "TennisFriends",
    locale: "ko_KR",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "알렉스 드 미노 — 공식 기록과 동호인 연습 포인트",
    description: "2026년 12월 25일 확인한 공식 기록과, 받아 내고 가운데로 돌아오는 수비를 따라 해 볼 연습 3가지.",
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
    q: "알렉스 드 미노의 커리어 최고 랭킹은 몇 위인가요?",
    a: "ATP 선수 프로필(2026년 8월 26일 갱신)에 따르면 2026년 7월에 기록한 5위입니다.",
  },
  {
    q: "드 미노의 별명은 무엇인가요?",
    a: "ATP 프로필에 별명이 Demon으로 적혀 있습니다. 별명이 어떻게 생겼는지는 이 프로필에 나와 있지 않습니다.",
  },
  {
    q: "드 미노는 스페인에서도 자랐나요?",
    a: "ATP 프로필에 따르면 다섯 살 때 스페인 알리칸테로 이주해 스페인과 호주를 오가며 자랐습니다.",
  },
  {
    q: "드 미노의 그랜드슬램 최고 성적은 무엇인가요?",
    a: "2026년 12월 25일 확인 기준으로 네 개 그랜드슬램 모두 8강이 최고 성적입니다.",
  },
];

export default function AlexDeMinaurBlogPage() {
  const title = "알렉스 드 미노 — 받아 내고 가운데로 돌아오는 수비, 공식 기록과 동호인 연습 포인트";
  const excerpt =
    "2023 토론토 결승과 그랜드슬램 네 대회 연속 8강 등 알렉스 드 미노의 기록을 공식 자료로 확인하고, 받아 낸 뒤 가운데로 돌아오는 수비를 동호인 연습표로 정리했습니다.";

  return (
    <Article title={title} excerpt={excerpt} date="2026-01-24" slug="alex-de-minaur" author="TennisFriends">
      <div className="article-summary">
        <p>
          <strong>핵심 요약</strong>
        </p>
        <ul>
          <li>알렉스 드 미노는 2023년 토론토에서 첫 마스터스 1000 결승에 올랐고, 2024년 롤랑가로스부터 2025년 호주오픈까지 그랜드슬램 네 대회 연속 8강에 올랐습니다.</li>
          <li>ATP 프로필(2026년 8월 26일 갱신) 기준 커리어 최고 랭킹은 5위(2026년 7월), 투어 단식 타이틀은 11개입니다.</li>
          <li>동호인이 배울 점은 공을 받아 낸 뒤 곧바로 가운데로 돌아오고, 짧은 공에서만 공격으로 바꾸는 습관입니다.</li>
        </ul>
        <p>
          기록은 2026년 12월 25일에 확인한 ATP·그랜드슬램 공식 자료 기준입니다. 그 뒤 대회 결과에 따라 타이틀 수와 랭킹은 달라질 수 있습니다. 경기 스타일 설명은 공식 기록이 아니라 TennisFriends 편집부가 중계 장면을 보고 정리한 관찰입니다.
        </p>
      </div>

      <TOC items={tocItems} />

      <section id="profile-facts" className="mt-12">
        <h2>1. 공식 자료로 본 기본 정보</h2>
        <table>
          <caption>알렉스 드 미노 기본 정보(2026년 12월 25일 확인)</caption>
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
              <td>호주 시드니</td>
              <td><a href="https://www.rolandgarros.com/en-us/players/36276-a.de-minaur" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a></td>
            </tr>
            <tr>
              <th scope="row">키·주로 쓰는 손</th>
              <td>1.82m, 오른손</td>
              <td><a href="https://www.rolandgarros.com/en-us/players/36276-a.de-minaur" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a></td>
            </tr>
            <tr>
              <th scope="row">커리어 최고 단식 랭킹</th>
              <td>5위(2026년 7월)</td>
              <td><a href="https://www.atptour.com/en/players/alex-de-minaur/dh58/bio" target="_blank" rel="noopener noreferrer">ATP 선수 프로필(2026년 8월 26일 갱신)</a></td>
            </tr>
            <tr>
              <th scope="row">ATP 투어 타이틀</th>
              <td>단식 11개(2023·2024 아카풀코 ATP 500 포함), 복식 1개</td>
              <td><a href="https://www.atptour.com/en/players/alex-de-minaur/dh58/bio" target="_blank" rel="noopener noreferrer">ATP 선수 프로필</a>, <a href="https://www.rolandgarros.com/en-us/players/36276-a.de-minaur" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a></td>
            </tr>
            <tr>
              <th scope="row">그랜드슬램 단식 최고 성적</th>
              <td>네 대회 모두 8강(호주오픈 2025·2026, 롤랑가로스 2024, 윔블던 2024, US오픈 2020·2024·2025)</td>
              <td><a href="https://www.rolandgarros.com/en-us/players/36276-a.de-minaur" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지 연도별 표</a></td>
            </tr>
          </tbody>
        </table>
        <p>ATP 프로필에 따르면 드 미노는 다섯 살 때 스페인 알리칸테로 이주해 스페인과 호주를 오가며 자랐고, 전 세계 1위 레이턴 휴잇의 멘토링을 받았습니다. 어릴 적 우상은 휴잇과 로저 페더러였다고 적혀 있습니다. 같은 프로필에 별명이 Demon으로 적혀 있습니다.</p>
        <p>롤랑가로스 선수 페이지는 기록 칸에 최고 5위, 소개 글에 최고 6위로 서로 다르게 적고 있어, 이 글은 갱신일이 표시된 ATP 프로필의 5위(2026년 7월)를 따랐습니다. 더 자세한 기록은 <Link href="/players/alex-de-minaur">알렉스 드 미노 선수 프로필</Link>에서 볼 수 있습니다.</p>
      </section>

      <section id="career-timeline" className="mt-12">
        <h2>2. 연도별 주요 기록</h2>
        <ul>
          <li>2022년: 데이비스컵에서 6승 1패를 기록하며 호주를 2003년 이후 첫 결승으로 이끌었습니다(<a href="https://www.atptour.com/en/players/alex-de-minaur/dh58/bio" target="_blank" rel="noopener noreferrer">ATP 프로필</a>).</li>
          <li>2023년 8월 13일: 토론토에서 첫 마스터스 1000 결승에 올라 야닉 시너에게 졌습니다(<a href="https://www.atptour.com/en/news/de-minaur-sinner-toronto-2023-sunday-final" target="_blank" rel="noopener noreferrer">ATP 기사</a>). 이 대회가 첫 마스터스 1000 8강·4강·결승이었습니다(<a href="https://www.atptour.com/en/players/alex-de-minaur/dh58/bio" target="_blank" rel="noopener noreferrer">ATP 프로필</a>).</li>
          <li>2024년 롤랑가로스부터 2025년 호주오픈까지: 그랜드슬램 네 대회 연속 8강에 올랐습니다(<a href="https://www.atptour.com/en/players/alex-de-minaur/dh58/bio" target="_blank" rel="noopener noreferrer">ATP 프로필</a>).</li>
          <li>2024년과 2025년: 연말 랭킹을 각각 9위와 7위로 마쳤습니다(<a href="https://www.atptour.com/en/players/alex-de-minaur/dh58/bio" target="_blank" rel="noopener noreferrer">ATP 프로필</a>).</li>
          <li>2026년 11월 1일: 빈 결승에서 카를로스 알카라스에게 1-6, 4-6으로 졌습니다. 결승 전까지 2026년 실내 경기 10전 전승이었습니다(<a href="https://www.atptour.com/en/news/alcaraz-de-minaur-vienna-2026-final" target="_blank" rel="noopener noreferrer">ATP 기사</a>).</li>
        </ul>
      </section>

      <section id="play-style" className="mt-12">
        <h2>3. 경기 스타일 — 편집부 관찰</h2>
        <p>아래 내용은 ATP나 그랜드슬램이 발표한 수치가 아니라, TennisFriends 편집부가 경기 중계를 보며 정리한 관찰입니다. 같은 선수라도 상대와 코트, 시즌에 따라 패턴은 달라집니다.</p>
        <h3>빠른 회복과 낮은 자세</h3>
        <p>드 미노 경기에서 자주 보이는 장면은 코너로 밀린 공을 받아 낸 뒤 곧바로 코트 가운데로 돌아오는 움직임입니다. 자세를 낮게 유지한 채 짧은 스텝을 여러 번 밟아 다음 공을 기다립니다. 다만 “투어에서 가장 빠른 선수” 같은 비교는 공식 수치로 확인하지 않아 쓰지 않습니다.</p>
        <h3>수비에서 공격으로 바꾸는 한 공</h3>
        <p>수비 랠리에서 낮고 빠른 공으로 상대 발밑을 노리고, 상대 공이 짧아지면 그때 방향을 바꿔 공격으로 넘어가는 흐름이 보입니다. 동호인에게는 “받아 내기만 하는 수비”가 아니라 “받아 낸 다음 가운데로 돌아오는 수비”가 참고할 부분입니다.</p>
      </section>

      <section id="club-practice" className="mt-12">
        <h2>4. 동호인이 따라 해 볼 연습</h2>
        <ol>
          <li>치고 가운데로: 파트너가 좌우 코너로 번갈아 공을 보내면, 칠 때마다 베이스라인 가운데 표시까지 돌아온 뒤 다음 공을 칩니다.</li>
          <li>낮은 공으로 버티기: 수비 상황에서 네트를 낮게 넘겨 상대 서비스라인 근처 발밑으로 떨어뜨리는 연습을 합니다.</li>
          <li>전환 신호 정하기: 상대 공이 서비스라인 안쪽에 떨어지면 그때만 방향을 바꿔 공격한다는 신호를 정해 랠리합니다.</li>
        </ol>
        <table>
          <caption>드 미노식 패턴 연습 기록표(한 번에 10회 시도 기준, 빈칸은 직접 적기)</caption>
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
              <th scope="row">좌우 코너 + 가운데 복귀</th>
              <td>공을 넘기고 가운데 표시까지 돌아오면 성공</td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <th scope="row">수비 상황 낮은 공</th>
              <td>상대 발밑 근처에 떨어지면 성공</td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <th scope="row">짧은 공에서 방향 전환</th>
              <td>방향을 바꾼 공이 들어가면 성공</td>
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
            <a href="https://www.atptour.com/en/players/alex-de-minaur/dh58/bio" target="_blank" rel="noopener noreferrer">ATP, Alex de Minaur 선수 프로필</a> — 2026년 8월 26일 갱신 표시. 커리어 최고 5위(2026년 7월), 11개 타이틀, 스페인·호주 성장, 휴잇 멘토링, 별명, 토론토 2023, 네 대회 연속 8강, 데이비스컵 2022, 연말 랭킹.
          </li>
          <li>
            <a href="https://www.rolandgarros.com/en-us/players/36276-a.de-minaur" target="_blank" rel="noopener noreferrer">롤랑가로스, Alex De Minaur 선수 페이지</a> — 출생지, 키, 오른손, 단식 11·복식 1 타이틀, 그랜드슬램 연도별 성적.
          </li>
          <li>
            <a href="https://www.atptour.com/en/news/de-minaur-sinner-toronto-2023-sunday-final" target="_blank" rel="noopener noreferrer">ATP, 2023 토론토 결승 기사</a> — 2023년 8월 13일 결승 결과, 드 미노의 첫 마스터스 1000 결승.
          </li>
          <li>
            <a href="https://www.atptour.com/en/news/alcaraz-de-minaur-vienna-2026-final" target="_blank" rel="noopener noreferrer">ATP, 2026 빈 결승 기사</a> — 2026년 11월 1일 결승 결과, 2026년 실내 10전 전승.
          </li>
        </ul>
        <p>모든 자료는 2026년 12월 25일에 확인했습니다. ATP 선수 페이지의 표시 갱신일은 각 항목에 적었습니다.</p>
      </section>

      <FAQ items={faqs} />
    </Article>
  );
}
