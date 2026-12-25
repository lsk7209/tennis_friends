'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {ArrowLeft, Activity, AlertTriangle, CheckCircle, ArrowRight, RefreshCw} from 'lucide-react';

type Feel = 'easy' | 'tight' | 'pain';

interface MovementItem {
  key: string;
  title: string;
  instruction: string;
  sideNote: string;
}

interface MovementRecord {
  feel: Feel | null;
  sideDifference: boolean;
}

const MAYO_STRETCH_URL = 'https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/stretching/art-20047931';
const AHA_URL = 'https://www.heart.org/en/healthy-living/fitness/fitness-basics/warm-up-cool-down';
const AAOS_SAFE_URL = 'https://www.orthoinfo.org/staying-healthy/fitness--exercise/safe-exercise';
const NHS_SPRAINS_URL = 'https://www.nhs.uk/conditions/sprains-and-strains/';

const movements: MovementItem[] = [
  {
    key: 'shoulder',
    title: '어깨: 등 뒤에서 두 손 모으기',
    instruction: '선 자세에서 한 손은 어깨 위로 넘겨 등 뒤로, 다른 손은 허리 뒤로 올려 두 손을 천천히 가깝게 모읍니다. 닿지 않아도 괜찮습니다.',
    sideNote: '위아래 손을 바꿔서 한 번 더 해 봅니다.',
  },
  {
    key: 'trunk',
    title: '몸통 회전: 앉아서 상체 돌리기',
    instruction: '의자에 앉아 두 발을 바닥에 붙이고 골반을 정면에 고정한 채, 팔짱을 끼고 상체를 한쪽으로 천천히 돌립니다.',
    sideNote: '왼쪽과 오른쪽을 따로 해 봅니다.',
  },
  {
    key: 'hip',
    title: '고관절: 누워서 무릎 당기기',
    instruction: '바닥에 누워 한쪽 무릎을 두 손으로 잡고 가슴 쪽으로 천천히 당깁니다. 반대 다리는 바닥에 편하게 둡니다.',
    sideNote: '양쪽 다리를 번갈아 해 봅니다.',
  },
  {
    key: 'hamstring',
    title: '햄스트링: 누워서 다리 곧게 들기',
    instruction: '바닥에 누워 한 다리의 무릎을 편 채 천천히 들어 올립니다. 허벅지 뒤가 당기기 시작하는 곳에서 멈춥니다.',
    sideNote: '양쪽 다리를 번갈아 해 봅니다.',
  },
  {
    key: 'calf',
    title: '종아리: 벽 짚고 늘리기',
    instruction: '벽을 짚고 한 발을 뒤로 뻗어 뒤꿈치를 바닥에 붙인 채 앞 무릎을 천천히 굽혀 종아리를 늘립니다.',
    sideNote: '양쪽 다리를 번갈아 해 봅니다.',
  },
];

const feelOptions: { value: Feel; label: string }[] = [
  { value: 'easy', label: '편하게 됨' },
  { value: 'tight', label: '끝에서 당기거나 뻐근함' },
  { value: 'pain', label: '통증이 있어 멈춤' },
];

const feelGuide: Record<Feel, { badge: string; className: string; next: string }> = {
  easy: {
    badge: '편하게 됨',
    className: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    next: '오늘 느낌을 메모해 두고, 다음에 같은 방법으로 해 봤을 때와 비교하세요.',
  },
  tight: {
    badge: '끝에서 당김',
    className: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
    next: '운동 뒤 몸이 따뜻할 때 이 부위 스트레칭을 반동 없이, 강하지만 아프지 않게 10~30초씩 해 보세요(AHA 안내). 달라졌는지는 같은 방법으로 다시 해 보며 직접 확인합니다.',
  },
  pain: {
    badge: '통증',
    className: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
    next: '이 동작은 오늘 더 하지 마세요. 위의 진료 안내를 확인하세요.',
  },
};

const emptyRecords = (): Record<string, MovementRecord> =>
  Object.fromEntries(movements.map((m) => [m.key, { feel: null, sideDifference: false }]));

