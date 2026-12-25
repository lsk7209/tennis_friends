'use client';

import { Suspense, useMemo } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Home, CalendarIcon, RotateCcw } from 'lucide-react';
import {
  COURT_BOOKING_DEMO_VERSION,
  getDemoCourt,
  getDemoEndTime,
  getDurationLabel,
  parseCourtBookingDemoParams,
} from '@/lib/court-booking-demo';

function DemoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center gap-4">
      <dt className="text-gray-700">{label}</dt>
      <dd className="font-medium text-right">{value}</dd>
    </div>
  );
}

function CourtBookingResultContent() {
  const searchParams = useSearchParams();
  const input = useMemo(() => parseCourtBookingDemoParams(searchParams), [searchParams]);
  const court = input ? getDemoCourt(input.court) : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      <div className="bg-gradient-to-r from-green-700 to-blue-700 text-white py-16">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <CheckCircle className="h-12 w-12" aria-hidden="true" />
            <h1 className="text-4xl font-bold">예약 흐름 시뮬레이션 완료</h1>
          </div>
          <p className="text-xl opacity-95">
            아래 내용은 데모 화면 확인용 예시입니다.<br />
            실제 예약은 만들어지지 않았고, 실제 결제는 이루어지지 않았습니다.
          </p>
          <p className="mt-3 text-sm text-white">실제 공공 테니스장 예약 방법은 지역마다 다릅니다. 서울시는 체육시설·회의실·문화행사 등 공공서비스 예약을 서울시 공공서비스예약(yeyak.seoul.go.kr)에서 받는다고 안내합니다({" "}<a href="https://news.seoul.go.kr/gov/archives/529543" target="_blank" rel="noopener noreferrer" className="font-semibold text-white underline">서울시 안내</a>). 다른 지역은 시·군·구 시설관리공단이나 구청 누리집을 확인하세요.</p>
        </div>
      </div>

      <div className="container mx-auto max-w-4xl px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CalendarIcon className="h-5 w-5" aria-hidden="true" />
                고른 예시 일정
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {input && court ? (
                <dl className="space-y-4">
                  <div className="flex justify-between items-center gap-4">
                    <dt className="text-gray-700">예시 식별자</dt>
                    <dd className="text-right">
                      <Badge variant="secondary" className="font-mono">DEMO</Badge>
                      <span className="mt-1 block text-xs text-gray-600">실제 예약 번호가 아닙니다.</span>
                    </dd>
                  </div>
                  <DemoRow label="코트" value={`${court.name} · ${court.surface}`} />
                  <DemoRow label="날짜" value={input.date} />
                  <DemoRow label="시간" value={`${input.time} ~ ${getDemoEndTime(input.time, input.duration)} (${getDurationLabel(input.duration)})`} />
                  <DemoRow label="인원" value={`${input.players}명`} />
                  <div className="flex justify-between items-center gap-4">
                    <dt className="text-gray-700">상태</dt>
                    <dd><Badge className="bg-green-100 text-green-900">데모 결과 · 예약 아님</Badge></dd>
                  </div>
                </dl>
              ) : (
                <div className="space-y-3 text-sm leading-6">
                  <p className="font-semibold">표시할 예시 일정이 없습니다.</p>
                  <p className="text-gray-700">데모 화면에서 예시 코트와 일정을 고른 뒤 &lsquo;예시 결과 보기&rsquo;를 누르면 여기에 정리됩니다. 이 화면의 식별자는 실제 예약 번호가 아닙니다.</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>실제 예약과 다른 점</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm leading-6">
              <ul className="list-disc space-y-2 pl-5">
                <li>코트를 잡아 두거나 빈자리를 확인하지 않았습니다.</li>
                <li>가격 정보가 없고 결제 단계도 없습니다. 실제 결제는 이루어지지 않았습니다.</li>
                <li>고른 값은 이 화면 주소에만 담겼고 저장되지 않습니다.</li>
              </ul>
              <p className="pt-3 border-t text-gray-700">
                실제로 칠 코트는 운영 기관이나 시설의 공식 예약 창구에서 예약하고, 확정 안내와 취소·우천 규정을 확인하세요.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <Button asChild variant="outline" className="flex-1"><Link href="/utility/court-booking/test">
              <RotateCcw className="h-4 w-4 mr-2" aria-hidden="true" />
              데모 다시 하기
            </Link></Button>
          <Button asChild variant="outline" className="flex-1"><Link href="/">
              <Home className="h-4 w-4 mr-2" aria-hidden="true" />
              홈으로 가기
            </Link></Button>
          <Button asChild variant="outline" className="flex-1"><Link href="/utility">
              다른 유틸리티 보기
            </Link></Button>
        </div>
        <p className="mt-6 text-xs text-gray-600">{COURT_BOOKING_DEMO_VERSION}</p>
      </div>
    </div>
  );
}

export default function CourtBookingResult() {
  return (
    <Suspense fallback={<div className="container mx-auto max-w-4xl px-4 py-16 text-center text-gray-700">예시 결과를 불러오는 중입니다.</div>}>
      <CourtBookingResultContent />
    </Suspense>
  );
}
