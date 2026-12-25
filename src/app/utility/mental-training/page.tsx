"use client";

import { useMemo, useState } from 'react';
import {AlertTriangle, Brain, CheckCircle2, Clock3, LifeBuoy, Sparkles} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

type Category = 'focus' | 'breathing' | 'confidence' | 'reset';

interface Drill {
  id: string;
  category: Category;
  title: string;
  duration: number;
  summary: string;
  steps: string[];
  cue: string;
}

const NHS_BREATHING_URL = 'https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/breathing-exercises-for-stress/';
const NHS_STRESS_URL = 'https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/stress/';
const KOREA_109_URL = 'https://www.korea.kr/news/policyNewsView.do?newsId=148954797';

const drills: Drill[] = [
  {
    id: 'between-point-reset',
    category: 'reset',
    title: '포인트 사이 리셋',
    duration: 2,
    summary: '실수한 뒤 다음 포인트 준비로 넘어가는 순서를 미리 정해 두는 짧은 루틴입니다.',
    steps: ['라켓 줄을 한 번 정리합니다.', '길게 내쉬며 어깨 힘을 풉니다.', '다음 한 포인트 목표를 한 문장으로 정합니다.'],
    cue: '다음 공 하나에만 집중',
  },
  {
    id: 'calm-breathing',
    category: 'breathing',
    title: '천천히 세는 호흡 (NHS 안내)',
    duration: 5,
    summary: 'NHS가 스트레스·불안·공황에 쓰는 진정 호흡으로 소개하는 방법을 옮겼습니다. 경기 전이나 휴식 시간처럼 5분을 낼 수 있을 때 연습합니다.',
    steps: [
      '편하게 앉거나 서서, 억지로 하지 말고 편한 만큼 배 깊숙이 숨을 들이쉽니다.',
      '코로 들이쉬고 입으로 내쉬어 봅니다.',
      '천천히 고르게 들이쉬며, 도움이 되면 1부터 5까지 셉니다. 처음에는 5까지 못 가도 괜찮습니다.',
      '숨을 부드럽게 내쉬며, 도움이 되면 다시 1부터 5까지 셉니다.',
      'NHS 안내대로 5분 이상 반복합니다.',
    ],
    cue: '세는 숫자에만 주의를 둔다',
  },
  {
    id: 'serve-visual',
    category: 'focus',
    title: '서브 전 이미지 트레이닝',
    duration: 3,
    summary: '서브 전에 토스, 첫 바운드 지점, 다음 샷까지 순서를 머릿속으로 미리 그려 보는 연습입니다.',
    steps: ['토스 높이를 머릿속으로 그립니다.', '첫 바운드 지점을 정합니다.', '서브 후 첫 샷 방향까지 연결합니다.'],
    cue: '토스-임팩트-첫 샷을 한 흐름으로',
  },
  {
    id: 'confidence-script',
    category: 'confidence',
    title: '자신감 문장 고정',
    duration: 3,
    summary: '흔들릴 때 되풀이할 짧은 문장을 미리 정해 두는 연습입니다.',
    steps: ['짧고 단정한 문장 하나를 고릅니다.', '서브 전과 체인지오버마다 반복합니다.', '결과가 아니라 행동 문장만 사용합니다.'],
    cue: '크게, 길게, 자신 있게',
  },
  {
    id: 'return-ready',
    category: 'focus',
    title: '리턴 준비 신호',
    duration: 2,
    summary: '리턴 직전에 볼 곳, 발 준비, 목표 코스를 한 번에 정리하는 순서입니다.',
    steps: ['상대 토스 순간에 시선을 고정합니다.', '가볍게 스플릿 스텝을 준비합니다.', '리턴 목표를 코스 하나로 단순화합니다.'],
    cue: '먼저 보고, 짧게 반응',
  },
  {
    id: 'tiebreak-calm',
    category: 'confidence',
    title: '타이브레이크 침착 루틴',
    duration: 5,
    summary: '타이브레이크에서 생각할 거리를 줄이고, 미리 정한 패턴과 포인트 사이 루틴만 남기는 연습입니다.',
    steps: ['첫 두 포인트 전략만 정합니다.', '과한 위닝샷 욕심을 버립니다.', '포인트 후 호흡과 시선 루틴을 반드시 반복합니다.'],
    cue: '공격보다 선택의 질',
  },
];

const categoryMeta: Record<Category, { label: string; color: string }> = {
  focus: { label: '집중', color: 'bg-sky-100 text-sky-700' },
  breathing: { label: '호흡', color: 'bg-emerald-100 text-emerald-700' },
  confidence: { label: '자신감', color: 'bg-amber-100 text-amber-700' },
  reset: { label: '리셋', color: 'bg-rose-100 text-rose-700' },
};


