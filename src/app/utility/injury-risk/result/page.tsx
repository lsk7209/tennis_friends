'use client';

import React, { Suspense, useMemo } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Shield, AlertTriangle, CheckCircle, RotateCcw, Share2 } from 'lucide-react';
import {
  calculateInjuryRisk,
  getRiskLevelInfo,
  INJURY_RISK_MAX_RAW_SCORE,
  NHS_HEATWAVE_URL,
  parseInjuryRiskParams,
  type InjuryRiskScoredAnswer,
} from '@/lib/injuryRiskCalc';
import UtilityResultLinks from '@/components/UtilityResultLinks';
import { AccessibleErrorState } from '@/components/AccessibleErrorState';

const NHS_SPRAINS_URL = 'https://www.nhs.uk/conditions/sprains-and-strains/';
const NHS_HEAT_EXHAUSTION_URL = 'https://www.nhs.uk/conditions/heat-exhaustion-heatstroke/';
const AHA_WARMUP_URL = 'https://www.heart.org/en/healthy-living/fitness/fitness-basics/warm-up-cool-down';

const levelStyles: Record<string, string> = {
  low: 'bg-green-100 text-green-900',
  medium: 'bg-yellow-100 text-yellow-900',
  high: 'bg-orange-100 text-orange-900',
  'very-high': 'bg-red-100 text-red-900',
};

