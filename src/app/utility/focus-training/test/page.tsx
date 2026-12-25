'use client';

import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  ArrowLeft,
  Play,
  Pause,
  RotateCcw,
  Wind,
  Brain,
  Eye,
  Timer,
  CheckCircle,
  ArrowRight,
  Target,
  Sparkles
} from 'lucide-react';


type TrainingType = 'breathing' | 'meditation' | 'visualization';
type TrainingPhase = 'selection' | 'preparation' | 'active' | 'completed';

interface TrainingSession {
  type: TrainingType;
  duration: number;
  currentTime: number;
  isActive: boolean;
  isPaused: boolean;
  phase: TrainingPhase;
}

export default function FocusTrainingSession() {
  const [session, setSession] = useState<TrainingSession>({
    type: 'breathing',
    duration: 300, // 5분
    currentTime: 0,
    isActive: false,
    isPaused: false,
    phase: 'selection'
  });

  // 준비 단계(3초) 타이머. 취소하면 이 타이머를 지워 훈련이 저절로 시작되지 않게 합니다.
  const prepTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (prepTimerRef.current) clearTimeout(prepTimerRef.current);
  }, []);

  const trainingPrograms = useMemo(() => [
    {
      type: 'breathing' as TrainingType,
      title: '호흡 집중 훈련',
      description: '4초 들이쉬기, 4초 멈추기, 4초 내쉬기 박자를 화면에 띄워 주는 5분 타이머입니다.',
      duration: 300,
      icon: Wind,
      color: 'from-blue-500 to-cyan-500',
      instructions: [
        '편안한 자세로 앉거나 누워서 눈을 감습니다.',
        '코로 숨을 4초 동안 천천히 들이마십니다.',
        '숨을 4초 동안 멈춥니다. 불편하면 멈추지 말고 편하게 이어서 내쉬어도 됩니다.',
        '입으로 4초 동안 천천히 내쉬습니다.',
        '이 과정을 반복하며 호흡에만 집중하세요.'
      ]
    },
    {
      type: 'meditation' as TrainingType,
      title: '마인드풀니스 명상',
      description: '호흡에 주의를 두고 떠오르는 생각을 판단하지 않고 흘려보내는 연습 목록을 띄워 두고 10분 타이머를 진행합니다.',
      duration: 600,
      icon: Brain,
      color: 'from-purple-500 to-indigo-500',
      instructions: [
        '편안한 자세로 앉아 등줄기를 곧게 세웁니다.',
        '호흡을 자연스럽게 유지하며 눈을 감습니다.',
        '생각이 떠오를 때마다 그것을 판단하지 말고 놓아줍니다.',
        '호흡과 현재 순간에만 집중하세요.',
        '마음이 산만해지면 호흡으로 돌아옵니다.'
      ]
    },
    {
      type: 'visualization' as TrainingType,
      title: '시각화 훈련',
      description: '떠올려 볼 장면 목록을 화면에 띄워 두고 8분 타이머를 진행합니다. 단계가 저절로 넘어가지는 않으니 목록을 보며 스스로 순서대로 떠올리세요.',
      duration: 480,
      icon: Eye,
      color: 'from-green-500 to-emerald-500',
      instructions: [
        '편안한 자세로 앉아 눈을 감습니다.',
        '코트에 서 있는 내 모습을 떠올립니다.',
        '내가 칠 포핸드 한 개를 준비부터 마무리까지 천천히 떠올립니다.',
        '상대의 빠른 공에 준비 자세를 잡는 장면을 떠올립니다.',
        '다음 포인트를 시작하기 전 내 루틴(공 튀기기, 호흡 등)을 떠올립니다.'
      ]
    }
  ], []);

  const startTraining = useCallback((type: TrainingType) => {
    const program = trainingPrograms.find(p => p.type === type);
    if (!program) return;

    setSession({
      type,
      duration: program.duration,
      currentTime: 0,
      isActive: false,
      isPaused: false,
      phase: 'preparation'
    });

    // 3초 후 훈련 시작
    if (prepTimerRef.current) clearTimeout(prepTimerRef.current);
    prepTimerRef.current = setTimeout(() => {
      prepTimerRef.current = null;
      setSession(prev => (prev.phase === 'preparation' ? { ...prev, phase: 'active', isActive: true } : prev));
    }, 3000);
  }, [trainingPrograms]);

  const togglePause = useCallback(() => {
    setSession(prev => ({
      ...prev,
      isPaused: !prev.isPaused
    }));
  }, []);

  const resetTraining = useCallback(() => {
    if (prepTimerRef.current) {
      clearTimeout(prepTimerRef.current);
      prepTimerRef.current = null;
    }
    setSession(prev => ({
      ...prev,
      currentTime: 0,
      isActive: false,
      isPaused: false,
      phase: 'selection'
    }));
  }, []);

  // 타이머 로직
  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (session.isActive && !session.isPaused && session.phase === 'active') {
      interval = setInterval(() => {
        setSession(prev => {
          const newTime = prev.currentTime + 1;
          if (newTime >= prev.duration) {
            return {
              ...prev,
              currentTime: prev.duration,
              isActive: false,
              phase: 'completed'
            };
          }
          return {
            ...prev,
            currentTime: newTime
          };
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [session.isActive, session.isPaused, session.phase]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getProgress = () => {
    return (session.currentTime / session.duration) * 100;
  };

  const getCurrentProgram = () => {
    return trainingPrograms.find(p => p.type === session.type);
  };

  const getBreathingGuide = () => {
    const elapsed = session.currentTime % 12; // 4+4+4 = 12초 주기

    if (elapsed < 4) return { phase: 'inhale', text: '코로 숨을 들이마시세요', color: 'text-blue-600' };
    if (elapsed < 8) return { phase: 'hold', text: '잠시 멈추세요 (불편하면 그냥 내쉬기)', color: 'text-purple-600' };
    return { phase: 'exhale', text: '입으로 천천히 내쉬세요', color: 'text-green-600' };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-indigo-50 to-blue-50 dark:from-purple-950 dark:via-indigo-950 dark:to-blue-950">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/utility/focus-training" className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-700 mb-4">
            <ArrowLeft className="w-4 h-4" />
            집중 루틴 안내로 돌아가기
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            집중 루틴 타이머
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            호흡·명상·시각화 안내를 타이머와 함께 띄워 주는 연습 화면입니다. 집중력을 측정하거나 점수를 매기지 않습니다.
          </p>
        </div>

        {/* Program Selection */}
        {session.phase === 'selection' && (
          <div className="space-y-6">
            <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="w-5 h-5" />
                  훈련 프로그램 선택
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  하고 싶은 안내를 고르면 3초 뒤 타이머가 시작됩니다. 편한 자세로 앉거나 누워서 하고, 불편하거나 통증이 느껴지면 언제든 멈추세요.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {trainingPrograms.map((program) => (
                    <Card key={program.type} className="cursor-pointer hover:shadow-lg transition-all border-2 hover:border-purple-300" onClick={() => startTraining(program.type)}>
                      <CardContent className="p-6">
                        <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${program.color} text-white mb-4`}>
                          <program.icon className="w-6 h-6" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                          {program.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300 text-sm mb-3">
                          {program.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300">
                            {formatTime(program.duration)}
                          </Badge>
                          <ArrowRight className="w-4 h-4 text-purple-500" />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Preparation Phase */}
        {session.phase === 'preparation' && (
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardContent className="text-center py-12">
              <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-6">
                <Timer className="w-8 h-8 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                훈련 준비 중...
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                편안한 자세를 취하고 마음을 가다듬으세요.<br />
                3초 후 훈련이 시작됩니다.
              </p>
              <div className="flex justify-center gap-4">
                <Button variant="outline" onClick={resetTraining}>
                  취소하기
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Active Training Phase */}
        {session.phase === 'active' && (
          <div className="space-y-6">
            {/* Progress and Controls */}
            <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    {getCurrentProgram()?.title}
                  </h3>
                </div>

                <div className="text-center mb-6">
                  <div className="text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                    {formatTime(session.currentTime)}
                  </div>
                  <Progress value={getProgress()} className="w-full max-w-xs mx-auto" />
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                    {formatTime(session.duration)} 중 {Math.round(getProgress())}% 완료
                  </p>
                </div>

                <div className="flex justify-center gap-4">
                  <Button onClick={togglePause} variant="outline">
                    {session.isPaused ? <Play className="w-4 h-4 mr-2" /> : <Pause className="w-4 h-4 mr-2" />}
                    {session.isPaused ? '계속하기' : '일시정지'}
                  </Button>
                  <Button onClick={resetTraining} variant="outline">
                    <RotateCcw className="w-4 h-4 mr-2" />
                    처음으로
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Training Instructions */}
            <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  훈련 가이드
                </CardTitle>
              </CardHeader>
              <CardContent>
                {session.type === 'breathing' && (
                  <div className="text-center">
                    <div className={`text-2xl font-bold mb-4 ${getBreathingGuide().color}`}>
                      {getBreathingGuide().text}
                    </div>
                    <div className="space-y-2 text-gray-600 dark:text-gray-300">
                      <p>• 코로 4초 들이마시기</p>
                      <p>• 4초 동안 멈추기 (불편하면 멈추지 않아도 됩니다)</p>
                      <p>• 입으로 4초 내쉬기</p>
                      <p>• 이 과정을 반복하며 호흡에만 집중</p>
                    </div>
                    <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
                      4-4-4 박자는 이 타이머의 설정입니다. NHS의 호흡 안내는 숨을 억지로 깊게 쉬지 말고 편하게 반복하라고 합니다(
                      <a
                        href="https://nhs.uk/mental-health/self-help/guides-tools-and-activities/breathing-exercises-for-stress"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline"
                      >
                        NHS 호흡 안내
                      </a>
                      ). NHS inform은 호흡 연습 중 불편하거나 통증이 있으면 멈추고, 어지럽지 않도록 몇 분간 눈을 감고 앉거나 누워 있으라고 안내합니다(
                      <a
                        href="https://www.nhsinform.scot/healthy-living/mental-wellbeing/breathing-and-relaxation-exercises/tips-for-doing-breathing-and-relaxation-exercises"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline"
                      >
                        NHS inform 호흡 연습 팁
                      </a>
                      ).
                    </p>
                  </div>
                )}

                {session.type === 'meditation' && (
                  <div className="space-y-4">
                    <p className="text-center text-lg text-gray-700 dark:text-gray-300">
                      "지금 이 순간에 집중하세요. 생각이 떠오를 때마다 그것을 판단하지 말고 놓아주세요."
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      {getCurrentProgram()?.instructions.map((instruction, index) => (
                        <div key={index} className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-600 dark:text-gray-300">{instruction}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {session.type === 'visualization' && (
                  <div className="space-y-4">
                    <p className="text-center text-lg text-gray-700 dark:text-gray-300 mb-4">
                      "코트와 내 샷 장면을 천천히 떠올려 보세요."
                    </p>
                    <div className="bg-purple-50 dark:bg-purple-950 p-4 rounded-lg">
                      <h4 className="font-bold text-purple-800 dark:text-purple-200 mb-2">시각화 단계:</h4>
                      <div className="space-y-2 text-sm text-purple-700 dark:text-purple-300">
                        {getCurrentProgram()?.instructions.map((instruction, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <span className="w-6 h-6 bg-purple-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                              {index + 1}
                            </span>
                            <span>{instruction}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {/* Completion Phase */}
        {session.phase === 'completed' && (
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardContent className="text-center py-12">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                타이머 종료
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                정한 시간이 끝났습니다. 눈을 감고 있었다면 잠시 앉아 있다가 괜찮은지 확인하고 일어나세요.
              </p>

              <div className="bg-purple-50 dark:bg-purple-950 p-6 rounded-lg mb-6">
                <h4 className="font-bold text-purple-800 dark:text-purple-200 mb-3">
                  코트에서 쓰려면
                </h4>
                <ul className="text-sm text-purple-700 dark:text-purple-300 space-y-2">
                  <li>• ITF 테니스 규칙 29조는 포인트 사이에 최대 25초를 허용합니다. 경기 중에는 호흡 몇 번과 다음 포인트 계획 정도로 짧게 줄여 쓰세요.</li>
                  <li>• 어떤 안내가 편했는지 메모해 두면 다음에 고르기 쉽습니다. 이 화면은 기록을 저장하지 않습니다.</li>
                  <li>• 호흡기 질환 등 지병이 있다면 호흡 연습 전에 의사와 상담하세요.</li>
                </ul>
                <p className="mt-3 text-xs text-purple-700 dark:text-purple-300">
                  출처:{' '}
                  <a
                    href="https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                  >
                    ITF 2026 Rules of Tennis (규칙 29조)
                  </a>
                  {', '}
                  <a
                    href="https://www.nhsinform.scot/healthy-living/mental-wellbeing/breathing-and-relaxation-exercises/tips-for-doing-breathing-and-relaxation-exercises"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                  >
                    NHS inform 호흡 연습 팁
                  </a>
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button onClick={resetTraining} className="bg-purple-500 hover:bg-purple-600">
                  <RotateCcw className="w-4 h-4 mr-2" />
                  다른 안내 고르기
                </Button>
                <Button asChild variant="outline"><Link href="/utility/focus-training">
                    <Sparkles className="w-4 h-4 mr-2" />
                    훈련 정보 보기
                  </Link></Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
