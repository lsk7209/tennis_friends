"use client";

import { useMemo, useState } from "react";
import { Copy, RefreshCw, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import NaverCafeLink from "@/components/NaverCafeLink";
import UtilityResultLinks from "@/components/UtilityResultLinks";
import {
  formatRotationText,
  generateRotation,
  parsePlayerNames,
  ROTATION_LIMITS,
  ROTATION_MODEL_VERSION,
  type RotationResult,
} from "@/lib/doubles-rotation";

const DEFAULT_NAMES = ["민수", "서연", "지훈", "하은", "도윤", "수빈", "현우", "예린", "준호", "지아"].join("\n");
const INITIAL_SEED = 20260929;
const COPY_FEEDBACK_MS = 2000;

const NEXT_LINKS = [
  { href: "/utility/doubles-positioning-simulator", title: "복식 포지셔닝 가이드", description: "서브·리턴·로브 상황에서 두 사람이 어디를 맡을지 정리한 읽기 자료입니다." },
  { href: "/utility/partner-compatibility-check", title: "복식 파트너 점검 가이드", description: "함께 뛸 파트너와 경기 전에 템포·소통·서브 순서를 맞춰 봅니다." },
  { href: "/utility/warmup-routine-builder", title: "워밍업 루틴 빌더", description: "모임 시작 전 10분 워밍업 순서를 만듭니다." },
];

function RoundCard({ round }: { round: RotationResult["rounds"][number] }) {
  return (
    <Card className="border-slate-200 dark:border-slate-700 dark:bg-slate-900">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg text-slate-900 dark:text-white">{round.round}라운드</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {round.matches.map((match) => (
          <div key={match.court} className="rounded-md bg-slate-50 p-3 text-sm dark:bg-slate-800">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">코트 {match.court}</p>
            <p className="mt-1 font-medium text-slate-900 dark:text-slate-100">
              {match.teamA.join(" · ")} <span className="px-1 text-slate-400">vs</span> {match.teamB.join(" · ")}
            </p>
          </div>
        ))}
        {round.resting.length > 0 && (
          <p className="text-sm text-slate-600 dark:text-slate-300">휴식: {round.resting.join(", ")}</p>
        )}
      </CardContent>
    </Card>
  );
}

