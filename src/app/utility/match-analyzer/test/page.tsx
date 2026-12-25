'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowRight, ArrowLeft, Info } from 'lucide-react';
import { toast } from 'sonner';
import {
  buildMatchCountQuery,
  emptyMatchCounts,
  getMatchCountsIssue,
  MAX_MATCH_COUNT,
  type MatchCountParam,
} from '@/lib/matchAnalyzer';

const MATCH_ISSUE_MESSAGES: Record<NonNullable<ReturnType<typeof getMatchCountsIssue>>, string> = {
  'nothing-recorded': '계산할 수 있는 항목이 없습니다. 적어도 한 항목은 시도 횟수(또는 에러 수)를 넣어 주세요.',
  'winners-without-errors':
    '계산할 수 있는 항목이 없습니다. 위너 ÷ 에러 비율은 에러를 1개 이상 적어야 계산됩니다. 에러 수를 적거나 다른 항목(첫 서브, 리턴, 네트, 브레이크 기회)도 함께 넣어 주세요.',
  'success-exceeds-attempts': '이긴(성공한) 횟수는 전체 시도 횟수를 넘을 수 없습니다. 숫자를 다시 확인해 주세요.',
};

const ITF_RULES_URL = 'https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf';

type Field = { key: MatchCountParam; label: string; hint?: string };
type Step = { title: string; description: string; fields: Field[] };

const STEPS: Step[] = [
  {
    title: '첫 서브',
    description: '내 서브 게임에서 첫 서브를 넣은 횟수와 첫 서브를 시도한 횟수를 적어 주세요.',
    fields: [
      { key: 'fsIn', label: '첫 서브가 들어간 횟수' },
      { key: 'fsTotal', label: '첫 서브 시도 횟수', hint: '서브를 시작한 포인트 수와 같습니다.' },
    ],
  },
  {
    title: '리턴 포인트',
    description: '상대 서브 게임에서 리턴한 포인트 수와 그중 이긴 포인트 수를 적어 주세요.',
    fields: [
      { key: 'r1Won', label: '상대 첫 서브 포인트 중 이긴 수' },
      { key: 'r1Total', label: '상대 첫 서브가 들어간 포인트 수' },
      { key: 'r2Won', label: '상대 세컨 서브 포인트 중 이긴 수' },
      { key: 'r2Total', label: '상대 세컨 서브 포인트 수', hint: '모르면 둘 다 0으로 두세요.' },
    ],
  },
  {
    title: '위너',
    description: '상대가 라켓에 닿지 못한 채 내 샷으로 끝난 포인트(위너)를 샷별로 적어 주세요.',
    fields: [
      { key: 'wFh', label: '포핸드 위너' },
      { key: 'wBh', label: '백핸드 위너' },
      { key: 'wVo', label: '발리 위너' },
      { key: 'wOh', label: '스매시 위너' },
    ],
  },
  {
    title: '에러',
    description: '내 실수로 끝난 포인트를 샷별로 적어 주세요. 기준은 스스로 정하고, 다음 경기에도 같은 기준으로 세세요.',
    fields: [
      { key: 'eFh', label: '포핸드 에러' },
      { key: 'eBh', label: '백핸드 에러' },
      { key: 'eVo', label: '발리 에러' },
      { key: 'eOh', label: '스매시 에러' },
    ],
  },
  {
    title: '네트 포인트',
    description: '내가 네트에 나가 있을 때 끝난 포인트 가운데 이긴 수와 진 수를 적어 주세요.',
    fields: [
      { key: 'netWon', label: '네트에서 이긴 포인트' },
      { key: 'netLost', label: '네트에서 진 포인트' },
    ],
  },
  {
    title: '브레이크 기회',
    description: '상대 서브 게임에서 이 포인트만 따면 그 게임을 가져오는 상황(브레이크 기회)을 몇 번 맞았고 몇 번 살렸는지 적어 주세요.',
    fields: [
      { key: 'bpWon', label: '살린 브레이크 기회' },
      { key: 'bpChances', label: '맞은 브레이크 기회' },
    ],
  },
];

const ALL_FIELDS = STEPS.flatMap((step) => step.fields);

const parseCount = (raw: string): number | null => {
  if (raw.trim() === '') return 0;
  if (!/^\d{1,3}$/.test(raw.trim())) return null;
  return Number(raw.trim());
};

