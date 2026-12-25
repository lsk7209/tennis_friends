'use client';

import Link from 'next/link';
import { Activity, AlertTriangle, CheckCircle2, ClipboardList, RotateCcw, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const MAYO_STRETCH_URL = 'https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/stretching/art-20047931';
const AAOS_SAFE_URL = 'https://www.orthoinfo.org/staying-healthy/fitness--exercise/safe-exercise';

const items = [
  { title: '어깨', description: '한 손은 어깨 위로, 다른 손은 허리 뒤로 올려 등 뒤에서 두 손을 가깝게 모아 봅니다. 서브처럼 팔을 머리 위로 쓰는 동작과 관련된 부위입니다.' },
  { title: '몸통 회전', description: '의자에 앉아 골반을 고정하고 상체를 좌우로 돌려 봅니다. 스트로크에서 몸통을 돌릴 때 쓰는 움직임입니다.' },
  { title: '고관절', description: '누워서 한쪽 무릎을 가슴 쪽으로 당겨 봅니다. 낮은 공을 칠 때 몸을 숙이는 자세와 관련된 부위입니다.' },
  { title: '햄스트링 / 종아리', description: '누워서 한 다리를 곧게 들어 보고, 벽을 짚고 종아리를 늘려 봅니다. 앞으로 달려 나가는 움직임에 쓰는 부위입니다.' },
];

export default function FlexibilityTestPage() {
  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,_#ecfeff_0%,_#ffffff_35%,_#f8fafc_100%)]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <section className="rounded-[32px] bg-gradient-to-r from-teal-500 to-cyan-500 px-8 py-10 text-white shadow-xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium">
            <Activity className="h-4 w-4" />
            유연성 테스트
          </div>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">테니스 움직임에 필요한 가동 범위 확인하기</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-cyan-50">
            테니스에서 자주 쓰는 다섯 가지 움직임을 직접 해 보고, 각 동작이 어떻게 느껴졌는지(편하게 됨, 끝에서 당김, 통증) 고르는 셀프 기록 도구입니다. 각도를 재거나 다른 사람과 비교해 등급을 매기지 않으며, 의학적 진단이 아닙니다.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button asChild size="lg" className="bg-white text-teal-600 hover:bg-cyan-50"><Link href="/utility/flexibility-test/test">
                <Activity className="mr-2 h-5 w-5" />
                테스트 시작
              </Link></Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10"><Link href="/utility/recovery-routine-generator">
                회복 루틴 보기
              </Link></Button>
          </div>
        </section>

        <section className="mt-10 grid gap-6 md:grid-cols-4">
          {items.map((item) => (
            <Card key={item.title} className="border-slate-200 bg-white shadow-sm">
              <CardContent className="p-6">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-slate-100">
                  <Target className="h-5 w-5 text-teal-600" />
                </div>
                <h2 className="text-lg font-semibold text-slate-900">{item.title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </section>

        <section className="mt-10 rounded-[28px] bg-slate-900 px-8 py-8 text-white shadow-xl">
          <h2 className="text-2xl font-semibold">테스트하는 방법과 한계</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div><div className="flex items-center gap-2 text-slate-300"><ClipboardList className="h-4 w-4" />먼저 데우기</div><p className="mt-2 text-sm leading-6 text-slate-300">Mayo Clinic은 스트레칭을 워밍업으로 여기지 말고, 먼저 5~10분 가볍게 걷거나 뛰어 몸을 데운 뒤 늘리라고 안내합니다. 동작은 반동 없이 부드럽게 합니다.</p></div>
            <div><div className="flex items-center gap-2 text-slate-300"><AlertTriangle className="h-4 w-4" />아프면 멈추기</div><p className="mt-2 text-sm leading-6 text-slate-300">Mayo Clinic은 아프면 너무 많이 늘린 것이라고 설명하고, AAOS는 아플 때까지 늘리지 말라고 안내합니다. 통증이 있는 동작은 기록만 하고 멈춥니다.</p></div>
            <div><div className="flex items-center gap-2 text-slate-300"><RotateCcw className="h-4 w-4" />같은 방법으로 다시</div><p className="mt-2 text-sm leading-6 text-slate-300">결과는 기준치와 비교한 점수가 아니라 그날의 느낌 기록입니다. 같은 시간대, 같은 순서로 다시 해 보며 내 변화만 비교하세요.</p></div>
          </div>
          <p className="mt-6 text-sm leading-6 text-slate-300">
            근거:{' '}
            <a href={MAYO_STRETCH_URL} target="_blank" rel="noopener noreferrer" className="underline">Mayo Clinic 스트레칭 안내</a>
            {' '}·{' '}
            <a href={AAOS_SAFE_URL} target="_blank" rel="noopener noreferrer" className="underline">AAOS 안전한 운동 안내</a>
            {' '}(2026년 12월 확인). 다섯 가지 동작 구성은 TennisFriends 편집 기준입니다.
          </p>
        </section>

        <section className="mt-10">
          <Card className="border-0 bg-teal-50 shadow-sm">
            <CardContent className="flex flex-col gap-4 p-8 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="flex items-center gap-2 text-teal-700">
                  <CheckCircle2 className="h-5 w-5" />
                  <p className="font-semibold">추천 사용법</p>
                </div>
                <p className="mt-2 text-sm leading-6 text-teal-900">대회 직전보다는 평소 컨디션이 안정된 날에 해 보세요. 다시 해 볼 간격은 공식 기준이 없어, 편집 제안으로 4주 정도를 권합니다. 결과는 저장되지 않으니 메모해 두세요.</p>
              </div>
              <Button asChild className="bg-teal-500 text-white hover:bg-teal-600"><Link href="/utility/flexibility-test/test">테스트하러 가기</Link></Button>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
