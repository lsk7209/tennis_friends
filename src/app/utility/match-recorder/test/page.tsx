'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import {ArrowLeft, Plus, Minus, Trophy, Users, Target, Save, CheckCircle} from 'lucide-react';
import SavedMatchRecords from '@/components/match-recorder/SavedMatchRecords';
import { matchResultFromSets, saveMatchRecord, type MatchResult } from '@/lib/match-records';

interface MatchData {
  date: string;
  opponent: string;
  courtType: string;
  matchType: string;
  sets: Array<{
    setNumber: number;
    myScore: number;
    opponentScore: number;
  }>;
  result: MatchResult;
  duration: string;
  weather: string;
  notes: string;
  improvementPoints: string[];
}

const todayLocal = () => {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
};

const createEmptyMatch = (): MatchData => ({
  date: todayLocal(),
  opponent: '',
  courtType: '',
  matchType: 'singles',
  sets: [
    { setNumber: 1, myScore: 0, opponentScore: 0 }
  ],
  result: 'draw',
  duration: '',
  weather: '',
  notes: '',
  improvementPoints: []
});

export default function MatchRecorderTest() {
  const [matchData, setMatchData] = useState<MatchData>(createEmptyMatch);

  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);

  const improvementOptions = [
    '포핸드 정확도',
    '백핸드 컨트롤',
    '서브 정확도',
    '리턴 기술',
    '풋워크 속도',
    '체력 관리',
    '멘탈 집중력',
    '전술 적용',
    '코트 커버리지',
    '기타'
  ];

  const addSet = () => {
    const newSetNumber = matchData.sets.length + 1;
    setMatchData(prev => ({
      ...prev,
      sets: [...prev.sets, { setNumber: newSetNumber, myScore: 0, opponentScore: 0 }]
    }));
  };

  const removeSet = (setIndex: number) => {
    setMatchData(prev => ({
      ...prev,
      sets: prev.sets
        .filter((_, index) => index !== setIndex)
        .map((set, index) => ({ ...set, setNumber: index + 1 }))
    }));
  };

  const updateSet = (setIndex: number, field: 'myScore' | 'opponentScore', value: number) => {
    setMatchData(prev => ({
      ...prev,
      sets: prev.sets.map((set, index) =>
        index === setIndex ? { ...set, [field]: Number.isFinite(value) ? Math.max(0, Math.floor(value)) : 0 } : set
      )
    }));
  };

  const toggleImprovementPoint = (point: string) => {
    setMatchData(prev => ({
      ...prev,
      improvementPoints: prev.improvementPoints.includes(point)
        ? prev.improvementPoints.filter(p => p !== point)
        : [...prev.improvementPoints, point]
    }));
  };

  // 세트 수가 같으면 패배가 아니라 '승패 미정'(draw)으로 저장합니다.
  const calculateResult = (): MatchResult => matchResultFromSets(matchData.sets);

  const resultLabel: Record<MatchResult, string> = { win: '승리', loss: '패배', draw: '승패 미정' };
  const resultStyle: Record<MatchResult, string> = {
    win: 'bg-green-100 text-green-800',
    loss: 'bg-red-100 text-red-800',
    draw: 'bg-slate-100 text-slate-800',
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    setSaveFailed(false);

    const saved = saveMatchRecord({
      ...matchData,
      result: calculateResult()
    });

    setIsSubmitting(false);
    if (saved) {
      setCurrentStep(4); // 완료 단계로 이동
    } else {
      setSaveFailed(true);
    }
  };

  const startNewRecord = () => {
    setMatchData(createEmptyMatch());
    setSaveFailed(false);
    setCurrentStep(1);
  };

  const getScoreDisplay = () => {
    return matchData.sets
      .map(set => `${set.myScore}-${set.opponentScore}`)
      .join(', ');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50 dark:from-amber-950 dark:via-yellow-950 dark:to-orange-950">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/utility/match-recorder" className="inline-flex items-center gap-2 text-amber-600 hover:text-amber-700 mb-4">
            <ArrowLeft className="w-4 h-4" />
            경기 기록 시스템으로 돌아가기
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            테니스 경기 기록하기
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            경기 기록은 이 기기의 이 브라우저에만 저장되고 서버로 보내지 않습니다
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {['기본 정보', '점수 기록', '세부 사항', '완료'].map((step, index) => (
              <div key={index} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  currentStep > index + 1
                    ? 'bg-green-500 text-white'
                    : currentStep === index + 1
                    ? 'bg-amber-500 text-white'
                    : 'bg-gray-200 text-gray-500'
                }`}>
                  {currentStep > index + 1 ? <CheckCircle className="w-4 h-4" /> : index + 1}
                </div>
                <span className={`ml-2 text-sm font-medium ${
                  currentStep === index + 1 ? 'text-amber-600' : 'text-gray-500'
                }`}>
                  {step}
                </span>
                {index < 3 && <div className="w-12 h-0.5 bg-gray-200 mx-4" />}
              </div>
            ))}
          </div>
        </div>

        {/* Step 1: Basic Information */}
        {currentStep === 1 && (
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                기본 정보 입력
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="date">경기 날짜</Label>
                  <Input
                    id="date"
                    type="date"
                    value={matchData.date}
                    onChange={(e) => setMatchData(prev => ({ ...prev, date: e.target.value }))}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="opponent">상대 이름</Label>
                  <Input
                    id="opponent"
                    placeholder="상대의 이름을 입력하세요"
                    value={matchData.opponent}
                    onChange={(e) => setMatchData(prev => ({ ...prev, opponent: e.target.value }))}
                    className="mt-1"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="courtType">코트 타입</Label>
                  <Select value={matchData.courtType} onValueChange={(value) => setMatchData(prev => ({ ...prev, courtType: value }))}>
                    <SelectTrigger id="courtType" className="mt-1">
                      <SelectValue placeholder="코트 타입을 선택하세요" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hard">하드 코트</SelectItem>
                      <SelectItem value="clay">클레이 코트</SelectItem>
                      <SelectItem value="grass">잔디 코트</SelectItem>
                      <SelectItem value="carpet">카펫 코트</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="matchType">경기 타입</Label>
                  <Select value={matchData.matchType} onValueChange={(value) => setMatchData(prev => ({ ...prev, matchType: value }))}>
                    <SelectTrigger id="matchType" className="mt-1">
                      <SelectValue placeholder="경기 타입을 선택하세요" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="singles">단식</SelectItem>
                      <SelectItem value="doubles">복식</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex justify-end">
                <Button onClick={() => setCurrentStep(2)} className="bg-amber-500 hover:bg-amber-600">
                  다음 단계
                  <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {currentStep === 1 && (
          <section className="mt-10">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">내 경기 기록</h2>
            <SavedMatchRecords emptyText="아직 이 브라우저에 저장된 경기 기록이 없습니다. 위 단계를 따라 첫 기록을 남겨 보세요." />
          </section>
        )}

        {/* Step 2: Score Recording */}
        {currentStep === 2 && (
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="w-5 h-5" />
                점수 기록
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                {matchData.sets.map((set, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <div className="font-medium text-gray-900 dark:text-white min-w-[60px]">
                      {set.setNumber}세트
                    </div>
                    <div className="flex items-center gap-2">
                      <Label htmlFor={`set-${index}-my`} className="text-sm">내 점수</Label>
                      <Input
                        id={`set-${index}-my`}
                        aria-label={`${set.setNumber}세트 내 게임 수`}
                        type="number"
                        min="0"
                        step="1"
                        inputMode="numeric"
                        value={set.myScore}
                        onChange={(e) => updateSet(index, 'myScore', parseInt(e.target.value) || 0)}
                        className="w-16 text-center"
                      />
                    </div>
                    <div className="text-2xl font-bold text-gray-400">-</div>
                    <div className="flex items-center gap-2">
                      <Label htmlFor={`set-${index}-opp`} className="text-sm">상대 점수</Label>
                      <Input
                        id={`set-${index}-opp`}
                        aria-label={`${set.setNumber}세트 상대 게임 수`}
                        type="number"
                        min="0"
                        step="1"
                        inputMode="numeric"
                        value={set.opponentScore}
                        onChange={(e) => updateSet(index, 'opponentScore', parseInt(e.target.value) || 0)}
                        className="w-16 text-center"
                      />
                    </div>
                    {matchData.sets.length > 1 && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => removeSet(index)}
                        className="ml-auto"
                        aria-label={`${set.setNumber}세트 삭제`}
                      >
                        <Minus className="w-4 h-4" aria-hidden="true" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex gap-4">
                <Button variant="outline" onClick={addSet}>
                  <Plus className="w-4 h-4 mr-2" />
                  세트 추가
                </Button>
              </div>

              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="font-medium">현재 점수:</span>
                  <span className="text-lg font-bold text-amber-600">{getScoreDisplay()}</span>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="font-medium">세트 수 기준 결과:</span>
                  <Badge className={resultStyle[calculateResult()]}>
                    {resultLabel[calculateResult()]}
                  </Badge>
                </div>
                <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-300">
                  결과는 이긴 세트 수와 진 세트 수만 비교해 정합니다. 세트 수가 같으면(예: 1-1에서 중단) &lsquo;승패 미정&rsquo;으로 저장되고, 게임 수가 같은 세트는 어느 쪽 세트로도 세지 않습니다. 3세트 대신 10점 매치 타이브레이크를 했다면 한 세트 줄에 점수(예: 10-8)를 넣으세요. 짧은 세트(4게임)나 노애드로 친 경기도 게임 수를 그대로 적으면 됩니다. 게임 수는 0 이상의 정수만 받으며, 음수를 넣으면 0으로 바뀝니다. 세트를 지우면 남은 세트 번호를 1세트부터 다시 매깁니다. 스코어가 실제 규칙에 맞는지는 검사하지 않습니다.
                </p>
              </div>

              <div className="flex gap-4">
                <Button variant="outline" onClick={() => setCurrentStep(1)}>
                  이전 단계
                </Button>
                <Button onClick={() => setCurrentStep(3)} className="bg-amber-500 hover:bg-amber-600">
                  다음 단계
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Additional Details */}
        {currentStep === 3 && (
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5" />
                세부 사항 및 개선 포인트
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="duration">경기 시간</Label>
                  <Input
                    id="duration"
                    placeholder="예: 1시간 30분"
                    value={matchData.duration}
                    onChange={(e) => setMatchData(prev => ({ ...prev, duration: e.target.value }))}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="weather">날씨</Label>
                  <Select value={matchData.weather} onValueChange={(value) => setMatchData(prev => ({ ...prev, weather: value }))}>
                    <SelectTrigger id="weather" className="mt-1">
                      <SelectValue placeholder="날씨를 선택하세요" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sunny">맑음</SelectItem>
                      <SelectItem value="cloudy">흐림</SelectItem>
                      <SelectItem value="rainy">비</SelectItem>
                      <SelectItem value="windy">바람</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="notes">경기 메모</Label>
                <Textarea
                  id="notes"
                  placeholder="경기 중 기억하고 싶은 점이나 특이사항을 기록하세요"
                  value={matchData.notes}
                  onChange={(e) => setMatchData(prev => ({ ...prev, notes: e.target.value }))}
                  className="mt-1"
                  rows={4}
                />
              </div>

              <div>
                <Label>개선할 포인트 (중복 선택 가능)</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-3">
                  {improvementOptions.map((option) => (
                    <div key={option} className="flex items-center space-x-2">
                      <Checkbox
                        id={option}
                        checked={matchData.improvementPoints.includes(option)}
                        onCheckedChange={() => toggleImprovementPoint(option)}
                      />
                      <Label htmlFor={option} className="text-sm cursor-pointer">
                        {option}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              {saveFailed && (
                <p role="alert" className="text-sm text-rose-600">
                  이 브라우저가 저장소 사용을 막고 있거나 공간이 부족해 기록을 저장하지 못했습니다. 입력한 내용은 이 화면에 남아 있으니 따로 적어 두세요.
                </p>
              )}

              <div className="flex gap-4">
                <Button variant="outline" onClick={() => setCurrentStep(2)}>
                  이전 단계
                </Button>
                <Button onClick={handleSubmit} disabled={isSubmitting} className="bg-amber-500 hover:bg-amber-600">
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                      저장 중...
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4 mr-2" />
                      경기 기록 저장
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 4: Completion */}
        {currentStep === 4 && (
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardContent className="text-center py-12">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                이 브라우저에 경기 기록을 저장했습니다
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-8">
                아래 목록에서 지금까지 저장한 기록을 볼 수 있습니다
              </p>
              <div className="mb-8 text-left">
                <SavedMatchRecords />
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button onClick={startNewRecord} className="bg-amber-500 hover:bg-amber-600">
                  <Plus className="w-4 h-4 mr-2" />
                  새 경기 기록하기
                </Button>
                <Button asChild variant="outline"><Link href="/utility">
                    다른 도구 둘러보기
                  </Link></Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
