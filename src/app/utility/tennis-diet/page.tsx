"use client";

import { useMemo, useState } from 'react';
import { Calculator, Clock3, Target } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

type ActivityLevel = 'light' | 'moderate' | 'active';
type TennisDays = '1-2' | '3-4' | '5+';


export default function TennisDietPage() {
  const [height, setHeight] = useState(170);
  const [weight, setWeight] = useState(65);
  const [age, setAge] = useState(30);
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [activity, setActivity] = useState<ActivityLevel>('moderate');
  const [tennisDays, setTennisDays] = useState<TennisDays>('3-4');
  const inputsValid = Number.isFinite(height) && height >= 100 && height <= 250 && Number.isFinite(weight) && weight >= 20 && weight <= 300 && Number.isInteger(age) && age >= 18 && age <= 100;

  const result = useMemo(() => {
    if (!inputsValid) return { calories: 0, carbs: 0, protein: 0, fat: 0 };
    const bmr =
      gender === 'male'
        ? 88.362 + 13.397 * weight + 4.799 * height - 5.677 * age
        : 447.593 + 9.247 * weight + 3.098 * height - 4.33 * age;

    const activityMap: Record<ActivityLevel, number> = {
      light: 1.35,
      moderate: 1.55,
      active: 1.75,
    };

    const tennisMap: Record<TennisDays, number> = {
      '1-2': 180,
      '3-4': 320,
      '5+': 480,
    };

    const calories = Math.round(bmr * activityMap[activity] + tennisMap[tennisDays]);

    const carbs = Math.round((calories * 0.5) / 4);
    const protein = Math.round((calories * 0.25) / 4);
    const fat = Math.round((calories * 0.25) / 9);

    return { calories, carbs, protein, fat };
  }, [activity, age, gender, height, inputsValid, tennisDays, weight]);

  const mealGuide = [
    '아침: 오트밀이나 빵 같은 전분 식품, 과일, 요거트 또는 우유',
    '점심: 밥이나 면, 생선·달걀·두부·고기 중 하나, 채소 반찬',
    '간식: 과일, 견과류, 유제품 중 먹기 편한 것',
    '저녁: 감자·밥·파스타 같은 전분 식품, 단백질 식품, 채소',
  ];

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,_#ecfdf5_0%,_#ffffff_34%,_#f8fafc_100%)]">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <section className="rounded-[32px] bg-gradient-to-r from-green-600 to-emerald-500 px-8 py-10 text-white shadow-xl">
          <Badge className="bg-white/15 text-white hover:bg-white/15">에너지 소비 추정</Badge>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">테니스 활동량으로 보는 하루 에너지 소비 추정</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-emerald-50">
            키, 체중, 나이, 성별, 일상 활동량, 주간 테니스 빈도를 입력하면 하루 에너지 소비량의 대략적인 추정치를 보여 줍니다.
            참고용으로 그 열량을 탄수화물 50%, 단백질 25%, 지방 25%로 나눈 그램 수도 작게 함께 표시합니다. 결과는 공식과 편집상 보정값으로 만든 추정치이며,
            처방된 식단이나 먹어야 할 양, 줄여야 할 목표가 아닙니다. 18세 이상 성인만 계산합니다.
          </p>
        </section>

        <section className="mt-8 grid gap-8 lg:grid-cols-[360px_minmax(0,1fr)]">
          <Card className="border-slate-200 bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-green-600" />
                입력 정보
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div>
                <Label htmlFor="height">키 (cm)</Label>
                <Input id="height" type="number" min="100" max="250" value={height} onChange={(event) => setHeight(Number(event.target.value))} />
              </div>
              <div>
                <Label htmlFor="weight">체중 (kg)</Label>
                <Input id="weight" type="number" min="20" max="300" value={weight} onChange={(event) => setWeight(Number(event.target.value))} />
              </div>
              <div>
                <Label htmlFor="age">나이 (18세 이상)</Label>
                <Input id="age" type="number" min="18" max="100" step="1" value={age} onChange={(event) => setAge(Number(event.target.value))} />
              </div>
              {!inputsValid && <p role="alert" className="text-sm font-semibold text-red-700">키 100~250cm, 체중 20~300kg, 나이 18~100세(성인용 공식) 범위로 입력하세요.</p>}
              <div>
                <Label className="mb-2 block">성별</Label>
                <Select value={gender} onValueChange={(value: 'male' | 'female') => setGender(value)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">남성</SelectItem>
                    <SelectItem value="female">여성</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="mb-2 block">일상 활동량</Label>
                <Select value={activity} onValueChange={(value: ActivityLevel) => setActivity(value)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">낮음</SelectItem>
                    <SelectItem value="moderate">보통</SelectItem>
                    <SelectItem value="active">높음</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="mb-2 block">주간 테니스 빈도</Label>
                <Select value={tennisDays} onValueChange={(value: TennisDays) => setTennisDays(value)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1-2">주 1~2회</SelectItem>
                    <SelectItem value="3-4">주 3~4회</SelectItem>
                    <SelectItem value="5+">주 5회 이상</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="border-slate-200 bg-white shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-green-600" />
                  추정 결과
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-2xl bg-green-50 p-5">
                  <p className="text-sm text-green-700">하루 에너지 소비 추정 (목표 아님)</p>
                  <p className="mt-2 text-3xl font-bold text-green-800">{result.calories}kcal</p>
                </div>
                <div className="rounded-xl border border-slate-200 p-4">
                  <p className="text-xs font-medium text-slate-600">참고용 환산값 (목표 아님): 위 추정치를 고정 비율 50/25/25로 나눈 값</p>
                  <dl className="mt-2 grid grid-cols-3 gap-2 text-sm text-slate-600">
                    <div><dt className="text-xs">탄수화물 50%</dt><dd className="font-medium text-slate-700">{result.carbs}g</dd></div>
                    <div><dt className="text-xs">단백질 25%</dt><dd className="font-medium text-slate-700">{result.protein}g</dd></div>
                    <div><dt className="text-xs">지방 25%</dt><dd className="font-medium text-slate-700">{result.fat}g</dd></div>
                  </dl>
                  <p className="mt-3 text-xs leading-5 text-slate-500">
                    이 그램 수는 개인 권장량이 아니므로 맞춰 먹을 필요가 없습니다. 실제 식사에서는 아래 예시처럼 끼니마다 전분 식품, 단백질 식품, 채소나 과일이 함께 있는지 살펴보는 편이 쓰기 쉽습니다.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-slate-200 bg-white shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock3 className="h-5 w-5 text-green-600" />
                  균형 식사 예시 (양은 정하지 않음)
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {mealGuide.map((meal) => (
                  <div key={meal} className="rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-700">
                    {meal}
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-slate-200 bg-slate-50">
              <CardContent className="p-6">
                <h2 className="font-semibold text-slate-900">계산 방법과 한계</h2>
                <div className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
                  <p>
                    1단계: Harris-Benedict 계열 공식으로 기초대사량을 추정합니다. 계산기가 쓰는 계수는 남성 88.362 + 13.397×체중(kg) + 4.799×키(cm) − 5.677×나이,
                    여성 447.593 + 9.247×체중 + 3.098×키 − 4.33×나이입니다. TennisFriends는 이 계수가 실린 원문 논문을 직접 확인하지 못했고, 아래 링크한 초록에도 계수는 실려 있지 않습니다.{' '}
                    <a href="https://pubmed.ncbi.nlm.nih.gov/6741850/" target="_blank" rel="noopener noreferrer" className="font-medium text-green-700 underline">Harris-Benedict 식을 다시 검토한 논문의 초록(PubMed)</a>은
                    이 식이 정상 대상자 239명의 간접 열량 측정 자료에서 나왔고, 정상 영양 상태인 사람의 안정 시 에너지 소비는 정확하게 예측하지만 영양 결핍 환자에게는 믿기 어렵다고 설명합니다.
                  </p>
                  <p>
                    2단계: 일상 활동량 배수(낮음 1.35, 보통 1.55, 높음 1.75)를 곱하고 주간 테니스 빈도 보정값(주 1~2회 180, 3~4회 320, 5회 이상 480kcal)을 더합니다.
                    배수와 보정값은 TennisFriends가 정한 편집상 값이며 측정이나 공식 기준에서 나온 숫자가 아닙니다. 활동량 배수와 테니스 보정이 일부 겹칠 수도 있습니다.
                  </p>
                  <p>
                    3단계: 결과 열량을 탄수화물 50%, 단백질 25%, 지방 25%로 나누고 1g당 4·4·9kcal로 환산합니다. 이 비율도 TennisFriends가 정한 고정값이며 개인 권장량이 아니어서, 결과 화면에서 참고용 환산값으로만 작게 보여 줍니다.
                  </p>
                  <p>
                    식사 예시는{' '}
                    <a href="https://www.nhs.uk/live-well/eat-well/food-guidelines-and-food-labels/the-eatwell-guide/" target="_blank" rel="noopener noreferrer" className="font-medium text-green-700 underline">NHS Eatwell Guide</a>가
                    권하는 구성(전분 탄수화물을 식사의 바탕으로, 과일·채소, 단백질 식품, 유제품 또는 대체품)을 끼니별로 옮긴 것입니다.
                  </p>
                  <div className="rounded-xl border border-rose-200 bg-white p-4 text-slate-700">
                    <p className="font-medium text-slate-800">
                      이 계산기는 체중 감량 목표나 식사 제한 계획을 만들지 않습니다. 먹는 것이 걱정으로 바뀌었다면 숫자보다 상담이 먼저입니다.
                    </p>
                    <p className="mt-2">
                      <a href="https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/behaviours/eating-disorders/overview/" target="_blank" rel="noopener noreferrer" className="font-medium text-green-700 underline">NHS 섭식장애 안내</a>는
                      섭식장애의 증상으로 다음을 듭니다.
                    </p>
                    <ul className="mt-2 list-disc space-y-1 pl-5">
                      <li>체중과 체형을 걱정하느라 많은 시간을 보낸다</li>
                      <li>음식이 나올 것 같은 모임이나 만남을 피한다</li>
                      <li>아주 적게 먹는다</li>
                      <li>먹은 뒤 일부러 토하거나 완하제(변비약)를 먹는다</li>
                      <li>지나치게 운동한다</li>
                      <li>음식에 대해 아주 엄격한 습관이나 루틴이 있다</li>
                      <li>위축되거나, 불안하거나, 우울해지는 등 기분이 달라진다</li>
                    </ul>
                    <p className="mt-2">
                      같은 페이지는 몸에 나타나는 신호도 따로 정리해 두었습니다. NHS 안내는 섭식장애가 있을지 모른다고 생각되면 가능한 한 빨리 GP(일반의)를 만나라고 하며,
                      친구나 가까운 사람과 함께 진료를 받으러 가면 더 수월할 수 있다고 덧붙입니다. 국내에서는 가까운 의원 등에서 의사와 상담하세요.
                      질환이 있거나 개인 식사 계획이 필요하면 의사나 영양사와 상의하세요.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}
