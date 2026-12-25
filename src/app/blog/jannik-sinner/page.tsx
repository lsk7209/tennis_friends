import Article from "@/components/blog/Article";
import { FAQ } from "@/components/blog/FAQ";
import CTA from "@/components/blog/CTA";
import { Badge } from "@/components/ui/badge";
import RelatedPosts from "@/components/blog/RelatedPosts";

const title = "야닉 시너 경기 스타일 정리: 공식 기록과 동호인이 배울 점(2026년 12월 기준)";
const description = "이탈리아 선수 최초 세계 1위, 그랜드슬램 단식 5회 우승(2026년 12월 기준)을 ATP 공식 자료로 확인하고, 양쪽 스트로크 운영은 편집부 관찰로 구분해 동호인 연습 포인트로 정리했습니다.";
const tags = ["야닉 시너", "Jannik Sinner", "선수 프로필", "경기 스타일", "ATP"];

export const metadata = {
  title,
  description,
  keywords: tags,
  alternates: {
    canonical: "https://tennisfrens.com/blog/jannik-sinner",
  },
  openGraph: {
    title,
    description,
    url: "https://tennisfrens.com/blog/jannik-sinner",
    siteName: "TennisFriends",
    locale: "ko_KR",
    type: "article",
    modifiedTime: "2026-12-25T09:00:00+09:00",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const articleHtml = "<div class=\"article-summary\"><p>앞부분은 ATP와 그랜드슬램 공식 자료로 확인한 기록, 뒷부분은 편집부가 경기 영상을 보며 정리한 스타일 관찰과 동호인 연습 포인트입니다. 더 자세한 결승 기록은 <a href=\"/players/jannik-sinner\">야닉 시너 선수 프로필</a>에 있습니다.</p></div>\n\n<h2>공식 기록으로 본 야닉 시너(2026년 12월 기준)</h2>\n<p><a href=\"https://www.rolandgarros.com/en-us/players/39723-j.sinner\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 2001년생, 이탈리아 산 칸디도 출생, 키 1.9m, 오른손잡이·양손 백핸드로 적고, 코치로 시모네 바뇨치(Simone Vagnozzi)와 대런 케이힐(Darren Cahill)을 표시합니다(2026년 12월 25일 확인). <a href=\"https://www.atptour.com/en/players/jannik-sinner/s0ag/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2026년 9월 18일 갱신)는 그가 8세부터 12세까지 이탈리아 스키 챔피언이었고, 13세에 집을 떠나 이탈리아 보르디게라에서 훈련하며 테니스에 전념했다고 적습니다.</p>\n<table><caption>야닉 시너 주요 기록(ATP·그랜드슬램 공식 자료, 2026년 12월 25일 확인)</caption><thead><tr><th scope=\"col\">항목</th><th scope=\"col\">기록</th><th scope=\"col\">출처</th></tr></thead><tbody><tr><th scope=\"row\">세계 1위</th><td>2024년 6월 이탈리아 선수 최초 세계 1위(22세), 통산 92주(<a href=\"https://www.atptour.com/en/news/sinner-2026-season-recap\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2026년 10월 7일 시즌 결산 기사</a> 기준)</td><td><a href=\"https://www.atptour.com/en/players/jannik-sinner/s0ag/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a></td></tr><tr><th scope=\"row\">그랜드슬램 단식</th><td>5회 우승: 2024 호주오픈, 2024 US오픈, 2025 호주오픈, 2025 윔블던, 2026 윔블던</td><td><a href=\"https://www.atptour.com/en/players/jannik-sinner/s0ag/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a></td></tr><tr><th scope=\"row\">ATP 파이널스</th><td>2024년, 2025년 우승</td><td><a href=\"https://www.atptour.com/en/players/jannik-sinner/s0ag/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a></td></tr><tr><th scope=\"row\">ATP 마스터스 1000</th><td>10회 우승(9개 대회 모두에서 우승)</td><td><a href=\"https://www.atptour.com/en/players/jannik-sinner/s0ag/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a></td></tr><tr><th scope=\"row\">투어 타이틀</th><td>30개(오픈 시대 이탈리아 선수 최다)</td><td><a href=\"https://www.atptour.com/en/players/jannik-sinner/s0ag/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a></td></tr><tr><th scope=\"row\">2026년 연말 랭킹</th><td>2위(2026년 11월 23일 발표)</td><td><a href=\"https://www.atptour.com/en/news/year-end-pif-atp-rankings-2026-release\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 연말 랭킹 발표</a></td></tr></tbody></table>\n<p>랭킹은 매주 바뀌므로 최신 순위는 ATP 공식 사이트에서 다시 확인하세요.</p>\n\n<h3>기억할 만한 결승: 2024년 호주오픈</h3>\n<p><a href=\"https://ausopen.com/articles/news/sinner-winner-italian-takes-first-major-ao-2024\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 기사</a>(2024년 1월 28일)에 따르면 시너는 다닐 메드베데프에게 첫 두 세트를 내준 뒤 3-6, 3-6, 6-4, 6-4, 6-3으로 이겨 첫 그랜드슬램 단식 타이틀을 땄습니다. 경기 시간은 3시간 44분이었습니다.</p>\n\n<h2>경기 스타일: 편집부 관찰</h2>\n<p><em>아래 경기 스타일 설명은 TennisFriends 편집부가 중계 영상을 보며 정리한 관찰입니다. ATP나 대회가 발표한 통계가 아니며, 경기마다 달라질 수 있습니다.</em></p>\n<h3>양쪽 스트로크로 코트 가운데에서 버티기</h3>\n<p>중계에서는 베이스라인 가까이 서서 포핸드와 백핸드 모두로 깊은 공을 이어 가는 장면이 많이 보입니다. 동호인에게 가져올 부분은 \"뒤로 물러나지 않고 같은 위치에서 계속 친다\"는 습관입니다.</p>\n<h3>백핸드 직선 공격</h3>\n<p>크로스 랠리를 몇 번 이어 가다가 백핸드를 직선으로 바꾸는 장면이 눈에 띕니다. 직선 전환이 몇 번 성공했는지는 공식 통계로 확인하지 못했으니 영상을 보며 직접 세어 보세요.</p>\n<h3>스키 경력과 균형에 대해</h3>\n<p>스키 경력이 지금의 움직임에 어떤 영향을 줬는지는 공식 자료가 설명하지 않습니다. 예전 글처럼 \"스키에서 배운 밸런스 덕분\"이라고 단정하지 않고, ATP 바이오에 적힌 경력 사실만 남겼습니다.</p>\n\n<h2>동호인이 가져갈 연습 포인트</h2>\n<ol>\n<li>베이스라인 위치 지키기: 랠리 중 내가 선 위치를 파트너에게 봐 달라고 하고, 베이스라인 뒤로 한 걸음 이상 밀린 횟수를 적습니다.</li>\n<li>크로스 3번, 직선 1번: 백핸드 크로스를 세 번 이어 간 뒤 네 번째 공을 직선으로 바꾸는 패턴을 10세트 반복하고, 직선이 들어간 개수를 적습니다.</li>\n<li>두 세트 뒤진 상황 연습: 연습 경기에서 0-3 게임으로 시작해 보고, 그때 내가 어떤 공을 고르는지 적어 봅니다.</li>\n</ol>\n\n<h2>경기 영상 볼 때 쓰는 관찰 기록표</h2>\n<p>아래 표는 편집부 예시입니다. 세트마다 빈칸에 횟수를 적어 보세요. 더 자세한 양식은 <a href=\"/utility/match-video-review-template\">경기 영상 복기 템플릿</a>을 쓰면 됩니다.</p>\n<table><caption>야닉 시너 경기 영상 관찰 기록표(편집부 예시, 빈칸은 직접 채우는 칸)</caption><thead><tr><th scope=\"col\">관찰 항목</th><th scope=\"col\">1세트</th><th scope=\"col\">2세트</th></tr></thead><tbody><tr><th scope=\"row\">백핸드 크로스에서 직선으로 바꾼 횟수</th><td></td><td></td></tr><tr><th scope=\"row\">직선 전환 뒤 포인트를 딴 횟수</th><td></td><td></td></tr><tr><th scope=\"row\">베이스라인 한 걸음 뒤로 밀린 랠리 수</th><td></td><td></td></tr><tr><th scope=\"row\">첫 서비스가 들어간 포인트에서 딴 횟수</th><td></td><td></td></tr></tbody></table>\n\n<aside><p>예전 글에 있던 '붉은 여우(Fox)' 같은 별명, 응원단 이야기와 당근을 먹는 이유, 라켓·스트링 모델, 코치가 서브 토스를 바꿨다는 설명, 다음 목표 같은 내용은 공식 자료로 확인하지 못해 뺐습니다. 기록은 모두 2026년 12월 25일 확인된 공식 자료 기준입니다.</p></aside>";

const faqs = [
  { q: "야닉 시너는 그랜드슬램에서 몇 번 우승했나요?", a: "2026년 12월 기준 단식 5회입니다. 2024 호주오픈, 2024 US오픈, 2025 호주오픈, 2025 윔블던, 2026 윔블던입니다(ATP 공식 바이오, 2026년 9월 18일 갱신)." },
  { q: "시너는 정말 스키 선수였나요?", a: "ATP 공식 바이오에 따르면 8세부터 12세까지 이탈리아 스키 챔피언이었고, 13세에 테니스에 전념하기 시작했습니다. 그 경력이 지금의 움직임에 어떤 영향을 줬는지는 공식 자료가 설명하지 않습니다." },
  { q: "처음 세계 1위에 오른 건 언제인가요?", a: "2024년 6월, 22세 때 이탈리아 선수로는 처음 세계 1위에 올랐습니다. ATP 2026년 10월 7일 시즌 결산 기사 기준 통산 1위 기간은 92주입니다." },
  { q: "2026년 연말 랭킹은 몇 위였나요?", a: "ATP가 2026년 11월 23일 발표한 연말 랭킹에서 2위였습니다." },
  { q: "코치는 누구인가요?", a: "롤랑가로스 공식 선수 페이지는 시모네 바뇨치와 대런 케이힐을 코치로 표시합니다(2026년 12월 25일 확인). 코치진은 바뀔 수 있으니 최신 정보는 공식 페이지에서 확인하세요." },
];

export default function BlogPost() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-950 dark:via-gray-950 dark:to-blue-950">
      <div className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 dark:from-blue-900 dark:via-purple-900 dark:to-indigo-900">
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 md:pt-24 md:pb-20">
          <div className="flex flex-wrap gap-2 mb-6">
            {tags.map((tag) => (
              <Badge key={tag} className="bg-white/20 text-white border-white/30 backdrop-blur-sm">
                {tag}
              </Badge>
            ))}
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight tracking-tight">
            {title}
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-8 leading-relaxed font-light">
            {description}
          </p>
        </div>
      </div>

      <Article showHeader={false} slug="jannik-sinner" date="2026-01-24" title={title} excerpt={description}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
          <div className="prose prose-lg dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: articleHtml }} />
          <div className="mt-12">
            <FAQ items={faqs} />
          </div>
          <RelatedPosts currentSlug="jannik-sinner" category="Player" tags={tags} />
          <CTA />
        </div>
      </Article>
    </div>
  );
}
