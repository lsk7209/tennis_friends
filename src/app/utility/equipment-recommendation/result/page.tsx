'use client';

import React, { useMemo, useSyncExternalStore, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {ArrowRight, RotateCcw, Share2, Info, Star, Target, ArrowLeft} from 'lucide-react';
import {
  ACCESSORY_EXAMPLES,
  EQUIPMENT_REASONS_STORAGE_KEY,
  EquipmentResult,
  getRacketsByIds,
  getStringsByIds,
} from '@/lib/equipmentRecommendation';
import { safeJsonParse } from '@/lib/safe-json';
import { safeStorageGet } from '@/lib/safe-storage';
import { FadeIn, SlideUp, StaggeredAnimation, StaggeredItem } from '@/components/ScrollAnimation';
import UtilityResultLinks from '@/components/UtilityResultLinks';
import { AccessibleErrorState } from '@/components/AccessibleErrorState';

type StoredReasons = {
  key: string;
  items: Record<string, { matchScore: number; reasons: string[] }>;
};

const parseIds = (value: string | null) =>
  (value ?? '').split(',').map((id) => id.trim()).filter(Boolean).slice(0, 3);

const noopSubscribe = () => () => {};

function EquipmentRecommendationResultContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  // 결과 주소에는 후보 id만 있습니다. 이름과 편집 점수는 도구 목록에서 다시 찾습니다.
  const result = useMemo<EquipmentResult | null>(() => {
      const rackets = getRacketsByIds(parseIds(searchParams.get('rackets')));
      const strings = getStringsByIds(parseIds(searchParams.get('strings')));
      if (rackets.length === 0 || strings.length === 0) return null;
      return {
        rackets,
        strings,
        accessories: ACCESSORY_EXAMPLES,
        // 가격 데이터가 없어 화면에 쓰지 않습니다.
        totalBudget: { min: 0, max: 0, recommended: 0 }
      };
  }, [searchParams]);

  // 점수와 적용된 규칙은 답한 탭의 sessionStorage에만 있습니다. 공유 링크로 연 경우에는 없습니다.
  // 서버 렌더링과 첫 화면에서는 null, 브라우저에서는 이 탭의 sessionStorage 값을 읽습니다.
  const raw = useSyncExternalStore(
    noopSubscribe,
    () => safeStorageGet(EQUIPMENT_REASONS_STORAGE_KEY, 'session'),
    () => null
  );
  const stored = useMemo<StoredReasons | null>(() => {
    if (!result) return null;
    const key = `${result.rackets.map((r) => r.id).join(',')}|${result.strings.map((s) => s.id).join(',')}`;
    const parsed = safeJsonParse<StoredReasons | null>(raw, null);
    return parsed && parsed.key === key && parsed.items ? parsed : null;
  }, [raw, result]);
  const storedFor = (id: string) => stored?.items[id];

  const handleRetake = () => {
    router.push('/utility/equipment-recommendation/test');
  };

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'TennisFriends 장비 후보 결과',
          text: 'TennisFriends 규칙 기반 장비 후보 결과입니다(후보 이름만 담긴 링크).',
          url
        });
      } catch (error) {
        // 사용자가 공유 창을 닫은 경우는 안내하지 않습니다.
        if (error instanceof DOMException && error.name === 'AbortError') return;
        toast.error('공유하지 못했습니다. 주소창의 링크를 직접 복사해 주세요.');
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      toast.success('결과 링크를 클립보드에 복사했습니다.');
    } catch {
      toast.error('링크를 복사하지 못했습니다. 주소창의 링크를 직접 복사해 주세요.');
    }
  };

  const getPerformanceColor = (score: number) => {
    if (score >= 8) return 'text-green-600';
    if (score >= 6) return 'text-blue-600';
    if (score >= 4) return 'text-yellow-600';
    return 'text-red-600';
  };

  if (!result) {
    return (
      <AccessibleErrorState
        title="결과를 불러올 수 없습니다"
        description="유효한 장비 추천 결과가 없습니다. 다시 입력해 주세요."
        actionLabel="다시 시도하기"
        onAction={handleRetake}
        className="bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50"
        actionClassName="bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700"
      />
    );
  }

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
              <Target className="h-4 w-4 mr-2 inline" />
              규칙 기반 후보
            </Badge>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4">
              답변으로 고른 라켓·스트링 후보
            </h1>
            <p className="text-white/90 text-lg md:text-xl font-medium">
              도구 목록(라켓 8종·스트링 6종)에 정해진 가점 규칙을 적용해 점수가 높은 순으로 고른 참고용 후보입니다
            </p>
            <p className="mt-3 text-white/80 text-sm">공유하기로 보내는 링크에는 후보 이름만 담기고 답변·점수·적용된 규칙은 담기지 않습니다.</p>
          </div>
        </div>
      </section>

      {/* How to read */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto max-w-5xl px-4">
          <FadeIn>
            <Card className="bg-amber-50 border-amber-200 shadow-sm">
              <CardContent className="p-6 md:p-8">
                <h2 className="flex items-center gap-2 text-2xl font-bold text-gray-900 mb-4">
                  <Info className="h-6 w-6 text-amber-700" />
                  결과를 읽는 법
                </h2>
                <ul className="list-disc space-y-2 pl-5 text-sm md:text-base leading-7 text-gray-800">
                  <li>후보는 도구에 들어 있는 짧은 목록에서만 고릅니다. 시장의 모든 제품을 비교한 결과가 아닙니다.</li>
                  <li>파워·컨트롤·스핀·편안함 점수는 TennisFriends 편집팀이 붙인 값이며 측정치가 아닙니다.</li>
                  <li>헤드 크기·무게·밸런스·소재 같은 제조사 사양은 이 도구에 들어 있지 않습니다. 같은 모델명이라도 세대·버전마다 사양이 다르니 구매 전 제조사 공식 사양표에서 확인하세요.</li>
                  <li>가격 정보는 도구에 없어 표시하지 않으며, 후보 순서는 가격과 관계없습니다.</li>
                  <li>결과 주소(URL)에는 후보 제품 id만 담기고 나이대·친 기간·성향·부위 선택은 담기지 않습니다. 각 후보의 점수와 '적용된 규칙'은 답한 브라우저 탭에만 잠시 보관되어 그 탭에서만 보이고, 탭을 닫으면 사라집니다. 점수가 같으면 도구 목록 순서대로 보여 줍니다.</li>
                  <li>어떤 라켓이나 스트링도 부상을 예방하거나 치료한다고 보장하지 않습니다. 영국 국민보건서비스(NHS)는 팔꿈치 통증이 쉬고 스스로 관리해도 2주 이상 이어지면 의사(GP)와 상의하라고 안내합니다(<a href="https://www.nhs.uk/conditions/tennis-elbow/" target="_blank" rel="noopener noreferrer" className="underline">NHS: Tennis elbow</a>). 어깨 통증도 계속되면 장비를 바꾸기 전에 의사나 물리치료사와 상의하세요.</li>
                </ul>
              </CardContent>
            </Card>
          </FadeIn>
        </div>
      </section>

      {/* Racket Recommendations */}
      <section className="py-12 md:py-20 bg-gradient-to-br from-gray-50 to-indigo-50">
        <div className="container mx-auto max-w-7xl px-4">
          <SlideUp>
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
                라켓 후보 3개
              </h2>
              <p className="text-gray-600 text-xl">
                규칙 점수가 높은 순서입니다
              </p>
            </div>
          </SlideUp>
          
          <StaggeredAnimation staggerDelay={0.1}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {result.rackets.map((racket, index) => (
                <StaggeredItem key={racket.id}>
                  <Card className={`bg-white border-0 shadow-2xl overflow-hidden relative ${
                    index === 0 ? 'ring-4 ring-yellow-400 ring-opacity-50' : ''
                  }`}>
                    <CardHeader className="pb-4 relative z-10">
                      <div className="flex items-center justify-between mb-4">
                        <Badge className="px-4 py-2 text-sm font-bold text-white shadow-lg bg-gradient-to-r from-indigo-500 to-purple-500">
                          {storedFor(racket.id) ? `규칙 점수 ${storedFor(racket.id)!.matchScore}점` : `${index + 1}순위 후보`}
                        </Badge>
                        {index === 0 && (
                          <Badge className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-4 py-2 text-sm font-bold shadow-lg">
                            <Star className="h-3 w-3 mr-1 fill-white" />
                            규칙 점수 1위
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="text-2xl font-extrabold text-gray-900 mb-2">{racket.name}</CardTitle>
                      <p className="text-indigo-600 font-bold text-lg">{racket.brand}</p>
                    </CardHeader>
                    
                    <CardContent className="pt-0 relative z-10">
                      <div className="mb-6">
                        <p className="text-gray-600 text-base leading-relaxed mb-6">
                          {racket.description}
                        </p>
                      </div>
                      
                      {/* Applied rules */}
                      <div className="mb-6 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-4">
                        <h4 className="text-sm font-bold text-gray-900 mb-2">적용된 규칙</h4>
                        {storedFor(racket.id) && storedFor(racket.id)!.reasons.length > 0 ? (
                          <ul className="list-disc space-y-1 pl-5 text-xs leading-5 text-gray-700">
                            {storedFor(racket.id)!.reasons.map((reason) => (
                              <li key={reason}>{reason}</li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-xs leading-5 text-gray-700">이 화면에는 점수와 적용된 규칙이 없습니다. 결과 주소에는 후보 id만 담기므로, 공유받은 링크이거나 답한 탭을 닫았다면 규칙은 보이지 않습니다.</p>
                        )}
                        <p className="mt-3 text-xs leading-5 text-gray-500">무게·밸런스·헤드 크기는 세대·버전마다 다르니 제조사 공식 사양표에서 확인하세요.</p>
                      </div>
                      
                      {/* Performance Scores */}
                      <div className="mb-6">
                        <h4 className="text-base font-bold text-gray-900 mb-4">편집 점수 (측정치 아님)</h4>
                        <div className="grid grid-cols-2 gap-3">
                          {[
                            { label: '파워', value: racket.power },
                            { label: '컨트롤', value: racket.control },
                            { label: '스핀', value: racket.spin },
                            { label: '편안함', value: racket.comfort }
                          ].map((item, idx) => (
                            <div key={idx} className="bg-white rounded-lg p-3 border-2 border-gray-100">
                              <div className="flex justify-between items-center mb-1">
                                <span className="text-xs text-gray-600">{item.label}</span>
                                <span className={`font-bold text-lg ${getPerformanceColor(item.value)}`}>
                                  {item.value}/10
                                </span>
                              </div>
                              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
                                  style={{ width: `${(item.value / 10) * 100}%` }}
                                ></div>
                              </div>
                            </div>
                          ))}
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

      {/* String Recommendations */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto max-w-7xl px-4">
          <SlideUp>
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
                스트링 후보 3개
              </h2>
              <p className="text-gray-600 text-xl">
                라켓 후보와 따로 계산한 규칙 점수 순서입니다
              </p>
            </div>
          </SlideUp>
          
          <StaggeredAnimation staggerDelay={0.1}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {result.strings.map((string, index) => (
                <StaggeredItem key={string.id}>
                  <Card className={`bg-white border-0 shadow-2xl overflow-hidden relative ${
                    index === 0 ? 'ring-4 ring-green-400 ring-opacity-50' : ''
                  }`}>
                    <CardHeader className="pb-4 relative z-10">
                      <div className="flex items-center justify-between mb-4">
                        <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 text-sm font-bold shadow-lg">
                          {storedFor(string.id) ? `규칙 점수 ${storedFor(string.id)!.matchScore}점` : `${index + 1}순위 후보`}
                        </Badge>
                        {index === 0 && (
                          <Badge className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-4 py-2 text-sm font-bold shadow-lg">
                            <Star className="h-3 w-3 mr-1 fill-white" />
                            규칙 점수 1위
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="text-2xl font-extrabold text-gray-900 mb-2">{string.name}</CardTitle>
                      <p className="text-green-600 font-bold text-lg">{string.brand}</p>
                    </CardHeader>
                    
                    <CardContent className="pt-0 relative z-10">
                      <div className="mb-6">
                        <p className="text-gray-600 text-base leading-relaxed mb-6">
                          {string.description}
                        </p>
                      </div>
                      
                      {/* Applied rules */}
                      <div className="mb-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4">
                        <h4 className="text-sm font-bold text-gray-900 mb-2">적용된 규칙</h4>
                        {storedFor(string.id) && storedFor(string.id)!.reasons.length > 0 ? (
                          <ul className="list-disc space-y-1 pl-5 text-xs leading-5 text-gray-700">
                            {storedFor(string.id)!.reasons.map((reason) => (
                              <li key={reason}>{reason}</li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-xs leading-5 text-gray-700">이 화면에는 점수와 적용된 규칙이 없습니다. 결과 주소에는 후보 id만 담기므로, 공유받은 링크이거나 답한 탭을 닫았다면 규칙은 보이지 않습니다.</p>
                        )}
                        <p className="mt-3 text-xs leading-5 text-gray-600">소재·게이지는 제조사 공식 페이지에서, 텐션은 라켓에 표시된 제조사 권장 범위 안에서 정하세요.</p>
                      </div>
                      
                      {/* Performance Scores */}
                      <div className="mb-6">
                        <h4 className="text-base font-bold text-gray-900 mb-4">편집 점수 (측정치 아님)</h4>
                        <div className="grid grid-cols-2 gap-3">
                          {[
                            { label: '파워', value: string.power },
                            { label: '컨트롤', value: string.control },
                            { label: '스핀', value: string.spin },
                            { label: '편안함', value: string.comfort }
                          ].map((item, idx) => (
                            <div key={idx} className="bg-white rounded-lg p-3 border-2 border-gray-100">
                              <div className="flex justify-between items-center mb-1">
                                <span className="text-xs text-gray-600">{item.label}</span>
                                <span className={`font-bold text-lg ${getPerformanceColor(item.value)}`}>
                                  {item.value}/10
                                </span>
                              </div>
                              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-gradient-to-r from-green-500 to-emerald-500 transition-all duration-1000"
                                  style={{ width: `${(item.value / 10) * 100}%` }}
                                ></div>
                              </div>
                            </div>
                          ))}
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

      {/* Accessories note */}
      <section className="py-8 bg-gradient-to-br from-gray-50 to-purple-50">
        <div className="container mx-auto max-w-5xl px-4">
          <Card className="bg-white border-gray-200 shadow-sm">
            <CardContent className="p-5">
              <h2 className="text-lg font-bold text-gray-900 mb-2">액세서리</h2>
              <p className="text-sm leading-6 text-gray-700">
                {result.accessories.overgrip[0]}·{result.accessories.dampener[0]}·{result.accessories.bag[0]}은 답변과 관계없이 점수를 매기지 않으며 특정 제품을 고르지 않습니다. 필요하면 쓰는 라켓과 손에 맞는지 매장에서 직접 확인하세요.
              </p>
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
              <p className="mx-auto mb-6 max-w-2xl text-sm leading-6 text-gray-600">
                공유 링크에는 후보 제품 id만 담깁니다. 나이대·부상 선택 같은 답변과 점수·적용된 규칙은 담기지 않아, 받는 사람에게는 후보 이름과 편집 점수만 보입니다.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                <Button
                  onClick={handleRetake}
                  variant="outline"
                  className="text-gray-900 bg-white border-2 border-gray-300 hover:border-indigo-500 px-8 py-4 text-lg font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <RotateCcw className="h-5 w-5 mr-2" />
                  다시 답하기
                </Button>
                <Button
                  onClick={handleShare}
                  variant="outline"
                  className="text-gray-900 bg-white border-2 border-gray-300 hover:border-indigo-500 px-8 py-4 text-lg font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <Share2 className="h-5 w-5 mr-2" />
                  결과 공유하기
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
      <section className="py-12 md:py-20 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
        <div className="container mx-auto max-w-7xl px-4">
          <SlideUp>
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
                관련 도구
              </h2>
              <p className="text-gray-600 text-lg">
                더 나은 테니스 경험을 위한 다른 도구들도 확인해보세요.
              </p>
            </div>
          </SlideUp>
          
          <StaggeredAnimation staggerDelay={0.1}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <StaggeredItem>
                <Link href="/utility/ntrp-test">
                  <Card className="bg-white border-0 shadow-xl hover:shadow-2xl transition-all duration-500 group cursor-pointer overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-green-500 to-emerald-500 opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div>
                    <CardContent className="p-8 text-center relative z-10">
                      <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                        <span className="text-3xl" aria-hidden="true">🎾</span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">NTRP 실력 테스트</h3>
                      <p className="text-gray-600 text-sm">질문으로 해 보는 자기 평가</p>
                    </CardContent>
                  </Card>
                </Link>
              </StaggeredItem>
              
              <StaggeredItem>
                <Link href="/utility/string-tension">
                  <Card className="bg-white border-0 shadow-xl hover:shadow-2xl transition-all duration-500 group cursor-pointer overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-cyan-500 opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div>
                    <CardContent className="p-8 text-center relative z-10">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                        <span className="text-3xl" aria-hidden="true">⚙️</span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">스트링 텐션 계산기</h3>
                      <p className="text-gray-600 text-sm">시작 텐션 참고 계산</p>
                    </CardContent>
                  </Card>
                </Link>
              </StaggeredItem>
              
              <StaggeredItem>
                <Link href="/utility/injury-risk">
                  <Card className="bg-white border-0 shadow-xl hover:shadow-2xl transition-all duration-500 group cursor-pointer overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-red-500 to-orange-500 opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div>
                    <CardContent className="p-8 text-center relative z-10">
                      <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                        <span className="text-3xl" aria-hidden="true">🛡️</span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">부상 위험 체크</h3>
                      <p className="text-gray-600 text-sm">훈련 부담 점검 질문</p>
                    </CardContent>
                  </Card>
                </Link>
              </StaggeredItem>
            </div>
          </StaggeredAnimation>
        </div>
      </section>

      <UtilityResultLinks
        title="후보를 다른 기준으로 다시 보기"
        description="장비 후보를 플레이 스타일, 텐션, 훈련 부담 관점에서 한 번 더 점검해 보세요."
        source="equipment-recommendation-result"
        links={[
          {
            href: '/utility/play-style-test',
            title: '플레이 스타일 테스트',
            description: '내 포인트 운영 성향을 질문으로 정리해 후보와 비교해 봅니다.'
          },
          {
            href: '/utility/string-tension',
            title: '스트링 텐션 계산기',
            description: '스트링을 맬 때 참고할 시작 텐션을 계산해 봅니다.'
          },
          {
            href: '/utility/injury-risk',
            title: '부상 위험 체크',
            description: '장비를 바꾸기 전에 훈련 부담을 질문으로 점검해 봅니다.'
          }
        ]}
      />
    </div>
  );
}

export default function EquipmentRecommendationResult() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-20 w-20 border-b-2 border-indigo-600 mx-auto mb-6"></div>
          <p className="text-gray-600 text-lg font-medium">결과를 로딩 중입니다...</p>
        </div>
      </div>
    }>
      <EquipmentRecommendationResultContent />
    </Suspense>
  );
}
