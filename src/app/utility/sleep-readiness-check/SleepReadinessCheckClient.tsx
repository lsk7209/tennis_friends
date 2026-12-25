"use client";

import { useMemo, useState } from "react";
import { MoonStar, TrendingUp, TriangleAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const CDC_SLEEP_URL = "https://www.cdc.gov/sleep/about/index.html";
const NHS_INSOMNIA_URL = "https://www.nhs.uk/conditions/insomnia/";

// CDC는 18~60세 7시간 이상, 61~64세 7~9시간, 65세 이상 7~8시간을 권장합니다(성인은 모두 최소 7시간).
const CDC_ADULT_MIN_HOURS = 7;
// 5시간 미만은 TennisFriends 편집 기준으로 '가볍게 치거나 쉬는 구간'에 고정합니다.
const VERY_SHORT_SLEEP_HOURS = 5;

export default function SleepReadinessCheckClient() {
  const [sleepHours, setSleepHours] = useState("7");
  const [sleepQuality, setSleepQuality] = useState("4");
  const [soreness, setSoreness] = useState("2");
  const [stress, setStress] = useState("2");
  const [lateCaffeine, setLateCaffeine] = useState(false);
  const inputsValid = [sleepHours, sleepQuality, soreness, stress].every((value) => value.trim() !== "" && Number.isFinite(Number(value))) && Number(sleepHours) >= 0 && Number(sleepHours) <= 16 && [sleepQuality, soreness, stress].every((value) => Number(value) >= 1 && Number(value) <= 5);

  const result = useMemo(() => {
    const hours = Number(sleepHours) || 0;
    const quality = Number(sleepQuality) || 0;
    const body = Number(soreness) || 0;
    const mental = Number(stress) || 0;

    let score = 0;
    score += Math.min(40, Math.max(0, (hours - 4) * 10));
    score += quality * 8;
    score += (6 - body) * 5;
    score += (6 - mental) * 4;
    if (!lateCaffeine) score += 6;
    score = Math.max(0, Math.min(100, score));

    // 짧은 수면은 다른 입력이 좋아도 높은 구간이 나오지 않게 상한을 둡니다(편집 기준).
    const shortSleep = hours < CDC_ADULT_MIN_HOURS;
    const veryShortSleep = hours < VERY_SHORT_SLEEP_HOURS;
    if (veryShortSleep) score = Math.min(score, 59);
    else if (shortSleep) score = Math.min(score, 79);

    const status = score >= 80 ? "평소 강도로 쳐도 되는 구간(통증 없을 때)" : score >= 60 ? "시간이나 강도를 줄이는 구간" : "가볍게 치거나 쉬는 구간";
    const focus =
      score >= 80 ? "평소 연습이나 게임. 몸이 무거우면 언제든 줄이기" : score >= 60 ? "기술 반복 위주로 하고 게임 수나 시간 줄이기" : "가벼운 걷기나 짧은 랠리, 또는 하루 쉬기";

    return { score: inputsValid ? score : 0, status: inputsValid ? status : "입력 오류", focus, shortSleep: inputsValid && shortSleep, veryShortSleep: inputsValid && veryShortSleep };
  }, [inputsValid, lateCaffeine, sleepHours, sleepQuality, soreness, stress]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <section className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <Card>
          <CardHeader>
            <Badge className="w-fit bg-indigo-600 text-white">편집 기준 참고 점수</Badge>
            <h1 className="mt-3 text-3xl font-semibold leading-none">
              테니스 수면 준비도 체크
            </h1>
            <p className="text-sm leading-6 text-muted-foreground">
              어젯밤 수면과 오늘 몸 상태를 넣으면 0~100점의 참고 점수를 계산합니다. 점수 규칙은 TennisFriends 편집 기준이며
              진단이나 의학적 판단이 아닙니다. 오늘 연습을 얼마나 할지 정할 때 참고만 하세요.
            </p>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="sleepHours">수면 시간 (시간)</Label>
              <Input id="sleepHours" type="number" min="0" max="16" step="0.1" value={sleepHours} onChange={(e) => setSleepHours(e.target.value)} />
            </div>
            {!inputsValid && <p role="alert" className="md:col-span-2 text-sm font-semibold text-red-700">수면 시간은 0~16시간, 평점은 각각 1~5로 입력하세요.</p>}
            <div className="space-y-2">
              <Label htmlFor="sleepQuality">수면 질 (1~5)</Label>
              <Input id="sleepQuality" type="number" min="1" max="5" value={sleepQuality} onChange={(e) => setSleepQuality(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="soreness">근육 피로도 (1~5)</Label>
              <Input id="soreness" type="number" min="1" max="5" value={soreness} onChange={(e) => setSoreness(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="stress">스트레스 (1~5)</Label>
              <Input id="stress" type="number" min="1" max="5" value={stress} onChange={(e) => setStress(e.target.value)} />
            </div>
            <label className="flex items-center gap-3 rounded-xl border p-3 md:col-span-2">
              <Checkbox checked={lateCaffeine} onCheckedChange={(checked) => setLateCaffeine(Boolean(checked))} />
              <span className="text-sm">오후 늦게 카페인을 마셨다</span>
            </label>
          </CardContent>
        </Card>

        <div className="grid gap-4">
          <Card className="bg-gradient-to-br from-indigo-50 to-slate-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <MoonStar className="h-5 w-5 text-indigo-600" />
                참고 점수
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-5xl font-bold">{result.score}</p>
              <p className="mt-2 text-lg font-medium">{result.status}</p>
              {result.shortSleep && (
                <p role="status" className="mt-3 rounded-lg bg-amber-50 p-3 text-sm font-semibold text-amber-900">
                  {result.veryShortSleep
                    ? "수면이 5시간보다 짧아 다른 입력과 상관없이 '가볍게 치거나 쉬는 구간'으로 표시합니다(최대 59점)."
                    : "수면이 7시간보다 짧아 '평소 강도' 구간은 표시하지 않습니다(최대 79점)."}{" "}
                  CDC는 성인에게 하루 7시간 이상(61~64세 7~9시간, 65세 이상 7~8시간)의 수면을 권장합니다.
                </p>
              )}
              <div className="mt-4 h-3 rounded-full bg-white">
                <div className="h-3 rounded-full bg-indigo-600" style={{ width: `${result.score}%` }} />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <TrendingUp className="h-5 w-5 text-emerald-600" />
                오늘 추천
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm leading-6">
              <p><strong>오늘 연습 제안(편집 기준):</strong> {result.focus}</p>
              <p><strong>통증이 있다면:</strong> 점수와 상관없이 경기 중 통증이 생기면 그날은 플레이를 멈추세요.</p>
              <p>
                <strong>오늘 밤 수면:</strong> 미국 질병통제예방센터(CDC)는 매일 같은 시간에 자고 일어나기, 잠자기 최소 30분 전 전자기기 끄기,
                오후나 저녁 카페인 피하기를 안내합니다. NHS는 잠자기 최소 6시간 전부터 술, 차, 커피를 피하고 잠자기 최소 1시간 전에는 긴장을 풀라고 안내합니다.{" "}
                <a href={CDC_SLEEP_URL} target="_blank" rel="noopener noreferrer" className="underline">CDC 수면 안내</a>
                {" · "}
                <a href={NHS_INSOMNIA_URL} target="_blank" rel="noopener noreferrer" className="underline">NHS 불면증 안내</a>
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <TriangleAlert className="h-5 w-5 text-amber-500" />
                잠 문제가 계속될 때
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm leading-6 text-muted-foreground">
              <p>CDC는 18~60세 성인에게 하루 7시간 이상, 61~64세는 7~9시간, 65세 이상은 7~8시간의 수면을 권장하고, 잠에 문제가 있으면 의료진과 상담하라고 안내합니다.</p>
              <p>NHS는 아래 중 하나라도 해당하면 진료(GP)를 받으라고 안내합니다.</p>
              <ul className="list-disc space-y-1 pl-5">
                <li>잠자는 습관을 바꿔도 불면증이 나아지지 않았다</li>
                <li>몇 달째 잠들기 어렵거나 잠을 잘 자지 못한다</li>
                <li>불면증이 일상생활에 영향을 줘서 버티기 힘들다</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="mt-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">
              <h2>점수 계산 방식 (편집 기준)</h2>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-6 text-muted-foreground">
            <p>각 항목 점수를 더한 뒤 0~100점으로 자르고, 수면이 짧으면 아래 상한을 적용합니다. 배점과 구간은 연구로 검증된 기준이 아니라 TennisFriends가 정한 참고 규칙입니다. 오늘 경기 일정 여부는 점수에 넣지 않습니다.</p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <caption className="mb-2 text-left text-sm">항목별 배점</caption>
                <thead>
                  <tr className="border-b">
                    <th scope="col" className="py-2 pr-3 font-semibold text-foreground">입력</th>
                    <th scope="col" className="py-2 font-semibold text-foreground">배점</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b align-top">
                    <th scope="row" className="py-2 pr-3 font-medium text-foreground">수면 시간</th>
                    <td className="py-2">4시간을 넘는 1시간마다 10점, 최대 40점(8시간 이상이면 40점)</td>
                  </tr>
                  <tr className="border-b align-top">
                    <th scope="row" className="py-2 pr-3 font-medium text-foreground">수면 질 (1~5)</th>
                    <td className="py-2">입력값 × 8점</td>
                  </tr>
                  <tr className="border-b align-top">
                    <th scope="row" className="py-2 pr-3 font-medium text-foreground">근육 피로도 (1~5)</th>
                    <td className="py-2">(6 − 입력값) × 5점. 피로할수록 낮아집니다</td>
                  </tr>
                  <tr className="border-b align-top">
                    <th scope="row" className="py-2 pr-3 font-medium text-foreground">스트레스 (1~5)</th>
                    <td className="py-2">(6 − 입력값) × 4점</td>
                  </tr>
                  <tr className="border-b align-top">
                    <th scope="row" className="py-2 pr-3 font-medium text-foreground">오후 늦은 카페인</th>
                    <td className="py-2">마시지 않았으면 6점</td>
                  </tr>
                  <tr className="border-b align-top">
                    <th scope="row" className="py-2 pr-3 font-medium text-foreground">짧은 수면 상한</th>
                    <td className="py-2">수면 7시간 미만이면 최대 79점(평소 강도 구간 표시 안 함), 5시간 미만이면 최대 59점(가볍게 치거나 쉬는 구간). 7시간은 CDC 성인 권장 수면의 최솟값, 5시간은 TennisFriends 편집 기준입니다</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>표시 구간: 80점 이상 평소 강도, 60점 이상 80점 미만 시간이나 강도 줄이기, 60점 미만 가볍게 치거나 쉬기. 낮은 점수가 며칠 이어지면 연습량을 줄이고, 잠 문제가 계속되면 위 안내처럼 진료를 받으세요.</p>
            <h3 className="pt-2 text-base font-semibold text-foreground">며칠 동안 적어 보기</h3>
            <p>점수 하나보다 며칠의 흐름이 더 쓸모 있습니다. 아래처럼 사흘 정도 적어 보면 잠이 짧은 날 연습을 어떻게 줄였는지 돌아보기 쉽습니다. 첫 줄은 작성 예시입니다.</p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <caption className="mb-2 text-left text-sm">3일 기록표 예시</caption>
                <thead>
                  <tr className="border-b">
                    <th scope="col" className="py-2 pr-3 font-semibold text-foreground">날짜</th>
                    <th scope="col" className="py-2 pr-3 font-semibold text-foreground">수면 시간</th>
                    <th scope="col" className="py-2 pr-3 font-semibold text-foreground">참고 점수</th>
                    <th scope="col" className="py-2 pr-3 font-semibold text-foreground">실제로 한 연습</th>
                    <th scope="col" className="py-2 font-semibold text-foreground">통증 여부</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b align-top">
                    <td className="py-2 pr-3">예시) 1일째</td>
                    <td className="py-2 pr-3">6시간</td>
                    <td className="py-2 pr-3">73점</td>
                    <td className="py-2 pr-3">기술 반복 40분, 게임 1개</td>
                    <td className="py-2">없음</td>
                  </tr>
                  <tr className="border-b align-top">
                    <td className="py-2 pr-3">2일째</td>
                    <td className="py-2 pr-3"></td>
                    <td className="py-2 pr-3"></td>
                    <td className="py-2 pr-3"></td>
                    <td className="py-2"></td>
                  </tr>
                  <tr className="align-top">
                    <td className="py-2 pr-3">3일째</td>
                    <td className="py-2 pr-3"></td>
                    <td className="py-2 pr-3"></td>
                    <td className="py-2 pr-3"></td>
                    <td className="py-2"></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
