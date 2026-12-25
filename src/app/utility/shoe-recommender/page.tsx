'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ClipboardList, Copy, Footprints } from 'lucide-react';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

interface ShoeType {
  id: 'stability' | 'speed' | 'balanced';
  name: string;
  lookFor: string[];
  summary: string;
}

// 특정 모델이 아니라 신발 유형만 다룹니다. 점수는 아래 규칙으로만 정해지는 정렬용 값입니다.
const SHOE_TYPES: ShoeType[] = [
  {
    id: 'stability',
    name: '안정형 (지지력 우선)',
    lookFor: ['좌우로 멈출 때 발이 신발 안에서 밀리지 않는지', '뒤꿈치가 들뜨지 않는지', '밑창이 비틀어도 쉽게 꺾이지 않는지'],
    summary: '옆으로 멈추고 버티는 동작이 많거나 발을 단단히 잡아 주는 느낌을 원할 때 먼저 신어 볼 유형입니다.',
  },
  {
    id: 'speed',
    name: '경량형 (가벼움 우선)',
    lookFor: ['들었을 때 무게가 부담스럽지 않은지', '앞으로 뛰어들 때 발가락 쪽이 답답하지 않은지', '가벼운 대신 옆면이 너무 무르지 않은지'],
    summary: '네트로 자주 들어가거나 가벼운 발놀림을 우선할 때 먼저 신어 볼 유형입니다.',
  },
  {
    id: 'balanced',
    name: '균형형',
    lookFor: ['지지력과 무게 가운데 어느 한쪽이 지나치게 아쉽지 않은지', '한 시간 이상 신어도 눌리는 곳이 없는지', '좌우·앞뒤 움직임에서 모두 불편함이 없는지'],
    summary: '어느 한쪽 성향이 뚜렷하지 않거나 처음 테니스화를 살 때 비교 기준으로 삼기 좋은 유형입니다.',
  },
];

const BASE_CHECKLIST = [
  '하루 중 늦은 시간이나 운동 직후에 신어 보기',
  '테니스 칠 때 신는 양말을 신고 가기',
  '양쪽 다 신고 끈을 끝까지 조인 뒤 걸어 보고 옆으로 움직여 보기',
  '가장 긴 발가락과 신발 앞 끝 사이에 약 1.3cm(1/2인치) 이상 여유가 있는지 보기',
  '발가락이 눌리거나 답답한 느낌이 없는지 확인하기',
];

const WIDTH_TIPS: Record<string, string> = {
  narrow: '발볼이 좁다면 끈을 조였을 때 신발 안에서 발이 놀지 않는지 특히 확인하세요.',
  standard: '발볼이 보통이라면 같은 사이즈라도 브랜드마다 느낌이 다르니 두세 켤레를 비교해 보세요.',
  wide: '발볼이 넓다면 같은 모델에 넓은 폭(와이드) 버전이 있는지 판매처에 물어보고, 새끼발가락 쪽이 눌리지 않는지 확인하세요.',
};

