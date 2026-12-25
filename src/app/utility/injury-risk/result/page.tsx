'use client';

import React, { Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {Shield, AlertTriangle, CheckCircle, ArrowRight, RotateCcw, Share2} from 'lucide-react';
import { getRiskLevelInfo } from '@/lib/injuryRiskCalc';
import { safeJsonParse } from '@/lib/safe-json';
import { FadeIn, SlideUp, StaggeredAnimation, StaggeredItem } from '@/components/ScrollAnimation';
import UtilityResultLinks from '@/components/UtilityResultLinks';
import { AccessibleErrorState } from '@/components/AccessibleErrorState';

function InjuryRiskResultContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const rawRiskScore = searchParams.get('riskScore');
  const riskScore = Number(rawRiskScore);
  const riskLevel = searchParams.get('riskLevel') || '';
  const riskFactors = safeJsonParse(searchParams.get('riskFactors'), []);
  const preventionTips = safeJsonParse(searchParams.get('preventionTips'), []);
  const equipmentRecommendations = safeJsonParse(searchParams.get('equipmentRecommendations'), []);
  const trainingAdjustments = safeJsonParse(searchParams.get('trainingAdjustments'), []);
  const warningSigns = safeJsonParse(searchParams.get('warningSigns'), []);

  const validRiskLevels = new Set(['low', 'medium', 'high', 'very-high']);
  const hasValidResult =
    rawRiskScore !== null &&
    Number.isFinite(riskScore) &&
    riskScore >= 0 &&
    riskScore <= 100 &&
    validRiskLevels.has(riskLevel);
  const riskInfo = getRiskLevelInfo(riskLevel || 'medium');

  const handleRetake = () => {
    router.push('/utility/injury-risk/test');
  };

  const handleShare = () => {
    const url = 'https://tennisfrens.com/utility/injury-risk';
    if (navigator.share) {
      navigator.share({
        title: 'TennisFriends 부상 자가점검',
        text: '부상 관련 참고 항목을 살펴보세요. 의료 진단은 아닙니다.',
        url
      });
    } else {
      navigator.clipboard.writeText(url).then(() => toast.success('도구 링크가 복사되었습니다!')).catch(() => toast.error('링크 복사에 실패했습니다.'));
    }
  };

  const getRiskGradient = (level: string) => {
    const gradients = {
      'low': 'from-green-500 to-emerald-500',
      'medium': 'from-yellow-500 to-orange-500',
      'high': 'from-red-500 to-orange-500',
      'very-high': 'from-red-600 to-red-800'
    };
    return gradients[level as keyof typeof gradients] || 'from-yellow-500 to-orange-500';
  };

  if (!hasValidResult) {
    return (
      <AccessibleErrorState
        title="결과를 불러올 수 없습니다"
        description="유효한 부상 위험 검사 결과가 없습니다. 다시 체크해 주세요."
        actionLabel="다시 체크하기"
        onAction={handleRetake}
        className="bg-gradient-to-br from-red-50 via-orange-50 to-amber-50"
        icon={<AlertTriangle aria-hidden="true" className="mx-auto mb-4 h-14 w-14 text-red-600" />}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-amber-50">
      {/* Header */}
      <section className="relative overflow-hidden py-8 md:py-12 bg-gradient-to-br from-red-600 via-orange-600 to-amber-600">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto max-w-4xl px-4 relative z-10">
          <div className="text-center mb-8">
            <Badge className="bg-white/20 backdrop-blur-sm border border-white/30 text-white px-6 py-2 mb-6 text-sm font-semibold shadow-lg">
              <Shield className="h-4 w-4 mr-2 inline" />
              부상 예방 참고 점검 완료
            </Badge>
            <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4">
              입력 항목의 참고 점검 결과
            </h1>
          </div>
        </div>
      </section>

      {/* Risk Score Section */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto max-w-4xl px-4">
          <FadeIn>
            <Card className="bg-white border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 mb-8">
              <CardContent className="p-12 text-center">
                <div className={`w-32 h-32 bg-gradient-to-br ${getRiskGradient(riskLevel)} rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl`}>
                  <Shield className="h-16 w-16 text-white" />
                </div>
                <div className="text-7xl font-extrabold bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent mb-4">{riskScore}</div>
                <div className="text-xl text-gray-600 mb-6 font-medium">100점 환산 참고 점수 · 부상 확률 아님</div>
                <Badge className={`px-6 py-3 text-xl font-bold text-white shadow-lg bg-gradient-to-r ${getRiskGradient(riskLevel)}`}>
                  {riskInfo.label}
                </Badge>
                <p className="text-gray-600 text-lg leading-relaxed max-w-2xl mx-auto mt-8">
                  {riskInfo.description}
                </p>
                <p className="mx-auto mt-4 max-w-2xl text-sm text-gray-700">이 계산은 개인의 부상 여부나 운동 가능 상태를 확인하지 않습니다. 운동 중 통증이 있으면 중단하고 전문가에게 문의하세요. <a href="https://www.nhs.uk/conditions/sprains-and-strains/" target="_blank" rel="noopener noreferrer" className="underline">운동 부상 안내 (NHS)</a></p>
              </CardContent>
            </Card>
          </FadeIn>
        </div>
      </section>

      {/* Risk Factors Section */}
      {riskFactors.length > 0 && (
        <section className="py-12 md:py-20 bg-gradient-to-br from-gray-50 to-red-50">
          <div className="container mx-auto max-w-4xl px-4">
            <SlideUp>
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
                  입력 항목에 따른 확인 사항
                </h2>
                <p className="text-gray-600 text-lg">
                  기존 참고 계산 규칙에서 표시한 항목입니다. 실제 부상 위험이나 원인으로 확정할 수 없습니다.
                </p>
              </div>
            </SlideUp>
            
            <StaggeredAnimation staggerDelay={0.1}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {riskFactors.map((factor: string, index: number) => (
                  <StaggeredItem key={index}>
                    <Alert className="bg-red-50 border-2 border-red-200 shadow-lg hover:shadow-xl transition-all duration-300">
                      <AlertTriangle className="h-5 w-5 text-red-600" />
                      <AlertDescription className="text-red-800 font-medium">
                        {factor}
                      </AlertDescription>
                    </Alert>
                  </StaggeredItem>
                ))}
              </div>
            </StaggeredAnimation>
          </div>
        </section>
      )}

      {/* Prevention Tips Section */}
      {preventionTips.length > 0 && (
        <section className="py-12 md:py-20 bg-white">
          <div className="container mx-auto max-w-4xl px-4">
            <SlideUp>
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
                  일반적인 참고 사항
                </h2>
                <p className="text-gray-600 text-lg">
                  아래 제안은 개인에게 맞춘 치료나 부상 예방 효과를 보장하지 않습니다. 통증이나 기존 부상에 관한 결정은 전문가와 상의하세요.
                </p>
              </div>
            </SlideUp>
            
            <StaggeredAnimation staggerDelay={0.1}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {preventionTips.map((tip: string, index: number) => (
                  <StaggeredItem key={index}>
                    <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 shadow-lg hover:shadow-xl transition-all duration-300">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                            <CheckCircle className="h-6 w-6 text-white" />
                          </div>
                          <p className="text-green-800 leading-relaxed font-medium flex-1">{tip}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </StaggeredItem>
                ))}
              </div>
            </StaggeredAnimation>
          </div>
        </section>
      )}

      {/* Equipment Recommendations Section */}
      {equipmentRecommendations.length > 0 && (
        <section className="py-12 md:py-20 bg-gradient-to-br from-blue-50 to-cyan-50">
          <div className="container mx-auto max-w-4xl px-4">
            <SlideUp>
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
                  참고 장비 항목
                </h2>
                <p className="text-gray-600 text-lg">
                  기존 규칙이 표시한 장비 항목입니다. 부상 예방 효과를 보장하지 않습니다.
                </p>
              </div>
            </SlideUp>
            
            <StaggeredAnimation staggerDelay={0.1}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {equipmentRecommendations.map((equipment: string, index: number) => (
                  <StaggeredItem key={index}>
                    <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-200 shadow-lg hover:shadow-xl transition-all duration-300">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mt-0.5 flex-shrink-0 shadow-md">
                            <span className="text-white text-lg font-bold">!</span>
                          </div>
                          <p className="text-blue-800 leading-relaxed font-medium flex-1">{equipment}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </StaggeredItem>
                ))}
              </div>
            </StaggeredAnimation>
          </div>
        </section>
      )}

      {/* Training Adjustments Section */}
      {trainingAdjustments.length > 0 && (
        <section className="py-12 md:py-20 bg-white">
          <div className="container mx-auto max-w-4xl px-4">
            <SlideUp>
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
                  훈련 참고 항목
                </h2>
                <p className="text-gray-600 text-lg">
                  기존 규칙이 표시한 일반적인 훈련 항목입니다. 개인별 운동 가능 여부는 전문가와 상의하세요.
                </p>
              </div>
            </SlideUp>
            
            <StaggeredAnimation staggerDelay={0.1}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {trainingAdjustments.map((adjustment: string, index: number) => (
                  <StaggeredItem key={index}>
                    <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200 shadow-lg hover:shadow-xl transition-all duration-300">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mt-0.5 flex-shrink-0 shadow-md">
                            <span className="text-white text-lg">⚡</span>
                          </div>
                          <p className="text-purple-800 leading-relaxed font-medium flex-1">{adjustment}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </StaggeredItem>
                ))}
              </div>
            </StaggeredAnimation>
          </div>
        </section>
      )}

      {/* Warning Signs Section */}
      {warningSigns.length > 0 && (
        <section className="py-12 md:py-20 bg-gradient-to-br from-red-50 to-orange-50">
          <div className="container mx-auto max-w-4xl px-4">
            <SlideUp>
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-extrabold text-red-900 mb-4">
                  통증이 생기면
                </h2>
                <p className="text-red-700 text-lg font-medium">
                  점수와 상관없이 아래 원칙을 지키세요. 다친 뒤 바로 응급 진료나 빠른 진료가 필요한 신호는{' '}
                  <a href="https://www.nhs.uk/conditions/sprains-and-strains/" target="_blank" rel="noopener noreferrer" className="underline">NHS 삐거나 접질림 안내</a>와{' '}
                  <Link href="/utility/injury-risk" className="underline">부상 예방 참고 점검 안내 페이지</Link>의 &lsquo;진료가 필요한 신호&rsquo;에서 확인하세요.
                </p>
              </div>
            </SlideUp>
            
            <StaggeredAnimation staggerDelay={0.1}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {warningSigns.map((sign: string, index: number) => (
                  <StaggeredItem key={index}>
                    <Alert className="bg-red-100 border-2 border-red-300 shadow-lg hover:shadow-xl transition-all duration-300">
                      <AlertTriangle className="h-5 w-5 text-red-600" />
                      <AlertDescription className="text-red-800 font-bold">
                        {sign}
                      </AlertDescription>
                    </Alert>
                  </StaggeredItem>
                ))}
              </div>
            </StaggeredAnimation>
          </div>
        </section>
      )}

      {/* Action Buttons Section */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto max-w-4xl px-4">
          <FadeIn>
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-8">
                다음 단계
              </h2>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                <Button
                  onClick={handleRetake}
                  variant="outline"
                  className="text-gray-900 bg-white border-2 border-gray-300 hover:border-red-500 px-8 py-4 text-lg font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <RotateCcw className="h-5 w-5 mr-2" />
                  다시 체크하기
                </Button>
                <Button
                  onClick={handleShare}
                  variant="outline"
                  className="text-gray-900 bg-white border-2 border-gray-300 hover:border-red-500 px-8 py-4 text-lg font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <Share2 className="h-5 w-5 mr-2" />
                  결과 공유하기
                </Button>
                <Button asChild className="bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white px-8 py-4 text-lg font-bold rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"><Link href="/utility/ntrp-test">
                    <ArrowRight className="h-5 w-5 mr-2" />
                    실력 테스트 하기
                  </Link></Button>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Related Links Section */}
      <section className="py-12 md:py-20 bg-gradient-to-br from-red-50 via-orange-50 to-amber-50">
        <div className="container mx-auto max-w-4xl px-4">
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
                    <CardContent className="p-6 text-center relative z-10">
                      <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                        <span className="text-3xl">🎾</span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">NTRP 실력 테스트</h3>
                      <p className="text-gray-600 text-sm">정확한 실력 측정</p>
                    </CardContent>
                  </Card>
                </Link>
              </StaggeredItem>
              
              <StaggeredItem>
                <Link href="/utility/string-tension">
                  <Card className="bg-white border-0 shadow-xl hover:shadow-2xl transition-all duration-500 group cursor-pointer overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-cyan-500 opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div>
                    <CardContent className="p-6 text-center relative z-10">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                        <span className="text-3xl">⚙️</span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">스트링 텐션 계산기</h3>
                      <p className="text-gray-600 text-sm">최적의 텐션 설정</p>
                    </CardContent>
                  </Card>
                </Link>
              </StaggeredItem>
              
              <StaggeredItem>
                <Link href="/tennis-rules-quiz">
                  <Card className="bg-white border-0 shadow-xl hover:shadow-2xl transition-all duration-500 group cursor-pointer overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div>
                    <CardContent className="p-6 text-center relative z-10">
                      <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                        <span className="text-3xl">📚</span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">테니스 규칙 퀴즈</h3>
                      <p className="text-gray-600 text-sm">규칙 이해도 체크</p>
                    </CardContent>
                  </Card>
                </Link>
              </StaggeredItem>
            </div>
          </StaggeredAnimation>
        </div>
      </section>

      <UtilityResultLinks
        title="다른 참고 도구 살펴보기"
        description="장비와 훈련 관련 일반 정보를 확인할 수 있습니다. 이 결과로 운동 가능 여부를 판단하지 마세요."
        source="injury-risk-result"
        links={[
          {
            href: '/utility/equipment-recommendation',
            title: '장비 선택 도구',
            description: '편안함 요구에 맞는 라켓과 스트링 선택지를 확인합니다.'
          },
          {
            href: '/utility/string-tension',
            title: '스트링 텐션 계산기',
            description: '스트링 텐션 선택지를 비교합니다.'
          },
          {
            href: '/utility/play-style-test',
            title: '플레이 스타일 테스트',
            description: '플레이 성향을 돌아보는 별도 자가점검입니다.'
          }
        ]}
      />
    </div>
  );
}

export default function InjuryRiskResult() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-amber-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-red-600 mx-auto mb-6"></div>
          <p className="text-gray-600 text-lg font-medium">결과를 로딩 중입니다...</p>
        </div>
      </div>
    }>
      <InjuryRiskResultContent />
    </Suspense>
  );
}