export default function FlexibilityTestPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [records, setRecords] = useState<Record<string, MovementRecord>>(emptyRecords);

  const setFeel = (key: string, feel: Feel) => {
    setRecords((prev) => ({ ...prev, [key]: { ...prev[key], feel } }));
  };

  const toggleSide = (key: string) => {
    setRecords((prev) => ({ ...prev, [key]: { ...prev[key], sideDifference: !prev[key].sideDifference } }));
  };

  const allAnswered = movements.every((m) => records[m.key].feel !== null);
  const counts = {
    easy: movements.filter((m) => records[m.key].feel === 'easy').length,
    tight: movements.filter((m) => records[m.key].feel === 'tight').length,
    pain: movements.filter((m) => records[m.key].feel === 'pain').length,
  };
  const sideCount = movements.filter((m) => records[m.key].sideDifference).length;

  const resetTest = () => {
    setRecords(emptyRecords());
    setCurrentStep(1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50 dark:from-teal-950 dark:via-cyan-950 dark:to-blue-950">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/utility/flexibility-test" className="inline-flex items-center gap-2 text-teal-600 hover:text-teal-700 mb-4">
            <ArrowLeft className="w-4 h-4" />
            유연성 테스트로 돌아가기
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            테니스 유연성 셀프 체크
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            다섯 가지 움직임을 직접 해 보고 느낌을 고르면, 그 결과를 한눈에 정리해 줍니다. 점수나 등급, 각도 기준은 없으며 의학적 진단이 아닙니다. 입력한 내용은 저장되지 않습니다.
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {['동작 해 보기', '기록 보기'].map((step, index) => (
              <div key={index} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  currentStep > index + 1
                    ? 'bg-green-500 text-white'
                    : currentStep === index + 1
                    ? 'bg-teal-500 text-white'
                    : 'bg-gray-200 text-gray-500'
                }`}>
                  {currentStep > index + 1 ? <CheckCircle className="w-4 h-4" /> : index + 1}
                </div>
                <span className={`ml-2 text-sm font-medium ${
                  currentStep === index + 1 ? 'text-teal-600' : 'text-gray-500'
                }`}>
                  {step}
                </span>
                {index < 1 && <div className="w-12 h-0.5 bg-gray-200 mx-4" />}
              </div>
            ))}
          </div>
        </div>

        {/* Step 1: Movements */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  시작 전에
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-gray-600 dark:text-gray-300">
                <p>
                  Mayo Clinic은 스트레칭을 워밍업으로 여기지 말고, 먼저 5~10분 가볍게 걷거나 뛰어 몸을 데운 뒤 늘리라고 안내합니다. 각 동작은 반동 없이 천천히 하고, 아프면 바로 멈춥니다.{' '}
                  <a href={MAYO_STRETCH_URL} target="_blank" rel="noopener noreferrer" className="text-teal-700 underline">
                    Mayo Clinic 원문
                  </a>
                </p>
                <p>동작 구성과 세 가지 느낌 선택지는 TennisFriends 편집 기준입니다.</p>
              </CardContent>
            </Card>

            {movements.map((item) => (
              <Card key={item.key} className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                <CardContent className="p-6">
                  <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {item.title}
                  </h2>
                  <div className="bg-teal-50 dark:bg-teal-950 p-3 rounded-lg mb-4">
                    <p className="text-sm text-teal-800 dark:text-teal-200">
                      <strong>하는 방법:</strong> {item.instruction} {item.sideNote}
                    </p>
                  </div>

                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">어떻게 느껴졌나요?</p>
                  <div className="flex flex-wrap gap-2" role="group" aria-label={`${item.title} 느낌 선택`}>
                    {feelOptions.map((option) => (
                      <Button
                        key={option.value}
                        type="button"
                        size="sm"
                        variant={records[item.key].feel === option.value ? 'default' : 'outline'}
                        aria-pressed={records[item.key].feel === option.value}
                        onClick={() => setFeel(item.key, option.value)}
                      >
                        {option.label}
                      </Button>
                    ))}
                  </div>
                  <div className="mt-3">
                    <Button
                      type="button"
                      size="sm"
                      variant={records[item.key].sideDifference ? 'default' : 'outline'}
                      aria-pressed={records[item.key].sideDifference}
                      onClick={() => toggleSide(item.key)}
                    >
                      좌우 차이가 느껴짐
                    </Button>
                  </div>
                  {records[item.key].feel === 'pain' && (
                    <p role="alert" className="mt-3 text-sm font-semibold text-red-700">
                      이 동작은 여기서 멈추세요. 같은 부위가 아프면 다른 동작도 하지 않습니다.
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}

            {!allAnswered && (
              <p role="status" className="text-sm text-gray-600 dark:text-gray-300">
                다섯 동작 모두 느낌을 고르면 기록을 볼 수 있습니다. 통증 때문에 못 한 동작은 &apos;통증이 있어 멈춤&apos;을 고르세요.
              </p>
            )}

            <div className="flex justify-end">
              <Button
                onClick={() => setCurrentStep(2)}
                disabled={!allAnswered}
                className="bg-teal-500 hover:bg-teal-600"
              >
                기록 보기
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 2: Record */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
              <CardContent className="py-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">오늘의 기록</h2>
                <ul className="grid gap-2 sm:grid-cols-4 text-sm text-gray-700 dark:text-gray-300">
                  <li>편하게 됨: {counts.easy}개</li>
                  <li>끝에서 당김: {counts.tight}개</li>
                  <li>통증: {counts.pain}개</li>
                  <li>좌우 차이: {sideCount}개</li>
                </ul>
                <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">
                  이 기록은 다른 사람이나 기준치와 비교한 등급이 아닙니다. 날짜와 함께 메모해 두고, 다음에 같은 방법으로 해 봤을 때와 비교하세요.
                </p>
              </CardContent>
            </Card>

            {counts.pain > 0 && (
              <Card className="border-red-200 bg-red-50">
                <CardContent className="p-6 space-y-3 text-sm leading-6 text-red-900">
                  <p className="flex items-center gap-2 text-base font-semibold">
                    <AlertTriangle className="w-5 h-5" />
                    통증이 있었던 동작이 있습니다
                  </p>
                  <p>오늘은 그 부위를 쓰는 스트레칭과 플레이를 쉬세요. 이 도구는 통증의 원인을 판단하지 않습니다.</p>
                  <p>AAOS는 다쳤을 때 다음 중 하나라도 해당하면 의사에게 진료를 받으라고 안내합니다.</p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>통증이 심하다</li>
                    <li>다친 부위를 움직이거나 체중을 실을 수 없다</li>
                    <li>증상이 계속된다(사라지지 않는다)</li>
                  </ul>
                  <p>NHS는 삐거나 접질렸을 때 다음 중 하나라도 해당하면 바로 응급 진료를 받으라고 안내합니다. 한국에서는 119나 가까운 응급실을 이용하세요.</p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>다칠 때 뚝 하는 소리를 들었다</li>
                    <li>다친 부위의 모양이 변했거나 이상한 각도로 꺾여 있다</li>
                    <li>다친 부위에 감각이 없거나, 따끔거리거나, 저리다</li>
                    <li>다친 부위 주변 피부색이 파랗거나 회색으로 변하는 등 달라졌거나, 만지면 차갑다</li>
                  </ul>
                  <p>NHS는 뼈가 부러졌을 수 있어 엑스레이가 필요하다고 설명합니다. 직접 운전하지 말고 다른 사람에게 데려다 달라고 하거나 구급차를 부르고, 복용 중인 약을 챙기세요.</p>
                  <p>
                    <a href={AAOS_SAFE_URL} target="_blank" rel="noopener noreferrer" className="underline">AAOS 원문</a>
                    {' '}·{' '}
                    <a href={NHS_SPRAINS_URL} target="_blank" rel="noopener noreferrer" className="underline">NHS 원문</a>
                    {' '}(2026년 12월 확인)
                  </p>
                </CardContent>
              </Card>
            )}

            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                동작별 기록과 다음에 할 일
              </h2>

              {movements.map((item) => {
                const record = records[item.key];
                if (!record.feel) return null;
                const guide = feelGuide[record.feel];
                return (
                  <Card key={item.key} className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                          {item.title}
                        </h3>
                        <Badge className={guide.className}>{guide.badge}</Badge>
                      </div>
                      <p className="text-gray-700 dark:text-gray-300">{guide.next}</p>
                      {record.sideDifference && (
                        <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                          좌우 차이를 느꼈다고 기록했습니다. 어느 쪽이 더 당기는지 메모해 두세요.
                        </p>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <p className="text-sm text-gray-600 dark:text-gray-300">
              스트레칭 시간 근거:{' '}
              <a href={AHA_URL} target="_blank" rel="noopener noreferrer" className="text-teal-700 underline">AHA 워밍업·쿨다운 안내</a>
              {' '}(2026년 12월 확인).
            </p>

            {/* Actions */}
            <div className="flex gap-4 justify-center">
              <Button variant="outline" onClick={resetTest}>
                <RefreshCw className="w-4 h-4 mr-2" />
                다시 해 보기
              </Button>
              <Button asChild className="bg-teal-500 hover:bg-teal-600"><Link href="/utility/cooldown-routine-builder">
                  쿨다운 루틴 빌더
                </Link></Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