export default function ShoeRecommenderPage() {
  const [footWidth, setFootWidth] = useState('standard');
  const [style, setStyle] = useState('all-court');
  const [priority, setPriority] = useState('stability');

  const rankedTypes = useMemo(() => {
    return SHOE_TYPES
      .map((item) => {
        let score = 0;
        if (priority === item.id) score += 10;
        if (style === 'baseliner' && item.id === 'stability') score += 4;
        if (style === 'serve-volley' && item.id === 'speed') score += 4;
        if (style === 'all-court' && item.id === 'balanced') score += 4;
        return { ...item, score };
      })
      .sort((a, b) => b.score - a.score);
  }, [priority, style]);

  const checklist = useMemo(() => [...BASE_CHECKLIST, WIDTH_TIPS[footWidth], ...rankedTypes[0].lookFor], [footWidth, rankedTypes]);

  const copyChecklist = async () => {
    const text = [`먼저 신어 볼 유형: ${rankedTypes[0].name}`, ...checklist.map((item, index) => `${index + 1}. ${item}`)].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      toast.success('착화 체크리스트를 클립보드에 복사했습니다.');
    } catch {
      toast.error('복사하지 못했습니다. 목록을 직접 선택해 복사해 주세요.');
    }
  };

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,_#fff7ed_0%,_#ffffff_35%,_#f8fafc_100%)]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <section className="rounded-[32px] bg-gradient-to-r from-orange-500 to-red-500 px-8 py-10 text-white shadow-xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium">
            <Footprints className="h-4 w-4" />
            테니스화 유형 고르기
          </div>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">먼저 신어 볼 테니스화 유형 정하기</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-orange-50">
            조건 세 가지를 고르면 정해진 규칙으로 안정형·경량형·균형형의 순서를 보여 줍니다. 특정 모델, 가격, 재고는 다루지 않으며 발을 측정하지도 않습니다.
            최종 판단은 매장에서 직접 신어 보고 하세요.
          </p>
        </section>

        <section className="mt-8 grid gap-8 lg:grid-cols-[340px_minmax(0,1fr)]">
          <Card className="border-slate-200 bg-white shadow-sm">
            <CardHeader>
              <CardTitle>조건 선택</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label className="mb-3 block">발볼 (착화 체크리스트에만 반영)</Label>
                <RadioGroup value={footWidth} onValueChange={setFootWidth} className="space-y-3">
                  <div className="flex items-center gap-2"><RadioGroupItem value="narrow" id="foot-narrow" /><Label htmlFor="foot-narrow">좁은 편</Label></div>
                  <div className="flex items-center gap-2"><RadioGroupItem value="standard" id="foot-standard" /><Label htmlFor="foot-standard">보통</Label></div>
                  <div className="flex items-center gap-2"><RadioGroupItem value="wide" id="foot-wide" /><Label htmlFor="foot-wide">넓은 편</Label></div>
                </RadioGroup>
              </div>

              <div>
                <Label className="mb-3 block">플레이 스타일</Label>
                <RadioGroup value={style} onValueChange={setStyle} className="space-y-3">
                  <div className="flex items-center gap-2"><RadioGroupItem value="baseliner" id="style-baseliner" /><Label htmlFor="style-baseliner">베이스라이너</Label></div>
                  <div className="flex items-center gap-2"><RadioGroupItem value="all-court" id="style-allcourt" /><Label htmlFor="style-allcourt">올코트</Label></div>
                  <div className="flex items-center gap-2"><RadioGroupItem value="serve-volley" id="style-servevolley" /><Label htmlFor="style-servevolley">서브 앤 발리</Label></div>
                </RadioGroup>
              </div>

              <div>
                <Label className="mb-3 block">우선순위</Label>
                <RadioGroup value={priority} onValueChange={setPriority} className="space-y-3">
                  <div className="flex items-center gap-2"><RadioGroupItem value="stability" id="priority-stability" /><Label htmlFor="priority-stability">안정감</Label></div>
                  <div className="flex items-center gap-2"><RadioGroupItem value="speed" id="priority-speed" /><Label htmlFor="priority-speed">가벼움</Label></div>
                  <div className="flex items-center gap-2"><RadioGroupItem value="balanced" id="priority-balanced" /><Label htmlFor="priority-balanced">균형</Label></div>
                </RadioGroup>
              </div>

              <p className="text-xs leading-5 text-slate-500">
                순서 규칙: 우선순위와 같은 유형 +10점, 베이스라이너→안정형·서브 앤 발리→경량형·올코트→균형형 +4점. 편집팀이 정한 단순 규칙이며 연구로 검증된 기준이 아닙니다.
              </p>
            </CardContent>
          </Card>

          <div className="space-y-6">
            {rankedTypes.map((shoe, index) => (
              <Card key={shoe.id} className={`border-slate-200 bg-white shadow-sm ${index === 0 ? 'ring-2 ring-orange-400' : ''}`}>
                <CardContent className="p-6">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-2xl font-semibold text-slate-900">{shoe.name}</h2>
                        {index === 0 && <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100">먼저 신어 볼 유형</Badge>}
                      </div>
                      <p className="mt-2 text-sm leading-6 text-slate-600">{shoe.summary}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-slate-500">규칙 점수</p>
                      <p className="text-2xl font-bold text-orange-600">{shoe.score}점</p>
                    </div>
                  </div>

                  <div className="mt-5">
                    <p className="text-sm font-semibold text-slate-900">신어 볼 때 볼 것</p>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-slate-600">
                      {shoe.lookFor.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}

            <Card className="border-slate-200 bg-white shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-slate-900">
                  <ClipboardList className="h-5 w-5 text-orange-600" />
                  매장 착화 체크리스트
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-700">
                  {checklist.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
                <Button className="mt-6 bg-orange-500 text-white hover:bg-orange-600" onClick={copyChecklist}>
                  <Copy className="mr-2 h-4 w-4" />
                  체크리스트 복사하기
                </Button>
                <p className="mt-3 text-xs leading-5 text-slate-500">복사 버튼은 목록을 클립보드에 넣기만 하며 어디에도 저장하지 않습니다.</p>
              </CardContent>
            </Card>

            <Card className="border-slate-200 bg-slate-50">
              <CardContent className="space-y-3 p-6 text-sm leading-6 text-slate-600">
                <p className="font-semibold text-slate-900">근거와 한계</p>
                <p>
                  미국정형외과학회(AAOS) 환자 안내서는 테니스 같은 코트 종목용 신발이 모든 방향의 안정성을 주도록 설계된다고 설명하고, 운동 종목에 맞춘 신발을 고르며,
                  발이 붓는 하루 늦은 시간이나 운동 후에 평소 신는 양말을 신고 양쪽을 모두 신어 보라고 권합니다. 가장 긴 발가락과 신발 끝 사이 1/2인치 이상 여유도 같은 안내서의 기준입니다(
                  <a href="https://www.orthoinfo.org/bodypart/foot-ankle/athletic-shoes" target="_blank" rel="noopener noreferrer" className="text-orange-700 underline">OrthoInfo: Athletic Shoes</a>
                  ).
                </p>
                <p>
                  유형별 설명과 순서 규칙은 편집팀의 일반 가이드입니다. 발이나 발목에 통증이 계속되면 신발을 바꾸기 전에 의사나 물리치료사와 상의하세요.
                  지금 신는 신발을 바꿀지 고민된다면 <Link href="/utility/shoe-wear-tracker" className="text-orange-700 underline">테니스화 마모 체크 가이드</Link>에서 점검 항목을 먼저 살펴보세요.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}
