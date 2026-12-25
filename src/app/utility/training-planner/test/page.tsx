'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import { TrainingPlanInput, generateTrainingPlan, trainingInputToParams } from '@/lib/trainingPlanner';

export default function TrainingPlannerTest() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<Partial<TrainingPlanInput>>({
    currentLevel: 'beginner',
    playStyle: 'all-round',
    goals: [],
    availableTime: { weekly: 0, sessionLength: 0 },
    focusAreas: [],
    physicalCondition: 'average',
    experience: 0
  });
  
  const steps = [
    { title: '기본 정보', description: '현재 실력과 체력 상태를 알려 주세요. 테니스 경험(년)은 계획 내용을 바꾸지 않습니다.' },
    { title: '플레이 스타일', description: '가장 가까운 플레이 스타일을 골라 주세요' },
    { title: '목표 설정', description: '목표는 확인 화면에 기록으로만 보여 주며, 계획 내용은 바뀌지 않습니다.' },
    { title: '가용 시간', description: '훈련에 투자할 수 있는 시간을 알려주세요' },
    { title: '집중 영역', description: '중점적으로 연습하고 싶은 영역을 선택해주세요' },
    { title: '확인', description: '입력값을 확인하고 계획을 만드세요' }
  ];

  const progress = Math.round(((currentStep + 1) / steps.length) * 100);

  const handleInputChange = (field: string, value: unknown) => {
    setFormData(prev => {
      const newData = { ...prev };
      const keys = field.split('.');
      let current = newData as Record<string, unknown>;
      
      for (let i = 0; i < keys.length - 1; i++) {
        if (!current[keys[i]]) current[keys[i]] = {};
        current = current[keys[i]] as Record<string, unknown>;
      }
      
      current[keys[keys.length - 1]] = value;
      return newData;
    });
  };

  const handleArrayChange = (field: string, value: string, checked: boolean) => {
    setFormData(prev => {
      const newData = { ...prev };
      const currentArray = newData[field as keyof TrainingPlanInput] as string[] || [];
      
      if (checked) {
        (newData as Record<string, unknown>)[field] = [...currentArray, value];
      } else {
        (newData as Record<string, unknown>)[field] = currentArray.filter(item => item !== value);
      }
      
      return newData;
    });
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      // 모든 데이터 입력 완료 - 규칙을 먼저 적용해 입력값을 검사하고, 결과 페이지에는 입력값만 넘깁니다.
      const input = formData as TrainingPlanInput;
      try {
        generateTrainingPlan(input);
      } catch {
        toast.error('주당 시간, 세션 시간(주당 시간 이하)과 경력 값을 다시 확인해 주세요.');
        return;
      }
      router.push(`/utility/training-planner/result?${trainingInputToParams(input).toString()}`);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-3">
            <div>
              <Label className="text-xs font-medium text-gray-700 mb-2 block">
                현재 테니스 실력
              </Label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { value: 'beginner', label: '초보자', desc: '테니스를 처음 시작하는 단계' },
                  { value: 'intermediate', label: '중급자', desc: '기본기를 익힌 단계' },
                  { value: 'advanced', label: '고급자', desc: '고급 기술을 익히는 단계' },
                  { value: 'expert', label: '상급(경기 경험 많음)', desc: '경기를 많이 해 본 단계' }
                ].map((level) => (
                  <label key={level.value} className="cursor-pointer">
                    <input
                      type="radio"
                      name="currentLevel"
                      value={level.value}
                      checked={formData.currentLevel === level.value}
                      onChange={(e) => handleInputChange('currentLevel', e.target.value)}
                      className="sr-only"
                    />
                    <div className={`p-2 border-2 rounded-lg transition-all duration-200 ${
                      formData.currentLevel === level.value
                        ? 'border-indigo-500 bg-indigo-50'
                        : 'border-gray-200 hover:border-indigo-300'
                    }`}>
                      <div className="font-semibold text-gray-900 text-sm">{level.label}</div>
                      <div className="text-xs text-gray-600">{level.desc}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>
            
            <div>
              <Label htmlFor="experience" className="text-xs font-medium text-gray-700 mb-1 block">
                테니스 경험 (년)
              </Label>
              <p id="experience-note" className="mb-1 text-xs text-gray-600">
                범위(0~100년) 안인지만 확인하고 계획 내용에는 반영하지 않습니다. 계획 기간은 위의 현재 실력으로 정해집니다.
              </p>
              <Input
                id="experience"
                aria-describedby="experience-note"
                type="number"
                value={formData.experience || ''}
                onChange={(e) => handleInputChange('experience', parseInt(e.target.value) || 0)}
                placeholder="2"
                className="w-full text-sm"
              />
            </div>
            
            <div>
              <Label className="text-xs font-medium text-gray-700 mb-2 block">
                현재 체력 상태
              </Label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { value: 'excellent', label: '우수', desc: '매우 좋은 체력 상태' },
                  { value: 'good', label: '양호', desc: '좋은 체력 상태' },
                  { value: 'average', label: '보통', desc: '평균적인 체력 상태' },
                  { value: 'poor', label: '개선 필요', desc: '체력 향상이 필요한 상태' }
                ].map((condition) => (
                  <label key={condition.value} className="cursor-pointer">
                    <input
                      type="radio"
                      name="physicalCondition"
                      value={condition.value}
                      checked={formData.physicalCondition === condition.value}
                      onChange={(e) => handleInputChange('physicalCondition', e.target.value)}
                      className="sr-only"
                    />
                    <div className={`p-2 border-2 rounded-lg transition-all duration-200 ${
                      formData.physicalCondition === condition.value
                        ? 'border-indigo-500 bg-indigo-50'
                        : 'border-gray-200 hover:border-indigo-300'
                    }`}>
                      <div className="font-semibold text-gray-900 text-sm">{condition.label}</div>
                      <div className="text-xs text-gray-600">{condition.desc}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>
        );
        
      case 1:
        return (
          <div className="space-y-3">
            <div>
              <Label className="text-xs font-medium text-gray-700 mb-2 block">
                플레이 스타일
              </Label>
              <div className="grid grid-cols-1 gap-2">
                {[
                  { value: 'aggressive', label: '공격형', desc: '강한 샷과 빠른 템포로 상대를 압박하는 스타일' },
                  { value: 'defensive', label: '수비형', desc: '안정적인 플레이로 상대의 실수를 유도하는 스타일' },
                  { value: 'all-round', label: '올라운드', desc: '상황에 맞게 공격과 수비를 조절하는 스타일' },
                  { value: 'serve-volley', label: '서브-발리', desc: '서브 후 네트로 전진하여 발리로 마무리하는 스타일' },
                  { value: 'baseline', label: '베이스라인', desc: '베이스라인에서 강력한 그라운드 스트로크를 구사하는 스타일' }
                ].map((style) => (
                  <label key={style.value} className="cursor-pointer">
                    <input
                      type="radio"
                      name="playStyle"
                      value={style.value}
                      checked={formData.playStyle === style.value}
                      onChange={(e) => handleInputChange('playStyle', e.target.value)}
                      className="sr-only"
                    />
                    <div className={`p-2 border-2 rounded-lg transition-all duration-200 ${
                      formData.playStyle === style.value
                        ? 'border-indigo-500 bg-indigo-50'
                        : 'border-gray-200 hover:border-indigo-300'
                    }`}>
                      <div className="font-semibold text-gray-900 text-sm">{style.label}</div>
                      <div className="text-xs text-gray-600">{style.desc}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>
        );
        
      case 2:
        return (
          <div className="space-y-3">
            <div>
              <Label className="text-xs font-medium text-gray-700 mb-2 block">
                달성하고 싶은 목표 (복수 선택 가능)
              </Label>
              <p className="mb-2 rounded-md bg-gray-50 p-2 text-xs leading-5 text-gray-700">
                고른 목표는 확인 화면에 보여 주기만 하고, 계획의 기간·세션 종류·연습 내용은 바뀌지 않습니다. 연습 내용을 바꾸려면 &lsquo;집중 영역&rsquo;과 &lsquo;가용 시간&rsquo;을 고르세요.
              </p>
              <div className="grid grid-cols-2 gap-2">
                {[
                  '기본기 향상',
                  '서브 정확도 개선',
                  '리턴 게임 강화',
                  '네트 플레이 향상',
                  '체력 향상',
                  '멘탈 강화',
                  '경기 승률 향상',
                  '전술 이해도 향상',
                  '일관성 있는 플레이'
                ].map((goal) => (
                  <label key={goal} className="cursor-pointer">
                    <input
                      type="checkbox"
                      checked={(formData.goals || []).includes(goal)}
                      onChange={(e) => handleArrayChange('goals', goal, e.target.checked)}
                      className="sr-only"
                    />
                    <div className={`p-2 border-2 rounded-lg transition-all duration-200 ${
                      (formData.goals || []).includes(goal)
                        ? 'border-indigo-500 bg-indigo-50'
                        : 'border-gray-200 hover:border-indigo-300'
                    }`}>
                      <div className="font-semibold text-gray-900 text-sm">{goal}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>
        );
        
      case 3:
        return (
          <div className="space-y-3">
            <div>
              <Label htmlFor="weekly" className="text-xs font-medium text-gray-700 mb-1 block">
                주당 훈련 시간 (시간)
              </Label>
              <Input
                id="weekly"
                type="number"
                value={formData.availableTime?.weekly || ''}
                min={0.5}
                max={40}
                step={0.5}
                onChange={(e) => handleInputChange('availableTime.weekly', parseFloat(e.target.value) || 0)}
                placeholder="6"
                className="w-full text-sm"
              />
            </div>
            
            <div>
              <Label htmlFor="sessionLength" className="text-xs font-medium text-gray-700 mb-1 block">
                세션당 훈련 시간 (시간)
              </Label>
              <Input
                id="sessionLength"
                type="number"
                value={formData.availableTime?.sessionLength || ''}
                min={0.5}
                max={4}
                step={0.5}
                onChange={(e) => handleInputChange('availableTime.sessionLength', parseFloat(e.target.value) || 0)}
                placeholder="1.5"
                className="w-full text-sm"
              />
            </div>
          </div>
        );
        
      case 4:
        return (
          <div className="space-y-3">
            <div>
              <Label className="text-xs font-medium text-gray-700 mb-2 block">
                중점적으로 연습하고 싶은 영역 (복수 선택 가능)
              </Label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  '기본 스트로크',
                  '서브',
                  '리턴',
                  '네트 플레이',
                  '체력',
                  '전술',
                  '멘탈 게임'
                ].map((area) => (
                  <label key={area} className="cursor-pointer">
                    <input
                      type="checkbox"
                      checked={(formData.focusAreas || []).includes(area)}
                      onChange={(e) => handleArrayChange('focusAreas', area, e.target.checked)}
                      className="sr-only"
                    />
                    <div className={`p-2 border-2 rounded-lg transition-all duration-200 ${
                      (formData.focusAreas || []).includes(area)
                        ? 'border-indigo-500 bg-indigo-50'
                        : 'border-gray-200 hover:border-indigo-300'
                    }`}>
                      <div className="font-semibold text-gray-900 text-sm">{area}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>
        );
        
      case 5:
        return (
          <div className="space-y-3 text-sm leading-6 text-gray-700">
            <ul className="space-y-1 rounded-lg border border-gray-200 p-3">
              <li>주당 훈련 시간: {formData.availableTime?.weekly || 0}시간</li>
              <li>세션당 훈련 시간: {formData.availableTime?.sessionLength || 0}시간</li>
              <li>고른 목표: {(formData.goals || []).join(', ') || '없음'} (계획 내용에는 반영하지 않음)</li>
              <li>테니스 경험: {formData.experience || 0}년 (계획 내용에는 반영하지 않음)</li>
              <li>고른 집중 영역: {(formData.focusAreas || []).join(', ') || '없음'}</li>
            </ul>
            <p>
              계획은 입력값에 정해진 규칙(기간, 세션 수, 세션 종류 순환, 체력 상태에 따른 강도 낮추기)을 적용해 만든 예시입니다.
              실력 향상이나 부상 예방을 보장하지 않습니다. 운동 중 아프면 그날은 멈추세요(이 사이트의 안내이며, NHS 달리기 부상 안내의 '아프면 뛰지 말라'는 원칙을 따랐습니다: {" "}
              <a href="https://www.nhs.uk/live-well/exercise/knee-pain-and-other-running-injuries/" target="_blank" rel="noopener noreferrer" className="underline">NHS 안내</a>). 입력값은 결과 페이지 주소에만 담기고 따로 저장하지 않습니다.
            </p>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Compact Header */}
      <section className="py-4 bg-gray-50">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="text-center mb-4">
            <Badge className="bg-indigo-100 text-indigo-800 px-3 py-1 mb-2 text-sm font-semibold">
              훈련 계획 예시
            </Badge>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              규칙 기반 훈련 계획 만들기
            </h1>
            <p className="text-gray-600 text-sm">
              {steps[currentStep].title}: {steps[currentStep].description}
            </p>
          </div>

          {/* Compact Progress Bar */}
          <div className="mb-4">
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs font-medium text-gray-700">
                단계 {currentStep + 1} / {steps.length}
              </span>
              <span className="text-xs font-medium text-gray-700">
                {Math.round(progress)}% 완료
              </span>
            </div>
            <Progress value={progress} className="h-1" />
          </div>
        </div>
      </section>

      {/* Compact Form Section */}
      <section className="py-2 bg-white">
        <div className="container mx-auto max-w-4xl px-4">
          <Card className="bg-white border-gray-200 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg md:text-xl font-bold text-gray-900 leading-tight">
                {steps[currentStep].title}
              </CardTitle>
            </CardHeader>
            
            <CardContent className="pt-0">
              {renderStepContent()}

              {/* Compact Navigation */}
              <div className="flex justify-between items-center mt-4">
                  <Button
                    variant="outline"
                    onClick={handlePrevious}
                    disabled={currentStep === 0}
                    className="text-gray-900 bg-white border-gray-300 hover:border-indigo-500 px-3 py-2 text-sm"
                  >
                    <ArrowLeft className="h-3 w-3 mr-1" />
                    이전
                  </Button>

                  <div className="flex items-center gap-1">
                    {steps.map((_, index) => (
                      <div
                        key={index}
                        className={`w-2 h-2 rounded-full transition-all duration-200 ${
                          index <= currentStep ? 'bg-indigo-500' : 'bg-gray-300'
                        }`}
                      />
                    ))}
                  </div>

                  <Button
                    onClick={handleNext}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-2 text-sm"
                  >
                    {currentStep === steps.length - 1 ? '계획 생성' : '다음'}
                    <ArrowRight className="h-3 w-3 ml-1" />
                  </Button>
                </div>
              </CardContent>
            </Card>
        </div>
      </section>
    </div>
  );
}