function PlayerSummaryTable({ result }: { result: RotationResult }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <caption className="sr-only">참가자별 경기 수, 휴식 수, 만난 파트너 수</caption>
        <thead>
          <tr className="border-b border-slate-200 text-left text-slate-600 dark:border-slate-700 dark:text-slate-300">
            <th scope="col" className="p-2">이름</th>
            <th scope="col" className="p-2 text-right">경기</th>
            <th scope="col" className="p-2 text-right">휴식</th>
            <th scope="col" className="p-2 text-right">다른 파트너</th>
          </tr>
        </thead>
        <tbody>
          {result.players.map((player) => (
            <tr key={player.name} className="border-b border-slate-100 last:border-0 dark:border-slate-800">
              <td className="p-2 font-medium text-slate-900 dark:text-slate-100">{player.name}</td>
              <td className="p-2 text-right">{player.games}</td>
              <td className="p-2 text-right">{player.rests}</td>
              <td className="p-2 text-right">{player.distinctPartners}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function DoublesRotationClient() {
  const [rawNames, setRawNames] = useState(DEFAULT_NAMES);
  const [courts, setCourts] = useState("2");
  const [rounds, setRounds] = useState("5");
  const [seed, setSeed] = useState(INITIAL_SEED);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");

  const names = useMemo(() => parsePlayerNames(rawNames), [rawNames]);
  const outcome = useMemo(
    () => generateRotation({ names, courts: Number(courts), rounds: Number(rounds), seed }),
    [names, courts, rounds, seed],
  );
  const result = "error" in outcome ? null : outcome;

  const handleCopy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(formatRotationText(result));
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
    window.setTimeout(() => setCopyState("idle"), COPY_FEEDBACK_MS);
  };

  return (
    <>
      <div className="mx-auto max-w-6xl px-4 py-12 text-slate-900 dark:text-slate-100">
        <header className="mb-8 max-w-3xl">
          <Badge className="bg-emerald-700 text-white">동호회 모임 도구</Badge>
          <h1 className="mt-3 text-3xl font-bold md:text-4xl">복식 로테이션·대진표 생성기</h1>
          <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">
            참가자와 코트 수를 넣으면 라운드별 복식 조를 짭니다. 휴식은 고르게 돌리고, 라운드마다 여러 배치를 무작위로 시도해 같은 파트너가 다시 만나는 일이 가장 적은 배치를 고릅니다.
            반복을 모두 없앤다고 보장하지는 않으며, 남은 파트너 반복 쌍 수를 결과에 보여 줍니다. 반복이 있으면 &apos;다시 섞기&apos;로 다른 배치를 확인해 보세요.
            입력한 이름은 이 브라우저 안에서만 계산되며 저장·전송되지 않습니다.
          </p>
        </header>

        <section className="grid gap-6 lg:grid-cols-[340px_1fr]">
          <Card className="h-fit border-slate-200 dark:border-slate-700 dark:bg-slate-900">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg text-slate-900 dark:text-white">
                <Users className="h-5 w-5" aria-hidden="true" /> 모임 정보
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="rotation-names">참가자 이름 (줄바꿈 또는 쉼표로 구분)</Label>
                <textarea
                  id="rotation-names"
                  value={rawNames}
                  onChange={(event) => setRawNames(event.target.value)}
                  rows={8}
                  className="w-full rounded-md border border-slate-300 bg-white p-3 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-emerald-600 dark:border-slate-600 dark:bg-slate-950 dark:text-slate-100"
                  aria-describedby="rotation-names-count"
                />
                <p id="rotation-names-count" className="text-xs text-slate-500 dark:text-slate-400">
                  현재 {names.length}명 · {ROTATION_LIMITS.minPlayers}~{ROTATION_LIMITS.maxPlayers}명
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="rotation-courts">코트 수</Label>
                  <Input id="rotation-courts" type="number" inputMode="numeric" min={ROTATION_LIMITS.minCourts} max={ROTATION_LIMITS.maxCourts} step={1} value={courts} onChange={(event) => setCourts(event.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="rotation-rounds">라운드 수</Label>
                  <Input id="rotation-rounds" type="number" inputMode="numeric" min={ROTATION_LIMITS.minRounds} max={ROTATION_LIMITS.maxRounds} step={1} value={rounds} onChange={(event) => setRounds(event.target.value)} />
                </div>
              </div>
              {"error" in outcome && (
                <p role="alert" className="text-sm font-semibold text-red-700 dark:text-red-400">{outcome.error}</p>
              )}
              <div className="flex flex-wrap gap-2">
                <Button type="button" variant="outline" size="sm" onClick={() => setSeed((value) => value + 1)} disabled={!result}>
                  <RefreshCw aria-hidden="true" /> 다시 섞기
                </Button>
                <Button type="button" variant="outline" size="sm" onClick={handleCopy} disabled={!result}>
                  <Copy aria-hidden="true" /> 텍스트 복사
                </Button>
              </div>
              <p aria-live="polite" className="min-h-5 text-xs text-slate-600 dark:text-slate-300">
                {copyState === "copied" && "대진표를 복사했습니다. 단톡방이나 카페에 붙여 넣으세요."}
                {copyState === "failed" && "복사하지 못했습니다. 화면을 길게 눌러 직접 복사해 주세요."}
              </p>
            </CardContent>
          </Card>

          <div className="space-y-6">
            {result && (
              <>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  코트 {result.courtsUsed}면 사용
                  {result.courtsUsed < Number(courts) ? `(입력한 ${Number(courts)}면 중 인원상 ${result.courtsUsed}면만 사용)` : ""}
                  {" "}· 라운드당 {result.courtsUsed * 4}명 경기
                  {result.repeatedPartnerPairs > 0
                    ? ` · 이번 배치의 파트너 반복 ${result.repeatedPartnerPairs}쌍(다시 섞기로 줄어들 수 있음)`
                    : " · 파트너 반복 없음"}
                </p>
                <div className="grid gap-4 md:grid-cols-2">
                  {result.rounds.map((round) => <RoundCard key={round.round} round={round} />)}
                </div>
                <Card className="border-slate-200 dark:border-slate-700 dark:bg-slate-900">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg text-slate-900 dark:text-white">참가자별 요약</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <PlayerSummaryTable result={result} />
                  </CardContent>
                </Card>
              </>
            )}
            <p className="text-xs text-slate-500 dark:text-slate-400">
              규칙: 휴식이 적고 경기가 많은 사람부터 쉬고, 파트너 반복을 가장 크게, 같은 상대 반복을 작게 감점해 배치합니다. 라운드마다 정해진 횟수만 무작위로 시도하는 방식이라 가장 좋은 배치를 늘 찾는 것은 아닙니다.
              인원이 &lsquo;코트 수 × 4&rsquo;보다 많으면 라운드마다 쉬는 사람이 생기고, 라운드 수에 따라 경기 수가 사람마다 1회 차이 날 수 있습니다. 이때 다음 라운드에는 휴식이 적은 사람부터 쉽니다.
              실력 균형과 고정 파트너는 고려하지 않습니다. 늦게 오는 사람이 있으면 도착한 뒤 이름을 더해 남은 라운드 수만큼 새로 만드세요(앞 라운드 기록은 반영되지 않습니다). · 모델 {ROTATION_MODEL_VERSION}
            </p>
          </div>
        </section>

        <section className="mt-10 rounded-2xl border border-gray-200 bg-white p-6" aria-labelledby="doubles-rules-heading">
          <h2 id="doubles-rules-heading" className="text-lg font-bold text-gray-900">경기 전에 함께 정할 복식 순서(ITF 규칙)</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-gray-700">
            <li>세트에서 각 팀이 처음 서브하는 게임에 그 팀이 서버를 정하고, 이후 그 팀의 서브 차례마다 두 사람이 번갈아 서브하며 이 순서가 세트 끝까지 이어집니다(규칙 14).</li>
            <li>리시브할 팀이 첫 포인트를 받을 사람을 정하고, 이후 번갈아 받는 순서가 그 게임과 세트 끝까지 이어집니다(규칙 15).</li>
          </ul>
          <p className="mt-3 text-sm text-gray-700">
            출처:{" "}<a href="https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf" target="_blank" rel="noopener noreferrer" className="underline">ITF 2026 테니스 규칙</a>. 대진 배치 규칙은 TennisFriends가 정한 방식이며, 각 경기의 서브·리시브 순서는 위 규칙대로 그 경기에서 정하세요.
          </p>
        </section>

        <section className="mt-10 rounded-lg border border-emerald-200 bg-emerald-50 p-6 dark:border-emerald-900 dark:bg-emerald-950">
          <h2 className="text-lg font-bold text-emerald-900 dark:text-emerald-100">모임 대진을 카페에서 공유하세요</h2>
          <p className="mt-2 text-sm text-emerald-900/80 dark:text-emerald-100/80">
            복사한 대진표를 TennisFriends 네이버 카페 게시판에 올려 모임 공지로 쓸 수 있습니다.
          </p>
          <Button asChild className="mt-4">
            <NaverCafeLink ctaLocation="doubles_rotation_result" linkText="네이버 카페 방문하기" aria-label="네이버 카페 테니스프렌즈 새 창에서 열기">
              네이버 카페 방문하기 →
            </NaverCafeLink>
          </Button>
        </section>
      </div>
      <UtilityResultLinks links={NEXT_LINKS} source="doubles-rotation" ctaLocation="doubles_rotation_next" />
    </>
  );
}
