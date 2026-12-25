'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import {ArrowRight, ArrowLeft} from 'lucide-react';
import { InjuryRiskInput, injuryRiskInputToParams, parseInjuryRiskParams } from '@/lib/injuryRiskCalc';
import {FadeIn} from '@/components/ScrollAnimation';

const AUTO_ADVANCE_DELAY_MS = 300;

export default function InjuryRiskTest() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<Partial<InjuryRiskInput>>({});
  const advanceTimer = useRef<number | null>(null);

  useEffect(() => () => {
    if (advanceTimer.current !== null) window.clearTimeout(advanceTimer.current);
  }, []);
  
  const steps = [
    { title: '기본 정보', description: '나이대를 선택해주세요' },
    { title: '플레이 환경', description: '플레이 빈도와 시간을 알려주세요' },
    { title: '경험과 이력', description: '테니스 경험과 부상 이력을 확인해주세요' },
    { title: '준비 운동', description: '워밍업과 쿨다운 루틴을 알려주세요' },
    { title: '장비와 환경', description: '장비 상태와 코트 환경을 확인해주세요' },
    { title: '완료', description: '모든 정보가 입력되었습니다' }
  ];

  const questions = [
    {
      id: 'age',
      question: '나이를 선택해주세요',
      type: 'select',
      options: [
        { value: 16, label: '16-17세' },
        { value: 25, label: '18-29세' },
        { value: 35, label: '30-39세' },
        { value: 45, label: '40-49세' },
        { value: 55, label: '50-59세' },
        { value: 65, label: '60세 이상' }
      ]
    },
    {
      id: 'playingFrequency',
      question: '테니스를 얼마나 자주 하시나요?',
      type: 'radio',
      options: [
        { value: 'daily', label: '매일' },
        { value: 'weekly3', label: '주 3회' },
        { value: 'weekly2', label: '주 2회' },
        { value: 'weekly1', label: '주 1회' },
        { value: 'monthly', label: '월 1-2회' }
      ]
    },
    {
      id: 'playingDuration',
      question: '한 번에 얼마나 오래 플레이하시나요?',
      type: 'radio',
      options: [
        { value: 'under1h', label: '1시간 미만' },
        { value: '1-2h', label: '1-2시간' },
        { value: '2-3h', label: '2-3시간' },
        { value: 'over3h', label: '3시간 이상' }
      ]
    },
    {
      id: 'experience',
      question: '테니스 구력은 얼마나 되나요?',
      type: 'radio',
      options: [
        { value: 'beginner', label: '구력 1년 미만' },
        { value: 'intermediate', label: '구력 1-3년' },
        { value: 'advanced', label: '구력 3-5년' },
        { value: 'expert', label: '구력 5년 이상' }
      ]
    },
    {
      id: 'previousInjuries',
      question: '이전에 겪은 부상 중 가장 신경 쓰이는 하나를 골라주세요',
      type: 'radio',
      options: [
        { value: 'tennis-elbow', label: '테니스 엘보우' },
        { value: 'shoulder', label: '어깨 부상' },
        { value: 'knee', label: '무릎 부상' },
        { value: 'ankle', label: '발목 부상' },
        { value: 'back', label: '허리 부상 (점수에는 더하지 않고 안내만 표시)' },
        { value: 'none', label: '부상 이력 없음' }
      ]
    },
    {
      id: 'warmupRoutine',
      question: '워밍업 루틴은?',
      type: 'radio',
      options: [
        { value: 'none', label: '하지 않음' },
        { value: 'basic', label: '기본적인 스트레칭' },
        { value: 'comprehensive', label: '체계적인 워밍업' }
      ]
    },
    {
      id: 'coolDownRoutine',
      question: '쿨다운 루틴은?',
      type: 'radio',
      options: [
        { value: 'none', label: '하지 않음' },
        { value: 'basic', label: '기본적인 스트레칭' },
        { value: 'comprehensive', label: '체계적인 쿨다운' }
      ]
    },
    {
      id: 'equipmentAge',
      question: '현재 사용 중인 라켓의 나이는?',
      type: 'radio',
      options: [
        { value: 'new', label: '1년 미만' },
        { value: '1year', label: '1-2년' },
        { value: '2years', label: '2-3년' },
        { value: 'over3years', label: '3년 이상' }
      ]
    },
    {
      id: 'courtType',
      question: '주로 플레이하는 코트 타입은?',
      type: 'radio',
      options: [
        { value: 'hard', label: '하드코트' },
        { value: 'clay', label: '클레이코트' },
        { value: 'grass', label: '그래스코트' },
        { value: 'mixed', label: '혼합' }
      ]
    },
    {
      id: 'weatherCondition',
      question: '주로 플레이하는 환경은?',
      type: 'radio',
      options: [
        { value: 'indoor', label: '실내' },
        { value: 'outdoor', label: '야외' }
      ]
    }
  ];

  // 질문(10개)을 화면 상단의 단계 묶음(steps)에 연결합니다.
  const stepIndexByQuestion = [0, 1, 1, 2, 2, 3, 3, 4, 4, 4];
  const progress = Math.round(((currentStep + 1) / questions.length) * 100);
  const currentQuestion = questions[currentStep];
  const currentStepInfo = steps[stepIndexByQuestion[currentStep] ?? steps.length - 1];

  const clearAdvanceTimer = () => {
    if (advanceTimer.current !== null) {
      window.clearTimeout(advanceTimer.current);
      advanceTimer.current = null;
    }
  };

  // 모든 답을 결과 주소로 넘깁니다. 결과 페이지가 같은 규칙으로 다시 계산합니다.
  const goToResult = (answers: Partial<InjuryRiskInput>) => {
    const injury = answers.previousInjuries as unknown;
    const raw = new URLSearchParams();
    Object.entries(answers).forEach(([key, value]) => {
      if (key !== 'previousInjuries' && value !== undefined && value !== null) raw.set(key, String(value));
    });
    raw.set('previousInjury', Array.isArray(injury) ? String(injury[0] ?? 'none') : String(injury ?? ''));
    const parsed = parseInjuryRiskParams(raw);
    if (!parsed) {
      // 빠진 답이 있으면 결과로 가지 않고 처음 빠진 질문으로 돌아갑니다.
      const missing = questions.findIndex((question) => answers[question.id as keyof InjuryRiskInput] === undefined);
      setCurrentStep(missing >= 0 ? missing : 0);
      return;
    }
    router.push(`/utility/injury-risk/result?${injuryRiskInputToParams(parsed).toString()}`);
  };

  const handleAnswer = (value: string) => {
    const answeredStep = currentStep;
    const nextFormData = {
      ...formData,
      [currentQuestion.id]: value
    };

    setFormData(nextFormData);
    clearAdvanceTimer();
    advanceTimer.current = window.setTimeout(() => {
      advanceTimer.current = null;
      if (answeredStep < questions.length - 1) {
        // 답한 질문에 아직 머물러 있을 때만 한 칸 넘깁니다(다음 버튼과 겹쳐 질문을 건너뛰지 않도록).
        setCurrentStep((step) => (step === answeredStep ? step + 1 : step));
      } else {
        goToResult(nextFormData);
      }
    }, AUTO_ADVANCE_DELAY_MS);
  };

  const handleNext = () => {
    clearAdvanceTimer();
    if (currentStep < questions.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      goToResult(formData);
    }
  };

  const handlePrevious = () => {
    clearAdvanceTimer();
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const isAnswerSelected = () => {
    const currentValue = formData[currentQuestion.id as keyof InjuryRiskInput];
    return currentValue !== undefined && currentValue !== null;
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header - 컴팩트하게 */}
      <section className="py-4 md:py-6 bg-gray-50">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="text-center mb-4">
            <Badge className="bg-red-100 text-red-800 px-3 py-1 mb-2 text-xs font-semibold">
              부상 예방 참고 점검
            </Badge>
            <h1 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
              부상 예방 참고 점검 (10개 질문)
            </h1>
            <p className="text-gray-600 text-sm">
              {currentStepInfo.title}: {currentStepInfo.description}
            </p>
          </div>

          {/* Progress Bar - 컴팩트하게 */}
          <div className="mb-4">
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs font-medium text-gray-700">
                질문 {currentStep + 1} / {questions.length}
              </span>
              <span className="text-xs font-medium text-gray-700">
                {Math.round(progress)}% 완료
              </span>
            </div>
            <Progress value={progress} className="h-1.5" />
          </div>
        </div>
      </section>

      {/* Question Section - 컴팩트하게 */}
      <section className="py-4 md:py-6 bg-white">
        <div className="container mx-auto max-w-4xl px-4">
          <FadeIn>
            <Card className="bg-white border-gray-200 shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg md:text-xl font-bold text-gray-900 leading-relaxed">
                  {currentQuestion.question}
                </CardTitle>
              </CardHeader>
              
              <CardContent className="pt-0">
                <RadioGroup
                  value={formData[currentQuestion.id as keyof InjuryRiskInput] as string}
                  onValueChange={handleAnswer}
                  className="space-y-2"
                >
                  {currentQuestion.options.map((option) => (
                    <div key={String(option.value)} className="flex items-center space-x-2 p-2 border border-gray-200 rounded-lg hover:border-red-300 hover:bg-red-50 transition-all duration-200">
                      <RadioGroupItem value={String(option.value)} id={String(option.value)} />
                      <Label 
                        htmlFor={String(option.value)} 
                        className="text-gray-700 cursor-pointer flex-1 text-sm hover:text-red-600 transition-colors"
                      >
                        {option.label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>

                {/* Navigation - 컴팩트하게 */}
                <div className="flex justify-between items-center mt-4">
                  <Button
                    variant="outline"
                    onClick={handlePrevious}
                    disabled={currentStep === 0}
                    className="text-gray-900 bg-white border-gray-300 hover:border-red-500 px-4 py-2 text-sm"
                  >
                    <ArrowLeft className="h-3 w-3 mr-1" />
                    이전
                  </Button>

                  <div className="flex items-center gap-1">
                    {questions.map((_, index) => (
                      <div
                        key={index}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${
                          index <= currentStep ? 'bg-red-500' : 'bg-gray-300'
                        }`}
                      />
                    ))}
                  </div>

                  <Button
                    onClick={() => handleNext()}
                    disabled={!isAnswerSelected()}
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 text-sm"
                  >
                    {currentStep === questions.length - 1 ? '결과 확인' : '다음'}
                    <ArrowRight className="h-3 w-3 ml-1" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </FadeIn>
        </div>
      </section>

      {/* Help Section */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto max-w-4xl container-padding">
          <div className="text-center">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              이 점검이 하는 일과 하지 않는 일
            </h2>
            <p className="text-gray-600 mb-6">
              고른 답마다 TennisFriends 편집 기준 가산점을 더하고(합계 10~215점), 최고 합계 215점을 100으로 놓고 0~100점으로 환산해 참고 점수와 일반 안내를 보여줍니다. 가산점은 연구로 검증된 가중치가 아니며, 결과는 의학적 진단이나 개인별 부상 확률 예측이 아닙니다. 허리 부상 이력은 점수에 더하지 않습니다. 답은 결과 페이지 주소에만 담기고 따로 저장하지 않습니다.
            </p>
            <div className="bg-red-50 border border-red-200 rounded-xl p-6">
              <h3 className="font-semibold text-red-900 mb-2">중요 안내</h3>
              <p className="text-red-800 text-sm leading-relaxed">
                지금 아픈 곳이 있다면 점검보다 몸 상태가 먼저입니다. 경기 중 통증이 생기면 그날은 플레이를 멈추고,
                통증이 계속되거나 부상이 의심되면 점수와 상관없이 의사나 물리치료사와 상담하세요.
                진료가 필요한 신호(NHS 안내)는 결과 화면과 <Link href="/utility/injury-risk" className="underline">점검 안내 페이지</Link>에 정리해 두었습니다.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
