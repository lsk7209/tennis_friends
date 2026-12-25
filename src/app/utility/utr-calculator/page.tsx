'use client';

import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Calculator, CheckCircle2, Info, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface MatchResult {
  opponentUTR: string;
  myGames: string;
  opponentGames: string;
}

export default function UTRCalculatorPage() {
  const [step, setStep] = useState<'intro' | 'input' | 'result'>('intro');
  const [matches, setMatches] = useState<MatchResult[]>([{ opponentUTR: '', myGames: '', opponentGames: '' }]);
  // 입력을 한 번이라도 바꾼 뒤에만 입력 안내(role=alert)를 보여 줍니다(빈 화면에서 바로 오류를 읽지 않도록).
  const [touched, setTouched] = useState(false);
  const isValidMatch = (match: MatchResult) => {
    const utr = Number(match.opponentUTR);
    const mine = Number(match.myGames);
    const opponent = Number(match.opponentGames);
    return Number.isFinite(utr) && utr >= 1 && utr <= 16.5 && Number.isInteger(mine) && mine >= 0 && mine <= 99 && Number.isInteger(opponent) && opponent >= 0 && opponent <= 99 && mine + opponent > 0;
  };
  const allMatchesValid = matches.every(isValidMatch);

  const calculatedUTR = useMemo(() => {
    let totalWeight = 0;
    let weightedSum = 0;

    matches.forEach((match) => {
      const opponentUTR = Number(match.opponentUTR);
      const myGames = Number(match.myGames);
      const opponentGames = Number(match.opponentGames);
      const totalGames = myGames + opponentGames;

      if (isValidMatch(match)) {
        const winRatio = myGames / totalGames;
        const estimate = Math.max(1, Math.min(16.5, opponentUTR + (winRatio - 0.5) * 2));
        weightedSum += estimate * totalGames;
        totalWeight += totalGames;
      }
    });

    return totalWeight > 0 ? Math.round((weightedSum / totalWeight) * 100) / 100 : null;
  }, [matches]);

  const addMatch = () => {
    if (matches.length < 10) {
      setMatches((prev) => [...prev, { opponentUTR: '', myGames: '', opponentGames: '' }]);
    }
  };

  const updateMatch = (index: number, field: keyof MatchResult, value: string) => {
    setTouched(true);
    setMatches((prev) => prev.map((match, i) => (i === index ? { ...match, [field]: value } : match)));
  };

  const removeMatch = (index: number) => {
    if (matches.length > 1) {
      setMatches((prev) => prev.filter((_, i) => i !== index));
    }
  };

  if (step === 'intro') {
    return (
      <div className="min-h-screen bg-[linear-gradient(180deg,_#eff6ff_0%,_#ffffff_35%,_#f8fafc_100%)]">
        <section className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <div className="rounded-[32px] bg-gradient-to-r from-blue-600 to-violet-500 px-8 py-10 text-white shadow-xl">
              <Badge className="bg-white/15 text-white hover:bg-white/15">
                <Sparkles className="mr-2 h-4 w-4" />
                비공식 UTR 참고 계산기
              </Badge>
              <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">경기 결과로 UTR 참고 추정치 계산하기</h1>
              <p className="mt-4 max-w-3xl text-lg leading-8 text-blue-50">
                상대의 UTR과 내가 딴 게임 수, 상대가 딴 게임 수를 직접 입력하면 TennisFriends가 정한 단순 공식으로 참고용 숫자를 계산합니다.
                UTR Sports의 공식 레이팅이 아니고, 공식 알고리즘을 재현하지도 않으며, 실력을 측정하지 않습니다.
              </p>
              <div className="mt-8">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50" onClick={() => setStep('input')}>
                  <Calculator className="mr-2 h-5 w-5" />
                  계산 시작
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <Card className="border-slate-200 bg-white shadow-sm">
                <CardContent className="space-y-3 p-6 text-sm leading-6 text-slate-600">
                  <h2 className="text-lg font-bold text-slate-900">공식 UTR은 이렇게 정해집니다</h2>
                  <p>
                    UTR Sports 공식 설명에 따르면 UTR은 1.00~16.50 척도이고, 승패가 아니라 경기 스코어를 바탕으로 최근 12개월 안의 최대 30경기 결과를 가중 평균합니다.
                    계산에는 최근 상대들의 현재 레이팅이 쓰이며, 검증된 대회 운영자가 올린 결과만 Verified UTR에 반영됩니다(
                    <a href="https://www.utrsports.net/pages/how-utr-works" target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">UTR Sports: How UTR Works</a>
                    , 2026년 12월 확인).
                  </p>
                  <p>
                    같은 페이지에 따르면 UTR Sports에서 프로필을 만들고 경기 결과가 하나도 없으면 짧은 설문으로 추정(Estimated) 레이팅을, 경기 결과가 1개 생기면 예상(Projected) 레이팅을 받습니다.
                    Verified UTR에는 검증된 외부 대회 운영자의 결과만 반영됩니다.
                  </p>
                  <p>
                    공식 레이팅은 이긴 게임 비율과 상대 레이팅을 함께 봅니다. 같은 페이지는 높은 상대에게 예상대로 크게 져도 레이팅이 깎이지 않고 접전이면 오를 수 있으며, 낮은 상대에게는 예상보다 많은 게임을 따야 오르고 접전이면 내려갈 수 있다고 설명합니다.
                  </p>
                  <p>이 페이지는 UTR Sports와 관련이 없습니다.</p>
                </CardContent>
              </Card>
              <Card className="border-slate-200 bg-white shadow-sm">
                <CardContent className="space-y-3 p-6 text-sm leading-6 text-slate-600">
                  <h2 className="text-lg font-bold text-slate-900">이 계산기가 하는 일</h2>
                  <ul className="list-disc space-y-1 pl-5">
                    <li>경기별로 상대 UTR + (내 게임 승률 − 0.5) × 2를 계산하고 1~16.5 사이로 자릅니다.</li>
                    <li>경기별 값을 총 게임 수로 가중 평균해 소수 둘째 자리까지 보여 줍니다.</li>
                    <li>그래서 경기별 값은 상대 UTR에서 최대 ±1만 움직입니다. 예: 상대 7.0에게 6-0 6-0으로 이기면 8.0, 0-6 0-6으로 지면 6.0입니다.</li>
                    <li>공식 UTR처럼 상대와의 레이팅 차이에 따른 기대 게임 수를 계산하지 않으므로, 높은 상대와의 접전이나 낮은 상대와의 접전을 공식 UTR과 같은 방식으로 평가하지 않습니다.</li>
                    <li>날짜, 경기 형식, 대회 검증 여부, 상대 레이팅의 변화는 반영하지 않습니다.</li>
                    <li>입력값은 이 화면에서만 계산하며 저장하지 않습니다.</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (step === 'input') {
    return (
      <div className="min-h-screen bg-[linear-gradient(180deg,_#eff6ff_0%,_#ffffff_35%,_#f8fafc_100%)] py-12">
        <div className="mx-auto max-w-3xl px-4">
          <Button variant="ghost" onClick={() => setStep('intro')} className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            돌아가기
          </Button>

          <Card className="border-slate-200 bg-white shadow-xl">
            <CardContent className="p-8">
              <div className="text-center">
                <h1 className="text-3xl font-bold text-slate-900">경기 결과 입력</h1>
                <p className="mt-2 text-slate-600">경기 1~10개를 입력하면 단순 공식으로 참고 추정치를 계산합니다. 상대 UTR은 직접 확인한 값을 넣으세요.</p>
              </div>

              <div className="mt-8 space-y-5">
                {matches.map((match, index) => (
                  <Card key={index} className="border-slate-200 bg-slate-50">
                    <CardContent className="p-5">
                      <div className="flex items-center justify-between">
                        <Badge variant="outline">경기 {index + 1}</Badge>
                        {matches.length > 1 && (
                          <Button variant="ghost" size="sm" onClick={() => removeMatch(index)}>
                            삭제
                          </Button>
                        )}
                      </div>
                      <div className="mt-4 grid gap-4 md:grid-cols-3">
                        <div>
                          <Label htmlFor={`utr-${index}`}>상대 UTR</Label>
                          <Input id={`utr-${index}`} type="number" min="1" max="16.5" step="0.01" value={match.opponentUTR} onChange={(e) => updateMatch(index, 'opponentUTR', e.target.value)} />
                        </div>
                        <div>
                          <Label htmlFor={`my-${index}`}>내 게임 수</Label>
                          <Input id={`my-${index}`} type="number" min="0" max="99" step="1" value={match.myGames} onChange={(e) => updateMatch(index, 'myGames', e.target.value)} />
                        </div>
                        <div>
                          <Label htmlFor={`opp-${index}`}>상대 게임 수</Label>
                          <Input id={`opp-${index}`} type="number" min="0" max="99" step="1" value={match.opponentGames} onChange={(e) => updateMatch(index, 'opponentGames', e.target.value)} />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {matches.length < 10 && (
                  <Button variant="outline" className="w-full border-dashed" onClick={addMatch}>
                    경기 추가
                  </Button>
                )}

                {touched && !allMatchesValid && <p role="alert" className="text-sm font-semibold text-red-700">모든 경기에 상대 UTR 1~16.5와 0~99 사이의 정수 게임 수를 입력하세요. 양쪽 게임 수 합은 1 이상이어야 합니다.</p>}
                {!touched && <p className="text-sm text-slate-600">모든 경기에 상대 UTR(1~16.5)과 양쪽 게임 수(0~99 정수, 합 1 이상)를 넣으면 계산하기 버튼이 켜집니다.</p>}
                <Button disabled={!allMatchesValid} className="w-full bg-blue-600 text-white hover:bg-blue-700" onClick={() => setStep('result')}>
                  <Calculator className="mr-2 h-5 w-5" />
                  계산하기
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,_#eff6ff_0%,_#ffffff_35%,_#f8fafc_100%)] py-12">
      <div className="mx-auto max-w-3xl px-4">
        <Card className="overflow-hidden border-slate-200 bg-white shadow-2xl">
          <div className="bg-gradient-to-r from-blue-600 to-violet-500 p-8 text-center text-white">
            <p className="text-sm tracking-[0.1em] text-blue-100">비공식 참고 추정치</p>
            <div className="mt-3 text-6xl font-extrabold">{calculatedUTR ?? '-'}</div>
            <Badge className="mt-4 bg-white/15 text-white hover:bg-white/15">공식 UTR 아님</Badge>
          </div>

          <CardContent className="p-8">
            <div className="text-center">
              <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-500" />
              <h2 className="mt-4 text-2xl font-bold text-slate-900">계산 완료</h2>
              <p className="mt-2 text-slate-600">입력한 {matches.length}개 경기 결과를 아래 공식에 넣은 값입니다. 실력 등급이나 공식 UTR을 뜻하지 않습니다.</p>
            </div>

            <div className="mt-8 rounded-2xl bg-slate-50 p-6">
              <div className="flex items-center gap-2 text-slate-900">
                <Info className="h-5 w-5 text-blue-600" />
                <p className="font-semibold">계산 기준과 한계</p>
              </div>
              <div className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
                <p>모델 tf-utr-estimate-v2-20261224: 경기별 추정값은 상대 UTR + (게임 승률 − 0.5) × 2이며 1~16.5로 제한한 뒤 총 게임 수로 가중 평균하고 소수 둘째 자리에서 반올림합니다. 이 공식은 TennisFriends가 정한 것이며 검증 연구가 없습니다.</p>
                <p>경기별 값은 상대 UTR에서 최대 ±1만 움직입니다(예: 상대 7.0에게 6-0 6-0 승이면 8.0, 0-6 0-6 패면 6.0). 결과가 상대 UTR 근처에 모이는 것은 이 공식의 성질이지 실력 판정이 아닙니다.</p>
                <p>공식 UTR은 최근 12개월·최대 30경기, 상대의 현재 레이팅, 경기 형식별 가중치 등을 쓰므로 이 값과 크게 다를 수 있습니다. 내 공식 레이팅은 UTR Sports에서 확인하세요.</p>
                <p>입력값과 결과는 저장되지 않으며 새로고침하면 사라집니다.</p>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button variant="outline" className="flex-1" onClick={() => setStep('input')}>
                다시 계산
              </Button>
              <Button className="flex-1 bg-blue-600 text-white hover:bg-blue-700" onClick={() => setStep('intro')}>
                처음으로
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
