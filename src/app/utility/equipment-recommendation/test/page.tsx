'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import { safeStorageSet } from '@/lib/safe-storage';
import { EquipmentInput, calculateEquipmentRecommendations, EQUIPMENT_REASONS_STORAGE_KEY } from '@/lib/equipmentRecommendation';

export default function EquipmentRecommendationTest() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<Partial<EquipmentInput>>({});
  
  const questions = [
    {
      id: 'age',
      question: '나이를 선택해주세요',
      hint: '40세 이상(40-49세·50-59세·60세 이상)을 고르면 편안함 점수 7 이상인 후보에 +15점을 줍니다. 그 밖의 나이는 점수에 쓰이지 않습니다. 16세 미만 주니어용 라켓은 이 도구의 목록에 없습니다.',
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
      id: 'skillLevel',
      question: '테니스를 친 기간은 어느 정도인가요?',
      hint: '편집팀이 그 기간에 맞게 분류한 후보에 +15점을 줍니다(1년 미만은 초급자, 1~3년은 중급자, 3~5년은 중급자·고급자, 5년 이상은 고급자 분류). 1년 미만이면 고급자로만 분류된 후보는 -15점입니다.',
      type: 'radio',
      options: [
        { value: 'beginner', label: '초보자 (1년 미만)' },
        { value: 'intermediate', label: '중급자 (1-3년)' },
        { value: 'advanced', label: '중·고급자 (3-5년)' },
        { value: 'expert', label: '5년 이상' }
      ]
    },
    {
      id: 'playStyle',
      question: '주로 어떤 스타일로 플레이하시나요?',
      hint: '고른 성향의 편집 점수(10점 만점)에 6을 곱해 더합니다. 올라운더는 파워·컨트롤·스핀 점수의 합에 2를 곱합니다(세 점수 평균 × 6과 같음).',
      type: 'radio',
      options: [
        { value: 'control', label: '컨트롤 (정확한 샷)' },
        { value: 'power', label: '파워 (강력한 샷)' },
        { value: 'spin', label: '스핀 (회전을 이용한 샷)' },
        { value: 'all-round', label: '올라운더 (균형잡힌 플레이)' }
      ]
    },
    {
      id: 'previousInjuries',
      question: '가장 신경 쓰이는 부위 하나를 고르세요',
      hint: '테니스 엘보나 어깨를 고르면 편안함 점수 7 이상인 후보에 +25점을 줍니다. 다른 선택은 점수에 쓰이지 않습니다.',
      type: 'checkbox',
      options: [
        { value: 'tennis-elbow', label: '테니스 엘보' },
        { value: 'shoulder', label: '어깨 부상' },
        { value: 'knee', label: '무릎 부상' },
        { value: 'ankle', label: '발목 부상' },
        { value: 'back', label: '허리 부상' },
        { value: 'none', label: '해당 없음' }
      ]
    }
  ];

  const progress = Math.round(((currentStep + 1) / questions.length) * 100);
  const currentQuestion = questions[currentStep];

  // 선택만 저장하고 다음 질문으로는 '다음' 버튼으로만 넘어갑니다(2026-12-25).
  // 예전에는 선택 300ms 뒤 자동으로 넘어갔는데, 그 사이 '다음'을 누르면 질문 하나를 건너뛰는 문제가 있었습니다.
  const handleAnswer = (value: string) => {
    setFormData(prev => ({
      ...prev,
      [currentQuestion.id]: value
    }));
  };

  const handleNext = () => {
    const nextFormData = formData;
    if (currentStep < questions.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      // 모든 질문 완료 - 결과 계산
      // RadioGroup은 문자열을 돌려주므로 나이는 숫자로, 부상 선택은 배열로 바꿔서 계산합니다.
      const injuryValue = nextFormData.previousInjuries as unknown;
      const input = {
        ...nextFormData,
        age: Number(nextFormData.age),
        previousInjuries: Array.isArray(injuryValue) ? injuryValue : injuryValue ? [String(injuryValue)] : [],
      } as EquipmentInput;
      let result;
      try {
        result = calculateEquipmentRecommendations(input);
      } catch {
        toast.error('입력값을 다시 확인해 주세요.');
        return;
      }
      
      // 결과 주소에는 후보 id만 담습니다. 점수와 적용된 규칙(답변 내용이 드러남)은 이 탭의 sessionStorage에만 둡니다.
      const racketIds = result.rackets.map(racket => racket.id);
      const stringIds = result.strings.map(string => string.id);
      // sessionStorage를 쓸 수 없으면(safeStorageSet이 false) 결과 화면에서 규칙 설명 없이 후보만 보여 줍니다.
      safeStorageSet(
        EQUIPMENT_REASONS_STORAGE_KEY,
        JSON.stringify({
          key: `${racketIds.join(',')}|${stringIds.join(',')}`,
          items: Object.fromEntries(
            [...result.rackets, ...result.strings].map(item => [item.id, { matchScore: item.matchScore, reasons: item.reasons }])
          ),
        }),
        'session'
      );
      const params = new URLSearchParams();
      params.append('rackets', racketIds.join(','));
      params.append('strings', stringIds.join(','));
      
      router.push(`/utility/equipment-recommendation/result?${params.toString()}`);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const isAnswerSelected = () => {
    const currentValue = formData[currentQuestion.id as keyof EquipmentInput];
    return currentValue !== undefined && currentValue !== null;
  };

  if (currentStep >= questions.length) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">결과 페이지로 이동하고 있습니다...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Compact Header */}
      <section className="py-4 bg-gray-50">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="text-center mb-4">
            <Badge className="bg-blue-100 text-blue-800 px-3 py-1 mb-2 text-sm font-semibold">
              규칙 기반 장비 후보 찾기
            </Badge>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              장비 후보를 고르기 위한 질문
            </h1>
            <p className="text-gray-600 text-sm">
              질문 4개(16세 이상 기준)에 답하면 점수 규칙으로 후보를 계산해 결과 화면으로 넘어갑니다. 결과 주소(URL)에는 후보 제품 id만 담기고 나이대·친 기간·성향·부위 선택은 담기지 않습니다. 각 후보의 점수와 적용된 규칙은 이 브라우저 탭에만 잠시 보관되며 탭을 닫으면 사라집니다. 답변을 서버로 보내지 않습니다.
            </p>
          </div>

          {/* Compact Progress Bar */}
          <div className="mb-4">
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs font-medium text-gray-700">
                질문 {currentStep + 1} / {questions.length}
              </span>
              <span className="text-xs font-medium text-gray-700">
                {Math.round(progress)}% 완료
              </span>
            </div>
            <Progress value={progress} className="h-1" />
          </div>
        </div>
      </section>

      {/* Compact Question Section */}
      <section className="py-2 bg-white">
        <div className="container mx-auto max-w-4xl px-4">
          <Card className="bg-white border-gray-200 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle id="equipment-question-title" className="text-lg md:text-xl font-bold text-gray-900 leading-tight">
                {currentQuestion.question}
              </CardTitle>
            </CardHeader>
            
            <CardContent className="pt-0">
              <RadioGroup
                value={formData[currentQuestion.id as keyof EquipmentInput] as string}
                onValueChange={handleAnswer}
                aria-labelledby="equipment-question-title"
                className="space-y-2"
              >
                {currentQuestion.options.map((option) => (
                  <div key={String(option.value)} className="flex items-center space-x-2">
                    <RadioGroupItem value={String(option.value)} id={String(option.value)} />
                    <Label 
                      htmlFor={String(option.value)} 
                      className="text-gray-700 cursor-pointer flex-1 py-1 text-sm hover:text-blue-600 transition-colors"
                    >
                      {option.label}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
              <p className="mt-3 text-xs leading-5 text-gray-600">{currentQuestion.hint}</p>
              {currentQuestion.id === 'previousInjuries' && (
                <p className="mt-2 text-xs leading-5 text-gray-600">
                  어떤 장비도 부상을 예방하거나 치료한다고 보장하지 않습니다. 팔꿈치 통증이 쉬고 스스로 관리해도 2주 이상 이어지면 의사와 상의하라는 것이 영국 국민보건서비스(NHS)의 안내입니다(
                  <a href="https://www.nhs.uk/conditions/tennis-elbow/" target="_blank" rel="noopener noreferrer" className="underline">NHS: Tennis elbow</a>
                  ).
                </p>
              )}

              {/* Compact Navigation */}
              <div className="flex justify-between items-center mt-4">
                  <Button
                    variant="outline"
                    onClick={handlePrevious}
                    disabled={currentStep === 0}
                    className="text-gray-900 bg-white border-gray-300 hover:border-blue-500 px-3 py-2 text-sm"
                  >
                    <ArrowLeft className="h-3 w-3 mr-1" />
                    이전
                  </Button>

                  <div className="flex items-center gap-1">
                    {questions.map((_, index) => (
                      <div
                        key={index}
                        className={`w-2 h-2 rounded-full transition-all duration-200 ${
                          index <= currentStep ? 'bg-blue-500' : 'bg-gray-300'
                        }`}
                      />
                    ))}
                  </div>

                  <Button
                    onClick={handleNext}
                    disabled={!isAnswerSelected()}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 text-sm"
                  >
                    {currentStep === questions.length - 1 ? '후보 보기' : '다음'}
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
