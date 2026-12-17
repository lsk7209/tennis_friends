import Article from "@/components/blog/Article";
import TOC from "@/components/blog/TOC";
import { FAQ } from "@/components/blog/FAQ";
import PlayerHexagonStats from "@/components/players/PlayerHexagonStats";
import PlayerSearchAliasSection from "@/components/players/PlayerSearchAliasSection";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import PersonSchema from "@/components/seo/PersonSchema";
import { PLAYERS_DB } from "@/data/players";
import { getSiteUrl } from "@/lib/site";
import { Crown, Target, Zap, Star, BookOpen, ExternalLink } from "lucide-react";
import Link from "next/link";

interface Props {
  slug: string;
}

const OFFICIAL_STYLE_PROFILES: Record<string, { summary: string; url: string }> = {
  "hubert-hurkacz": {
    summary:
      "아래 관찰 질문은 특정 능력의 통계 평가가 아닙니다. 공식 대회 기록과 직접 관찰한 장면을 구분해 읽으세요.",
    url: "https://www.atptour.com/en/players/hubert-hurkacz/hb71/overview",
  },
  "andrey-rublev": {
    summary:
      "루블레프는 빠른 템포의 포핸드로 랠리의 주도권을 잡는 공격형 베이스라이너입니다. 이 설명은 경기 스타일을 읽는 기준입니다.",
    url: "https://www.atptour.com/en/players/andrey-rublev/re44/overview",
  },
};

// Player-specific official references. When a slug has an entry here, the
// "외부 참고 자료" list shows these instead of the generic Wikipedia/tour links.
const OFFICIAL_REFERENCES: Record<string, Array<{ label: string; url: string }>> = {
  "hubert-hurkacz": [
    {
      label: "ATP 공식 선수 프로필 — Hubert Hurkacz (최신 순위·결과 확인용)",
      url: "https://www.atptour.com/en/players/hubert-hurkacz/hb71/overview",
    },
    {
      label: "호주오픈 공식 선수 프로필 — Hubert Hurkacz",
      url: "https://ausopen.com/players/poland/hubert-hurkacz",
    },
    {
      label: "마이애미 오픈 공식 기사 — 2021년 남자 단식 결승",
      url: "https://www.miamiopen.com/latest-news/hurkacz-keeps-shining-in-florida-with-miami-open-title/",
    },
    {
      label: "윔블던 공식 2021년 남자 단식 대진표 (PDF)",
      url: "https://assets.wimbledon.com/archive/draws/pdfs/draws/2021_MS_A4.pdf",
    },
    {
      label: "롤렉스 상하이 마스터스 공식 기사 (2026년 10월 7일 게시)",
      url: "https://en.rolexshanghaimasters.com/en/media/news/hurkacz-delayed-title-defence",
    },
  ],
};

