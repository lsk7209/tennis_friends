'use client';

import { useMemo, useState } from 'react';
import { ClipboardList, Copy, Info, Users } from 'lucide-react';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

// 이 페이지는 코치 데이터베이스가 없습니다. 사용자가 고른 조건으로 상담 질문 목록만 만듭니다.
const BASE_QUESTIONS = [
  '어떤 지도자 자격이나 교육 이수 기록이 있나요? 레슨 중 사고에 대비한 보험이 있나요?',
  '첫 수업에서 제 현재 수준을 어떻게 확인하나요?',
  '한 번 수업이 어떤 순서로 진행되나요? (워밍업, 기술 연습, 게임 비중)',
  '수업 사이에 혼자 할 숙제나 연습 과제를 주나요?',
  '진행 상황을 어떻게 기록하고 알려 주나요? (메모, 영상 등)',
  '취소·변경·환불 규정과 코트 이용료 포함 여부는 어떻게 되나요?',
];

const FOCUS_QUESTIONS: Record<string, string> = {
  serve: '서브를 고치려면 보통 어떤 단계로 연습하나요? 첫 4주에 무엇을 먼저 보나요?',
  backhand: '백핸드는 한 손·양손 중 무엇을 기준으로 가르치나요? 바꾸라고 권하는 경우는 언제인가요?',
  doubles: '복식 포지션 수업은 몇 명이 함께하나요? 실제 게임 상황 연습이 포함되나요?',
  match: '대회나 리그 준비 레슨은 기술 연습과 게임 연습을 어떻게 나누나요?',
  beginner: '입문자 수업에서는 랠리를 시작하기까지 어떤 순서로 배우나요?',
};

const TIME_QUESTIONS: Record<string, string> = {
  weekdayMorning: '평일 오전에 고정 수업이 가능한가요? 비가 오거나 코트가 닫히면 어떻게 하나요?',
  weekdayEvening: '평일 저녁에 고정 수업이 가능한가요? 조명 코트 이용료가 따로 있나요?',
  weekend: '주말 수업 시간대가 정해져 있나요? 빠진 수업은 어떻게 보충하나요?',
};

