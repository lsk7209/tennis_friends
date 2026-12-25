'use client';

import { useMemo, useState } from 'react';
import { Cloud, Glasses, Shirt, Sun, Thermometer, Wind } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

interface ApparelItem {
  category: string;
  name: string;
  summary: string;
  tags: string[];
  weather: string[];
  icon: React.ReactNode;
}

const apparelItems: ApparelItem[] = [
  {
    category: '상의',
    name: '흡습속건 경기 셔츠',
    summary: '땀 배출이 빠르고 움직임이 편한 기본 경기용 상의입니다.',
    tags: ['통기성', '빠른 건조', '스트레치'],
    weather: ['sunny', 'hot', 'cloudy', 'windy'],
    icon: <Shirt className="w-5 h-5" />,
  },
  {
    category: '하의',
    name: '포켓 포함 쇼츠',
    summary: '공 보관이 편하고 발이 많이 움직이는 플레이에 잘 맞는 하의입니다.',
    tags: ['볼 포켓', '경량', '유연성'],
    weather: ['sunny', 'hot', 'cloudy', 'windy'],
    icon: <Shirt className="w-5 h-5" />,
  },
  {
    category: '신발',
    name: '테니스화(코트화)',
    summary: '러닝화 대신 코트용 신발을 고르세요. 미국정형외과학회(AAOS)는 코트화가 모든 방향으로 안정성을 주도록 만들어진다고 설명합니다. 클레이·잔디는 전용 밑창 제품도 있습니다.',
    tags: ['코트용 밑창', '방향 전환', '내 코트 표면 확인'],
    weather: ['sunny', 'hot', 'cloudy', 'windy'],
    icon: <Shirt className="w-5 h-5" />,
  },
  {
    category: '상의',
    name: '벗기 쉬운 얇은 겉옷',
    summary: '바람이 강하거나 쌀쌀한 날 워밍업 때 입고, 몸이 데워지면 벗기 쉬운 지퍼형 겉옷입니다.',
    tags: ['보온', '탈착 쉬움', '워밍업용'],
    weather: ['windy', 'cloudy'],
    icon: <Shirt className="w-5 h-5" />,
  },
  {
    category: '액세서리',
    name: '챙 넓은 모자 (캡·바이저는 보조)',
    summary: 'NHS가 햇빛 아래에서 권하는 것은 얼굴·목·귀까지 그늘을 만드는 챙 넓은 모자입니다. 경기 중 많이 쓰는 캡·바이저는 앞챙만 있어 목·귀를 가리지 못하고 바이저는 정수리도 드러나므로, 그 부위에는 자외선 차단제를 따로 바르세요(편집부 정리). 땀 흡수 밴드가 있으면 이마의 땀이 눈으로 흐르는 것을 줄이는 데 도움이 됩니다(편집부 참고).',
    tags: ['햇빛 가림', '땀 흡수', '가벼운 소재'],
    weather: ['sunny', 'hot'],
    icon: <Sun className="w-5 h-5" />,
  },
  {
    category: '액세서리',
    name: '스포츠 선글라스',
    summary: '눈부심이 심한 날 쓰는 액세서리입니다. NHS는 감싸는 렌즈나 넓은 다리의 자외선 차단 표시 제품을 권합니다. 착용해 보고 공이 잘 보이는지 확인하세요.',
    tags: ['눈부심 줄이기', '자외선 차단 표시 확인', '흔들림 없는 착용'],
    weather: ['sunny', 'hot'],
    icon: <Glasses className="w-5 h-5" />,
  },
];

const categories = ['상의', '하의', '신발', '액세서리'];