export default function MentalTrainingPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');
  const [selectedId, setSelectedId] = useState(drills[0].id);
  const [completed, setCompleted] = useState<string[]>([]);

  const visibleDrills = useMemo(() => {
    if (selectedCategory === 'all') {
      return drills;
    }
    return drills.filter((drill) => drill.category === selectedCategory);
  }, [selectedCategory]);

  const currentDrill = useMemo(
    () => visibleDrills.find((drill) => drill.id === selectedId) ?? visibleDrills[0] ?? drills[0],
    [selectedId, visibleDrills]
  );

  const completeCurrent = () => {
    if (!completed.includes(currentDrill.id)) {
      setCompleted([...completed, currentDrill.id]);
    }
  };

  const completionRate = Math.round((completed.length / drills.length) * 100);

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,_#f5f3ff_0%,_#ffffff_32%,_#f8fafc_100%)]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <section className="rounded-[32px] bg-slate-900 px-8 py-10 text-white shadow-2xl">
          <div className="flex flex-wrap items-center gap-3">
            <Badge className="bg-white/10 text-white hover:bg-white/10">
              <Brain className="mr-2 h-4 w-4" />
              멘탈 트레이닝
            </Badge>
            <Badge className="bg-emerald-500/20 text-emerald-200 hover:bg-emerald-500/20">2~5분 루틴 6가지</Badge>
          </div>
          <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">경기 중 꺼내 쓰는 멘탈 루틴 연습</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-300">
            포인트 사이 리셋, 호흡, 서브·리턴 준비, 자기 대화, 타이브레이크 루틴 6가지를 카테고리별로 골라 단계대로 따라 해 보는 연습 카드입니다.
            호흡 방법은 NHS 안내를 옮겼고, 나머지 루틴은 TennisFriends 편집 자료입니다. 효과를 약속하지 않으며 심리 상담이나 치료를 대신하지 않습니다.
            완료 표시는 이 화면에만 남고 새로고침하면 사라집니다.
          </p>
        </section>

        <section className="mt-8 grid gap-8 lg:grid-cols-[320px_minmax(0,1fr)]">
          <Card className="border-slate-200 bg-white/90 shadow-sm">
            <CardHeader>
              <CardTitle className="text-slate-900">훈련 선택</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div>
                <p className="mb-3 text-sm font-medium text-slate-500">카테고리</p>
                <div className="flex flex-wrap gap-2">
                  <Button variant={selectedCategory === 'all' ? 'default' : 'outline'} size="sm" onClick={() => setSelectedCategory('all')}>
                    전체
                  </Button>
                  {(Object.keys(categoryMeta) as Category[]).map((category) => (
                    <Button
                      key={category}
                      variant={selectedCategory === category ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setSelectedCategory(category)}
                    >
                      {categoryMeta[category].label}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                {visibleDrills.map((drill) => (
                  <button
                    key={drill.id}
                    type="button"
                    onClick={() => setSelectedId(drill.id)}
                    className={`w-full rounded-2xl border p-4 text-left transition ${
                      currentDrill.id === drill.id
                        ? 'border-violet-500 bg-violet-50'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold text-slate-900">{drill.title}</p>
                        <p className="mt-1 text-sm leading-6 text-slate-600">{drill.summary}</p>
                      </div>
                      {completed.includes(drill.id) && <CheckCircle2 className="mt-1 h-5 w-5 text-emerald-500" />}
                    </div>
                    <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
                      <Clock3 className="h-4 w-4" />
                      {drill.duration}분
                    </div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="space-y-8">
            <Card className="border-slate-200 bg-white shadow-sm">
              <CardHeader className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className={categoryMeta[currentDrill.category].color}>{categoryMeta[currentDrill.category].label}</Badge>
                  <Badge variant="outline">{currentDrill.duration}분 루틴</Badge>
                </div>
                <CardTitle className="text-2xl text-slate-900">{currentDrill.title}</CardTitle>
                <p className="text-slate-600">{currentDrill.summary}</p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="rounded-2xl bg-slate-50 p-5">
                  <p className="text-sm font-medium text-slate-500">핵심 큐</p>
                  <p className="mt-2 text-lg font-semibold text-slate-900">{currentDrill.cue}</p>
                </div>

                <div>
                  <h2 className="mb-3 text-lg font-semibold text-slate-900">실행 단계</h2>
                  <div className="space-y-3">
                    {currentDrill.steps.map((step, index) => (
                      <div key={step} className="flex items-start gap-3 rounded-2xl border border-slate-200 p-4">
                        <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-violet-600 text-sm font-semibold text-white">
                          {index + 1}
                        </div>
                        <p className="text-sm leading-6 text-slate-700">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button className="bg-violet-600 text-white hover:bg-violet-700" onClick={completeCurrent}>
                    <CheckCircle2 className="mr-2 h-4 w-4" />
                    이 훈련 완료 표시
                  </Button>
                  <Button variant="outline" onClick={() => setSelectedCategory('all')}>
                    다른 훈련 보기
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-slate-200 bg-white shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-slate-900">
                  <Sparkles className="h-5 w-5 text-violet-600" />
                  진행 상황
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between text-sm text-slate-600">
                  <span>완료한 훈련</span>
                  <span>{completed.length}/{drills.length}</span>
                </div>
                <Progress value={completionRate} className="h-3" />
                <div className="grid gap-3 md:grid-cols-3">
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-sm text-slate-500">연습 빈도</p>
                    <p className="mt-2 font-semibold text-slate-900">정해진 기준 없음, 연습 날 1~2개</p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-sm text-slate-500">경기 후 기록</p>
                    <p className="mt-2 font-semibold text-slate-900">쓴 루틴과 느낌 한 줄 메모</p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-sm text-slate-500">편집 제안 조합</p>
                    <p className="mt-2 font-semibold text-slate-900">호흡 + 포인트 리셋</p>
                  </div>
                </div>
                <p className="text-xs leading-5 text-slate-500">연습 빈도와 조합은 공식 권고가 아닌 TennisFriends 편집 제안입니다.</p>
              </CardContent>
            </Card>

            <Card className="border-amber-200 bg-amber-50">
              <CardContent className="flex gap-3 p-5">
                <AlertTriangle className="mt-0.5 h-5 w-5 text-amber-600" />
                <div className="space-y-2 text-sm leading-6 text-amber-900">
                  <p className="font-semibold">사용 팁</p>
                  <p>멘탈 훈련은 길게 하는 것보다 경기 중 바로 꺼내 쓸 수 있는 문장과 행동으로 고정하는 편이 좋습니다.</p>
                  <p>경기 중에 처음 해 보는 루틴보다, 연습 때 몇 번 해 본 루틴 하나를 쓰는 편이 꺼내기 쉽습니다.</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-sky-200 bg-sky-50">
              <CardContent className="flex gap-3 p-5">
                <LifeBuoy className="mt-0.5 h-5 w-5 flex-shrink-0 text-sky-700" />
                <div className="space-y-2 text-sm leading-6 text-sky-950">
                  <p className="font-semibold">경기 긴장을 넘어 일상이 힘들 때</p>
                  <p>
                    이 루틴은 경기 중 긴장을 다루는 연습입니다. 스트레스가 경기 밖 생활까지 이어진다면 아래 안내를 먼저 보세요. NHS 스트레스 안내는 다음 중 하나라도 해당하면 GP(일반의)를 만나라고 합니다.
                  </p>
                  <ul className="list-disc space-y-1 pl-5">
                    <li>스트레스에 대처하기가 힘들다</li>
                    <li>스스로 해 보는 방법이 도움이 되지 않는다</li>
                    <li>GP를 통해 전문가에게 연결되기를 원한다</li>
                  </ul>
                  <p>
                    NHS는 응급은 아니지만 급하게 도움이 필요하면 NHS 111에 연락하거나 급한 GP 진료를 요청하고, 본인이나 아는 사람에게 즉시 도움이 필요하거나 스스로를 심하게 해쳤다면(예: 약물 과다 복용) 999에 전화하거나 응급실로 가라고 안내합니다. 이때 직접 운전해서 가지 말고 다른 사람에게 데려다 달라고 하거나 구급차를 부르라고 합니다. 한국에서는 진료가 필요하면 가까운 병원이나 정신건강의학과를, 위급하면 119나 가까운 응급실을 이용하세요.{" "}
                    <a href={NHS_STRESS_URL} target="_blank" rel="noopener noreferrer" className="underline">
                      NHS 원문
                    </a>
                  </p>
                  <p>
                    정책브리핑(2025년 11월 18일)에 따르면 자살예방 상담전화 109는 24시간 운영되고 모든 전화는 비밀이 보장되며, 가족이나 친구에게 말하지 못하는 고민이나 우울감을 털어놓을 수 있습니다.{" "}
                    <a href={KOREA_109_URL} target="_blank" rel="noopener noreferrer" className="underline">
                      정책브리핑 원문
                    </a>
                  </p>
                  <p className="text-xs text-sky-800">
                    호흡 방법 출처:{" "}
                    <a href={NHS_BREATHING_URL} target="_blank" rel="noopener noreferrer" className="underline">
                      NHS 스트레스 호흡 안내
                    </a>
                    . 모든 출처는 2026년 12월 확인.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}
