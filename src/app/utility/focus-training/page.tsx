'use client';

import Link from 'next/link';
import { Brain, Play, Target, Wind, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const pillars = [
  {
    icon: <Target className="w-5 h-5 text-violet-600" />,
    title: '포인트 사이 루틴',
    description: '서브 전, 리턴 전, 체인지오버마다 같은 순서(숨 고르기 → 다음 포인트 계획 → 준비 자세)를 반복해 보는 연습입니다.',
  },
  {
    icon: <Wind className="w-5 h-5 text-sky-600" />,
    title: '호흡 박자 연습',
    description: '타이머의 박자에 맞춰 천천히 숨 쉬는 연습입니다. 실수한 뒤 다음 포인트 전에 숨을 고르는 데 써 볼 수 있습니다.',
  },
  {
    icon: <Eye className="w-5 h-5 text-emerald-600" />,
    title: '장면 떠올리기',
    description: '눈을 감고 자신이 칠 샷과 다음 포인트 장면을 떠올려 보는 시간입니다. 효과를 재거나 보장하는 기능은 아닙니다.',
  },
];

export default function FocusTrainingIntroPage() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#eef2ff,_#f8fafc_55%,_#ffffff)]">
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-violet-600 px-4 py-2 text-sm font-medium text-white">
              <Brain className="w-4 h-4" />
              집중 루틴 타이머
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              포인트 사이에 쓰는
              <span className="block bg-gradient-to-r from-violet-600 to-sky-500 bg-clip-text text-transparent">
                테니스 집중 루틴
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
              호흡(5분), 명상(10분), 시각화(8분) 중 하나를 골라 화면 안내와 타이머에 맞춰 따라 하는 연습 도구입니다.
              집중력을 측정하거나 점수를 매기지 않으며, 기록도 저장하지 않습니다.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" className="bg-violet-600 px-8 text-white hover:bg-violet-700"><Link href="/utility/focus-training/test">
                  <Play className="mr-2 w-5 h-5" />
                  루틴 타이머 열기
                </Link></Button>
              <Button asChild size="lg" variant="outline" className="px-8"><Link href="/utility/mental-training">
                  멘탈 훈련 도구 보기
                </Link></Button>
            </div>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {pillars.map((pillar) => (
              <Card key={pillar.title} className="border-slate-200 bg-white/80 shadow-sm backdrop-blur">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-slate-100">
                    {pillar.icon}
                  </div>
                  <h2 className="text-lg font-semibold text-slate-900">{pillar.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{pillar.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="mt-10 border-slate-200 bg-white shadow-sm">
            <CardContent className="p-8">
              <h2 className="text-xl font-semibold text-slate-900">경기 중에는 시간이 정해져 있습니다</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                ITF 테니스 규칙 29조는 포인트 사이에 최대 25초를 허용합니다. 타이머로 길게 연습한 호흡이나 루틴은, 실제 경기에서는 이 짧은 시간 안에 끝나도록 줄여서 쓰세요.
                출처:{' '}
                <a
                  href="https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-violet-700 underline"
                >
                  ITF 2026 Rules of Tennis (규칙 29조)
                </a>
              </p>
              <h2 className="mt-6 text-xl font-semibold text-slate-900">호흡 연습 전에 확인할 것</h2>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600 list-disc pl-5">
                <li>NHS 안내처럼 편한 자세로 앉거나 누워서 하고, 숨을 억지로 깊게 쉬지 마세요.</li>
                <li>불편하거나 통증이 느껴지면 멈추세요. 어지럽지 않도록 끝난 뒤 잠시 앉아 있다가 괜찮은지 확인하고 일어나세요.</li>
                <li>호흡기 질환 등 지병이 있다면 호흡 연습을 시작하기 전에 의사와 상담하세요.</li>
                <li>
                  출처:{' '}
                  <a
                    href="https://nhs.uk/mental-health/self-help/guides-tools-and-activities/breathing-exercises-for-stress"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-violet-700 underline"
                  >
                    NHS, Breathing exercises for stress
                  </a>
                  {', '}
                  <a
                    href="https://www.nhsinform.scot/healthy-living/mental-wellbeing/breathing-and-relaxation-exercises/tips-for-doing-breathing-and-relaxation-exercises"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-violet-700 underline"
                  >
                    NHS inform, Tips for doing breathing and relaxation exercises
                  </a>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="mt-10 border-0 bg-slate-900 text-white shadow-xl">
            <CardContent className="grid gap-6 p-8 md:grid-cols-3">
              <div>
                <p className="text-sm text-slate-300">이런 분께 (제안)</p>
                <p className="mt-2 text-lg font-semibold">중요한 포인트에서 급하게 서두르게 되는 플레이어</p>
              </div>
              <div>
                <p className="text-sm text-slate-300">써 볼 때 (제안)</p>
                <p className="mt-2 text-lg font-semibold">연습 전 몇 분, 경기 전 대기 시간, 경기 후 복기</p>
              </div>
              <div>
                <p className="text-sm text-slate-300">함께 볼 도구</p>
                <p className="mt-2 text-lg font-semibold">멘탈 트레이닝, 반응 속도 테스트</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