function ItemList({ title, note, items }: { title: string; note: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold text-slate-900">{title}</h2>
      <p className="mt-1 text-sm leading-6 text-slate-600">{note}</p>
      <ul className="mt-4 space-y-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm leading-6 text-slate-800">
            <CheckCircle aria-hidden="true" className="mt-0.5 h-4 w-4 flex-shrink-0 text-slate-500" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ScoredAnswerList({ items, total, notScored }: { items: InjuryRiskScoredAnswer[]; total: number; notScored: string[] }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm" aria-labelledby="injury-scored-heading">
      <h2 id="injury-scored-heading" className="text-xl font-bold text-slate-900">점수를 올린 답과 가산점</h2>
      <p className="mt-1 text-sm leading-6 text-slate-600">
        편집 가산 규칙에서 0점보다 큰 가산점이 붙은 답을 모두 적었습니다. 이 점수를 더하면 위의 가산점 합계가 됩니다. 이런 조건이 부상을 일으킨다는 뜻은 아니며, 원인으로 확정할 수 없습니다.
      </p>
      {items.length === 0 ? (
        <p className="mt-4 text-sm leading-6 text-slate-800">가산점이 붙은 답이 없습니다.</p>
      ) : (
        <ul className="mt-4 divide-y divide-slate-100">
          {items.map((item) => (
            <li key={item.label} className="flex items-center justify-between gap-4 py-2 text-sm leading-6 text-slate-800">
              <span>{item.label}</span>
              <span className="font-semibold tabular-nums text-slate-900">+{item.points}점</span>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-3 border-t border-slate-200 pt-3 text-sm font-semibold text-slate-900">
        합계 {total}점 (최고 {INJURY_RISK_MAX_RAW_SCORE}점)
      </p>
      {notScored.length > 0 && (
        <p className="mt-2 text-sm leading-6 text-slate-600">점수에 더하지 않은 답: {notScored.join(', ')}</p>
      )}
      <p className="mt-2 text-xs leading-5 text-slate-500">이 목록의 답을 그 질문에서 가산점이 가장 낮은 답으로 바꾸면, 합계는 두 답의 점수 차이만큼 줄어듭니다. 대부분 질문은 가장 낮은 답이 0점이지만, 구력(가장 낮은 답 &lsquo;3-5년&rsquo;)과 코트 종류(가장 낮은 답 &lsquo;클레이코트&rsquo;)는 가장 낮은 답도 5점이라 그 줄은 0점이 되지 않습니다. 다른 답으로 바꿀 때 몇 점이 되는지는 점검 안내 페이지의 가산점 표에서 볼 수 있고, 0~100점 환산 점수는 합계 ÷ 215 × 100을 반올림한 값이라 합계와 같은 폭으로 바뀌지 않습니다.</p>
    </section>
  );
}

function InjuryRiskResultContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // 주소에는 고른 답만 담깁니다. 결과는 점검과 같은 규칙(src/lib/injuryRiskCalc.ts)으로 여기서 다시 계산합니다.
  const result = useMemo(() => {
    const input = parseInjuryRiskParams(searchParams);
    return input ? calculateInjuryRisk(input) : null;
  }, [searchParams]);

  const riskScore = result ? result.riskScore : Number.NaN;
  const hasValidResult = result !== null && Number.isFinite(riskScore) && riskScore >= 0 && riskScore <= 100;

  const handleRetake = () => {
    router.push('/utility/injury-risk/test');
  };

  const handleShare = () => {
    const url = 'https://tennisfrens.com/utility/injury-risk';
    if (navigator.share) {
      navigator
        .share({
          title: 'TennisFriends 부상 예방 참고 점검',
          text: '테니스 습관을 돌아보는 10개 질문 참고 점검입니다. 의료 진단은 아닙니다.',
          url,
        })
        .catch(() => undefined);
    } else {
      navigator.clipboard
        .writeText(url)
        .then(() => toast.success('점검 링크가 복사되었습니다.'))
        .catch(() => toast.error('링크 복사에 실패했습니다.'));
    }
  };

  if (!hasValidResult || !result) {
    return (
      <AccessibleErrorState
        title="결과를 불러올 수 없습니다"
        description="주소에 점검 답이 모두 들어 있지 않거나 선택지에 없는 값이 있습니다. 10개 질문에 다시 답해 주세요."
        actionLabel="다시 체크하기"
        onAction={handleRetake}
        className="bg-gradient-to-br from-red-50 via-orange-50 to-amber-50"
        icon={<AlertTriangle aria-hidden="true" className="mx-auto mb-4 h-14 w-14 text-red-600" />}
      />
    );
  }

  const riskInfo = getRiskLevelInfo(result.riskLevel);

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-amber-50">
      <section className="bg-gradient-to-br from-red-600 via-orange-600 to-amber-600 py-8 md:py-12">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <Badge className="mb-4 border border-white/30 bg-white/20 px-4 py-1.5 text-sm font-semibold text-white">
            <Shield aria-hidden="true" className="mr-2 inline h-4 w-4" />
            부상 예방 참고 점검 결과
          </Badge>
          <h1 className="text-3xl font-extrabold text-white md:text-4xl">입력한 답의 참고 점수</h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-orange-50">
            답마다 붙는 편집 기준 가산점을 더하고 최고 합계 {INJURY_RISK_MAX_RAW_SCORE}점을 100으로 놓고 환산한 값입니다. 부상 확률이나 진단이 아닙니다.
          </p>
        </div>
      </section>

      <div className="container mx-auto max-w-4xl space-y-6 px-4 py-10">
        <Card className="border-0 shadow-xl">
          <CardContent className="p-8 text-center">
            <p className="text-sm font-medium text-slate-600">100점 환산 참고 점수 · 부상 확률 아님</p>
            <p className="mt-2 text-6xl font-extrabold text-slate-900">{riskScore}</p>
            <p className="mt-2 text-sm text-slate-600">
              가산점 합계 {result.rawScore}점 / 최고 {INJURY_RISK_MAX_RAW_SCORE}점
            </p>
            <Badge className={`mt-4 px-4 py-2 text-base font-bold ${levelStyles[result.riskLevel] ?? ''}`}>
              표시 구간: {riskInfo.label}
            </Badge>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-700">{riskInfo.description}</p>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-600">
              구간 기준(편집 기준): 0~25점 낮음, 26~50점 보통, 51~75점 높음, 76~100점 매우 높음. 점수가 낮게 나와도 지금 아픈 곳이 있다면 안전하다는 뜻이 아닙니다.
            </p>
          </CardContent>
        </Card>

        <ScoredAnswerList
          items={result.scoredAnswers}
          total={result.rawScore}
          notScored={result.riskFactors.filter((factor) => factor.includes('점수에는 반영하지 않음'))}
        />
        <ItemList
          title="일반 참고 사항"
          note="입력 항목에 붙는 일반 안내입니다. 개인에게 맞춘 치료나 부상 예방 효과를 보장하지 않습니다. 기존 부상에 관한 결정은 의사나 물리치료사와 상의하세요."
          items={result.preventionTips}
        />
        {result.preventionTips.some((tip) => tip.includes('NHS 폭염 안내')) && (
          <p className="-mt-3 px-1 text-xs leading-5 text-slate-600">
            폭염 문장의 출처:{' '}
            <a href={NHS_HEATWAVE_URL} target="_blank" rel="noopener noreferrer" className="underline">NHS 폭염 대처 안내(Heatwave: how to cope in hot weather)</a>
            . NHS는 열사병 신호가 보이면 바로 응급 전화를 하라고 안내합니다(영국 999, 한국에서는 119). NHS가 드는 신호에는 시원한 곳에서 쉬고 몸을 식히며 물을 마신 뒤 30분이 지나서도 나아지지 않음, 몹시 높은 체온, 땀이 나지 않고 붉어 보일 수 있는 뜨거운 피부(피부색이 짙으면 붉은 기가 잘 보이지 않을 수 있음), 빠른 심장 박동, 빠른 호흡이나 숨참, 혼란과 몸을 잘 가누지 못함, 발작(온몸 경련), 의식 잃음이 있습니다. NHS는 직접 운전해 응급실에 가지 말라고 합니다. 도움을 기다리는 동안에는 시원하고 젖은 천으로 감싸거나, 부채질을 하거나, 찬물로 몸을 닦아 주라고 안내합니다. 기다리는 사이 의식을 잃으면 회복 자세로 눕히고 구급대에 알리며, 숨을 쉬지 않고 맥이 없으면 심폐소생술을 하라고 합니다.{' '}
            <a href={NHS_HEAT_EXHAUSTION_URL} target="_blank" rel="noopener noreferrer" className="underline">NHS 열탈진·열사병 안내</a>
          </p>
        )}
        <ItemList
          title="장비 참고 항목"
          note="장비 상태를 한번 확인해 볼 항목입니다. 부상 예방 효과를 보장하지 않습니다."
          items={result.equipmentRecommendations}
        />
        <ItemList
          title="훈련 참고 항목"
          note="일반적인 훈련 항목입니다. 개인별 운동 가능 여부는 이 결과로 판단하지 마세요."
          items={result.trainingAdjustments}
        />

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900">이번 주에 해 볼 한 가지</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-800">
            <li>위 &lsquo;점수를 올린 답과 가산점&rsquo; 가운데 이번 주에 바꿀 수 있는 것 하나만 고르세요. 예: 워밍업 추가, 한 번에 치는 시간 줄이기.</li>
            <li>
              워밍업과 쿨다운을 넣는다면, 미국심장협회(AHA)는 운동 전 5~10분 워밍업, 운동 후 5~10분 동안 걷는 속도를 줄이는 쿨다운과 10~30초씩 반동 없이 아프지 않은 스트레칭을 안내합니다.{' '}
              <a href={AHA_WARMUP_URL} target="_blank" rel="noopener noreferrer" className="underline">AHA 워밍업·쿨다운 안내</a>
            </li>
            <li>바꾼 뒤 다시 점검하면 어떤 답이 점수를 바꾸는지 확인할 수 있습니다. 점수가 내려갔다고 부상 위험이 줄었다는 뜻은 아닙니다.</li>
          </ol>
        </section>

        <section className="rounded-2xl border border-red-200 bg-red-50 p-6" aria-labelledby="injury-result-care-heading">
          <h2 id="injury-result-care-heading" className="text-xl font-bold text-red-900">통증이 생기면 (점수와 상관없이)</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-6 text-red-900">
            {result.warningSigns.map((sign) => (
              <li key={sign}>{sign}</li>
            ))}
          </ul>
          <p className="mt-3 text-sm leading-6 text-red-900">
            아래 내용은 영국 국민보건서비스 NHS의 삐거나 접질림(sprains and strains) 안내를 옮긴 것입니다. 한국에서는 119나 가까운 응급실, 병원을 이용하세요.{' '}
            <a href={NHS_SPRAINS_URL} target="_blank" rel="noopener noreferrer" className="underline">NHS 원문 보기</a>
          </p>
          <h3 className="mt-5 text-base font-semibold text-red-900">바로 응급 진료(119 또는 응급실)가 필요한 경우 — 하나라도 해당하면</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-red-900">
            <li>다칠 때 뚝 하는 소리를 들었다</li>
            <li>다친 부위의 모양이 변했거나 이상한 각도로 꺾여 있다</li>
            <li>다친 부위에 감각이 없거나, 따끔거리거나, 저리다</li>
            <li>다친 부위 주변 피부색이 파랗거나 회색으로 변하는 등 달라졌거나, 만지면 차갑다</li>
          </ul>
          <p className="mt-2 text-sm leading-6 text-red-900">
            NHS는 이 경우 뼈가 부러졌을 수 있어 엑스레이가 필요하다고 설명합니다. 직접 운전해서 가지 말고 다른 사람에게 데려다 달라고 하거나 구급차를 부르고, 복용 중인 약을 챙기세요.
          </p>
          <h3 className="mt-5 text-base font-semibold text-red-900">빨리 진료를 받아야 하는 경우 — 하나라도 해당하면</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-red-900">
            <li>매우 아프거나 통증이 점점 심해진다</li>
            <li>붓기나 멍이 많거나 점점 심해진다</li>
            <li>체중을 전혀 실을 수 없거나 몇 걸음 이상 걷지 못한다</li>
            <li>매우 뻣뻣하거나 움직이기 어렵다</li>
            <li>스스로 관리했는데도 나아지지 않는다</li>
            <li>체온이 매우 높거나, 덥거나 춥거나 떨린다 (NHS는 감염일 수 있다고 설명합니다)</li>
          </ul>
          <p className="mt-2 text-sm leading-6 text-red-900">
            NHS는 이 경우 111에 전화하거나 111 온라인(111 online)으로 도움을 받으라고 하고, 긴급 치료 센터(urgent treatment centre)로 가도 된다고 안내합니다. 한국에서는 당일 진료가 가능한 의원·병원을 이용하세요.
          </p>
          <p className="mt-3 text-sm leading-6 text-red-900">
            NHS는 처음 2~3일 동안 보호, 휴식, 얼음(최대 20분, 2~3시간마다), 압박, 높이 올리기(PRICE)를 안내하고, 처음 며칠은 뜨거운 찜질이나 목욕, 술, 마사지를 피하라고 합니다.
            스스로 관리해도 심해지거나 나아지지 않으면 진료를 받으세요.
          </p>
        </section>

        <section className="text-center">
          <h2 className="sr-only">다음 단계</h2>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Button onClick={handleRetake} variant="outline" className="border-2 border-gray-300 bg-white px-6 py-3 font-bold text-gray-900">
              <RotateCcw aria-hidden="true" className="mr-2 h-5 w-5" />
              다시 체크하기
            </Button>
            <Button onClick={handleShare} variant="outline" className="border-2 border-gray-300 bg-white px-6 py-3 font-bold text-gray-900">
              <Share2 aria-hidden="true" className="mr-2 h-5 w-5" />
              점검 링크 공유하기
            </Button>
            <Button asChild className="bg-red-600 px-6 py-3 font-bold text-white hover:bg-red-700">
              <Link href="/utility/injury-risk">점검 안내와 가산점 표 보기</Link>
            </Button>
          </div>
          <p className="mt-3 text-xs text-slate-500">공유하기는 결과가 아닌 점검 안내 페이지 링크만 보냅니다. 답은 이 페이지 주소에만 담기고 따로 저장하지 않습니다.</p>
        </section>

        <p className="text-xs leading-5 text-slate-500">
          참고한 자료: NHS 삐거나 접질림 안내, NHS 폭염 대처 안내와 열탈진·열사병 안내(야외를 고른 경우), 미국심장협회(AHA) 워밍업·쿨다운 안내. 2026년 12월 확인. 점수 가산 규칙과 구간은 TennisFriends 편집 기준입니다.
        </p>
      </div>

      <UtilityResultLinks
        title="다른 참고 도구 살펴보기"
        description="장비와 회복 관련 일반 정보를 확인할 수 있습니다. 이 결과로 운동 가능 여부를 판단하지 마세요."
        source="injury-risk-result"
        links={[
          {
            href: '/utility/recovery-routine-generator',
            title: '회복 체크리스트',
            description: '운동 뒤 회복 항목을 체크리스트로 정리합니다.'
          },
          {
            href: '/utility/equipment-recommendation',
            title: '장비 선택 도구',
            description: '입력한 조건에 맞는 라켓과 스트링 선택지를 비교합니다.'
          },
          {
            href: '/utility/string-tension',
            title: '스트링 텐션 계산기',
            description: '편집 기준으로 스트링 텐션 시작점을 계산합니다.'
          }
        ]}
      />
    </div>
  );
}

export default function InjuryRiskResult() {
  return (
    <Suspense fallback={
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-red-50 via-orange-50 to-amber-50">
        <p className="text-lg font-medium text-gray-600">결과를 불러오는 중입니다...</p>
      </div>
    }>
      <InjuryRiskResultContent />
    </Suspense>
  );
}
