"use client";

import { useMemo, useState } from 'react';
import { CheckCircle2, Target, XCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface Pattern {
  name: string;
  density: 'open' | 'medium' | 'dense';
  bestFor: string[];
  pros: string[];
  cons: string[];
  tension: string;
  baseScore: number;
}

// 장점·주의점은 USTA 게재 기사(open vs dense 비교)를 바탕으로 한 일반적 경향이고,
// 점수(baseScore와 가감점)와 참고 텐션은 편집부가 정한 예시 값입니다. 측정값이나 제조사 권장값이 아닙니다.
const patterns: Pattern[] = [
  { name: '16x19', density: 'medium', bestFor: ['균형형 플레이어', '처음 패턴을 비교해 보는 경우'], pros: ['오픈과 덴스 사이의 중간 성격 (편집부 의견)', '극단적인 성향이 없어 비교 기준으로 삼기 쉬움 (편집부 의견)'], cons: ['스핀이나 컨트롤 중 한쪽을 크게 원하면 다른 패턴과 비교해 볼 필요'], tension: '52-58 lbs', baseScore: 86 },
  { name: '18x20', density: 'dense', bestFor: ['방향 컨트롤 중시', '줄을 자주 끊는 플레이어'], pros: ['방향 컨트롤이 좋은 편', '줄이 덜 움직여 줄 수명에 유리한 편'], cons: ['스핀을 만들기 더 어려운 편', '타구감이 더 단단하게 느껴질 수 있음'], tension: '55-62 lbs', baseScore: 90 },
  { name: '16x18', density: 'open', bestFor: ['스핀 지향', '부드러운 타구감 선호'], pros: ['줄 사이 간격이 넓어 공을 물고 스핀을 걸 여지가 큼', '더 부드럽고 팔에 편한 반응인 경우가 많음'], cons: ['줄이 더 자주 끊길 수 있음', '덴스 패턴보다 방향 컨트롤은 덜할 수 있음'], tension: '50-56 lbs', baseScore: 80 },
  { name: '16x15', density: 'open', bestFor: ['스핀 지향', '부드러운 타구감 선호'], pros: ['가로줄이 적어 간격이 넓은 오픈 패턴', '부드러운 반응을 기대할 수 있는 편'], cons: ['줄이 자주 끊길 수 있음', '방향 컨트롤은 덜할 수 있음'], tension: '48-54 lbs', baseScore: 76 },
];

const densityLabels: Record<Pattern['density'], string> = {
  open: '오픈(성긴) 패턴',
  medium: '중간',
  dense: '덴스(촘촘한) 패턴',
};


export default function StringPatternAnalyzerPage() {
  const [pattern, setPattern] = useState('16x19');
  const [skill, setSkill] = useState('intermediate');
  const [style, setStyle] = useState('balanced');

  const recommendation = useMemo(() => {
    const selected = patterns.find((item) => item.name === pattern);
    if (!selected) return null;

    let score = selected.baseScore;
    if (skill === 'beginner' && selected.density === 'dense') score -= 10;
    if (skill === 'advanced' && selected.density === 'dense') score += 5;
    if (style === 'control' && selected.density === 'dense') score += 8;
    if (style === 'spin' && selected.density === 'open') score += 8;
    if (style === 'power' && selected.density === 'open') score += 6;

    return { ...selected, score: Math.max(0, Math.min(100, score)) };
  }, [pattern, skill, style]);

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,_#f5f3ff_0%,_#ffffff_35%,_#f8fafc_100%)]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <section className="rounded-[32px] bg-gradient-to-r from-violet-600 to-fuchsia-500 px-8 py-10 text-white shadow-xl">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">스트링 패턴 4가지 비교하기</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-violet-50">
            패턴 하나와 실력·성향을 고르면, 편집부가 정한 기본점에 조건별 가감점을 더한 참고 점수와 그 패턴의 일반적인 장단점을 보여 줍니다.
            측정이나 개인 맞춤 분석이 아니며, 실제 선택은 시타와 라켓 제조사 정보로 확인하세요.
          </p>
        </section>

        <section className="mt-8 grid gap-8 lg:grid-cols-[340px_minmax(0,1fr)]">
          <Card className="border-slate-200 bg-white shadow-sm">
            <CardHeader>
              <CardTitle>조건 선택</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label className="mb-2 block">스트링 패턴</Label>
                <Select value={pattern} onValueChange={setPattern}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {patterns.map((item) => (
                      <SelectItem key={item.name} value={item.name}>{item.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="mb-3 block">실력 수준</Label>
                <RadioGroup value={skill} onValueChange={setSkill} className="space-y-3">
                  <div className="flex items-center gap-2"><RadioGroupItem value="beginner" id="skill-beginner" /><Label htmlFor="skill-beginner">입문</Label></div>
                  <div className="flex items-center gap-2"><RadioGroupItem value="intermediate" id="skill-intermediate" /><Label htmlFor="skill-intermediate">중급</Label></div>
                  <div className="flex items-center gap-2"><RadioGroupItem value="advanced" id="skill-advanced" /><Label htmlFor="skill-advanced">상급</Label></div>
                </RadioGroup>
              </div>

              <div>
                <Label className="mb-3 block">플레이 성향</Label>
                <RadioGroup value={style} onValueChange={setStyle} className="space-y-3">
                  <div className="flex items-center gap-2"><RadioGroupItem value="balanced" id="style-balanced" /><Label htmlFor="style-balanced">균형형</Label></div>
                  <div className="flex items-center gap-2"><RadioGroupItem value="control" id="style-control" /><Label htmlFor="style-control">컨트롤 우선</Label></div>
                  <div className="flex items-center gap-2"><RadioGroupItem value="spin" id="style-spin" /><Label htmlFor="style-spin">스핀 우선</Label></div>
                  <div className="flex items-center gap-2"><RadioGroupItem value="power" id="style-power" /><Label htmlFor="style-power">파워 우선</Label></div>
                </RadioGroup>
              </div>

            </CardContent>
          </Card>

          {recommendation && (
            <div className="space-y-6">
              <Card className="border-slate-200 bg-white shadow-sm">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-2xl">{recommendation.name}</CardTitle>
                      <p className="mt-1 text-sm text-slate-500">참고 텐션 {recommendation.tension} (편집부 예시, 제조사 권장값 아님)</p>
                    </div>
                    <Badge variant="outline">{densityLabels[recommendation.density]}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div className="flex items-center gap-4">
                    <span className="text-2xl font-bold text-violet-600">{recommendation.score}점</span>
                    <Progress value={recommendation.score} className="h-3 flex-1" />
                  </div>
                  <p className="text-xs leading-5 text-slate-500">편집부 기준 참고 점수입니다. 측정값이 아니며, 아래 계산 방식으로만 정해집니다.</p>

                  <div>
                    <p className="mb-2 text-sm font-medium text-slate-500">잘 맞는 유형</p>
                    <div className="flex flex-wrap gap-2">
                      {recommendation.bestFor.map((item) => (
                        <Badge key={item} className="bg-violet-100 text-violet-700 hover:bg-violet-100">{item}</Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="grid gap-6 md:grid-cols-2">
                <Card className="border-slate-200 bg-white shadow-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-emerald-700">
                      <CheckCircle2 className="h-5 w-5" />
                      장점
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {recommendation.pros.map((item) => (
                      <div key={item} className="rounded-2xl bg-emerald-50 p-4 text-sm leading-6 text-emerald-900">{item}</div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="border-slate-200 bg-white shadow-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-rose-700">
                      <XCircle className="h-5 w-5" />
                      주의점
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {recommendation.cons.map((item) => (
                      <div key={item} className="rounded-2xl bg-rose-50 p-4 text-sm leading-6 text-rose-900">{item}</div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              <Card className="border-slate-200 bg-slate-50">
                <CardContent className="grid gap-4 p-6 md:grid-cols-3">
                  <div>
                    <div className="flex items-center gap-2 text-slate-900"><Target className="h-4 w-4 text-violet-600" />해석 팁</div>
                    <p className="mt-2 text-sm leading-6 text-slate-600">패턴은 스트링 종류와 텐션과 함께 봐야 실제 타구감이 더 정확합니다.</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 text-slate-900"><CheckCircle2 className="h-4 w-4 text-violet-600" />입문자 기준</div>
                    <p className="mt-2 text-sm leading-6 text-slate-600">입문자라면 극단적인 패턴보다 16x19 같은 중간형부터 시타해 보는 것을 편집부는 권합니다.</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 text-slate-900"><Target className="h-4 w-4 text-violet-600" />성향 우선</div>
                    <p className="mt-2 text-sm leading-6 text-slate-600">스핀과 컨트롤 중 무엇을 더 우선하는지 먼저 정하면 선택이 쉬워집니다.</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-slate-200 bg-white shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg">점수 계산 방식 (편집부 기준)</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm leading-6 text-slate-600">
                  <p>기본점: 16x19 86점, 18x20 90점, 16x18 80점, 16x15 76점. 여기에 아래 가감점을 더하고 0~100점으로 자릅니다.</p>
                  <ul className="list-disc space-y-1 pl-5">
                    <li>입문 + 덴스 패턴: -10점 / 상급 + 덴스 패턴: +5점</li>
                    <li>컨트롤 우선 + 덴스 패턴: +8점</li>
                    <li>스핀 우선 + 오픈 패턴: +8점 / 파워 우선 + 오픈 패턴: +6점</li>
                  </ul>
                  <p>이 결과는 저장되지 않습니다.</p>
                </CardContent>
              </Card>

              <Card className="border-slate-200 bg-white shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg">근거와 한계</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm leading-6 text-slate-600">
                  <p>
                    오픈 패턴은 줄 사이 공간이 넓어 공을 물 기회가 많고 대체로 더 부드럽지만 줄이 더 자주 끊기며, 덴스 패턴은 방향 컨트롤과 줄 수명에 유리한 대신 스핀을 만들기 더 어렵다는 설명은 USTA에 실린 TENNIS Magazine 기사(2017년 1월 1일 게재)를 따랐습니다.
                    이 기사는 18x20을 덴스 패턴으로 분류하고, 16x18·16x19는 예전에는 오픈으로 여겨졌다고 적고 있습니다. 파워(반발력)와 텐션에 대해서는 이 기사가 다루지 않습니다.{' '}
                    <a
                      href="https://www.usta.com/en/home/improve/gear-up/national/what-affect-does-string-pattern-have-on-a-racquet.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-violet-700 underline"
                    >
                      USTA, String Pattern: Which is the right one for me?
                    </a>
                  </p>
                  <p>
                    ITF 테니스 규칙 부록 II는 줄이 서로 교차하는 패턴이어야 하고, 전체적으로 고르게 매되 특히 가운데가 다른 곳보다 성기면 안 된다고 정합니다.{' '}
                    <a
                      href="https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-violet-700 underline"
                    >
                      ITF 2026 Rules of Tennis (부록 II)
                    </a>
                  </p>
                  <p>텐션은 라켓 제조사가 안내한 권장 범위가 있다면 그것을 먼저 따르고, 줄 종류와 함께 스트링어와 상의하세요.</p>
                </CardContent>
              </Card>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
