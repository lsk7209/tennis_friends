import Link from "next/link";
import Article from "@/components/blog/Article";
import TOC from "@/components/blog/TOC";
import { FAQ } from "@/components/blog/FAQ";
import CTA from "@/components/blog/CTA";
import { Badge } from "@/components/ui/badge";
import RelatedPosts from "@/components/blog/RelatedPosts";
import AuthorByline from "@/components/AuthorByline";
import EnhancedBlogPostSchema from "@/components/seo/EnhancedBlogPostSchema";

const title = "스테파노스 치치파스 — 2019 ATP 파이널스 우승과 메이저 결승 2회, 동호인이 배울 첫 서브와 리드 운영";
const description = "2019 ATP 파이널스 우승, 2021 롤랑가로스·2023 호주오픈 결승, 몬테카를로 3회 우승 등 치치파스의 기록을 ATP·롤랑가로스 공식 자료로 확인하고, 두 결승 장면에서 동호인이 가져갈 서브·리드 운영 연습을 정리했습니다.";
const tags = ["테니스", "스테파노스 치치파스", "선수 프로필", "그리스", "원핸드 백핸드"];
const publishedAt = "2025-10-20";
const updatedAt = "2026-12-25";

export const metadata = {
  title,
  description,
  keywords: tags,
  alternates: {
    canonical: "https://tennisfrens.com/blog/stefanos-tsitsipas",
  },
  openGraph: {
    title,
    description: "2026년 12월 25일 확인한 공식 기록과, 2019 ATP 파이널스·2021 롤랑가로스 결승에서 가져온 서브·리드 운영 연습.",
    url: "https://tennisfrens.com/blog/stefanos-tsitsipas",
    siteName: "TennisFriends",
    locale: "ko_KR",
    type: "article",
    publishedTime: publishedAt,
    modifiedTime: updatedAt,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: "2026년 12월 25일 확인한 공식 기록과, 2019 ATP 파이널스·2021 롤랑가로스 결승에서 가져온 서브·리드 운영 연습.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const tocItems: Array<{ id: string; text: string; depth: 2 | 3 }> = [
  { id: "profile-facts", text: "1. 공식 자료로 본 기본 정보", depth: 2 },
  { id: "career-timeline", text: "2. 연도별 주요 기록", depth: 2 },
  { id: "play-style", text: "3. 두 결승에서 본 경기 운영 — 편집부 관찰", depth: 2 },
  { id: "club-practice", text: "4. 동호인이 따라 해 볼 연습", depth: 2 },
  { id: "references", text: "참고한 자료", depth: 2 },
];

const faqs = [
  { q: "치치파스의 커리어 최고 랭킹은 몇 위인가요?", a: "ATP 프로필(2026년 8월 28일 갱신)에 따르면 2021년 8월에 오른 3위입니다." },
  { q: "치치파스는 그랜드슬램에서 우승한 적이 있나요?", a: "2026년 12월 25일 확인 기준으로 그랜드슬램 단식 우승은 없습니다. 2021년 롤랑가로스와 2023년 호주오픈에서 결승에 올라 두 번 모두 조코비치에게 졌습니다." },
  { q: "치치파스가 가장 크게 이긴 대회는 무엇인가요?", a: "2019년 니토 ATP 파이널스입니다. ATP 기사에 따르면 결승에서 도미니크 팀을 6-7(6), 6-2, 7-6(4)로 이겼고, 21세 3개월로 2001년 휴잇 이후 최연소 우승자였습니다." },
  { q: "2026년에는 우승이 있었나요?", a: "네. 2026년 7월 19일 그슈타트 결승에서 라파엘 콜리뇽을 6-4, 6-7(3), 6-3으로 이겨 13번째 투어 타이틀을 땄습니다(ATP 기사)." },
];

export default function StefanosTsitsipasBlogPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-950 dark:via-gray-950 dark:to-blue-950">
      <div className="relative bg-gradient-to-br from-blue-800 via-indigo-800 to-slate-900">
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 md:pt-24 md:pb-20">
          <div className="flex flex-wrap gap-2 mb-6">
            {tags.map((tag) => (
              <Badge key={tag} className="bg-white/20 text-white border-white/30">
                {tag}
              </Badge>
            ))}
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight tracking-tight">
            {title}
          </h1>
          <p className="text-xl md:text-2xl text-white mb-8 leading-relaxed">
            {description}
          </p>
        </div>
      </div>

      <Article showHeader={false} slug="stefanos-tsitsipas" title={title} excerpt={description}>
        <EnhancedBlogPostSchema
          title={title}
          description={description}
          slug="stefanos-tsitsipas"
          date={publishedAt}
          dateModified={updatedAt}
          category="선수 프로필"
          keywords={tags}
        />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
          <AuthorByline publishedAt={publishedAt} updatedAt={updatedAt} />
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <TOC items={tocItems} />
<div className="article-summary">
<p><strong>핵심 요약</strong></p>
<ul>
<li>치치파스는 2019년 11월 17일 니토 ATP 파이널스 결승에서 도미니크 팀을 꺾고 우승했습니다. ATP는 21세 3개월로 2001년 레이튼 휴잇 이후 최연소 우승자라고 적었습니다.</li>
<li>그랜드슬램 단식 결승은 2021년 롤랑가로스와 2023년 호주오픈 두 번이고, 두 번 모두 노박 조코비치에게 졌습니다. 몬테카를로 마스터스 1000에서는 2021·2022·2024년에 우승했습니다.</li>
<li>ATP 프로필(2026년 8월 28일 갱신) 기준 커리어 최고 랭킹은 3위(2021년 8월), 투어 단식 타이틀은 13개입니다. 13번째는 2026년 7월 19일 그슈타트 우승입니다.</li>
</ul>
<p>이 글은 2025년 10월 20일 처음 올렸고, 2026년 12월 25일 ATP·롤랑가로스 공식 자료를 다시 열어 전면 고쳐 썼습니다. 숫자는 그날 확인한 값이며 이후 대회 결과에 따라 달라질 수 있습니다. 3장의 경기 스타일 설명은 공식 통계가 아니라 TennisFriends 편집부의 해석입니다.</p>
</div>

<h2 id="profile-facts">1. 공식 자료로 본 기본 정보</h2>
<table><caption>스테파노스 치치파스 기본 정보(2026년 12월 25일 확인)</caption>
<thead><tr><th scope="col">항목</th><th scope="col">내용</th><th scope="col">출처</th></tr></thead>
<tbody>
<tr><th scope="row">출생</th><td>1998년 8월 12일, 그리스 아테네</td><td><a href="https://www.rolandgarros.com/en-us/players/35398-s.tsitsipas" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a></td></tr>
<tr><th scope="row">키·주로 쓰는 손</th><td>1.93m, 오른손. 선수 소개에 원핸드 백핸드로 적혀 있음</td><td><a href="https://www.rolandgarros.com/en-us/players/35398-s.tsitsipas" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a></td></tr>
<tr><th scope="row">커리어 최고 단식 랭킹</th><td>3위(2021년 8월)</td><td><a href="https://www.atptour.com/en/players/stefanos-tsitsipas/te51/bio" target="_blank" rel="noopener noreferrer">ATP 선수 프로필(2026년 8월 28일 갱신)</a></td></tr>
<tr><th scope="row">ATP 투어 단식 타이틀</th><td>13개</td><td><a href="https://www.atptour.com/en/players/stefanos-tsitsipas/te51/bio" target="_blank" rel="noopener noreferrer">ATP 선수 프로필</a>, <a href="https://www.rolandgarros.com/en-us/players/35398-s.tsitsipas" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a></td></tr>
<tr><th scope="row">확인일에 표시된 단식 랭킹</th><td>36위(롤랑가로스 선수 페이지 표시값)</td><td><a href="https://www.rolandgarros.com/en-us/players/35398-s.tsitsipas" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a></td></tr>
<tr><th scope="row">코치(페이지 표기)</th><td>토마 페랭(Thomas Perrin)</td><td><a href="https://www.rolandgarros.com/en-us/players/35398-s.tsitsipas" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a></td></tr>
</tbody></table>
<p>ATP 프로필에는 어머니 율리아 살니코바가 전 프로 선수이자 첫 코치였고, 아버지 아포스톨로스도 코치를 맡았다고 적혀 있습니다. 동생 페트로스, 파블로스, 엘리사벳도 테니스를 친다고 나옵니다. 좋아하는 샷은 포핸드로 적혀 있습니다. 랭킹은 매주 바뀌므로 최신 순위는 ATP 사이트에서 다시 확인하세요. 대회별 기록은 <Link href="/players/stefanos-tsitsipas">스테파노스 치치파스 선수 프로필</Link>에 더 자세히 있습니다.</p>

<h2 id="career-timeline">2. 연도별 주요 기록</h2>
<ul>
<li>2018년: 20세에 넥스트 젠 ATP 파이널스에서 우승했습니다(<a href="https://www.atptour.com/en/players/stefanos-tsitsipas/te51/bio" target="_blank" rel="noopener noreferrer">ATP 프로필</a>).</li>
<li>2019년 11월 17일: 니토 ATP 파이널스 결승에서 도미니크 팀을 6-7(6), 6-2, 7-6(4)로 이겼습니다. 경기 시간은 2시간 35분이었습니다(<a href="https://www.atptour.com/en/news/thiem-tsitsipas-nitto-atp-finals-2019-sunday-final" target="_blank" rel="noopener noreferrer">ATP 결승 기사</a>).</li>
<li>2021년: 롤랑가로스 결승에서 조코비치에게 6-7(6), 2-6, 6-3, 6-2, 6-4로 졌습니다. 첫 두 세트를 따고 역전당한 경기입니다(<a href="https://www.atptour.com/en/news/rivalries-djokovic-tsitsipas" target="_blank" rel="noopener noreferrer">ATP 맞대결 기사</a>). 같은 해 8월 커리어 최고 3위에 올랐습니다(<a href="https://www.atptour.com/en/players/stefanos-tsitsipas/te51/bio" target="_blank" rel="noopener noreferrer">ATP 프로필</a>).</li>
<li>2021·2022·2024년: 몬테카를로 마스터스 1000에서 세 번 우승했습니다(<a href="https://www.atptour.com/en/players/stefanos-tsitsipas/te51/bio" target="_blank" rel="noopener noreferrer">ATP 프로필</a>).</li>
<li>2023년: 호주오픈 결승에 올라 조코비치에게 졌습니다(<a href="https://www.atptour.com/en/players/stefanos-tsitsipas/te51/bio" target="_blank" rel="noopener noreferrer">ATP 프로필</a>).</li>
<li>2025년: 두바이에서 우승했습니다. ATP 프로필은 12번째 결승 만에 얻은 첫 ATP 500 타이틀이라고 적었습니다.</li>
<li>2026년 7월 19일: 그슈타트(클레이, ATP 250) 결승에서 라파엘 콜리뇽을 6-4, 6-7(3), 6-3으로 꺾고 13번째 투어 타이틀을 땄습니다. 직전 타이틀은 2025년 3월 두바이였고, 랭킹은 85위에서 55위로 올랐습니다(<a href="https://www.atptour.com/en/news/tsitsipas-collignon-gstaad-2026-final" target="_blank" rel="noopener noreferrer">ATP 결승 기사</a>).</li>
</ul>
<table><caption>치치파스 그랜드슬램 단식 최고 성적(롤랑가로스 선수 페이지 연도별 표, 2026년 12월 25일 확인)</caption>
<thead><tr><th scope="col">대회</th><th scope="col">최고 성적</th><th scope="col">2026년 성적</th></tr></thead>
<tbody>
<tr><th scope="row">호주오픈</th><td>준우승(2023), 4강(2019, 2021, 2022)</td><td>2회전</td></tr>
<tr><th scope="row">롤랑가로스</th><td>준우승(2021), 4강(2020)</td><td>2회전</td></tr>
<tr><th scope="row">윔블던</th><td>16강(2018, 2023)</td><td>2회전</td></tr>
<tr><th scope="row">US오픈</th><td>16강(2026)</td><td>16강</td></tr>
</tbody></table>

<h2 id="play-style">3. 두 결승에서 본 경기 운영 — 편집부 관찰</h2>
<p>아래는 ATP 기사에 나온 경기 기록을 바탕으로 TennisFriends 편집부가 해석한 내용입니다. 기사에 적힌 숫자는 출처를 달았고, 그 숫자를 어떻게 읽을지는 편집부 의견입니다.</p>
<h3>2019 ATP 파이널스 결승: 첫 서브로 다음 공을 쉽게 만들기</h3>
<p><a href="https://www.atptour.com/en/news/thiem-tsitsipas-nitto-atp-finals-2019-sunday-final" target="_blank" rel="noopener noreferrer">ATP 기사</a>에 따르면 치치파스는 이 경기에서 에이스 9개를 쳤고 첫 서브 포인트 60개 중 50개를 땄습니다. 1세트 일곱 번째 게임에서는 브레이크 포인트 두 개를 네트 플레이로 막았습니다. 편집부가 이 기록에서 읽는 점은, 첫 서브가 들어간 포인트에서 다음 공을 길게 끌지 않고 앞으로 나와 끝냈다는 흐름입니다. 동호인에게는 서브 속도보다 첫 서브가 들어간 뒤 첫 공을 어디로 보낼지 미리 정해 두는 습관이 더 쓸모 있습니다.</p>
<h3>2021 롤랑가로스 결승: 앞서 있을 때 리턴 게임</h3>
<p><a href="https://www.atptour.com/en/news/rivalries-djokovic-tsitsipas" target="_blank" rel="noopener noreferrer">ATP 맞대결 기사</a>는 치치파스가 첫 두 세트를 공격적으로 따냈지만, 조코비치가 남은 세 세트에서 브레이크 포인트를 한 번도 허용하지 않았다고 적었습니다. 편집부 해석으로는, 두 세트를 앞선 뒤 리턴 게임에서 기회를 만들지 못하자 흐름이 넘어간 경기입니다. 동호인 경기에서도 리드를 잡은 뒤 리턴 게임을 쉬어 가는 게임처럼 넘기면 상대가 서비스 게임을 편하게 지키며 따라옵니다.</p>
<h3>2026 그슈타트 결승: 기회를 다 살리지 못해도 버티기</h3>
<p><a href="https://www.atptour.com/en/news/tsitsipas-collignon-gstaad-2026-final" target="_blank" rel="noopener noreferrer">ATP 기사</a>에 따르면 그는 브레이크 포인트 13개 중 5개를 살렸고, 2세트 타이브레이크를 내준 뒤 마지막 세트에서 두 번 브레이크해 이겼습니다. 기회를 여러 번 놓쳐도 다음 리턴 게임에서 다시 압박하면 된다는 점이 동호인에게 남는 메시지입니다(편집부 의견).</p>

<h2 id="club-practice">4. 동호인이 따라 해 볼 연습</h2>
<ol>
<li>첫 서브 다음 공 정하기: 서브 전에 첫 서브가 들어가면 첫 공을 어느 쪽 깊은 곳으로 보낼지 한 가지만 정하고, 10포인트 동안 그대로 지킵니다.</li>
<li>서브 뒤 한 걸음 앞으로: 상대 리턴이 서비스라인 근처로 짧게 오면 한 걸음 들어가 치고 네트 쪽으로 이동합니다. 무리하게 위너를 노리지 않습니다.</li>
<li>리드 상황 리턴 게임: 연습 경기에서 게임 스코어가 앞설 때 리턴 게임마다 첫 리턴을 깊게 넣는 것을 목표로 정하고, 몇 번 지켰는지 적습니다.</li>
</ol>
<table><caption>치치파스식 운영 세트별 기록표(빈칸은 직접 적기, 3세트 경기는 3세트까지만 사용)</caption><thead><tr><th scope="col">세트</th><th scope="col">첫 서브가 들어간 포인트 중 딴 수</th><th scope="col">서브 뒤 네트로 나간 횟수</th><th scope="col">앞설 때 리턴 게임에서 첫 리턴을 깊게 넣은 횟수</th></tr></thead><tbody><tr><th scope="row">1세트</th><td></td><td></td><td></td></tr><tr><th scope="row">2세트</th><td></td><td></td><td></td></tr><tr><th scope="row">3세트</th><td></td><td></td><td></td></tr><tr><th scope="row">4세트</th><td></td><td></td><td></td></tr><tr><th scope="row">5세트</th><td></td><td></td><td></td></tr></tbody></table>
<p>읽는 법(편집부 기준): 첫 서브가 들어간 포인트 10개 중 6개 이상을 딴 날이 2주 연속 나오면 서브 뒤 네트로 나가는 연습을 늘리고, 그보다 낮으면 첫 공 방향을 하나로 줄여 다시 시작하세요. 더 자세한 영상 복기 양식은 <Link href="/utility/match-video-review-template">경기 영상 복기 템플릿</Link>에 있습니다.</p>

<h2 id="references">참고한 자료</h2>
<ul>
<li><a href="https://www.atptour.com/en/players/stefanos-tsitsipas/te51/bio" target="_blank" rel="noopener noreferrer">ATP, Stefanos Tsitsipas 선수 프로필</a> — 2026년 8월 28일 갱신 표시. 커리어 최고 3위, 13개 타이틀, 넥스트 젠·ATP 파이널스 우승, 몬테카를로 3회, 메이저 결승 2회, 2025 두바이, 가족과 코치.</li>
<li><a href="https://www.rolandgarros.com/en-us/players/35398-s.tsitsipas" target="_blank" rel="noopener noreferrer">롤랑가로스, Stefanos Tsitsipas 선수 페이지</a> — 출생, 키, 오른손, 원핸드 백핸드 소개, 표시 랭킹, 코치, 그랜드슬램 연도별 성적.</li>
<li><a href="https://www.atptour.com/en/news/thiem-tsitsipas-nitto-atp-finals-2019-sunday-final" target="_blank" rel="noopener noreferrer">ATP, 2019 니토 ATP 파이널스 결승 기사</a> — 점수, 경기 시간, 최연소 기록, 에이스·첫 서브 포인트, 네트 플레이.</li>
<li><a href="https://www.atptour.com/en/news/rivalries-djokovic-tsitsipas" target="_blank" rel="noopener noreferrer">ATP, 조코비치-치치파스 맞대결 기사(2023년 1월 28일)</a> — 2021 롤랑가로스 결승 점수와 흐름.</li>
<li><a href="https://www.atptour.com/en/news/tsitsipas-collignon-gstaad-2026-final" target="_blank" rel="noopener noreferrer">ATP, 2026 그슈타트 결승 기사</a> — 2026년 7월 19일 우승, 브레이크 포인트, 랭킹 변화.</li>
</ul>
<p>모든 자료는 2026년 12월 25일에 확인했습니다.</p>
<aside><p>예전 글에 있던 별명 표현, 포핸드가 투어 최정상급이라는 평가, 포인트 사이 호흡 루틴, 인터뷰 발언 요약, 유튜브 브이로그 관련 문답은 공식 자료로 확인하지 못해 뺐습니다.</p></aside>
          </div>
          <div className="mt-12">
            <FAQ items={faqs} />
          </div>
          <RelatedPosts currentSlug="stefanos-tsitsipas" category="Player" tags={tags} />
          <CTA />
        </div>
      </Article>
    </div>
  );
}
