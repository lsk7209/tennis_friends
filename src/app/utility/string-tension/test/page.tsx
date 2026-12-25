'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, ArrowRight, Check, Calculator, Sparkles, Settings, Target } from 'lucide-react';
import { TensionInput } from '@/lib/tensionCalc';

export default function StringTensionTest() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<Partial<TensionInput>>({});
  const advanceTimer = useRef<number | null>(null);

  useEffect(() => () => {
    if (advanceTimer.current !== null) window.clearTimeout(advanceTimer.current);
  }, []);

  const steps = [
    {
      id: 'headSize',
      title: '라켓 헤드 크기',
      description: '라켓에 적힌 헤드 크기(sq in)를 고르세요. 세 구간은 TennisFriends 편집 구분입니다.',
      icon: Target,
      gradient: 'from-blue-500 to-cyan-500',
      options: [
        { value: 'Small', label: 'Small (95 sq in 이하)', description: '시작점 +2lb (편집 규칙)' },
        { value: 'Mid', label: 'Mid (96-100 sq in)', description: '조정 없음' },
        { value: 'Oversize', label: 'Oversize (101 sq in 이상)', description: '시작점 −2lb (편집 규칙)' }
      ]
    },
    {
      id: 'stringType',
      title: '스트링 종류',
      description: '맬 스트링(하이브리드면 메인 기준)을 고르세요',
      icon: Settings,
      gradient: 'from-green-500 to-emerald-500',
      options: [
        { value: 'Polyester', label: 'Polyester (폴리)', description: 'Wilson 범위 44~54lb' },
        { value: 'Multifilament', label: 'Multifilament (멀티)', description: '나일론 계열로 보고 Wilson 나일론 범위 50~60lb' },
        { value: 'Natural Gut', label: 'Natural Gut (천연 거트)', description: 'Wilson이 나일론과 같은 범위 50~60lb로 묶음' },
        { value: 'Hybrid', label: 'Hybrid (하이브리드)', description: '메인과 크로스에 다른 스트링. Wilson 범위 46~56lb' }
      ]
    },
    {
      id: 'playStyle',
      title: '플레이 스타일',
      description: '가장 가까운 성향을 고르세요. 파워형·컨트롤형은 Wilson의 재질별 파워·컨트롤 구간 안에서 계산합니다.',
      icon: Target,
      gradient: 'from-purple-500 to-pink-500',
      options: [
        { value: '컨트롤형', label: '컨트롤형', description: '방향과 길이를 먼저 맞추고 싶다 (Wilson 컨트롤 구간)' },
        { value: '파워형', label: '파워형', description: '공이 더 멀리, 덜 힘들게 나갔으면 한다 (Wilson 파워 구간)' },
        { value: '스핀형', label: '스핀형', description: '회전을 많이 거는 편이다 (재질 범위 가운데 +1lb, 편집 규칙)' },
        { value: '올라운더', label: '올라운더', description: '특별히 한쪽으로 치우치지 않는다 (재질 범위 가운데)' }
      ]
    },
    {
      id: 'feelPreference',
      title: '선호하는 타구감',
      description: '어떤 타구감을 선호하시나요?',
      icon: Sparkles,
      gradient: 'from-pink-500 to-rose-500',
      options: [
        { value: '부드럽게', label: '부드럽게', description: '편안하고 부드러운 타구감 · 시작점 −2lb (편집 규칙)' },
        { value: '적당히', label: '적당히', description: '균형 잡힌 타구감 · 조정 없음' },
        { value: '단단하게', label: '단단하게', description: '뚜렷하고 단단한 타구감 · 시작점 +2lb (편집 규칙)' }
      ]
    },
    {
      id: 'ntrpLevel',
      title: '참고 NTRP (선택사항)',
      description: '스스로 생각하는 수준을 고르거나, 모르면 건너뛰세요. 공식 NTRP 등급이 아닙니다.',
      icon: Target,
      gradient: 'from-indigo-500 to-purple-500',
      options: [
        { value: '2.5', label: '2.5 전후', description: '시작점 −1lb (편집 규칙)' },
        { value: '3.0', label: '3.0 전후', description: '조정 없음' },
        { value: '3.5', label: '3.5 전후', description: '조정 없음' },
        { value: '4.0', label: '4.0 전후', description: '시작점 +1lb (편집 규칙)' },
        { value: '4.5+', label: '4.5 이상', description: '시작점 +1lb (편집 규칙)' },
        { value: 'skip', label: '모르겠음 / 건너뛰기', description: 'NTRP 조정 없이 계산' }
      ]
    }
  ];

  const answeredCount = steps.filter((step) => formData[step.id as keyof TensionInput] !== undefined).length;
  const progress = (answeredCount / steps.length) * 100;

  const goToResult = (data: Record<string, string | undefined>) => {
    const params = new URLSearchParams();
    Object.entries(data).forEach(([key, entry]) => {
      // 'skip'은 참고 NTRP를 비워 두는 선택입니다.
      if (entry && entry !== 'skip') params.append(key, String(entry));
    });
    router.push(`/utility/string-tension/result?${params.toString()}`);
  };

  // 자동 스크롤 제거: 단계 변경 시 화면 위치를 유지하여 질문과 답변이 함께 보이도록 함

  const handleOptionSelect = (value: string) => {
    const answeredStep = currentStep;
    const stepId = steps[answeredStep].id as keyof TensionInput;
    const nextFormData: Record<string, string | undefined> = { ...formData, [stepId]: value };
    setFormData(nextFormData as Partial<TensionInput>);

    if (advanceTimer.current !== null) window.clearTimeout(advanceTimer.current);
    advanceTimer.current = window.setTimeout(() => {
      advanceTimer.current = null;
      if (answeredStep < steps.length - 1) {
        setCurrentStep((step) => (step === answeredStep ? step + 1 : step));
        return;
      }
      goToResult(nextFormData);
    }, 400);
  };

  const handlePrevious = () => {
    if (advanceTimer.current !== null) {
      window.clearTimeout(advanceTimer.current);
      advanceTimer.current = null;
    }
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleNext = () => {
    if (advanceTimer.current !== null) {
      window.clearTimeout(advanceTimer.current);
      advanceTimer.current = null;
    }
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      goToResult(formData as Record<string, string | undefined>);
    }
  };

  const currentStepData = steps[currentStep];
  const currentAnswered = formData[currentStepData.id as keyof TensionInput] !== undefined;
  const IconComponent = currentStepData.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-emerald-50 to-teal-50">
      {/* Header Section */}
      <section className="relative overflow-hidden py-8 md:py-12 bg-gradient-to-br from-blue-600 via-emerald-600 to-teal-600">
        {/* Background Decoration */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto max-w-4xl px-4 relative z-10">
          <div className="text-center mb-8">
            <Badge className="bg-white/20 backdrop-blur-sm border border-white/30 text-white px-4 py-1.5 mb-4 text-sm font-semibold shadow-lg">
              <Calculator aria-hidden="true" className="h-4 w-4 mr-2 inline" />
              스트링 텐션 계산기
            </Badge>
            <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-3">
              스트링 텐션 시작점 계산
            </h1>
            <p className="text-blue-50 text-base md:text-lg font-medium">
              5개 질문에 답하면 Wilson 구간에서 출발해 편집 규칙으로 조정한 시작 텐션과 ±1lb 범위(구간 끝에서는 한쪽만)를 보여줍니다
            </p>
          </div>

          {/* Progress Bar */}
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/30">
            <div className="flex justify-between items-center mb-4">
              <span className="text-white font-bold text-sm md:text-base">
                단계 {currentStep + 1} / {steps.length}
              </span>
              <span className="text-white font-bold text-sm md:text-base">
                {answeredCount}개 답함 · {Math.round(progress)}%
              </span>
            </div>
            <div className="relative h-3 bg-white/20 rounded-full overflow-hidden">
              <div 
                className={`absolute top-0 left-0 h-full bg-gradient-to-r ${currentStepData.gradient} rounded-full transition-all duration-500 shadow-lg`}
                style={{ width: `${progress}%` }}
              >
                <div className="absolute inset-0 bg-white/30 animate-pulse"></div>
              </div>
            </div>
            
            {/* Progress Dots */}
            <div className="flex items-center justify-center gap-1.5 mt-4">
              {steps.map((_, index) => (
                <div
                  key={index}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index < currentStep 
                      ? 'bg-white w-8' 
                      : index === currentStep
                      ? 'bg-white w-6 animate-pulse'
                      : 'bg-white/30 w-2'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Question Section */}
      <section className="py-8 md:py-12">
        <div className="container mx-auto max-w-4xl px-4">
          <Card className="bg-white/95 backdrop-blur-md border-0 shadow-2xl overflow-hidden">
            <CardContent className="p-6 md:p-10">
              {/* Step Number Badge */}
              <div className="flex items-center justify-center mb-6">
                <Badge className={`bg-gradient-to-r ${currentStepData.gradient} text-white px-6 py-2 text-sm font-bold shadow-lg`}>
                  <IconComponent aria-hidden="true" className="h-4 w-4 mr-2" />
                  단계 {currentStep + 1}
                </Badge>
              </div>

              {/* Question */}
              <div className="text-center mb-8">
                <div className={`w-20 h-20 bg-gradient-to-br ${currentStepData.gradient} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg`}>
                  <IconComponent aria-hidden="true" className="h-10 w-10 text-white" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
                  {currentStepData.title}
                </h2>
                <p className="text-gray-600 text-base md:text-lg">
                  {currentStepData.description}
                </p>
              </div>

              {/* Options */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
                {currentStepData.options.map((option, index) => {
                  const isSelected = formData[currentStepData.id as keyof TensionInput] === option.value;
                  return (
                    <button
                      key={index}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleOptionSelect(option.value)}
                      className={`p-5 text-left border-2 rounded-2xl transition-all duration-300 transform group ${
                        isSelected
                          ? `bg-gradient-to-r ${currentStepData.gradient} border-transparent text-white shadow-xl scale-[1.02]`
                          : 'bg-white border-gray-200 hover:border-blue-400 hover:bg-blue-50 hover:scale-[1.01] hover:shadow-lg text-gray-900'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-grow">
                          <h3 className={`font-bold text-base md:text-lg mb-2 ${
                            isSelected ? 'text-white' : 'text-gray-900'
                          }`}>
                            {option.label}
                          </h3>
                          <p className={`text-sm ${
                            isSelected ? 'text-white/90' : 'text-gray-600'
                          }`}>
                            {option.description}
                          </p>
                        </div>
                        {isSelected && (
                          <div aria-hidden="true" className="flex-shrink-0 ml-3">
                            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center border-2 border-white/30">
                              <Check className="h-5 w-5 text-white" />
                            </div>
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Navigation */}
              <div className="flex justify-between items-center pt-6 border-t border-gray-200">
                <Button
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={currentStep === 0}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                    currentStep === 0
                      ? 'opacity-50 cursor-not-allowed'
                      : 'hover:bg-gray-100 hover:scale-105 border-2'
                  }`}
                >
                  <ArrowLeft aria-hidden="true" className="h-4 w-4 mr-2" />
                  이전
                </Button>

                <div className="text-center">
                  <div className="text-sm text-gray-500 font-medium mb-1">
                    진행 상황
                  </div>
                  <div className="text-xl font-bold text-gray-900">
                    {currentStep + 1} / {steps.length}
                  </div>
                </div>

                {currentAnswered ? (
                  <Button type="button" onClick={handleNext} className="px-6 py-3 rounded-xl font-semibold">
                    {currentStep < steps.length - 1 ? '다음' : '결과 보기'}
                    <ArrowRight aria-hidden="true" className="h-4 w-4 ml-2" />
                  </Button>
                ) : (
                  <div className="w-24" aria-hidden="true"></div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Help Section */}
      <section className="pb-12">
        <div className="container mx-auto max-w-4xl px-4">
          <Card className="bg-gradient-to-br from-blue-50 to-emerald-50 border-2 border-blue-200 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                  <Sparkles aria-hidden="true" className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h2 className="font-bold text-blue-900 mb-2 text-base">계산 방식 안내</h2>
                  <p className="text-blue-800 text-sm leading-relaxed">
                    출발값은 Wilson 텐션 안내의 구간에서 정합니다. 파워형·컨트롤형은 고른 재질의 Wilson 파워·컨트롤 구간 가운데, 스핀형·올라운더는 재질 일반 범위(폴리 44~54lb, 하이브리드 46~56lb, 나일론·거트 50~60lb) 가운데에서 출발합니다.
                    그 뒤 헤드 크기·타구감·참고 NTRP에 따라 ±1~2lb를 더하거나 빼는데, 이 조정 폭은 근거 자료로 정한 값이 아닌 TennisFriends 편집 규칙입니다. 결과는 출발한 구간 안으로 맞추고, 끝에 걸리면 결과 화면에 표시합니다. 계절·기온 보정은 하지 않습니다.
                    라켓이나 스트링에 적힌 권장 범위가 있다면 그 범위를 먼저 따르고, 이 값은 처음 맬 때 고를 시작점으로만 쓰세요.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
