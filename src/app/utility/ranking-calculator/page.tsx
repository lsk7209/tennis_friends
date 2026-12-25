'use client';

import { useMemo, useRef, useState } from 'react';
import { Plus, Target, Trophy, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  GAP_CAP,
  GAP_STEP,
  isValidPoints,
  isValidRank,
  LEVEL_LABEL,
  LOSS_BASE,
  POINTS_PER_RANK,
  RANKING_SIM_VERSION,
  simulateRanking,
  WIN_BASE,
  type RankingLevel,
  type RankingMatch,
  type RankingResult,
} from '@/lib/rankingSim';

const ATP_FAQ_URL = 'https://www.atptour.com/en/rankings/rankings-faq';
const ATP_RULEBOOK_URL = 'https://www.atptour.com/-/media/files/rulebook/2027/2027-rulebook-chapter-9_21dec26.pdf';
const WTA_RANKINGS_URL = 'https://www.wtatennis.com/rankings-explained';

interface MatchRow extends RankingMatch {
  id: number;
}

const ruleRows = [
  { item: '승리', rule: `기본 ${WIN_BASE}점 + 순위 차 보정`, note: '나보다 순위가 높은 상대(숫자가 작은 상대)를 이기면 더 많이 얻습니다.' },
  { item: '패배', rule: `기본 ${LOSS_BASE}점 차감 − 순위 차 보정`, note: '나보다 순위가 낮은 상대에게 지면 더 많이 잃습니다. 실제 ATP·WTA 랭킹에는 패배 차감이 없습니다.' },
  { item: '순위 차 보정', rule: `${GAP_STEP}위 차이마다 1점, 최대 ±${GAP_CAP}점`, note: '승리·패배 모두 최소 1점은 움직입니다.' },
  { item: '대회 등급 배수', rule: '지역 ×1 · 광역 ×1.5 · 전국 ×2', note: '등급 이름은 이 도구의 구분이며 특정 협회 등급이 아닙니다.' },
  { item: '예상 순위', rule: `포인트 ${POINTS_PER_RANK}점 = 순위 1칸`, note: '다른 선수의 결과는 넣지 않으므로 실제 순위 변화와 다릅니다. 포인트는 0 아래로 내려가지 않습니다.' },
];