export default function PlayerArticlePage({ slug }: Props) {
  const player = PLAYERS_DB[slug];
  if (!player) return null;

  const dp = player.detailedProfile ?? {};
  const siteUrl = getSiteUrl();
  const canonicalUrl = `${siteUrl}/players/${slug}`;
  const tour = player.gender === "male" ? "ATP" : "WTA";
  const officialStyleProfile = OFFICIAL_STYLE_PROFILES[slug];
  const officialReferences = OFFICIAL_REFERENCES[slug];
  const formHeading = officialStyleProfile
    ? `${player.name}의 주요 대회 기록`
    : `요즘 ${player.name}의 경기력 흐름은?`;

  const faqs = (dp.faq ?? []).map((f) => ({ q: f.question, a: f.answer }));

  const tocItems: Array<{ id: string; text: string; depth: 2 | 3 }> = [
    {
      id: "why-notable",
      text: `${player.name}, 왜 주목받는 선수인가?`,
      depth: 2,
    },
    { id: "play-style", text: "이 선수는 어떤 유형의 플레이어인가?", depth: 2 },
    {
      id: "growth-story",
      text: `${player.name}은 어떻게 여기까지 왔을까?`,
      depth: 2,
    },
    {
      id: "signature-match",
      text: "이 선수를 가장 잘 보여주는 경기는?",
      depth: 2,
    },
    { id: "fan-appeal", text: "팬들은 이 선수의 어떤 점에 끌릴까?", depth: 2 },
    ...(dp.recentForm
      ? [
          {
            id: "recent-form",
            text: formHeading,
            depth: 2 as const,
          },
        ]
      : []),
    { id: "one-liner", text: "한 문장으로 정리하면?", depth: 2 },
    ...(faqs.length > 0
      ? [{ id: "faq", text: "자주 묻는 질문 (FAQ)", depth: 2 as const }]
      : []),
    { id: "references", text: "외부 참고 자료", depth: 2 },
  ];

  const wikiSlug = player.nameEn.replace(/ /g, "_");
  const atpWtaUrl =
    player.gender === "male"
      ? `https://www.atptour.com/en/players/overview`
      : `https://www.wtatennis.com/players`;

  const rankNum = player.rankingCurrent
    ? String(player.rankingCurrent).padStart(2, "0")
    : tour;

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <PersonSchema
        name={player.nameEn}
        nameKo={player.name}
        description={
          dp.oneLineSummary ??
          player.longBio ??
          `${player.name} ${tour} 프로 테니스 선수.`
        }
        image={player.image ?? ""}
        nationality={player.country}
        birthDate={player.birthDate}
        height={player.height}
        jobTitle="Professional Tennis Player"
        award={[]}
        url={canonicalUrl}
      />
      <BreadcrumbSchema
        items={[
          { name: "홈", item: siteUrl },
          { name: "선수", item: `${siteUrl}/players` },
          { name: player.name, item: canonicalUrl },
        ]}
      />

      {/* Court Energy Hero */}
      <div className="bg-court-ink text-white pt-24 pb-16 px-4 relative overflow-hidden">
        <span
          aria-hidden="true"
          className="absolute top-1/2 right-8 -translate-y-1/2 font-black leading-none select-none pointer-events-none hidden md:block"
          style={{
            fontFamily: "var(--font-archivo-black)",
            fontSize: "clamp(120px,18vw,280px)",
            color: "rgba(223,255,28,0.04)",
          }}
        >
          {rankNum}
        </span>
        <div className="relative z-10 max-w-4xl mx-auto">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-volt">
            {tour} TOUR
          </span>
          <h1 className="text-4xl md:text-6xl font-black mt-2 mb-4">
            {player.name}
          </h1>
          <p className="text-white/60 text-lg">
            {player.country}
            {dp.oneLineSummary ? ` · ${dp.oneLineSummary.slice(0, 80)}` : ""}
          </p>
          {player.rankingCurrent && (
            <div className="mt-6">
              <div className="flex items-center gap-3">
                <span className="bg-accent-volt text-court-ink text-xs font-semibold px-2 py-0.5 uppercase tracking-wide">
                  {tour}
                </span>
                <span className="text-white/50 text-sm">
                  세계 랭킹 {player.rankingCurrent}위
                </span>
              </div>
              <a
                href={atpWtaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block text-white/35 text-xs hover:text-white/60"
              >
                랭킹은 매주 갱신됩니다 · {tour} 공식 사이트에서 실시간 순위 확인
              </a>
            </div>
          )}
        </div>
      </div>

      <Article
        title={player.name}
        excerpt={
          dp.oneLineSummary ??
          player.longBio ??
          `${player.name}(${player.nameEn}) ${tour} 프로 테니스 선수 완전 분석.`
        }
        image={player.image}
        showHeader={false}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <PlayerSearchAliasSection slug={slug} />

          <div className="prose dark:prose-invert max-w-none">
            {dp.oneLineSummary && (
              <p className="lead text-xl text-gray-600 dark:text-gray-300 mb-8">
                <strong className="text-orange-600 dark:text-orange-400">
                  {dp.oneLineSummary}
                </strong>
              </p>
            )}

            <TOC items={tocItems} />

            {/* 왜 주목받는 선수인가 */}
            <h2 id="why-notable" className="flex items-center gap-2 mt-12">
              <Crown className="w-6 h-6 text-yellow-500" />
              {player.name}, 왜 주목받는 선수인가?
            </h2>
            {dp.whyNotable ? (
              <div
                className="player-content"
                dangerouslySetInnerHTML={{ __html: dp.whyNotable }}
              />
            ) : (
              <p>{player.longBio}</p>
            )}

            {/* 플레이 스타일 */}
            <h2 id="play-style" className="flex items-center gap-2 mt-12">
              <Target className="w-6 h-6 text-red-500" />이 선수는 어떤 유형의
              플레이어인가?
            </h2>
            {dp.playStyle ? (
              <div
                className="player-content"
                dangerouslySetInnerHTML={{ __html: dp.playStyle }}
              />
            ) : (
              <p>
                {player.plays === "Left-handed" ? "왼손잡이" : "오른손잡이"},{" "}
                {player.backhand === "One-handed" ? "원핸드" : "투핸드"}{" "}
                백핸드의 {player.country} 출신 선수.
              </p>
            )}

            {officialStyleProfile && (
              <p className="mt-6 text-gray-700 dark:text-gray-300">
                {officialStyleProfile.summary} 현재 랭킹과 최근 결과는{" "}
                <a
                  href={officialStyleProfile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 dark:text-blue-400 hover:underline"
                >
                  ATP 공식 프로필
                </a>
                에서 확인하세요.
              </p>
            )}

            {dp.hexagonStats && dp.hexagonStats.length > 0 && (
              <PlayerHexagonStats
                playerName={player.name}
                attributes={dp.hexagonStats}
              />
            )}

            {/* 성장 스토리 */}
            <h2 id="growth-story" className="flex items-center gap-2 mt-12">
              <Star className="w-6 h-6 text-blue-500" />
              {player.name}은 어떻게 여기까지 왔을까?
            </h2>
            {dp.growthStory ? (
              <div
                className="player-content"
                dangerouslySetInnerHTML={{ __html: dp.growthStory }}
              />
            ) : (
              <p>{player.longBio}</p>
            )}

            {/* 대표 경기 */}
            <h2 id="signature-match" className="flex items-center gap-2 mt-12">
              <Zap className="w-6 h-6 text-orange-500" />이 선수를 가장 잘
              보여주는 경기는?
            </h2>
            {dp.signatureMatch ? (
              <div className="not-prose my-6 p-5 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/40 dark:to-indigo-950/40 rounded-xl border border-blue-200 dark:border-blue-800">
                <div className="flex items-start gap-3 mb-2">
                  <Zap className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-bold text-gray-900 dark:text-white text-base mb-0.5">
                      {dp.signatureMatch.title}
                    </p>
                    {dp.signatureMatch.date && (
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                        {dp.signatureMatch.date}
                      </p>
                    )}
                    <p
                      className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed mb-0"
                      dangerouslySetInnerHTML={{
                        __html: dp.signatureMatch.description,
                      }}
                    />
                  </div>
                </div>
              </div>
            ) : (
              <p>
                {player.name}의 대표 경기는 이 프로필에서 별도로 다루지
                않습니다. 플레이 스타일과 강점 분석을 참고해 주세요.
              </p>
            )}

            {/* 팬 매력 */}
            <h2 id="fan-appeal" className="flex items-center gap-2 mt-12">
              <Star className="w-6 h-6 text-pink-500" />
              팬들은 이 선수의 어떤 점에 끌릴까?
            </h2>
            {dp.fanAppeal ? (
              <div
                className="player-content"
                dangerouslySetInnerHTML={{ __html: dp.fanAppeal }}
              />
            ) : (
              <p>
                {player.name}의 팬 포인트는 위 플레이 스타일·강점 분석에서
                확인할 수 있습니다.
              </p>
            )}

            {/* 최근 경기력 (데이터가 있을 때만 노출) */}
            {dp.recentForm && (
              <>
                <h2 id="recent-form" className="flex items-center gap-2 mt-12">
                  <Zap className="w-6 h-6 text-green-500" />
                  {formHeading}
                </h2>
                <div
                  className="player-content"
                  dangerouslySetInnerHTML={{ __html: dp.recentForm }}
                />
              </>
            )}

            {/* 한 문장 요약 */}
            <h2 id="one-liner" className="mt-12">
              {player.name}, 한 문장으로 정리하면?
            </h2>
            <blockquote className="not-prose my-6 p-4 bg-orange-50 dark:bg-orange-950/30 border-l-4 border-orange-400 rounded-r-lg">
              <p className="text-base font-semibold text-gray-800 dark:text-gray-200 mb-0 italic">
                &ldquo;{dp.oneLineSummary ?? player.longBio}&rdquo;
              </p>
            </blockquote>

            {/* 외부 참고 자료 */}
            <h2 id="references" className="flex items-center gap-2 mt-12">
              <BookOpen className="w-6 h-6 text-slate-500" />
              외부 참고 자료
            </h2>
            <ul className="not-prose list-none p-0 space-y-2 mb-8">
              {officialReferences ? (
                officialReferences.map((ref) => (
                  <li key={ref.url}>
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400 hover:underline font-medium"
                    >
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      {ref.label}
                      <span className="sr-only"> (새 창에서 열림)</span>
                    </a>
                  </li>
                ))
              ) : (
                <>
                  <li>
                    <Link
                      href={`https://en.wikipedia.org/wiki/${wikiSlug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400 hover:underline font-medium"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Wikipedia — {player.nameEn}
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={atpWtaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400 hover:underline font-medium"
                    >
                      <ExternalLink className="w-4 h-4" />
                      {tour} Tour 공식 사이트
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={`https://ko.wikipedia.org/wiki/${encodeURIComponent(player.name)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400 hover:underline font-medium"
                    >
                      <ExternalLink className="w-4 h-4" />
                      한국어 위키백과 — {player.name}
                    </Link>
                  </li>
                </>
              )}
            </ul>

            {/* FAQ */}
            {faqs.length > 0 && (
              <>
                <h2 id="faq" className="mt-12">
                  자주 묻는 질문 (FAQ)
                </h2>
                <FAQ items={faqs} />
              </>
            )}
          </div>
        </div>
      </Article>
    </div>
  );
}