export default function ApparelRecommendationPage() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [weather, setWeather] = useState('sunny');

  const filteredItems = useMemo(() => {
    return apparelItems.filter((item) => {
      const categoryMatch = selectedCategories.length === 0 || selectedCategories.includes(item.category);
      const weatherMatch = item.weather.includes(weather);

      return categoryMatch && weatherMatch;
    });
  }, [selectedCategories, weather]);

  const toggleCategory = (category: string, checked: boolean) => {
    setSelectedCategories((prev) => (checked ? [...prev, category] : prev.filter((item) => item !== category)));
  };

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,_#fff7ed_0%,_#ffffff_35%,_#f8fafc_100%)]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <section className="rounded-[32px] bg-gradient-to-r from-orange-500 to-amber-400 px-8 py-10 text-white shadow-xl">
          <Badge className="bg-white/15 text-white hover:bg-white/15">테니스 의류 고르기</Badge>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">카테고리와 날씨로 테니스 의류 고르기</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-orange-50">
            브랜드보다 먼저 확인할 것은 날씨, 움직임, 땀 배출, 코트용 신발입니다. 카테고리와 날씨를 고르면
            편집부가 정리한 일반 품목 6가지 중 조건에 맞는 것만 추려 보여 줍니다. 특정 제품이나 가격은 추천하지 않습니다.
          </p>
        </section>

        <section className="mt-8 grid gap-8 lg:grid-cols-[320px_minmax(0,1fr)]">
          <Card className="border-slate-200 bg-white shadow-sm">
            <CardHeader>
              <CardTitle>추천 조건</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <p className="mb-3 text-sm font-medium text-slate-500">카테고리</p>
                <div className="space-y-3">
                  {categories.map((category) => (
                    <div key={category} className="flex items-center gap-2">
                      <Checkbox
                        id={category}
                        checked={selectedCategories.includes(category)}
                        onCheckedChange={(checked) => toggleCategory(category, checked === true)}
                      />
                      <Label htmlFor={category}>{category}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-3 text-sm font-medium text-slate-500">날씨</p>
                <RadioGroup value={weather} onValueChange={setWeather} className="space-y-3">
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="sunny" id="weather-sunny" />
                    <Label htmlFor="weather-sunny" className="flex items-center gap-2"><Sun className="w-4 h-4" />맑음</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="cloudy" id="weather-cloudy" />
                    <Label htmlFor="weather-cloudy" className="flex items-center gap-2"><Cloud className="w-4 h-4" />흐림</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="windy" id="weather-windy" />
                    <Label htmlFor="weather-windy" className="flex items-center gap-2"><Wind className="w-4 h-4" />바람 강함</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="hot" id="weather-hot" />
                    <Label htmlFor="weather-hot" className="flex items-center gap-2"><Thermometer className="w-4 h-4" />무더움</Label>
                  </div>
                </RadioGroup>
              </div>


              <p className="text-sm leading-6 text-slate-500">가격은 매장과 시기마다 달라 표시하지 않으며, 예산 조건도 두지 않습니다.</p>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-slate-900">추천 결과</h2>
              <Badge variant="outline">{filteredItems.length}개 항목</Badge>
            </div>

            {filteredItems.length === 0 ? (
              <Card className="border-dashed border-slate-300 bg-white">
                <CardContent className="p-10 text-center text-slate-600">
                  현재 조건에 맞는 품목이 없습니다. 카테고리 선택을 풀거나 날씨를 바꿔 보세요.
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-6 md:grid-cols-2">
                {filteredItems.map((item) => (
                  <Card key={item.name} className="border-slate-200 bg-white shadow-sm">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                          {item.icon}
                        </div>
                        <div className="flex-1">
                          <Badge className="bg-slate-100 text-slate-700 hover:bg-slate-100">{item.category}</Badge>
                          <h3 className="mt-3 text-lg font-semibold text-slate-900">{item.name}</h3>
                          <p className="mt-2 text-sm leading-6 text-slate-600">{item.summary}</p>
                        </div>
                      </div>

                      <div className="mt-5">
                        <p className="mb-2 text-sm font-medium text-slate-500">핵심 포인트</p>
                        <div className="flex flex-wrap gap-2">
                          {item.tags.map((tag) => (
                            <Badge key={tag} variant="outline">{tag}</Badge>
                          ))}
                        </div>
                      </div>

                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            <Card className="border-slate-200 bg-slate-50">
              <CardHeader>
                <CardTitle>선택 팁</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4 md:grid-cols-3">
                <div>
                  <p className="font-semibold text-slate-900">상의</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">더운 날에는 디자인보다 통기성을 먼저 보세요. 질병관리청 폭염 수칙도 헐렁하고 밝은색의 가벼운 옷을 권합니다.</p>
                </div>
                <div>
                  <p className="font-semibold text-slate-900">신발</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">AAOS는 발이 하루 동안 붓기 때문에 하루가 끝날 무렵이나 운동 뒤에, 운동할 때 신는 양말을 신고 신어 보라고 권합니다. 가장 긴 발가락 끝과 신발 앞 사이에 1/2인치(약 1.3cm) 이상 여유가 있어야 합니다. (<a href="https://www.orthoinfo.org/bodypart/foot-ankle/athletic-shoes" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">AAOS OrthoInfo 운동화 안내</a>)</p>
                </div>
                <div>
                  <p className="font-semibold text-slate-900">액세서리</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">NHS는 자외선 지수 3 이상이면 피부 보호를 고려하고, SPF 30 이상·UVA 별 4개 이상 자외선 차단제를 2시간마다, 땀을 흘린 뒤에도 다시 바르라고 안내합니다. (<a href="https://www.nhs.uk/live-well/seasonal-health/sunscreen-and-sun-safety/" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">NHS 자외선 차단 안내</a>)</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}
