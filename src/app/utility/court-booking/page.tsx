"use client";

import Link from "next/link";
import { CalendarDays, Info, ListChecks } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { COURT_BOOKING_DEMO_VERSION, DEMO_COURTS } from "@/lib/court-booking-demo";

const steps = [
  { step: "1. 예시 코트 고르기", what: "예시 코트 A·B·C 가운데 하나를 고릅니다.", note: "실제 테니스장이 아니며 위치·가격·빈자리 정보가 없습니다." },
  { step: "2. 날짜·시간·인원 고르기", what: "오늘 이후 날짜, 06:00~22:00 사이 30분 단위 시작 시간, 30분~2시간 이용 시간, 1~4명을 고릅니다.", note: "빠진 항목이 있으면 다음 단계로 넘어가지 않고 무엇이 빠졌는지 알려 줍니다." },
  { step: "3. 예시 결과 보기", what: "고른 코트·날짜·시간과 끝나는 시간을 한 화면에 정리해 보여 줍니다.", note: "예약 번호·결제·확정 안내는 만들지 않습니다." },
];

const checklist = [
  "예약은 운영 기관이나 시설의 공식 예약 창구에서 하고, 예약 확정 문자·메일이나 화면을 받았는지 확인합니다.",
  "취소·변경 가능 시간과 환불 기준을 예약 전에 읽어 둡니다.",
  "비나 눈이 오는 날 실외 코트를 어떻게 처리하는지(자동 취소, 일정 변경 등) 시설 안내를 확인합니다.",
  "이용 시간에 정리·인계 시간이 포함되는지, 몇 명까지 들어갈 수 있는지 확인합니다.",
  "함께 칠 사람들에게 날짜·시작 시간·끝나는 시간·코트 번호를 한 번에 공유합니다.",
];

export default function Page() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <section className="grid gap-6">
        <Card className="border-blue-100 bg-gradient-to-br from-blue-50 via-white to-green-50">
          <CardHeader>
            <Badge className="w-fit bg-blue-700 text-white">예약 흐름 데모</Badge>
            <h1 className="mt-3 text-4xl font-semibold leading-none">
              코트 예약 흐름 데모
            </h1>
            <p className="text-base leading-7 text-muted-foreground">
              예시 코트로 코트 고르기부터 예시 결과 확인까지, 예약 흐름을 체험하는 데모 페이지입니다.
              실제 테니스장·가격·빈자리와 연결되지 않고, 입력한 내용은 어디에도 전송·저장되지 않으며 실제 예약이나 결제가 진행되지 않습니다.
            </p>
            <p className="text-sm text-gray-700">실제 공공 테니스장 예약 방법은 지역마다 다릅니다. 서울시는 체육시설·회의실·문화행사 등 공공서비스 예약을 서울시 공공서비스예약(yeyak.seoul.go.kr)에서 받는다고 안내합니다({" "}<a href="https://news.seoul.go.kr/gov/archives/529543" target="_blank" rel="noopener noreferrer" className="underline">서울시 안내</a>). 다른 지역은 시·군·구 시설관리공단이나 구청 누리집을 확인하세요.</p>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            <Button asChild className="bg-blue-700 hover:bg-blue-800"><Link href="/utility/court-booking/test">
                <CalendarDays className="mr-2 h-4 w-4" aria-hidden="true" />
                데모 시작하기
              </Link></Button>
          </CardContent>
        </Card>

        <section aria-labelledby="demo-courts-heading">
          <h2 id="demo-courts-heading" className="text-2xl font-semibold">데모에 나오는 예시 코트</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">이름과 코트 종류만 있는 가상의 코트입니다. 위치·가격·예약 가능 여부는 일부러 넣지 않았습니다.</p>
          <ul className="mt-4 grid gap-4 md:grid-cols-3">
            {DEMO_COURTS.map((court) => (
              <li key={court.id}>
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle className="text-xl">{court.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm leading-6 text-muted-foreground">{court.surface}</CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="demo-steps-heading">
          <h2 id="demo-steps-heading" className="text-2xl font-semibold">데모가 실제로 하는 일</h2>
          <div className="mt-4 overflow-x-auto rounded-xl border bg-white">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">코트 예약 흐름 데모의 단계별 동작</caption>
              <thead className="bg-slate-50">
                <tr>
                  <th scope="col" className="p-3 font-semibold">단계</th>
                  <th scope="col" className="p-3 font-semibold">화면에서 하는 일</th>
                  <th scope="col" className="p-3 font-semibold">알아 둘 점</th>
                </tr>
              </thead>
              <tbody>
                {steps.map((row) => (
                  <tr key={row.step} className="border-t">
                    <th scope="row" className="p-3 font-medium">{row.step}</th>
                    <td className="p-3">{row.what}</td>
                    <td className="p-3">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <Info className="h-5 w-5 text-blue-700" aria-hidden="true" />
                이 데모가 하지 않는 것
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc space-y-2 pl-5 text-sm leading-6">
                <li>실제 코트를 찾거나 빈자리를 확인하지 않습니다.</li>
                <li>가격을 보여 주거나 비교하지 않고, 결제를 받지 않습니다.</li>
                <li>이름·연락처를 묻지 않습니다. 결과 화면 주소에는 고른 예시 코트와 일정만 담깁니다.</li>
                <li>예약 번호나 확정 문자를 만들지 않습니다.</li>
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <ListChecks className="h-5 w-5 text-blue-700" aria-hidden="true" />
                실제로 코트를 예약할 때 확인할 것
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="list-decimal space-y-2 pl-5 text-sm leading-6">
                {checklist.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
              <p className="mt-3 text-xs leading-5 text-muted-foreground">시설마다 규정이 다르므로 위 항목은 확인할 질문 목록이며, 특정 시설의 규정이 아닙니다.</p>
            </CardContent>
          </Card>
        </div>

        <p className="text-xs text-muted-foreground">{COURT_BOOKING_DEMO_VERSION}</p>
      </section>
    </div>
  );
}
