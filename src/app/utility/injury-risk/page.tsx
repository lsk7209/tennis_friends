'use client';

import Link from 'next/link';
import { AlertTriangle, CheckCircle2, ClipboardList, Shield } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import FAQSection from '@/components/seo/FAQSection';
import SoftwareApplicationSchema from '@/components/seo/SoftwareApplicationSchema';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://tennisfrens.com';
const utilityUrl = `${siteUrl}/utility/injury-risk`;

const NHS_SPRAINS_URL = 'https://www.nhs.uk/conditions/sprains-and-strains/';
const AHA_WARMUP_URL = 'https://www.heart.org/en/healthy-living/fitness/fitness-basics/warm-up-cool-down';

const questionGroups = [
  { title: '나이', description: '나이대를 고릅니다. 16-17세, 40대, 50세 이상에 편집 가산점이 붙습니다.' },
  { title: '플레이 빈도와 시간', description: '주당 횟수(매일~월 1-2회)와 한 번에 치는 시간(1시간 미만~3시간 이상)을 고릅니다.' },
  { title: '경험과 부상 이력', description: '구력 구간과, 예전에 겪은 부상 하나(팔꿈치, 어깨, 무릎, 발목, 허리, 없음)를 고릅니다. 허리 부상은 가산점 규칙이 없어 점수에 더하지 않고 결과에 안내만 표시합니다.' },
  { title: '워밍업과 쿨다운', description: '경기 전후 준비 운동을 하지 않는지, 기본 스트레칭만 하는지, 체계적으로 하는지 고릅니다.' },
  { title: '장비와 환경', description: '라켓 사용 기간, 주로 치는 코트 종류, 실내인지 야외인지 고릅니다.' },
];

const scoreBands = [
  { range: '0~25점', label: '낮음' },
  { range: '26~50점', label: '보통' },
  { range: '51~75점', label: '높음' },
  { range: '76~100점', label: '매우 높음' },
];

const pointRows = [
  { item: '나이', points: '16-17세 10 · 18-39세 0 · 40대 25 · 50세 이상 35' },
  { item: '플레이 빈도', points: '매일 30 · 주 3회 15 · 주 2회 5 · 주 1회 0 · 월 1-2회 10' },
  { item: '한 번에 치는 시간', points: '1시간 미만 5 · 1-2시간 0 · 2-3시간 15 · 3시간 이상 25' },
  { item: '구력', points: '1년 미만 20 · 1-3년 10 · 3-5년 5 · 5년 이상 15' },
  { item: '부상 이력', points: '팔꿈치(테니스 엘보우) 25 · 어깨 20 · 무릎 20 · 발목 15 · 허리 0(반영 안 함) · 없음 0' },
  { item: '워밍업', points: '하지 않음 20 · 기본 스트레칭 10 · 체계적 0' },
  { item: '쿨다운', points: '하지 않음 15 · 기본 스트레칭 5 · 체계적 0' },
  { item: '라켓 사용 기간', points: '1년 미만 0 · 1-2년 5 · 2-3년 10 · 3년 이상 20' },
  { item: '코트 종류', points: '하드 15 · 클레이 5 · 그래스 10 · 혼합 10' },
  { item: '실내·야외', points: '실내 0 · 야외 10' },
];

