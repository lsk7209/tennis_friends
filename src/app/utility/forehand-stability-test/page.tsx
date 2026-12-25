"use client";

import React, { useState } from 'react';
import { Target, ClipboardList, CheckCircle, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type TaskKey = 'consistency' | 'accuracy' | 'depth' | 'control';

interface TaskRecord {
  hit: string;
  landed: string;
}

const emptyRecords: Record<TaskKey, TaskRecord> = {
  consistency: { hit: '', landed: '' },
  accuracy: { hit: '', landed: '' },
  depth: { hit: '', landed: '' },
  control: { hit: '', landed: '' },
};

const testSteps: {
  title: string;
  description: string;
  instruction: string;
  landedLabel?: string;
  metric?: TaskKey;
}[] = [
  {
    title: '준비 단계',
    description: '파트너나 볼 머신, 공 바구니를 준비하고 과제마다 칠 공 개수를 정하세요. 예를 들어 과제마다 10개씩 치면 기록을 비교하기 쉽습니다.',
    instruction: '이 페이지는 공을 자동으로 세거나 판정하지 않습니다. 직접 센 개수를 입력하면 그대로 다시 보여 줍니다.',
  },
  {
    title: '과제 1. 같은 방향으로 반복하기',
    description: '크로스코트 한 방향으로만 포핸드를 칩니다.',
    instruction: '친 공 수와, 상대 쪽 단식 코트 안에 들어간 공 수를 세어 입력하세요.',
    landedLabel: '단식 코트 안에 들어간 공',
    metric: 'consistency',
  },
  {
    title: '과제 2. 목표 구역 노리기',
    description: '상대 코트 코너 쪽에 콘이나 수건으로 목표 구역을 직접 정합니다. 구역 크기는 매번 같게 두세요.',
    instruction: '친 공 수와, 정한 목표 구역에 떨어진 공 수를 입력하세요.',
    landedLabel: '목표 구역에 떨어진 공',
    metric: 'accuracy',
  },
  {
    title: '과제 3. 깊게 보내기',
    description: '상대 코트의 서비스라인과 베이스라인 사이 구역을 노립니다.',
    instruction: '친 공 수와, 서비스라인 뒤쪽(베이스라인 안)에 떨어진 공 수를 입력하세요.',
    landedLabel: '서비스라인 뒤쪽에 떨어진 공',
    metric: 'depth',
  },
  {
    title: '과제 4. 느린 공으로 방향 맞추기',
    description: '힘을 빼고 천천히 쳐서 상대 서비스 박스 한 곳을 노립니다.',
    instruction: '친 공 수와, 정한 서비스 박스 안에 들어간 공 수를 입력하세요.',
    landedLabel: '서비스 박스 안에 들어간 공',
    metric: 'control',
  },
];

const taskLabels: Record<TaskKey, string> = {
  consistency: '같은 방향 반복',
  accuracy: '목표 구역',
  depth: '깊게 보내기',
  control: '느린 공 방향',
};

function toCount(value: string): number | null {
  if (value.trim() === '') return null;
  const n = Number(value);
  if (!Number.isInteger(n) || n < 0) return null;
  return n;
}

function getRecordProblem(record: TaskRecord): string | null {
  const hit = toCount(record.hit);
  const landed = toCount(record.landed);
  if (record.hit.trim() !== '' && hit === null) return '친 공 수는 0 이상의 정수로 입력하세요.';
  if (record.landed.trim() !== '' && landed === null) return '들어간 공 수는 0 이상의 정수로 입력하세요.';
  if (hit !== null && landed !== null && landed > hit) return '들어간 공이 친 공보다 많을 수 없습니다.';
  return null;
}

export default function ForehandStabilityTestPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [records, setRecords] = useState<Record<TaskKey, TaskRecord>>(emptyRecords);
  const [isTestCompleted, setIsTestCompleted] = useState(false);

  const step = testSteps[currentStep];
  const currentRecord = step.metric ? records[step.metric] : null;
  const currentProblem = currentRecord ? getRecordProblem(currentRecord) : null;

  const updateRecord = (field: keyof TaskRecord, value: string) => {
    if (!step.metric) return;
    const metric = step.metric;
    setRecords(prev => ({
      ...prev,
      [metric]: { ...prev[metric], [field]: value },
    }));
  };

  const handleNext = () => {
    if (currentProblem) return;
    if (currentStep < testSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsTestCompleted(true);
    }
  };

  const resetAll = () => {
    setCurrentStep(0);
    setRecords(emptyRecords);
    setIsTestCompleted(false);
  };

  return (
    <div className="min-h-screen utility-page">
      {/* 헤더 */}
      <div className="bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 py-16">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full mb-6">
              <Target className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              포핸드 안정성 자가 기록
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              포핸드 연습 과제 4가지를 순서대로 하면서, 친 공과 들어간 공 개수를 직접 세어 입력하는 기록 페이지입니다.
              자동 측정이나 점수 평가는 하지 않으며, 입력한 개수와 비율만 다시 보여 줍니다.
            </p>
          </div>
        </div>
      </div>

      {/* 메인 컨텐츠 */}
      <div className="container mx-auto max-w-4xl px-4 py-12">
        <div className="bg-white rounded-xl shadow-lg p-8">
          {!isTestCompleted ? (
            <>
              {/* 진행 상태 표시 */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold text-gray-900">연습 진행</h2>
                  <span className="text-sm text-gray-500">
                    {currentStep + 1} / {testSteps.length}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-green-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${((currentStep + 1) / testSteps.length) * 100}%` }}
                  ></div>
                </div>
              </div>

              {/* 현재 단계 */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-2 text-center">
                  {step.title}
                </h3>
                <p className="text-gray-600 mb-4 text-center">
                  {step.description}
                </p>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                  <p className="text-blue-800 font-medium">
                    {step.instruction}
                  </p>
                </div>

                {currentRecord && (
                  <div className="grid gap-4 sm:grid-cols-2 mb-4">
                    <div>
                      <Label htmlFor="forehand-hit" className="mb-2 block">친 공 수</Label>
                      <Input
                        id="forehand-hit"
                        type="number"
                        inputMode="numeric"
                        min={0}
                        step={1}
                        value={currentRecord.hit}
                        onChange={(e) => updateRecord('hit', e.target.value)}
                        placeholder="예: 10"
                      />
                    </div>
                    <div>
                      <Label htmlFor="forehand-landed" className="mb-2 block">{step.landedLabel}</Label>
                      <Input
                        id="forehand-landed"
                        type="number"
                        inputMode="numeric"
                        min={0}
                        step={1}
                        value={currentRecord.landed}
                        onChange={(e) => updateRecord('landed', e.target.value)}
                        placeholder="예: 6"
                      />
                    </div>
                  </div>
                )}

                {currentProblem && (
                  <p className="text-sm text-red-700 mb-4" role="alert">{currentProblem}</p>
                )}
                {currentRecord && (
                  <p className="text-sm text-gray-500 mb-4">이 과제를 하지 않았다면 비워 두고 넘어가도 됩니다.</p>
                )}

                <div className="flex flex-wrap justify-center gap-3">
                  {currentStep > 0 && (
                    <Button variant="outline" onClick={() => setCurrentStep(currentStep - 1)}>
                      이전 단계
                    </Button>
                  )}
                  <Button
                    onClick={handleNext}
                    disabled={Boolean(currentProblem)}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    {currentStep === 0 ? '과제 시작' : currentStep < testSteps.length - 1 ? '다음 과제' : '기록 모아 보기'}
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* 기록 모아 보기 */}
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full mb-6">
                  <CheckCircle className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">오늘 입력한 기록</h2>
                <p className="text-gray-600 mb-6">
                  아래 숫자는 직접 입력한 개수와, 그 개수로 계산한 비율입니다. 잘함·못함을 가르는 기준은 두지 않았습니다.
                </p>
              </div>

              <div className="overflow-x-auto mb-8">
                <table className="w-full text-left text-sm border border-gray-200">
                  <caption className="text-left text-sm text-gray-500 mb-2">과제별 직접 입력 기록 (이 기기에 저장되지 않음)</caption>
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="p-3 border-b">과제</th>
                      <th scope="col" className="p-3 border-b">친 공</th>
                      <th scope="col" className="p-3 border-b">들어간 공</th>
                      <th scope="col" className="p-3 border-b">비율</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(Object.keys(taskLabels) as TaskKey[]).map((key) => {
                      const hit = toCount(records[key].hit);
                      const landed = toCount(records[key].landed);
                      const ratio = hit !== null && landed !== null && hit > 0
                        ? `${Math.round((landed / hit) * 100)}%`
                        : '-';
                      return (
                        <tr key={key} className="border-b last:border-b-0">
                          <th scope="row" className="p-3 font-medium text-gray-900">{taskLabels[key]}</th>
                          <td className="p-3">{hit ?? '-'}</td>
                          <td className="p-3">{landed ?? '-'}</td>
                          <td className="p-3">{ratio}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <ClipboardList className="w-5 h-5 text-green-500" />
                  기록을 쓰는 방법
                </h3>
                <ul className="space-y-2 text-gray-700 list-disc pl-5">
                  <li>이 페이지는 기록을 저장하지 않습니다. 화면을 캡처하거나 연습 노트에 옮겨 적어 두세요.</li>
                  <li>다음에 비교할 때는 공 개수, 목표 구역 크기, 공을 보내 주는 사람이나 기계를 되도록 같게 맞추세요. 조건이 바뀌면 숫자를 바로 비교하기 어렵습니다.</li>
                  <li>비율이 유난히 낮은 과제가 있으면 다음 연습에서 그 과제를 먼저 하거나 공 속도를 낮춰 다시 해 보세요.</li>
                </ul>
              </div>

              <div className="text-center mt-8">
                <Button
                  onClick={resetAll}
                  variant="outline"
                  className="border-green-500 text-green-600 hover:bg-green-50"
                >
                  처음부터 다시 기록하기
                </Button>
              </div>
            </>
          )}
        </div>

        {/* 추가 정보 */}
        <div className="mt-12 bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">과제를 할 때 알아 둘 것</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">목표 구역의 기준이 되는 코트 치수</h3>
              <ul className="space-y-2 text-gray-600 list-disc pl-5">
                <li>
                  ITF 테니스 규칙 1조 기준으로 코트 길이는 23.77m, 단식 폭은 8.23m이고, 서비스라인은 네트에서 6.40m 떨어져 있습니다.
                </li>
                <li>그래서 과제 3의 서비스라인 뒤쪽 구역은 네트 반대편 반 코트(11.885m) 중 서비스라인부터 베이스라인까지 약 5.5m 깊이입니다.</li>
                <li>
                  출처:{' '}
                  <a
                    href="https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-green-700 underline"
                  >
                    ITF 2026 Rules of Tennis (규칙 1조)
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-green-600" />
                칠 때 확인할 기본 동작
              </h3>
              <ul className="space-y-2 text-gray-600 list-disc pl-5">
                <li>영국테니스협회(LTA)의 포핸드 안내는 라켓을 몸 앞에 둔 준비 자세, 옆으로 선 준비, 공을 몸 앞에서 맞히기, 끝까지 스윙해 편한 자세로 마무리하기를 순서대로 설명합니다.</li>
                <li>
                  출처:{' '}
                  <a
                    href="https://www.lta.org.uk/play/tennis-tips-and-techniques/how-to-play-a-tennis-forehand/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-green-700 underline"
                  >
                    LTA, How to play a tennis forehand
                  </a>
                </li>
                <li>개수만으로는 원인을 알 수 없습니다. 같은 과제에서 실수가 반복되면 코치에게 직접 봐 달라고 하거나 영상으로 확인해 보세요.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
