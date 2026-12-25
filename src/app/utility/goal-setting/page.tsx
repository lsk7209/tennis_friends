"use client";

import { useEffect, useMemo, useState } from 'react';
import { Calendar, CheckCircle2, Plus, Target, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { safeStorageGet, safeStorageSet } from '@/lib/safe-storage';

type GoalCategory = '기술' | '체력' | '멘탈' | '경기' | '기타';

interface GoalItem {
  id: string;
  title: string;
  description: string;
  category: GoalCategory;
  current: number;
  target: number;
  unit: string;
  deadline: string;
}

const STORAGE_KEY = 'tennisfrens:goal-setting:v1';
const CATEGORIES: GoalCategory[] = ['기술', '체력', '멘탈', '경기', '기타'];

function isGoalItem(value: unknown): value is GoalItem {
  if (!value || typeof value !== 'object') return false;
  const goal = value as Record<string, unknown>;
  return (
    typeof goal.id === 'string' &&
    typeof goal.title === 'string' &&
    typeof goal.description === 'string' &&
    typeof goal.category === 'string' &&
    CATEGORIES.includes(goal.category as GoalCategory) &&
    typeof goal.current === 'number' &&
    Number.isFinite(goal.current) &&
    typeof goal.target === 'number' &&
    Number.isFinite(goal.target) &&
    goal.target > 0 &&
    typeof goal.unit === 'string' &&
    typeof goal.deadline === 'string'
  );
}

function loadSavedGoals(): GoalItem[] {
  const raw = safeStorageGet(STORAGE_KEY);
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isGoalItem).slice(0, 100) : [];
  } catch {
    return [];
  }
}