const faqItems = [
  {
    question: '이 점검은 무엇을 계산하나요?',
    answer:
      '10개 질문에 대한 답마다 TennisFriends가 정한 가산점을 더하고(합계 10~215점), 나올 수 있는 최고 합계 215점을 100으로 놓고 0~100점으로 환산합니다. 환산 점수 0~25점 낮음, 26~50점 보통, 51~75점 높음, 76~100점 매우 높음으로 나눕니다. 가산점과 구간은 연구 자료에서 가져온 값이 아니라 편집 기준이므로, 부상 확률이나 개인별 위험도로 읽으면 안 됩니다.',
  },
  {
    question: '의학적 진단을 대신하나요?',
    answer:
      '아니요. 통증, 붓기, 부상 여부는 이 점수로 알 수 없습니다. 다친 곳이 있거나 통증이 계속되면 점수와 상관없이 의사나 물리치료사와 상담하세요.',
  },
  {
    question: '경기 중에 아프면 어떻게 하나요?',
    answer:
      '그날은 경기를 멈추고 쉬세요. NHS는 삐거나 접질린 경우 처음 2~3일 동안 보호, 휴식, 얼음, 압박, 높이 올리기(PRICE)를 안내하고, 처음 며칠은 열, 술, 마사지를 피하라고 합니다. 다칠 때 뚝 하는 소리를 들었거나, 다친 부위 모양이 변했거나, 감각이 없거나 따끔거리거나 저리거나, 피부색이 파랗거나 회색으로 변하는 등 달라졌거나 만지면 차가우면 바로 응급 진료(119 또는 응급실)가 필요합니다.',
  },
  {
    question: '허리 부상을 골랐는데 점수가 그대로예요.',
    answer:
      '맞습니다. 허리 부상 이력은 근거로 삼을 가산 규칙이 없어 점수에 더하지 않습니다. 결과 화면에 허리 부상 이력과 "통증이 다시 생기면 그날은 멈추고 진료 받기" 안내만 표시됩니다. 허리 통증이 있다면 점수와 상관없이 의사나 물리치료사와 상담하세요.',
  },
  {
    question: '언제 다시 점검하면 좋나요?',
    answer:
      '연습량을 갑자기 늘리기 전, 라켓이나 주로 치는 코트가 바뀐 뒤, 워밍업 습관을 바꾼 뒤처럼 입력값이 달라졌을 때 다시 해 보면 어떤 항목이 점수를 바꾸는지 확인할 수 있습니다.',
  },
];