export default function RankingCalculatorPage() {
  const [currentRank, setCurrentRank] = useState(800);
  const [currentPoints, setCurrentPoints] = useState(250);
  const [matches, setMatches] = useState<MatchRow[]>([]);
  const [opponentRank, setOpponentRank] = useState(700);
  const [result, setResult] = useState<RankingResult>('win');
  const [level, setLevel] = useState<RankingLevel>('local');
  const nextId = useRef(1);
  const baseInputValid = isValidRank(currentRank) && isValidPoints(currentPoints);
  const opponentValid = isValidRank(opponentRank);

  const ranking = useMemo(
    () => (baseInputValid ? simulateRanking(currentRank, currentPoints, matches) : null),
    [baseInputValid, currentPoints, currentRank, matches],
  );

  const addMatch = () => {
    if (!baseInputValid || !opponentValid) return;
    const id = nextId.current;
    nextId.current += 1;
    setMatches((prev) => [...prev, { id, opponentRank, result, level }]);
  };

  const removeMatch = (id: number) => {
    setMatches((prev) => prev.filter((match) => match.id !== id));
  };

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,_#fefce8_0%,_#ffffff_35%,_#f8fafc_100%)]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <section className="rounded-[32px] bg-gradient-to-r from-amber-700 to-amber-600 px-8 py-10 text-white shadow-xl">
          <Badge className="bg-white/15 text-white hover:bg-white/15">랭킹 흐름 시뮬레이터</Badge>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">경기 결과로 포인트 흐름 연습해 보기</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-amber-50">
            현재 순위·포인트와 경기 결과를 넣으면, 이 페이지에 적힌 단순한 편집 규칙으로 포인트와 예상 순위가 어떻게 움직이는지 보여 줍니다.
            ATP·WTA나 국내 협회의 실제 랭킹 산식이 아니며, 실제 순위를 예측하지 않습니다.
          </p>
        </section>

        <section className="mt-8 grid gap-8 lg:grid-cols-[340px_minmax(0,1fr)]">
          <div className="space-y-6">
            <Card className="border-slate-200 bg-white shadow-sm">
              <CardHeader>
                <CardTitle>현재 상태</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="current-rank">현재 순위</Label>
                  <Input id="current-rank" type="number" min="1" max="100000" step="1" value={currentRank} onChange={(e) => setCurrentRank(Number(e.target.value))} />
                </div>
                <div>
                  <Label htmlFor="current-points">현재 포인트</Label>
                  <Input id="current-points" type="number" min="0" max="1000000" step="1" value={currentPoints} onChange={(e) => setCurrentPoints(Number(e.target.value))} />
                  {!baseInputValid && <p role="alert" className="mt-2 text-sm font-semibold text-red-700">순위는 1~100,000위, 포인트는 0~1,000,000의 정수로 입력하세요.</p>}
                </div>
              </CardContent>
            </Card>

            <Card className="border-slate-200 bg-white shadow-sm">
              <CardHeader>
                <CardTitle>경기 추가</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="opponent-rank">상대 순위</Label>
                  <Input id="opponent-rank" type="number" min="1" max="100000" step="1" value={opponentRank} onChange={(e) => setOpponentRank(Number(e.target.value))} />
                  {!opponentValid && <p role="alert" className="mt-2 text-sm font-semibold text-red-700">상대 순위는 1~100,000위의 정수로 입력하세요.</p>}
                </div>
                <div>
                  <Label className="mb-2 block" id="result-label">결과</Label>
                  <Select value={result} onValueChange={(value: RankingResult) => setResult(value)}>
                    <SelectTrigger aria-labelledby="result-label"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="win">승</SelectItem>
                      <SelectItem value="loss">패</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="mb-2 block" id="level-label">대회 등급(이 도구의 구분)</Label>
                  <Select value={level} onValueChange={(value: RankingLevel) => setLevel(value)}>
                    <SelectTrigger aria-labelledby="level-label"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="local">지역 대회 ×1</SelectItem>
                      <SelectItem value="regional">광역 대회 ×1.5</SelectItem>
                      <SelectItem value="national">전국 대회 ×2</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button disabled={!baseInputValid || !opponentValid} onClick={addMatch} className="w-full bg-amber-700 text-white hover:bg-amber-800">
                  <Plus className="mr-2 h-4 w-4" aria-hidden="true" />
                  경기 추가
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-3" aria-live="polite">
              <Card className="border-slate-200 bg-white shadow-sm"><CardContent className="p-5"><p className="text-sm text-slate-600">예상 순위(편집 모델)</p><p className="mt-2 text-2xl font-bold text-slate-900">{ranking ? `${ranking.predictedRank}위` : '-'}</p></CardContent></Card>
              <Card className="border-slate-200 bg-white shadow-sm"><CardContent className="p-5"><p className="text-sm text-slate-600">총 포인트</p><p className="mt-2 text-2xl font-bold text-amber-800">{ranking ? ranking.points : '-'}{ranking && matches.length > 0 && <span className="ml-2 text-base font-semibold text-slate-600">({ranking.pointChange >= 0 ? '+' : ''}{ranking.pointChange})</span>}</p></CardContent></Card>
              <Card className="border-slate-200 bg-white shadow-sm"><CardContent className="p-5"><p className="text-sm text-slate-600">입력한 경기 승률</p><p className="mt-2 text-2xl font-bold text-emerald-700">{ranking && ranking.winRate !== null ? `${ranking.winRate}%` : '경기 없음'}</p></CardContent></Card>
            </div>

            <Card className="border-slate-200 bg-white shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-amber-700" aria-hidden="true" />
                  다음 목표 구간
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm leading-6 text-slate-700">
                {!ranking ? (
                  <p>현재 순위와 포인트를 올바르게 입력하면 계산합니다.</p>
                ) : ranking.targetRank === null ? (
                  <p>예상 순위가 1위입니다. 더 올라갈 구간이 없습니다.</p>
                ) : (
                  <p>
                    예상 {ranking.predictedRank}위에서 다음 구간인 {ranking.targetRank}위까지 이 모델 기준으로 약 {ranking.pointsToTarget}포인트가 더 필요합니다
                    (순위 1칸 = {POINTS_PER_RANK}점으로 단순 환산).
                  </p>
                )}
                <div className="grid gap-3 md:grid-cols-3">
                  <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm text-slate-600">현재</p><p className="mt-2 font-semibold text-slate-900">{baseInputValid ? `${currentRank}위` : '-'}</p></div>
                  <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm text-slate-600">예상</p><p className="mt-2 font-semibold text-slate-900">{ranking ? `${ranking.predictedRank}위` : '-'}</p></div>
                  <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm text-slate-600">다음 구간</p><p className="mt-2 font-semibold text-slate-900">{ranking && ranking.targetRank !== null ? `${ranking.targetRank}위` : '-'}</p></div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-slate-200 bg-white shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-amber-700" aria-hidden="true" />
                  경기 기록
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {matches.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-600">
                    아직 추가된 경기가 없습니다.
                  </div>
                ) : (
                  <ul className="space-y-3">
                    {matches.map((match, index) => (
                      <li key={match.id} className="flex flex-col gap-3 rounded-2xl border border-slate-200 p-4 md:flex-row md:items-center md:justify-between">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant="outline">상대 {match.opponentRank}위</Badge>
                          <Badge className={match.result === 'win' ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-100' : 'bg-rose-100 text-rose-800 hover:bg-rose-100'}>
                            {match.result === 'win' ? '승' : '패'}
                          </Badge>
                          <Badge variant="outline">{LEVEL_LABEL[match.level]}</Badge>
                          {ranking && (
                            <span className="text-sm font-semibold text-slate-700">
                              {ranking.deltas[index] >= 0 ? '+' : ''}{ranking.deltas[index]}점
                            </span>
                          )}
                        </div>
                        <Button variant="ghost" size="icon" onClick={() => removeMatch(match.id)} aria-label={`${index + 1}번째 경기 삭제`}>
                          <Trash2 className="h-4 w-4 text-rose-700" aria-hidden="true" />
                        </Button>
                      </li>
                    ))}
                  </ul>
                )}
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mt-10" aria-labelledby="ranking-rules-heading">
          <h2 id="ranking-rules-heading" className="text-2xl font-semibold text-slate-900">이 시뮬레이터의 계산 규칙</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            아래 숫자는 모두 TennisFriends가 정한 편집 규칙입니다. 연구나 협회 규정으로 정한 값이 아니며, 같은 입력이면 늘 같은 결과가 나옵니다.
          </p>
          <div className="mt-4 overflow-x-auto rounded-xl border bg-white">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">랭킹 흐름 시뮬레이터의 항목별 계산 규칙</caption>
              <thead className="bg-slate-50">
                <tr>
                  <th scope="col" className="p-3 font-semibold">항목</th>
                  <th scope="col" className="p-3 font-semibold">규칙</th>
                  <th scope="col" className="p-3 font-semibold">설명</th>
                </tr>
              </thead>
              <tbody>
                {ruleRows.map((row) => (
                  <tr key={row.item} className="border-t">
                    <th scope="row" className="p-3 font-medium">{row.item}</th>
                    <td className="p-3">{row.rule}</td>
                    <td className="p-3">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            예: 800위인 내가 700위 상대를 지역 대회에서 이기면 30 + 2 = 32점을 얻고, 같은 상대에게 지면 10 − 2 = 8점이 빠집니다. 전국 대회라면 각각 2배입니다.
          </p>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">실제 ATP·WTA 랭킹과 다른 점 (간추림)</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700">
              <li>
                두 투어 모두 최근 52주 동안의 대회 결과로 순위를 매깁니다(<a href={ATP_RULEBOOK_URL} target="_blank" rel="noopener noreferrer" className="underline">ATP 규정집 9장</a>, <a href={WTA_RANKINGS_URL} target="_blank" rel="noopener noreferrer" className="underline">WTA 랭킹 설명</a>).
              </li>
              <li>
                포인트는 상대 순위가 아니라 대회 등급과 도달한 라운드로 정해집니다. 예를 들어 두 투어 모두 그랜드슬램 단식 우승은 2000점, 준우승은 1300점입니다(<a href={ATP_FAQ_URL} target="_blank" rel="noopener noreferrer" className="underline">ATP 랭킹 FAQ</a>, WTA 랭킹 설명).
              </li>
              <li>
                모든 대회를 더하지 않고 정해진 수의 대회 결과만 셉니다. WTA는 단식 최대 18개 대회에 WTA 파이널스를 19번째로 더하고, ATP FAQ도 단식 18개 대회에 ATP 파이널스를 19번째로 더한다고 설명합니다.
              </li>
              <li>확인한 두 투어 설명에는 패배하면 포인트를 빼는 규칙이 없습니다. 이 시뮬레이터의 패배 차감은 흐름을 보기 위한 편집 규칙입니다.</li>
            </ul>
            <p className="mt-3 text-xs leading-5 text-slate-500">2026년 12월 25일에 확인한 ATP·WTA 공식 페이지를 간추린 내용입니다. 세부 예외와 최신 점수표는 각 공식 페이지에서 확인하세요.</p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">이렇게 쓰면 좋습니다</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-700">
              <li>동호회나 리그가 승패로 포인트를 주는 방식이라면 실제 규정을 먼저 확인하고, 이 도구로는 &lsquo;이기고 지면 대략 어느 쪽으로 움직이나&rsquo;만 봅니다.</li>
              <li>남은 경기 계획을 몇 가지 넣어 보고, 어떤 결과 조합에서 다음 구간에 닿는지 비교합니다.</li>
              <li>실제 순위는 다른 선수들의 결과로도 바뀌므로, 결과 숫자를 목표로 삼기보다 경기 기록 메모로 씁니다.</li>
            </ol>
            <p className="mt-3 text-xs leading-5 text-slate-500">입력값은 이 화면에서만 쓰이고 저장되지 않으며, 새로고침하면 사라집니다. · {RANKING_SIM_VERSION}</p>
          </div>
        </section>
      </div>
    </div>
  );
}
