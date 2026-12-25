'use client';

import React, { useMemo, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {Calendar, Target, ArrowRight, RotateCcw, Share2, CheckCircle, Users, ArrowLeft} from 'lucide-react';
import {
  TrainingPlanInput,
  TrainingPlanResult,
  TrainingSession,
  generateTrainingPlan,
  getSessionTypeRotation,
  getSessionsPerWeek,
  parseTrainingParams,
} from '@/lib/trainingPlanner';
import { FadeIn, SlideUp, StaggeredAnimation, StaggeredItem } from '@/components/ScrollAnimation';
import { AccessibleErrorState } from '@/components/AccessibleErrorState';

const NHS_ACTIVITY_URL = 'https://www.nhs.uk/live-well/exercise/physical-activity-guidelines-for-adults-aged-19-to-64/';
const AHA_WARMUP_URL = 'https://www.heart.org/en/healthy-living/fitness/fitness-basics/warm-up-cool-down';
const NHS_RUNNING_INJURIES_URL = 'https://www.nhs.uk/live-well/exercise/knee-pain-and-other-running-injuries/';

const sessionTypeLabels: Record<TrainingSession['type'], string> = {
  technical: '기술',
  tactical: '전술',
  physical: '체력',
  match: '연습 경기',
  recovery: '회복',
};

function sumMinutes(session: TrainingSession, kind: 'warmup' | 'main' | 'free' | 'cooldown') {
  return session.exercises.filter((exercise) => exercise.kind === kind).reduce((sum, exercise) => sum + exercise.duration, 0);
}

const intensityLabels: Record<string, string> = { low: '낮음', medium: '중간', high: '높음' };
const priorityLabels: Record<string, string> = { high: '높음', medium: '보통', low: '낮음' };

function TrainingPlannerResultContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [selectedWeek, setSelectedWeek] = useState(1);
  // 주소에는 입력값만 담깁니다. 계획은 같은 규칙(src/lib/trainingPlanner.ts)으로 여기서 다시 만듭니다.
  const parsed = useMemo<{ input: TrainingPlanInput; result: TrainingPlanResult } | null>(() => {
    const input = parseTrainingParams(searchParams);
    if (!input) return null;
    return { input, result: generateTrainingPlan(input) };
  }, [searchParams]);

  const handleRetake = () => {
    router.push('/utility/training-planner/test');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'TennisFriends 훈련 계획 예시',
        text: '입력값으로 만든 규칙 기반 테니스 훈련 계획 예시입니다.',
        url: window.location.href
      }).catch(() => undefined);
    } else {
      navigator.clipboard
        .writeText(window.location.href)
        .then(() => toast.success('계획 링크가 복사되었습니다.'))
        .catch(() => toast.error('링크 복사에 실패했습니다.'));
    }
  };

  const getIntensityColor = (intensity: string) => {
    switch (intensity) {
      case 'low': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'high': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'technical': return '🎾';
      case 'tactical': return '🧠';
      case 'physical': return '💪';
      case 'match': return '🏆';
      case 'recovery': return '🧘';
      default: return '📅';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (!parsed) {
    return (
      <AccessibleErrorState
        title="계획을 불러올 수 없습니다"
        description="주소에 입력값이 빠졌거나 범위를 벗어났습니다(세션 시간은 0.5시간 이상이고 주당 시간보다 길 수 없습니다). 다시 입력해 주세요."
        actionLabel="다시 시도하기"
        onAction={handleRetake}
        className="bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50"
        actionClassName="bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700"
      />
    );
  }

  const { input, result } = parsed;
  const currentWeekData = result.weeklySchedule.find(week => week.week === selectedWeek);
  const sessionsPerWeek = getSessionsPerWeek(input.availableTime.weekly, input.availableTime.sessionLength);
  const sessionMinutes = Math.round(input.availableTime.sessionLength * 60);
  const enteredWeeklyMinutes = Math.round(input.availableTime.weekly * 60);
  const plannedWeeklyMinutes = sessionsPerWeek * sessionMinutes;
  const unplacedMinutes = enteredWeeklyMinutes - plannedWeeklyMinutes;
  const cappedBySevenSessions = Math.floor(input.availableTime.weekly / input.availableTime.sessionLength) > sessionsPerWeek;
  const weekRotation = getSessionTypeRotation(selectedWeek);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Header */}
      <section className="relative overflow-hidden py-8 md:py-12 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto max-w-7xl px-4 relative z-10">
          <div className="flex items-center justify-between mb-8">
            <Button 
              variant="outline" 
              onClick={() => router.back()}
              className="bg-white/20 backdrop-blur-sm border-2 border-white/30 text-white hover:bg-white/30"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              돌아가기
            </Button>
            <Button 
              variant="outline" 
              onClick={handleShare}
              className="bg-white/20 backdrop-blur-sm border-2 border-white/30 text-white hover:bg-white/30"
            >
              <Share2 className="h-4 w-4 mr-2" />
              공유하기
            </Button>
          </div>
          
          <div className="text-center mb-8">
            <Badge className="bg-white/20 backdrop-blur-sm border border-white/30 text-white px-6 py-2 mb-6 text-sm font-semibold shadow-lg">
              <Calendar className="h-4 w-4 mr-2 inline" />
              규칙 기반 계획 예시
            </Badge>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4">
              {result.planName}
            </h1>
            <p className="text-white/90 text-lg md:text-xl font-medium">
              입력값에 정해진 규칙을 적용해 만든 {result.duration}주 계획 예시입니다. 실력 향상이나 부상 예방을 보장하지 않습니다.
            </p>
          </div>
        </div>
      </section>

      {/* Plan Overview */}
      <section className="section-padding bg-white">
        <div className="container mx-auto max-w-6xl container-padding">
          <FadeIn>
            <Card className="bg-white border-gray-200 shadow-lg mb-8">
              <CardContent className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                  <div>
                    <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Calendar className="h-8 w-8 text-indigo-600" />
                    </div>
                    <div className="text-2xl font-bold text-gray-900 mb-2">{result.duration}주</div>
                    <div className="text-gray-600">훈련 기간</div>
                  </div>
                  
                  <div>
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Users className="h-8 w-8 text-green-600" />
                    </div>
                    <div className="text-2xl font-bold text-gray-900 mb-2">{result.weeklySchedule[0]?.sessions.length || 0}회</div>
                    <div className="text-gray-600">주간 세션</div>
                  </div>
                  
                  <div>
                    <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Target className="h-8 w-8 text-purple-600" />
                    </div>
                    <div className="text-2xl font-bold text-gray-900 mb-2">{result.focusAreas.length}개</div>
                    <div className="text-gray-600">집중 영역</div>
                  </div>
                </div>
                <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-gray-100 pt-6 text-sm leading-6 text-gray-700 md:grid-cols-2">
                  <div>
                    <dt className="font-semibold text-gray-900">주당 시간: 입력과 계획</dt>
                    <dd>
                      입력한 주당 {input.availableTime.weekly}시간({enteredWeeklyMinutes}분) 가운데 계획에 들어간 시간은 {plannedWeeklyMinutes}분(세션 {sessionsPerWeek}개 × {sessionMinutes}분)입니다.
                      {unplacedMinutes > 0 &&
                        (cappedBySevenSessions
                          ? ` 하루 한 세션, 주 최대 7세션까지만 배치하므로 나머지 ${unplacedMinutes}분은 넣지 않았습니다.`
                          : ` 주당 시간을 세션 시간으로 나눈 몫(내림)만큼만 세션을 넣으므로 나머지 ${unplacedMinutes}분은 넣지 않았습니다.`)}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-gray-900">고른 목표 (계획에는 반영하지 않음)</dt>
                    <dd>
                      {input.goals.length > 0 ? input.goals.join(', ') : '고른 목표 없음'}. 목표는 기간·세션 종류·연습 내용을 바꾸지 않으며, 마지막 주에 기록과 비교해 보도록 여기에 보여 줍니다.
                    </dd>
                  </div>
                  <div className="md:col-span-2">
                    <dt className="font-semibold text-gray-900">한 주 총 시간과 NHS 기준</dt>
                    <dd>
                      이 계획의 한 주 총 시간은 {plannedWeeklyMinutes}분이며 워밍업·쿨다운·자유 랠리 시간이 들어 있습니다. 세션의 강도 표시(높음·중간·낮음)는 심박이나 체력 측정으로 정한 값이 아닌 편집 규칙이라, 이 분 수를 NHS의 &lsquo;중간 강도 주 150분 이상 또는 높은 강도 주 75분 이상&rsquo; 기준에 그대로 더하거나 견줄 수 없습니다.{' '}
                      <a href={NHS_ACTIVITY_URL} target="_blank" rel="noopener noreferrer" className="underline">NHS 성인 신체활동 안내</a>
                    </dd>
                  </div>
                </dl>
              </CardContent>
            </Card>
          </FadeIn>
        </div>
      </section>

      {/* Weekly Schedule */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto max-w-6xl container-padding">
          <SlideUp>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                주간 훈련 계획
              </h2>
              <p className="text-gray-600">
                주차를 고르면 요일별 세션과 연습 시간(분)이 나옵니다. 각 세션에는 워밍업과 쿨다운이 들어가고, 연습 항목에 쓰고 남은 시간은 &lsquo;자유 랠리·마무리&rsquo;로 채워 항목 시간의 합이 세션 시간과 같습니다.
              </p>
            </div>
          </SlideUp>
          
          {/* Week Selector */}
          <div className="flex flex-wrap justify-center gap-2 mb-8" role="group" aria-label="주차 선택">
            {Array.from({ length: result.duration }, (_, i) => i + 1).map(week => (
              <Button
                key={week}
                type="button"
                aria-pressed={selectedWeek === week}
                variant={selectedWeek === week ? "default" : "outline"}
                onClick={() => setSelectedWeek(week)}
                className={`px-4 py-2 ${
                  selectedWeek === week 
                    ? 'bg-indigo-600 text-white' 
                    : 'bg-white text-gray-700 border-gray-300 hover:border-indigo-500'
                }`}
              >
                {week}주차
              </Button>
            ))}
          </div>
          
          {/* Current Week Details */}
          {currentWeekData && (
            <FadeIn>
              <Card className="bg-white border-gray-200 shadow-lg mb-8">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-gray-900">
                    {selectedWeek}주차: {currentWeekData.focus}
                  </CardTitle>
                  <div className="flex flex-wrap gap-2">
                    {currentWeekData.goals.map((goal, index) => (
                      <Badge key={index} className="bg-indigo-100 text-indigo-800 text-xs">
                        {goal}
                      </Badge>
                    ))}
                  </div>
                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    이 주의 세션 순서 목록은 {weekRotation.map((type) => sessionTypeLabels[type]).join(' → ')}입니다. 주 {sessionsPerWeek}세션이라 이 목록 앞에서부터 {sessionsPerWeek}개를 차례로 쓰고{sessionsPerWeek > weekRotation.length ? ', 목록이 끝나면 처음(기술)부터 다시 씁니다' : ''}.
                    {sessionsPerWeek < weekRotation.length &&
                      ` 그래서 ${weekRotation.slice(sessionsPerWeek).map((type) => sessionTypeLabels[type]).join('·')} 세션은 이 주에 들어가지 않았습니다.`}
                  </p>
                </CardHeader>
                
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {currentWeekData.sessions.map((session, index) => (
                      <Card key={index} className="bg-gray-50 border-gray-200">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                              <span className="text-2xl" aria-hidden="true">{getTypeIcon(session.type)}</span>
                              <div>
                                <h3 className="font-bold text-gray-900">{session.day}</h3>
                                <p className="text-sm text-gray-600">{session.title} · {Math.round(session.duration * 60)}분</p>
                              </div>
                            </div>
                            <Badge className={getIntensityColor(session.intensity)}>
                              강도 {intensityLabels[session.intensity] ?? session.intensity}
                            </Badge>
                          </div>
                          
                          <p className="text-sm text-gray-700 mb-3">{session.description}</p>
                          
                          <div className="space-y-2">
                            <h4 className="text-sm font-semibold text-gray-900">주요 연습:</h4>
                            {session.exercises.map((exercise, exIndex) => (
                              <div key={exIndex} className="text-xs text-gray-600">
                                <div className="font-medium">{exercise.name}{exercise.kind === 'free' ? ' (남는 시간)' : ''}</div>
                                <div className="text-gray-500">{exercise.duration}분</div>
                              </div>
                            ))}
                          </div>
                          <p className="mt-3 border-t border-gray-200 pt-2 text-xs leading-5 text-gray-600">
                            워밍업 {sumMinutes(session, 'warmup')}분 + 연습 항목 {sumMinutes(session, 'main')}분
                            {sumMinutes(session, 'free') > 0 ? ` + 자유 랠리·마무리 ${sumMinutes(session, 'free')}분` : ''} + 쿨다운 {sumMinutes(session, 'cooldown')}분 = {Math.round(session.duration * 60)}분
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </FadeIn>
          )}
        </div>
      </section>

      {/* Focus Areas */}
      <section className="section-padding bg-white">
        <div className="container mx-auto max-w-6xl container-padding">
          <SlideUp>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                집중 영역
              </h2>
              <p className="text-gray-600">
                고른 집중 영역은 우선순위 &lsquo;높음&rsquo;으로 표시합니다(편집 규칙)
              </p>
            </div>
          </SlideUp>
          
          <StaggeredAnimation staggerDelay={0.1}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {result.focusAreas.map((area, index) => (
                <StaggeredItem key={index}>
                  <Card className="bg-white border-gray-200 hover:border-indigo-300 transition-all duration-300 hover:shadow-lg">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <h3 className="text-lg font-bold text-gray-900">{area.area}</h3>
                        <Badge className={getPriorityColor(area.priority)}>
                          우선순위 {priorityLabels[area.priority] ?? area.priority}
                        </Badge>
                      </div>
                      
                      <div className="mb-4">
                        <h4 className="text-sm font-semibold text-gray-900 mb-2">주요 연습:</h4>
                        <div className="flex flex-wrap gap-2">
                          {area.exercises.map((exercise, exIndex) => (
                            <Badge key={exIndex} className="bg-gray-100 text-gray-800 text-xs">
                              {exercise}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div className="text-sm text-gray-600">
                        <strong>기간:</strong> {area.timeline}
                      </div>
                    </CardContent>
                  </Card>
                </StaggeredItem>
              ))}
            </div>
          </StaggeredAnimation>
        </div>
      </section>

      {/* Progress Milestones */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto max-w-6xl container-padding">
          <SlideUp>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                단계별 점검 항목
              </h2>
              <p className="text-gray-600">
                정해진 주차에 스스로 기록해 볼 항목입니다. 그 주에 반드시 달성된다는 뜻이 아닙니다.
              </p>
            </div>
          </SlideUp>
          
          <StaggeredAnimation staggerDelay={0.1}>
            <div className="space-y-6">
              {result.progressMilestones.map((milestone, index) => (
                <StaggeredItem key={index}>
                  <Card className="bg-white border-gray-200 hover:border-indigo-300 transition-all duration-300 hover:shadow-lg">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-lg font-bold text-indigo-600">{milestone.week}</span>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-gray-900 mb-2">{milestone.title}</h3>
                          <p className="text-gray-600 mb-3">{milestone.description}</p>
                          <div className="space-y-1">
                            {milestone.criteria.map((criterion, critIndex) => (
                              <div key={critIndex} className="flex items-center gap-2 text-sm text-gray-600">
                                <CheckCircle className="h-4 w-4 text-green-600" />
                                <span>{criterion}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </StaggeredItem>
              ))}
            </div>
          </StaggeredAnimation>
        </div>
      </section>

      {/* Recommendations */}
      <section className="section-padding bg-white">
        <div className="container mx-auto max-w-6xl container-padding">
          <SlideUp>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                일반 참고 사항
              </h2>
              <p className="text-gray-600">
                입력과 상관없이 모든 계획에 붙는 일반 안내입니다. 체력 항목의 숫자는 NHS 성인 신체활동 안내, 통증 문장은 NHS 달리기 부상 안내를 옮긴 것입니다.
              </p>
            </div>
          </SlideUp>
          
          <StaggeredAnimation staggerDelay={0.1}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <StaggeredItem>
                <Card className="bg-white border-gray-200 hover:border-indigo-300 transition-all duration-300 hover:shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-xl font-bold text-gray-900">기술</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {result.recommendations.technical.map((rec, index) => (
                        <li key={index} className="flex items-start gap-2 text-gray-700">
                          <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2 flex-shrink-0"></div>
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </StaggeredItem>
              
              <StaggeredItem>
                <Card className="bg-white border-gray-200 hover:border-indigo-300 transition-all duration-300 hover:shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-xl font-bold text-gray-900">전술</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {result.recommendations.tactical.map((rec, index) => (
                        <li key={index} className="flex items-start gap-2 text-gray-700">
                          <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </StaggeredItem>
              
              <StaggeredItem>
                <Card className="bg-white border-gray-200 hover:border-indigo-300 transition-all duration-300 hover:shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-xl font-bold text-gray-900">체력과 몸 상태</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {result.recommendations.physical.map((rec, index) => (
                        <li key={index} className="flex items-start gap-2 text-gray-700">
                          <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 flex-shrink-0"></div>
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </StaggeredItem>
              
              <StaggeredItem>
                <Card className="bg-white border-gray-200 hover:border-indigo-300 transition-all duration-300 hover:shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-xl font-bold text-gray-900">멘탈</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {result.recommendations.mental.map((rec, index) => (
                        <li key={index} className="flex items-start gap-2 text-gray-700">
                          <div className="w-2 h-2 bg-orange-600 rounded-full mt-2 flex-shrink-0"></div>
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </StaggeredItem>
            </div>
          </StaggeredAnimation>
        </div>
      </section>

      {/* Equipment & Next Steps */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto max-w-6xl container-padding">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Equipment */}
            <SlideUp>
              <Card className="bg-white border-gray-200 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-gray-900">챙길 것</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {result.equipment.map((item, index) => (
                      <div key={index} className="flex items-center gap-2 text-gray-700">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </SlideUp>
            
            {/* Next Steps */}
            <SlideUp>
              <Card className="bg-white border-gray-200 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-gray-900">다음 단계</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {result.nextSteps.map((step, index) => (
                      <div key={index} className="flex items-start gap-2 text-gray-700">
                        <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2 flex-shrink-0"></div>
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </SlideUp>
          </div>
        </div>
      </section>

      {/* How the plan is built */}
      <section className="section-padding bg-white">
        <div className="container mx-auto max-w-4xl container-padding">
          <Card className="border-indigo-200 bg-indigo-50">
            <CardContent className="p-6 text-sm leading-6 text-indigo-950">
              <h2 className="text-lg font-bold">이 계획이 만들어지는 방식과 한계</h2>
              <ul className="mt-3 list-disc space-y-1 pl-5">
                <li>계획 기간은 수준별 편집 규칙(초보 12주, 중급 8주, 고급 6주, 상급 4주, 주당 3시간 미만이면 1.5배)으로 정합니다.</li>
                <li>한 주 세션 수는 주당 시간을 세션 시간으로 나눈 값(내림)이며, 하루 한 세션씩 최대 7세션까지 배치합니다. 세션 시간은 0.5시간(30분) 이상이어야 합니다.</li>
                <li>
                  세션 종류는 매주 기술 → 전술 → 체력 순서 목록에서 앞에서부터 차례로 씁니다. 짝수 주에는 목록 끝에 연습 경기, 3의 배수 주에는 회복 세션이 붙고, 세션이 목록보다 많으면 처음(기술)부터 다시 씁니다.
                  그래서 주 1세션이면 기술만, 주 2세션이면 기술·전술만, 주 3세션이면 기술·전술·체력만 들어갑니다. 연습 경기는 주 4세션 이상일 때 짝수 주에 들어가고, 회복 세션은 주 4세션이면 3·9·15주차에만, 주 5세션 이상이면 3의 배수 주마다 들어갑니다.
                </li>
                <li>체력 상태를 &lsquo;보통&rsquo;이나 &lsquo;개선 필요&rsquo;로 고르면 높은 강도 세션을 중간 강도로 낮춥니다. 강도 표시는 편집 규칙이며 심박이나 체력 측정으로 정한 값이 아닙니다.</li>
                <li>
                  각 세션에는 워밍업(세션 45분 이상이면 10분, 그보다 짧으면 5분)과 쿨다운(5분)이 들어갑니다. 연습 항목은 남은 시간에 맞춰 5분 단위로 줄이기만 하고 늘리지 않으며, 그러고도 남는 시간은 &lsquo;자유 랠리·마무리&rsquo; 항목으로 채웁니다(남는 시간이 5분보다 짧으면 마지막 연습 항목에 더함). 미국심장협회(AHA)는 운동 전 5~10분 워밍업, 운동 후 5~10분 동안 걷는 속도를 줄이는 쿨다운을 안내합니다.{' '}
                  <a href={AHA_WARMUP_URL} target="_blank" rel="noopener noreferrer" className="underline">AHA 워밍업·쿨다운 안내</a>
                </li>
                <li>
                  NHS는 19~64세 성인에게 한 주에 중간 강도 150분 이상 또는 높은 강도 75분 이상, 주 2일 이상 근력 운동을 권하고, 한동안 운동하지 않았거나 질환이나 걱정이 있으면 먼저 의사와 상의하라고 안내합니다.{' '}
                  <a href={NHS_ACTIVITY_URL} target="_blank" rel="noopener noreferrer" className="underline">NHS 성인 신체활동 안내</a>
                </li>
                <li>
                  이 계획은 실력 향상이나 부상 예방을 보장하지 않습니다. 운동 중 아프면 그날은 멈추세요. 이 문장은 TennisFriends 편집 안내로, NHS 달리기 부상 안내의 &lsquo;아플 때는 달리지 말고 충분히 회복한 뒤 다시 시작하라&rsquo;, &lsquo;무릎 통증이 심하거나 부었으면 바로 GP(의사)에게, 일주일 쉬어도 아프면 GP나 물리치료사에게 보이라&rsquo;는 안내를 테니스 연습에 옮긴 것입니다.{' '}
                  <a href={NHS_RUNNING_INJURIES_URL} target="_blank" rel="noopener noreferrer" className="underline">NHS 달리기 부상 안내</a>
                </li>
              </ul>
              <p className="mt-3 text-xs text-indigo-900">입력값은 이 페이지 주소에만 담기고 따로 저장하지 않습니다. 2026년 12월 자료 확인.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Action Buttons Section */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto max-w-7xl px-4">
          <FadeIn>
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-8">
                다음 단계
              </h2>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                <Button
                  onClick={handleRetake}
                  variant="outline"
                  className="text-gray-900 bg-white border-2 border-gray-300 hover:border-indigo-500 px-8 py-4 text-lg font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <RotateCcw className="h-5 w-5 mr-2" />
                  다시 계획하기
                </Button>
                <Button
                  onClick={handleShare}
                  variant="outline"
                  className="text-gray-900 bg-white border-2 border-gray-300 hover:border-indigo-500 px-8 py-4 text-lg font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <Share2 className="h-5 w-5 mr-2" />
                  계획 공유하기
                </Button>
                <Button asChild className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-8 py-4 text-lg font-bold rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"><Link href="/utility/ntrp-test">
                    <ArrowRight className="h-5 w-5 mr-2" />
                    실력 테스트 하기
                  </Link></Button>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Related Links Section */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto max-w-6xl container-padding">
          <SlideUp>
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                관련 도구
              </h2>
              <p className="text-gray-600">
                계획과 함께 써 볼 수 있는 참고 도구입니다.
              </p>
            </div>
          </SlideUp>
          
          <StaggeredAnimation staggerDelay={0.1}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <StaggeredItem>
                <Link href="/utility/match-analyzer">
                  <Card className="bg-white border-gray-200 hover:border-indigo-300 transition-all duration-300 hover:shadow-lg cursor-pointer">
                    <CardContent className="p-6 text-center">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-2xl" aria-hidden="true">📊</span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">경기 기록 요약 도구</h3>
                      <p className="text-gray-600 text-sm">직접 입력한 경기 기록을 규칙에 따라 요약</p>
                    </CardContent>
                  </Card>
                </Link>
              </StaggeredItem>
              
              <StaggeredItem>
                <Link href="/utility/injury-risk">
                  <Card className="bg-white border-gray-200 hover:border-indigo-300 transition-all duration-300 hover:shadow-lg cursor-pointer">
                    <CardContent className="p-6 text-center">
                      <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-2xl" aria-hidden="true">🛡️</span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">부상 예방 참고 점검</h3>
                      <p className="text-gray-600 text-sm">습관 10개 질문 참고 점수(진단 아님)</p>
                    </CardContent>
                  </Card>
                </Link>
              </StaggeredItem>
              
              <StaggeredItem>
                <Link href="/utility/equipment-recommendation">
                  <Card className="bg-white border-gray-200 hover:border-indigo-300 transition-all duration-300 hover:shadow-lg cursor-pointer">
                    <CardContent className="p-6 text-center">
                      <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-2xl" aria-hidden="true">🎯</span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">장비 선택 도구</h3>
                      <p className="text-gray-600 text-sm">입력 조건에 맞는 선택지 비교</p>
                    </CardContent>
                  </Card>
                </Link>
              </StaggeredItem>
            </div>
          </StaggeredAnimation>
        </div>
      </section>
    </div>
  );
}

export default function TrainingPlannerResult() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-20 w-20 border-b-2 border-indigo-600 mx-auto mb-6"></div>
          <p className="text-gray-600 text-lg font-medium">계획을 불러오는 중입니다...</p>
        </div>
      </div>
    }>
      <TrainingPlannerResultContent />
    </Suspense>
  );
}