export default function InjuryRiskPage() {
  return (
    <>
      <SoftwareApplicationSchema
        name="테니스 부상 예방 참고 점검"
        description="나이, 플레이 빈도와 시간, 구력, 부상 이력, 워밍업과 쿨다운, 라켓 사용 기간, 코트 종류, 실내외 여부에 편집 가산점을 더하고 0~100점으로 환산해 참고 점수와 일반 안내를 보여주는 자가 점검입니다. 허리 부상 이력은 점수에 더하지 않습니다. 진단이나 부상 확률 예측이 아닙니다."
        url={utilityUrl}
        applicationCategory="HealthApplication"
        featureList={['10개 질문 자가 점검', '편집 가산점 합계를 0~100점으로 환산해 4단계 구간 표시', '입력 항목별 일반 참고 안내', '통증 시 진료가 필요한 신호 안내']}
        offers={{ price: '0', priceCurrency: 'KRW' }}
      />

      <div className="min-h-screen bg-[linear-gradient(180deg,_#fff7ed_0%,_#ffffff_34%,_#f8fafc_100%)]">
        {/* 의료 면책 고지 */}
        <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 lg:px-8">
          <div className="rounded-xl border-l-4 border-red-500 bg-red-50 p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-bold text-red-900 text-sm">의료 면책 고지</p>
                <p className="text-sm text-red-800 mt-1">
                  본 도구는 교육 및 참고 목적이며 의학적 진단을 대체하지 않습니다. 점수는 부상 확률이 아니라 편집 기준으로 더한 참고값입니다.
                  실제 통증이나 부상이 의심되면 점수와 상관없이 의사 또는 물리치료사와 상담하세요.
                </p>
              </div>
            </div>
          </div>
        </div>

        <section className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="rounded-[32px] bg-gradient-to-r from-red-600 to-orange-500 px-8 py-10 text-white shadow-xl">
              <Badge className="bg-white/15 text-white hover:bg-white/15">부상 예방 참고 점검</Badge>
              <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">테니스 습관 돌아보기: 부상 예방 참고 점검</h1>
              <p className="mt-4 max-w-3xl text-lg leading-8 text-orange-50">
                10개 질문에 답하면 플레이량, 준비 운동, 장비와 환경 가운데 어떤 입력이 점수를 올렸는지 보여줍니다.
                점수는 편집 기준으로 더한 참고값이며, 개인별 부상 위험을 예측하거나 운동해도 되는지 판단하지 않습니다.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Button asChild size="lg" className="bg-white text-red-600 hover:bg-orange-50"><Link href="/utility/injury-risk/test">
                    <Shield className="mr-2 h-5 w-5" />
                    10개 질문 점검 시작
                  </Link></Button>
                <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10"><Link href="/utility/recovery-routine-generator">
                    회복 체크리스트 보기
                  </Link></Button>
              </div>
            </div>

            <section className="mt-10" aria-labelledby="injury-questions-heading">
              <h2 id="injury-questions-heading" className="text-2xl font-semibold text-slate-900">점검에서 묻는 것</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                신발 상태, 스트링 텐션, 수면, 현재 통증 정도는 묻지 않습니다. 아래 다섯 묶음만 점수에 들어가며, 그중 허리 부상 이력은 점수에 더하지 않습니다.
              </p>
              <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-5">
                {questionGroups.map((group) => (
                  <Card key={group.title} className="border-slate-200 bg-white shadow-sm">
                    <CardContent className="p-6">
                      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-slate-100">
                        <ClipboardList className="h-5 w-5 text-slate-600" />
                      </div>
                      <h3 className="text-lg font-semibold text-slate-900">{group.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-600">{group.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            <section className="mt-10 rounded-[28px] border border-slate-200 bg-white px-8 py-8 shadow-sm" aria-labelledby="injury-score-heading">
              <h2 id="injury-score-heading" className="text-2xl font-semibold text-slate-900">점수 읽는 법</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                답마다 붙는 가산점을 단순히 더한 뒤(합계 10~215점), 나올 수 있는 최고 합계 215점을 100으로 놓고 0~100점으로 환산해 보여줍니다.
                예를 들어 40대, 주 3회, 한 번에 2-3시간, 구력 1-3년, 부상 이력 없음, 기본 스트레칭 워밍업·쿨다운, 라켓 1-2년, 하드코트, 야외라면 가산점 합계 110점, 환산 점수 51점(높음)입니다.
                가산점의 크기와 구간은 TennisFriends 편집 기준이며 연구로 검증된 가중치가 아닙니다.
              </p>
              <div className="mt-6 overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-700">
                  <caption className="mb-2 text-left text-sm text-slate-500">답별 가산점 (편집 기준, 근거 자료 없음)</caption>
                  <thead>
                    <tr className="border-b border-slate-200">
                      <th scope="col" className="py-2 pr-4 font-semibold">질문</th>
                      <th scope="col" className="py-2 font-semibold">답별 가산점</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pointRows.map((row) => (
                      <tr key={row.item} className="border-b border-slate-100 align-top">
                        <th scope="row" className="py-2 pr-4 font-medium">{row.item}</th>
                        <td className="py-2">{row.points}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                나이, 코트 종류, 라켓 사용 기간 같은 항목의 가산점은 이런 조건이 부상을 일으킨다는 뜻이 아닙니다. 어떤 입력이 점수를 바꾸는지 보여주기 위한 편집 규칙입니다.
              </p>
              <div className="mt-6 overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-700">
                  <caption className="mb-2 text-left text-sm text-slate-500">100점 환산 참고 점수 구간 (편집 기준)</caption>
                  <thead>
                    <tr className="border-b border-slate-200">
                      <th scope="col" className="py-2 pr-4 font-semibold">환산 점수</th>
                      <th scope="col" className="py-2 font-semibold">표시 구간</th>
                    </tr>
                  </thead>
                  <tbody>
                    {scoreBands.map((band) => (
                      <tr key={band.range} className="border-b border-slate-100">
                        <td className="py-2 pr-4">{band.range}</td>
                        <td className="py-2">{band.label}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                결과 화면에는 환산 점수와 구간, 점수를 올린 입력 항목, 일반 참고 사항, 장비와 훈련 참고 항목이 나오고, 점수와 상관없이 "플레이 중 통증이 생기면 그날은 멈추기" 안내와 NHS 진료 신호 링크가 함께 나옵니다.
                점수가 낮게 나와도 지금 아픈 곳이 있다면 안전하다는 뜻이 아닙니다.
              </p>
            </section>

            <section className="mt-10 rounded-[28px] bg-slate-900 px-8 py-8 text-white shadow-xl" aria-labelledby="injury-actions-heading">
              <h2 id="injury-actions-heading" className="text-2xl font-semibold">점검 후 바로 할 일</h2>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                <div>
                  <div className="flex items-center gap-2 text-slate-300"><CheckCircle2 className="h-4 w-4" />점수를 올린 항목 하나 고르기</div>
                  <p className="mt-2 text-sm leading-6 text-slate-300">결과에 나온 항목 중 이번 주에 바꿀 수 있는 것 하나만 정하세요. 예: 워밍업 추가, 한 번에 치는 시간 줄이기.</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-slate-300"><CheckCircle2 className="h-4 w-4" />워밍업과 쿨다운 넣기</div>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    미국심장협회(AHA)는 운동 전 5~10분 워밍업, 운동 후 5~10분 동안 걷는 속도를 줄이는 쿨다운과 10~30초씩 반동 없이 아프지 않은 스트레칭을 안내합니다.{' '}
                    <a href={AHA_WARMUP_URL} target="_blank" rel="noopener noreferrer" className="underline">AHA 워밍업·쿨다운 안내</a>
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-slate-300"><CheckCircle2 className="h-4 w-4" />아프면 그날은 멈추기</div>
                  <p className="mt-2 text-sm leading-6 text-slate-300">경기 중 통증이 생기면 점수와 상관없이 그날 플레이를 멈추세요. 아래 신호가 있으면 진료를 받으세요.</p>
                </div>
              </div>
            </section>

            <section className="mt-10 rounded-[28px] border border-red-200 bg-red-50 px-8 py-8" aria-labelledby="injury-care-heading">
              <h2 id="injury-care-heading" className="text-2xl font-semibold text-red-900">진료가 필요한 신호 (NHS 안내)</h2>
              <p className="mt-2 text-sm leading-6 text-red-900">
                아래 내용은 영국 국민보건서비스 NHS의 삐거나 접질림(sprains and strains) 안내를 옮긴 것입니다. 한국에서는 119나 가까운 응급실, 병원을 이용하세요.{' '}
                <a href={NHS_SPRAINS_URL} target="_blank" rel="noopener noreferrer" className="underline">NHS 원문 보기</a>
              </p>
              <h3 className="mt-6 text-lg font-semibold text-red-900">바로 응급 진료(119 또는 응급실)가 필요한 경우 — 하나라도 해당하면</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-red-900">
                <li>다칠 때 뚝 하는 소리를 들었다</li>
                <li>다친 부위의 모양이 변했거나 이상한 각도로 꺾여 있다</li>
                <li>다친 부위에 감각이 없거나, 따끔거리거나, 저리다</li>
                <li>다친 부위 주변 피부색이 파랗거나 회색으로 변하는 등 달라졌거나, 만지면 차갑다</li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-red-900">
                NHS는 이 경우 뼈가 부러졌을 수 있어 엑스레이가 필요하다고 설명합니다. 직접 운전해서 가지 말고 다른 사람에게 데려다 달라고 하거나 구급차를 부르고, 복용 중인 약을 챙기세요.
              </p>
              <h3 className="mt-6 text-lg font-semibold text-red-900">빨리 진료를 받아야 하는 경우 — 하나라도 해당하면</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-red-900">
                <li>매우 아프거나 통증이 점점 심해진다</li>
                <li>붓기나 멍이 많거나 점점 심해진다</li>
                <li>체중을 전혀 실을 수 없거나 몇 걸음 이상 걷지 못한다</li>
                <li>매우 뻣뻣하거나 움직이기 어렵다</li>
                <li>스스로 관리했는데도 나아지지 않는다</li>
                <li>체온이 매우 높거나, 덥거나 춥거나 떨린다 (NHS는 감염일 수 있다고 설명합니다)</li>
              </ul>
              <p className="mt-4 text-sm leading-6 text-red-900">
                NHS는 처음 2~3일 동안 보호, 휴식, 얼음(최대 20분, 2~3시간마다), 압박, 높이 올리기(PRICE)를 안내하고, 처음 며칠은 뜨거운 찜질이나 목욕, 술, 마사지를 피하라고 합니다.
                스스로 관리해도 심해지거나 나아지지 않으면 진료를 받으세요.
              </p>
            </section>

            <section className="mt-10">
              <FAQSection items={faqItems} id="injury-risk-faq" title="자주 묻는 질문" />
            </section>

            <p className="mt-8 text-xs leading-5 text-slate-500">
              참고한 자료: NHS 삐거나 접질림 안내, 미국심장협회(AHA) 워밍업·쿨다운 안내. 2026년 12월 확인. 점수 가산 규칙은 TennisFriends 편집 기준입니다.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