export default function MatchAnalyzerTest() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [raw, setRaw] = useState<Record<MatchCountParam, string>>(
    () => Object.fromEntries(ALL_FIELDS.map((field) => [field.key, ''])) as Record<MatchCountParam, string>,
  );

  const step = STEPS[currentStep];
  const isLastStep = currentStep === STEPS.length - 1;
  const progress = Math.round(((currentStep + 1) / STEPS.length) * 100);

  const submit = () => {
    const counts = emptyMatchCounts();
    for (const field of ALL_FIELDS) {
      const value = parseCount(raw[field.key]);
      if (value === null) {
        toast.error(`'${field.label}'에는 0부터 ${MAX_MATCH_COUNT}까지의 정수만 넣어 주세요.`);
        return;
      }
      counts[field.key] = value;
    }
    const issue = getMatchCountsIssue(counts);
    if (issue) {
      toast.error(MATCH_ISSUE_MESSAGES[issue]);
      return;
    }
    router.push(`/utility/match-analyzer/result?${buildMatchCountQuery(counts)}`);
  };

  const handleNext = () => {
    if (isLastStep) submit();
    else setCurrentStep((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gray-50 py-4">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="mb-4 text-center">
            <Badge className="mb-2 bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-800">경기 기록 요약 · 6단계</Badge>
            <h1 className="mb-2 text-2xl font-bold text-gray-900 md:text-3xl">경기 기록 입력</h1>
            <p className="text-sm text-gray-700">
              직접 센 숫자만 넣으면 됩니다. 모르는 항목은 비워 두면 0으로 계산하고, 시도 횟수가 0인 항목은 결과에서 빠집니다. 위너 ÷ 에러 비율은 에러가 0이면 계산할 수 없어 빠집니다.
            </p>
          </div>

          <div className="mb-4">
            <div className="mb-1 flex items-center justify-between">
              <span className="text-xs font-medium text-gray-700">단계 {currentStep + 1} / {STEPS.length}</span>
              <span className="text-xs font-medium text-gray-700">{progress}%</span>
            </div>
            <Progress value={progress} className="h-1" aria-label={`${STEPS.length}단계 중 ${currentStep + 1}단계`} />
          </div>
        </div>
      </section>

      <section className="bg-white py-2">
        <div className="container mx-auto max-w-4xl px-4">
          <Card className="border-gray-200 bg-white shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-bold leading-tight text-gray-900 md:text-xl">
                <h2>{step.title}</h2>
              </CardTitle>
              <p className="text-sm text-gray-700">{step.description}</p>
              {currentStep === 0 && (
                <p className="text-xs text-gray-600">
                  국제테니스연맹(ITF) 규칙 20에 따라 첫 서브가 폴트이면 같은 쪽에서 세컨 서브를 넣고, 규칙 24(a)에 따라 연속 두 번 폴트(더블폴트)면 포인트를 잃습니다(
                  <a href={ITF_RULES_URL} target="_blank" rel="noopener noreferrer" className="underline">
                    ITF 2026 테니스 규칙
                    <span className="sr-only"> (새 창에서 열림)</span>
                  </a>
                  ). 그래서 첫 서브 시도 횟수는 내가 서브한 포인트 수와 같습니다.
                </p>
              )}
            </CardHeader>

            <CardContent className="pt-0">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {step.fields.map((field) => {
                  const hintId = field.hint ? `${field.key}-hint` : undefined;
                  return (
                    <div key={field.key}>
                      <Label htmlFor={field.key} className="mb-1 block text-xs font-medium text-gray-700">
                        {field.label}
                      </Label>
                      <Input
                        id={field.key}
                        type="number"
                        inputMode="numeric"
                        min={0}
                        max={MAX_MATCH_COUNT}
                        step={1}
                        value={raw[field.key]}
                        aria-describedby={hintId}
                        onChange={(event) => setRaw((prev) => ({ ...prev, [field.key]: event.target.value }))}
                        placeholder="0"
                        className="w-full text-sm"
                      />
                      {field.hint && (
                        <p id={hintId} className="mt-1 text-xs text-gray-600">{field.hint}</p>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 flex items-center justify-between">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
                  disabled={currentStep === 0}
                  className="border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 hover:border-blue-500"
                >
                  <ArrowLeft className="mr-1 h-3 w-3" aria-hidden="true" />
                  이전
                </Button>
                <Button type="button" onClick={handleNext} className="bg-blue-700 px-3 py-2 text-sm text-white hover:bg-blue-800">
                  {isLastStep ? '결과 보기' : '다음'}
                  <ArrowRight className="ml-1 h-3 w-3" aria-hidden="true" />
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="mt-6 flex items-start gap-3 rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm leading-6 text-blue-900">
            <Info className="mt-0.5 h-5 w-5 flex-none" aria-hidden="true" />
            <div>
              <h2 className="font-bold">입력 전에 알아 두세요</h2>
              <ul className="mt-1 list-disc space-y-1 pl-5">
                <li>결과는 넣은 숫자로 5가지 비율을 계산하고, TennisFriends 편집 기준표에 맞춰 점수를 매긴 규칙 기반 요약입니다. 영상이나 경기 흐름을 분석하지 않습니다.</li>
                <li>입력한 숫자는 결과 페이지 주소에만 담기며 이 사이트에 저장하지 않습니다. 주소를 공유하면 받는 사람도 같은 숫자를 보게 됩니다.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
