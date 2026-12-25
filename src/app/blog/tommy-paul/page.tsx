import Link from "next/link";
import Article from "@/components/blog/Article";
import TOC from "@/components/blog/TOC";
import { FAQ } from "@/components/blog/FAQ";
import CTA from "@/components/blog/CTA";
import { Badge } from "@/components/ui/badge";
import RelatedPosts from "@/components/blog/RelatedPosts";
import AuthorByline from "@/components/AuthorByline";
import EnhancedBlogPostSchema from "@/components/seo/EnhancedBlogPostSchema";

const title = "토미 폴 — 2023 호주오픈 4강과 투어 타이틀 5개, 동호인이 배울 위기 관리";
const description = "2023 호주오픈 4강, 커리어 최고 8위, 2024 퀸스·2026 휴스턴 우승 등 토미 폴의 기록을 ATP·롤랑가로스 공식 자료로 확인하고, 두 결승의 위기 장면에서 동호인이 연습할 점을 정리했습니다.";
const tags = ["테니스", "토미 폴", "선수 프로필", "미국", "ATP"];
const publishedAt = "2025-10-18";
const updatedAt = "2026-12-25";

export const metadata = {
  title,
  description,
  keywords: tags,
  alternates: {
    canonical: "https://tennisfrens.com/blog/tommy-paul",
  },
  openGraph: {
    title,
    description: "2026년 12월 25일 확인한 공식 기록과, 2024 퀸스·2026 휴스턴 결승의 위기 장면에서 가져온 연습.",
    url: "https://tennisfrens.com/blog/tommy-paul",
    siteName: "TennisFriends",
    locale: "ko_KR",
    type: "article",
    publishedTime: publishedAt,
    modifiedTime: updatedAt,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: "2026년 12월 25일 확인한 공식 기록과, 2024 퀸스·2026 휴스턴 결승의 위기 장면에서 가져온 연습.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const tocItems: Array<{ id: string; text: string; depth: 2 | 3 }> = [
  { id: "profile-facts", text: "1. 공식 자료로 본 기본 정보", depth: 2 },
  { id: "career-timeline", text: "2. 연도별 주요 기록", depth: 2 },
  { id: "play-style", text: "3. 두 결승의 위기 장면 — 편집부 관찰", depth: 2 },
  { id: "club-practice", text: "4. 동호인이 따라 해 볼 연습", depth: 2 },
  { id: "references", text: "참고한 자료", depth: 2 },
];

const faqs = [
  { q: "토미 폴의 그랜드슬램 최고 성적은 무엇인가요?", a: "2023년 호주오픈 4강입니다. ATP 프로필은 2009년 로딕 이후 이 대회 4강에 오른 첫 미국 남자 선수라고 적었습니다." },
  { q: "토미 폴의 커리어 최고 랭킹은 몇 위인가요?", a: "ATP 프로필(2026년 8월 27일 갱신)에 따르면 2025년 6월에 오른 8위입니다." },
  { q: "투어 타이틀은 몇 개인가요?", a: "2026년 12월 25일 확인 기준 5개입니다. 2021 스톡홀름, 2024 댈러스·퀸스·스톡홀름, 2026 휴스턴입니다." },
  { q: "주니어 시절 성적은 어땠나요?", a: "ATP 프로필에 따르면 2015년 롤랑가로스 주니어 단식에서 프리츠를 꺾고 우승했고, 주니어 최고 랭킹은 3위였습니다." },
];

export default function TommyPaulBlogPage() {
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

      <Article showHeader={false} slug="tommy-paul" title={title} excerpt={description}>
        <EnhancedBlogPostSchema
          title={title}
          description={description}
          slug="tommy-paul"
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
<li>토미 폴은 2023년 호주오픈 4강에 올랐습니다. ATP 프로필은 2009년 앤디 로딕 이후 이 대회 4강에 오른 첫 미국 남자 선수라고 적었습니다.</li>
<li>ATP 프로필(2026년 8월 27일 갱신) 기준 커리어 최고 랭킹은 8위(2025년 6월)이고, 투어 단식 타이틀은 5개입니다. 다섯 번째는 2026년 휴스턴 우승으로, 첫 클레이 타이틀이었습니다.</li>
<li>주니어 시절 2015년 롤랑가로스 남자 주니어 단식에서 테일러 프리츠를 꺾고 우승했습니다.</li>
</ul>
<p>처음 올린 날은 2025년 10월 18일이고, 2026년 12월 25일 ATP·롤랑가로스 자료를 직접 다시 확인해 내용을 새로 썼습니다. 그 뒤 결과에 따라 랭킹과 타이틀 수는 바뀔 수 있습니다. 3장의 해석은 공식 통계가 아니라 편집부 의견입니다.</p>
</div>

<h2 id="profile-facts">1. 공식 자료로 본 기본 정보</h2>
<table><caption>토미 폴 기본 정보(2026년 12월 25일 확인)</caption>
<thead><tr><th scope="col">항목</th><th scope="col">내용</th><th scope="col">출처</th></tr></thead>
<tbody>
<tr><th scope="row">출생지·자란 곳</th><td>미국 뉴저지주 부어히스 출생, 노스캐롤라이나주 그린빌에서 성장</td><td><a href="https://www.rolandgarros.com/en-us/players/33541-t.paul" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a>, <a href="https://www.atptour.com/en/players/tommy-paul/pl56/bio" target="_blank" rel="noopener noreferrer">ATP 선수 프로필</a></td></tr>
<tr><th scope="row">키·주로 쓰는 손</th><td>1.85m, 오른손</td><td><a href="https://www.rolandgarros.com/en-us/players/33541-t.paul" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a></td></tr>
<tr><th scope="row">커리어 최고 단식 랭킹</th><td>8위(2025년 6월)</td><td><a href="https://www.atptour.com/en/players/tommy-paul/pl56/bio" target="_blank" rel="noopener noreferrer">ATP 선수 프로필(2026년 8월 27일 갱신)</a></td></tr>
<tr><th scope="row">ATP 투어 단식 타이틀</th><td>5개: 2021 스톡홀름, 2024 댈러스, 2024 퀸스, 2024 스톡홀름, 2026 휴스턴</td><td><a href="https://www.atptour.com/en/players/tommy-paul/pl56/bio" target="_blank" rel="noopener noreferrer">ATP 선수 프로필</a>, <a href="https://www.rolandgarros.com/en-us/players/33541-t.paul" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a></td></tr>
<tr><th scope="row">확인일에 표시된 단식 랭킹</th><td>13위(롤랑가로스 선수 페이지 표시값)</td><td><a href="https://www.rolandgarros.com/en-us/players/33541-t.paul" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a></td></tr>
<tr><th scope="row">코치(페이지 표기)</th><td>브래드 스타인, 위고 아르만도</td><td><a href="https://www.rolandgarros.com/en-us/players/33541-t.paul" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a></td></tr>
</tbody></table>
<p>ATP 프로필에는 주니어 세계 3위까지 올랐고, 어린 시절 클레이 코트에서 많이 쳤으며, 좋아하는 샷은 스매시, 좋아하는 대회는 US오픈이라고 적혀 있습니다. 랭킹은 매주 바뀌므로 최신 순위는 ATP 사이트에서 다시 확인하세요. 결승 기록은 <Link href="/players/tommy-paul">토미 폴 선수 프로필</Link>에 더 자세히 정리돼 있습니다.</p>

<h2 id="career-timeline">2. 연도별 주요 기록</h2>
<ul>
<li>2015년: 롤랑가로스 남자 주니어 단식에서 프리츠를 꺾고 우승했고, 같은 해 US오픈 주니어 결승에서는 프리츠에게 졌습니다(<a href="https://www.atptour.com/en/players/tommy-paul/pl56/bio" target="_blank" rel="noopener noreferrer">ATP 프로필</a>).</li>
<li>2021년: 스톡홀름에서 첫 투어 타이틀을 땄습니다(<a href="https://www.atptour.com/en/players/tommy-paul/pl56/bio" target="_blank" rel="noopener noreferrer">ATP 프로필</a>).</li>
<li>2023년: 호주오픈 4강에 올랐습니다(<a href="https://www.atptour.com/en/players/tommy-paul/pl56/bio" target="_blank" rel="noopener noreferrer">ATP 프로필</a>, <a href="https://www.rolandgarros.com/en-us/players/33541-t.paul" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지 연도별 표</a>).</li>
<li>2024년 6월 23일: 퀸스 클럽 결승에서 로렌초 무세티를 6-1, 7-6(8)로 이겼습니다. ATP는 세 번째 투어 타이틀이자 첫 잔디·첫 ATP 500 타이틀이라고 적었습니다(<a href="https://www.atptour.com/en/news/paul-musetti-london-2024-final-sunday" target="_blank" rel="noopener noreferrer">ATP 결승 기사</a>). 같은 해 윔블던에서는 8강에 올랐습니다(<a href="https://www.rolandgarros.com/en-us/players/33541-t.paul" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지 연도별 표</a>).</li>
<li>2025년: 호주오픈과 롤랑가로스에서 모두 8강에 올랐고, 6월에 커리어 최고 8위가 됐습니다(<a href="https://www.rolandgarros.com/en-us/players/33541-t.paul" target="_blank" rel="noopener noreferrer">롤랑가로스 선수 페이지</a>, <a href="https://www.atptour.com/en/players/tommy-paul/pl56/bio" target="_blank" rel="noopener noreferrer">ATP 프로필</a>).</li>
<li>2026년 4월: 휴스턴 결승에서 로만 안드레스 부루차가를 6-1, 3-6, 7-5로 꺾고 다섯 번째 타이틀이자 첫 클레이 타이틀을 땄습니다(<a href="https://www.atptour.com/en/news/paul-burruchaga-houston-2026-final-sunday" target="_blank" rel="noopener noreferrer">ATP 결승 기사</a>).</li>
<li>2026년 5월 23일: 함부르크 결승에서 예선 통과자 이그나시오 부세에게 졌습니다(<a href="https://www.atptour.com/en/news/paul-buse-hamburg-2026-final" target="_blank" rel="noopener noreferrer">ATP 결승 기사</a>).</li>
<li>2026년 6월 21일: 퀸스 클럽 결승에서 프란시스코 세룬돌로에게 6-7(4), 6-4, 6-3으로 졌습니다. ATP는 이 경기가 그의 통산 11번째 투어 결승이었다고 적었습니다(<a href="https://www.atptour.com/en/news/cerundolo-paul-queens-club-2026-final-sunday" target="_blank" rel="noopener noreferrer">ATP 결승 기사</a>).</li>
</ul>
<table><caption>토미 폴 그랜드슬램 단식 최고 성적(롤랑가로스 선수 페이지 연도별 표, 2026년 12월 25일 확인)</caption>
<thead><tr><th scope="col">대회</th><th scope="col">최고 성적</th><th scope="col">2026년 성적</th></tr></thead>
<tbody>
<tr><th scope="row">호주오픈</th><td>4강(2023)</td><td>16강</td></tr>
<tr><th scope="row">롤랑가로스</th><td>8강(2025)</td><td>3회전</td></tr>
<tr><th scope="row">윔블던</th><td>8강(2024)</td><td>3회전</td></tr>
<tr><th scope="row">US오픈</th><td>16강(2023, 2024, 2026)</td><td>16강</td></tr>
</tbody></table>

<h2 id="play-style">3. 두 결승의 위기 장면 — 편집부 관찰</h2>
<p>이 장의 숫자는 ATP 결승 기사에 나온 것이고, 그 숫자를 동호인 연습으로 옮긴 해석은 TennisFriends 편집부 의견입니다.</p>
<h3>2024 퀸스 결승: 범실을 줄인 경기</h3>
<p><a href="https://www.atptour.com/en/news/paul-musetti-london-2024-final-sunday" target="_blank" rel="noopener noreferrer">ATP 기사</a>에 따르면 폴은 이 결승에서 범실 6개만 기록했고, 브레이크 포인트 4개 중 3개를 살렸습니다. 2세트 5-4에서 서브로 경기를 끝내지 못했고, 타이브레이크에서 1-4로 끌려가다 6-7에서 세트 포인트 하나를 막은 뒤 이겼습니다. 편집부가 주목하는 점은 경기를 끝낼 기회를 놓친 뒤에도 범실이 크게 늘지 않았다는 부분입니다. 동호인 경기에서 서브로 끝내지 못한 다음 게임은 무리한 샷이 가장 많이 나오는 구간이라, 이 장면을 기준으로 삼을 만합니다.</p>
<h3>2026 휴스턴 결승: 매치 포인트 위기에서 네트 마무리</h3>
<p><a href="https://www.atptour.com/en/news/paul-burruchaga-houston-2026-final-sunday" target="_blank" rel="noopener noreferrer">ATP 기사</a>는 폴이 3세트 3-5 자기 서비스 게임에서 매치 포인트 세 개를 막았다고 적었습니다. 두 개는 상대 실수, 하나는 발리 위너였습니다. 이 경기에서 브레이크 포인트 12개 중 9개를 막았고, 마지막 세 게임을 내리 따냈습니다. 편집부 해석으로는, 위기에서 큰 위너를 노리기보다 상대가 한 번 더 치게 만들고 기회가 오면 네트에서 끝내는 흐름입니다.</p>

<h2 id="club-practice">4. 동호인이 따라 해 볼 연습</h2>
<ol>
<li>끝내지 못한 다음 게임: 연습 경기에서 세트를 끝낼 기회를 놓친 직후 게임은 첫 두 공을 크로스로 깊게만 보낸다는 규칙을 정합니다.</li>
<li>위기 포인트 반복: 파트너와 30-40 또는 매치 포인트 상황을 정해 놓고 10포인트를 칩니다. 위너를 노리지 않고 상대에게 공을 하나 더 치게 하는 것이 목표입니다.</li>
<li>기회가 오면 발리로 끝내기: 짧은 공이 오면 깊게 어프로치한 뒤 네트에서 한 번에 끝내는 연습을 합니다.</li>
</ol>
<table><caption>폴식 위기 관리 세트별 기록표(빈칸은 직접 적기, 3세트 경기는 3세트까지만 사용)</caption><thead><tr><th scope="col">세트</th><th scope="col">범실 수</th><th scope="col">브레이크 포인트를 막은 수 / 맞은 수</th><th scope="col">네트에서 끝낸 포인트 수</th></tr></thead><tbody><tr><th scope="row">1세트</th><td></td><td></td><td></td></tr><tr><th scope="row">2세트</th><td></td><td></td><td></td></tr><tr><th scope="row">3세트</th><td></td><td></td><td></td></tr><tr><th scope="row">4세트</th><td></td><td></td><td></td></tr><tr><th scope="row">5세트</th><td></td><td></td><td></td></tr></tbody></table>
<p>읽는 법(편집부 기준): 한 세트 범실이 전 주보다 줄고, 맞은 브레이크 포인트의 절반 이상을 막은 세트가 늘어나면 방향이 맞습니다. 범실이 늘었다면 위너 시도를 줄이고 1번 연습부터 다시 하세요. 상대 패턴까지 함께 적으려면 <Link href="/utility/opponent-analyzer">상대 분석 도구</Link>를 써 보세요.</p>

<h2 id="references">참고한 자료</h2>
<ul>
<li><a href="https://www.atptour.com/en/players/tommy-paul/pl56/bio" target="_blank" rel="noopener noreferrer">ATP, Tommy Paul 선수 프로필</a> — 2026년 8월 27일 갱신 표시. 커리어 최고 8위, 타이틀 목록, 2023 호주오픈 4강과 로딕 이후 기록, 주니어 성적, 성장지, 좋아하는 샷·대회.</li>
<li><a href="https://www.rolandgarros.com/en-us/players/33541-t.paul" target="_blank" rel="noopener noreferrer">롤랑가로스, Tommy Paul 선수 페이지</a> — 출생지, 키, 오른손, 표시 랭킹, 타이틀 5개, 코치, 그랜드슬램 연도별 성적.</li>
<li><a href="https://www.atptour.com/en/news/paul-musetti-london-2024-final-sunday" target="_blank" rel="noopener noreferrer">ATP, 2024 퀸스 결승 기사</a> — 점수, 범실 6개, 브레이크 포인트, 타이브레이크 흐름.</li>
<li><a href="https://www.atptour.com/en/news/paul-burruchaga-houston-2026-final-sunday" target="_blank" rel="noopener noreferrer">ATP, 2026 휴스턴 결승 기사</a> — 점수, 매치 포인트 세 개 세이브, 브레이크 포인트 12개 중 9개 세이브, 첫 클레이 타이틀.</li>
<li><a href="https://www.atptour.com/en/news/paul-buse-hamburg-2026-final" target="_blank" rel="noopener noreferrer">ATP, 2026 함부르크 결승 기사</a> — 2026년 5월 23일 결승 패배.</li>
<li><a href="https://www.atptour.com/en/news/cerundolo-paul-queens-club-2026-final-sunday" target="_blank" rel="noopener noreferrer">ATP, 2026 퀸스 결승 기사</a> — 2026년 6월 21일 결승 패배, 통산 11번째 결승.</li>
</ul>
<p>모든 자료는 2026년 12월 25일에 확인했습니다.</p>
<aside><p>예전 글의 기민한 테크니션, 미국 황금세대를 이끈다는 표현, 빠른 발과 운동신경이 최대 강점이라는 평가, 미국 테니스협회 육성 프로그램 출신이라는 문장, 서브·포핸드 패턴 설명은 공식 자료로 확인하지 못해 뺐습니다.</p></aside>
          </div>
          <div className="mt-12">
            <FAQ items={faqs} />
          </div>
          <RelatedPosts currentSlug="tommy-paul" category="Player" tags={tags} />
          <CTA />
        </div>
      </Article>
    </div>
  );
}