export default function CoachingMatchPage() {
  const [focus, setFocus] = useState('none');
  const [time, setTime] = useState('none');
  const [budget, setBudget] = useState('');
  const [goalNote, setGoalNote] = useState('');

  const budgetValue = Number(budget);
  const hasBudget = budget.trim() !== '' && Number.isFinite(budgetValue) && budgetValue > 0;

  const questions = useMemo(() => {
    const list = [...BASE_QUESTIONS];
    if (FOCUS_QUESTIONS[focus]) list.push(FOCUS_QUESTIONS[focus]);
    if (TIME_QUESTIONS[time]) list.push(TIME_QUESTIONS[time]);
    if (hasBudget) {
      list.push(`제 예산은 1회 ${budgetValue.toLocaleString('ko-KR')}원 안쪽입니다. 이 범위에서 가능한 수업 형태(개인·그룹·횟수권)는 무엇인가요?`);
    }
    if (goalNote.trim()) list.push(`제 목표는 "${goalNote.trim()}"입니다. 이 목표라면 어떤 계획으로 몇 주 정도 보시나요?`);
    return list;
  }, [budgetValue, focus, goalNote, hasBudget, time]);

  const copyQuestions = async () => {
    const text = questions.map((question, index) => `${index + 1}. ${question}`).join('\n');
    try {
      await navigator.clipboard.writeText(text);
      toast.success('질문 목록을 클립보드에 복사했습니다.');
    } catch {
      toast.error('복사하지 못했습니다. 목록을 직접 선택해 복사해 주세요.');
    }
  };

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,_#eff6ff_0%,_#ffffff_35%,_#f8fafc_100%)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <section className="rounded-[32px] bg-slate-900 px-8 py-10 text-white shadow-2xl">
          <Badge className="bg-white/10 text-white hover:bg-white/10">코치 고르기 체크리스트</Badge>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">레슨 상담 전에 물어볼 질문 만들기</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-300">
            이 도구는 코치를 찾아 주거나 추천하지 않습니다. 코치 명단이나 평점 데이터도 없습니다.
            내 목표와 시간대, 예산을 고르면 상담 때 확인할 질문 목록을 만들어 주고, 버튼을 누르면 그 목록을 클립보드에 복사합니다.
          </p>
        </section>

        <section className="mt-8 grid gap-8 lg:grid-cols-[320px_minmax(0,1fr)]">
          <Card className="border-slate-200 bg-white shadow-sm">
            <CardHeader>
              <CardTitle>내 조건</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label className="mb-2 block">가장 먼저 고치고 싶은 것</Label>
                <Select value={focus} onValueChange={setFocus}>
                  <SelectTrigger aria-label="가장 먼저 고치고 싶은 것"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">선택 안 함</SelectItem>
                    <SelectItem value="serve">서브</SelectItem>
                    <SelectItem value="backhand">백핸드</SelectItem>
                    <SelectItem value="doubles">복식 포지션</SelectItem>
                    <SelectItem value="match">대회·리그 준비</SelectItem>
                    <SelectItem value="beginner">입문 기본기</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="mb-2 block">가능한 시간대</Label>
                <Select value={time} onValueChange={setTime}>
                  <SelectTrigger aria-label="가능한 시간대"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">선택 안 함</SelectItem>
                    <SelectItem value="weekdayMorning">평일 오전</SelectItem>
                    <SelectItem value="weekdayEvening">평일 저녁</SelectItem>
                    <SelectItem value="weekend">주말</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="budget" className="mb-2 block">1회 예산 상한 (원, 선택)</Label>
                <Input
                  id="budget"
                  type="number"
                  min="0"
                  step="1000"
                  inputMode="numeric"
                  value={budget}
                  onChange={(event) => setBudget(event.target.value)}
                  placeholder="예: 60000"
                />
                <p className="mt-2 text-xs leading-5 text-slate-500">직접 입력한 금액만 질문에 넣습니다. 이 페이지는 레슨 시세를 제공하지 않습니다.</p>
              </div>

              <div>
                <Label htmlFor="goal-note" className="mb-2 block">코칭 목표 메모 (선택)</Label>
                <Textarea
                  id="goal-note"
                  value={goalNote}
                  onChange={(event) => setGoalNote(event.target.value)}
                  placeholder="예: 세컨드 서브 불안, 복식 포지션 정리, 대회 전 4주 집중"
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="border-slate-200 bg-white shadow-sm">
              <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <CardTitle className="flex items-center gap-2 text-slate-900">
                    <ClipboardList className="h-5 w-5 text-sky-600" />
                    상담 질문 목록
                  </CardTitle>
                  <Badge variant="outline">{questions.length}개</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <ol className="list-decimal space-y-3 pl-5 text-sm leading-6 text-slate-700">
                  {questions.map((question) => (
                    <li key={question}>{question}</li>
                  ))}
                </ol>
                <Button className="mt-6 w-full bg-sky-600 text-white hover:bg-sky-700 sm:w-auto" onClick={copyQuestions}>
                  <Copy className="mr-2 h-4 w-4" />
                  질문 목록 복사하기
                </Button>
                <p className="mt-3 text-xs leading-5 text-slate-500">
                  복사 버튼은 위 목록을 클립보드에 넣기만 합니다. 어디에도 저장하거나 전송하지 않으며, 새로고침하면 입력값이 사라집니다.
                </p>
              </CardContent>
            </Card>

            <Card className="border-slate-200 bg-slate-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-slate-900">
                  <Users className="h-5 w-5 text-sky-600" />
                  코치를 고를 때 확인할 것
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm leading-6 text-slate-600">
                <div>
                  <p className="font-semibold text-slate-900">자격과 보험은 직접 물어보기</p>
                  <p className="mt-1">
                    영국테니스협회(LTA)는 코치 자격(Qualification)을 정식 평가를 거친 교육 수준으로, 인증(Accreditation)을 코치가 자격·보험을 갖추고
                    응급처치·아동 보호 교육 같은 안전 기준을 충족했음을 확인하는 회원 제도로 구분해 설명합니다(
                    <a href="https://clubspark.lta.org.uk/DevonLTA/Venues/FindaCoach" target="_blank" rel="noopener noreferrer" className="text-sky-700 underline">LTA 데번 지부 안내</a>
                    ). 국내 코치라면 어떤 자격과 보험이 있는지 상담 때 직접 확인하세요.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-slate-900">한 번에 목표 하나</p>
                  <p className="mt-1">첫 몇 주는 서브, 리턴, 풋워크 가운데 하나만 정해 두면 상담과 수업 내용을 비교하기 쉽습니다. 이는 편집팀의 제안이며 연구 결과가 아닙니다.</p>
                </div>
                <div>
                  <p className="font-semibold text-slate-900">이동과 시간대는 내 조건으로 판단</p>
                  <p className="mt-1">코트까지 이동 시간, 고정 시간대 가능 여부, 비 오는 날 처리 방식은 꾸준히 다닐 수 있는지와 직결되니 상담 전에 내 일정과 맞춰 보세요.</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-amber-200 bg-amber-50">
              <CardContent className="flex gap-3 p-5 text-sm leading-6 text-amber-900">
                <Info className="mt-0.5 h-5 w-5 flex-shrink-0" />
                <p>
                  TennisFriends는 코치를 소개·중개하지 않으며 특정 코치나 아카데미와 제휴하지 않습니다. 질문 목록은 편집팀이 만든 일반 예시이니 내 상황에 맞게 고쳐 쓰세요.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}