function createGoalId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `goal-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}


export default function GoalSettingPage() {
  const [goals, setGoals] = useState<GoalItem[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<GoalCategory>('기술');
  const [current, setCurrent] = useState(0);
  const [target, setTarget] = useState(10);
  const [unit, setUnit] = useState('회');
  const [deadline, setDeadline] = useState('');
  const [storageLoaded, setStorageLoaded] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  const goalValuesValid = Number.isFinite(current) && current >= 0 && current <= 1000000 && Number.isFinite(target) && target > 0 && target <= 1000000;

  // 처음 열 때 이 브라우저에 저장해 둔 목표를 불러옵니다(서버에는 보내지 않음).
  useEffect(() => {
    const frameId = requestAnimationFrame(() => {
      setGoals(loadSavedGoals());
      setStorageLoaded(true);
    });
    return () => cancelAnimationFrame(frameId);
  }, []);

  // 목록을 바꿀 때마다 바로 저장하고, 저장이 실패하면 화면에 알립니다.
  const commitGoals = (next: GoalItem[]) => {
    setGoals(next);
    setSaveFailed(!safeStorageSet(STORAGE_KEY, JSON.stringify(next)));
  };

  const stats = useMemo(() => {
    const completed = goals.filter((goal) => goal.current >= goal.target).length;
    const rate = goals.length ? Math.round((completed / goals.length) * 100) : 0;
    return { completed, rate };
  }, [goals]);

  const addGoal = () => {
    if (!storageLoaded || !title.trim() || !deadline || !goalValuesValid) return;
    commitGoals([
      ...goals,
      { id: createGoalId(), title: title.trim(), description, category, current, target, unit, deadline },
    ]);
    setTitle('');
    setDescription('');
    setCategory('기술');
    setCurrent(0);
    setTarget(10);
    setUnit('회');
    setDeadline('');
  };

  const updateProgress = (id: string, nextValue: number) => {
    commitGoals(goals.map((goal) => (goal.id === id ? { ...goal, current: Math.min(nextValue, goal.target) } : goal)));
  };

  const removeGoal = (id: string) => {
    commitGoals(goals.filter((goal) => goal.id !== id));
  };

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,_#eef2ff_0%,_#ffffff_35%,_#f8fafc_100%)]">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <section className="rounded-[32px] bg-gradient-to-r from-indigo-600 to-violet-500 px-8 py-10 text-white shadow-xl">
          <Badge className="bg-white/15 text-white hover:bg-white/15">목표 설정</Badge>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">실행 가능한 테니스 목표를 만들기</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-indigo-50">
            목표 제목, 현재 값, 목표 값, 단위, 기한을 적어 두고 연습할 때마다 +1·+5 버튼으로 진행 값을 올리는
            간단한 기록표입니다. 진행률은 현재 값을 목표 값으로 나눈 비율이며, 실력을 평가하거나 달성을 보장하지는 않습니다.
          </p>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-indigo-100">
            목표는 이 브라우저의 저장소에만 저장되어 새로고침해도 남습니다. 서버로 보내지 않으므로 다른 기기나 다른 브라우저에서는
            보이지 않고, 브라우저 데이터를 지우거나 시크릿 창을 닫으면 사라질 수 있습니다.
          </p>
        </section>

        {saveFailed && (
          <p role="status" className="mt-6 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm font-semibold text-amber-800">
            이 브라우저에서는 저장소를 쓸 수 없어 목표가 저장되지 않습니다. 새로고침하거나 페이지를 닫으면 목록이 사라지니 따로 적어 두세요.
          </p>
        )}

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <Card className="border-slate-200 bg-white shadow-sm"><CardContent className="p-5"><p className="text-sm text-slate-500">전체 목표</p><p className="mt-2 text-2xl font-bold text-slate-900">{goals.length}</p></CardContent></Card>
          <Card className="border-slate-200 bg-white shadow-sm"><CardContent className="p-5"><p className="text-sm text-slate-500">완료 목표</p><p className="mt-2 text-2xl font-bold text-emerald-600">{stats.completed}</p></CardContent></Card>
          <Card className="border-slate-200 bg-white shadow-sm"><CardContent className="p-5"><p className="text-sm text-slate-500">완료율</p><p className="mt-2 text-2xl font-bold text-indigo-600">{stats.rate}%</p></CardContent></Card>
        </div>

        <section className="mt-8 grid gap-8 lg:grid-cols-[360px_minmax(0,1fr)]">
          <Card className="border-slate-200 bg-white shadow-sm">
            <CardHeader>
              <CardTitle>새 목표 추가</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div>
                <Label htmlFor="goal-title">목표 제목</Label>
                <Input id="goal-title" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="예: 세컨드 서브 성공률 60% 만들기" />
              </div>
              <div>
                <Label htmlFor="goal-desc">설명</Label>
                <Textarea id="goal-desc" value={description} onChange={(event) => setDescription(event.target.value)} placeholder="왜 필요한지, 어떤 루틴으로 달성할지 적어두세요." rows={4} />
              </div>
              <div>
                <Label className="mb-2 block">카테고리</Label>
                <Select value={category} onValueChange={(value: GoalCategory) => setCategory(value)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="기술">기술</SelectItem>
                    <SelectItem value="체력">체력</SelectItem>
                    <SelectItem value="멘탈">멘탈</SelectItem>
                    <SelectItem value="경기">경기</SelectItem>
                    <SelectItem value="기타">기타</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <Label htmlFor="goal-current">현재</Label>
                  <Input id="goal-current" type="number" min="0" max="1000000" value={current} onChange={(event) => setCurrent(Number(event.target.value))} />
                </div>
                <div>
                  <Label htmlFor="goal-target">목표</Label>
                  <Input id="goal-target" type="number" min="1" max="1000000" value={target} onChange={(event) => setTarget(Number(event.target.value))} />
                </div>
                <div>
                  <Label htmlFor="goal-unit">단위</Label>
                  <Input id="goal-unit" value={unit} onChange={(event) => setUnit(event.target.value)} />
                </div>
              </div>
              {!goalValuesValid && <p role="alert" className="text-sm font-semibold text-red-700">현재 값은 0 이상, 목표 값은 1 이상 1,000,000 이하로 입력하세요.</p>}
              <div>
                <Label htmlFor="goal-deadline">기한</Label>
                <Input id="goal-deadline" type="date" value={deadline} onChange={(event) => setDeadline(event.target.value)} />
              </div>
              <Button disabled={!storageLoaded || !goalValuesValid} onClick={addGoal} className="w-full bg-indigo-600 text-white hover:bg-indigo-700">
                <Plus className="mr-2 h-4 w-4" />
                목표 추가
              </Button>
              <p className="text-xs leading-5 text-slate-500">목표 제목과 기한을 모두 입력해야 목록에 추가됩니다.</p>
            </CardContent>
          </Card>

          <div className="space-y-6">
            {goals.length === 0 ? (
              <Card className="border-dashed border-slate-300 bg-white">
                <CardContent className="p-10 text-center text-slate-600">
                  아직 등록된 목표가 없습니다. 왼쪽 폼에서 첫 목표를 만들어 보세요.
                </CardContent>
              </Card>
            ) : (
              goals.map((goal) => {
                const progress = goal.target > 0 ? Math.min(Math.round((goal.current / goal.target) * 100), 100) : 0;
                const completed = goal.current >= goal.target;

                return (
                  <Card key={goal.id} className="border-slate-200 bg-white shadow-sm">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h2 className="text-xl font-semibold text-slate-900">{goal.title}</h2>
                            <Badge variant="outline">{goal.category}</Badge>
                            {completed && (
                              <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
                                <CheckCircle2 className="mr-1 h-3 w-3" />
                                완료
                              </Badge>
                            )}
                          </div>
                          <p className="mt-3 text-sm leading-6 text-slate-600">{goal.description || '설명이 없는 목표입니다.'}</p>
                        </div>
                        <Button variant="ghost" size="icon" aria-label={`${goal.title} 목표 삭제`} onClick={() => removeGoal(goal.id)}>
                          <Trash2 className="h-4 w-4 text-rose-600" />
                        </Button>
                      </div>

                      <div className="mt-5 space-y-3">
                        <div className="flex items-center justify-between text-sm text-slate-600">
                          <span>{goal.current} / {goal.target} {goal.unit}</span>
                          <span>{progress}%</span>
                        </div>
                        <Progress value={progress} className="h-3" />
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-2 text-sm text-slate-500">
                            <Calendar className="h-4 w-4" />
                            {goal.deadline}
                          </div>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" onClick={() => updateProgress(goal.id, goal.current + 1)}>+1</Button>
                            <Button variant="outline" size="sm" onClick={() => updateProgress(goal.id, goal.current + 5)}>+5</Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })
            )}

            <Card className="border-slate-200 bg-slate-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-slate-900">
                  <Target className="h-5 w-5 text-indigo-600" />
                  목표 작성 팁
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-3">
                  <div>
                    <p className="font-semibold text-slate-900">셀 수 있게 적기</p>
                    <p className="mt-2 text-sm leading-6 text-slate-600">&lsquo;서브 좋아지기&rsquo;보다 &lsquo;세컨드 서브 20개 중 몇 개 넣기&rsquo;처럼 직접 세어 볼 수 있는 값으로 적으면 +1 기록이 의미를 가집니다.</p>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">기한 정하기</p>
                    <p className="mt-2 text-sm leading-6 text-slate-600">기한을 적어 두면 언제 다시 확인할지 정할 수 있습니다. 기한이 지나도 이 도구가 알림을 보내지는 않습니다.</p>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">한두 개만 남기기</p>
                    <p className="mt-2 text-sm leading-6 text-slate-600">목표가 많으면 매번 무엇을 연습할지 흐려집니다. 지금 가장 자주 무너지는 장면 한두 가지부터 적어 보세요.</p>
                  </div>
                </div>
                <p className="text-sm leading-6 text-slate-600">
                  체력 목표를 적을 때는 무리한 숫자보다 생활 속 활동량 기준을 참고하세요. 영국 NHS는 성인(19~64세)에게 주당 중강도 활동 150분 이상(또는 고강도 75분 이상)과
                  주 2일 이상의 근력 운동을 권하고, 활동을 4~5일 이상에 나눠 하라고 안내합니다(
                  <a href="https://www.nhs.uk/live-well/exercise/physical-activity-guidelines-for-adults-aged-19-to-64/" target="_blank" rel="noopener noreferrer" className="font-semibold text-indigo-700 underline">NHS 성인 신체활동 지침</a>
                  ). 연습 중 통증이 생기거나 몸이 좋지 않으면 기록보다 중단이 먼저이며, 증상이 계속되면 의료진과 상담하세요.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}
