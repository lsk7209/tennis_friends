'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Calendar, MapPin, ArrowLeft } from 'lucide-react';
import {
  courtBookingDemoToParams,
  DEMO_COURTS,
  DEMO_DURATIONS,
  DEMO_PLAYERS,
  DEMO_TIMES,
  getCourtBookingDemoIssue,
  localDateString,
  type CourtBookingDemoInput,
} from '@/lib/court-booking-demo';

type FormState = {
  court: string;
  date: string;
  time: string;
  duration: string;
  players: string;
  confirmedDemo: boolean;
};

export default function CourtBookingTest() {
  const router = useRouter();
  const today = useMemo(() => localDateString(), []);
  const [formData, setFormData] = useState<FormState>({
    court: '',
    date: '',
    time: '',
    duration: '1',
    players: '2',
    confirmedDemo: false,
  });
  const [issue, setIssue] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const problem = getCourtBookingDemoIssue(formData, today);
    if (problem) {
      setIssue(problem);
      return;
    }
    if (!formData.confirmedDemo) {
      setIssue('데모 화면임을 확인하는 칸에 체크해 주세요.');
      return;
    }
    setIssue(null);
    // 데모 입력은 어디에도 전송하거나 저장하지 않고, 고른 예시 일정만 결과 주소에 담아 이동한다.
    router.push(`/utility/court-booking/result?${courtBookingDemoToParams(formData as unknown as CourtBookingDemoInput)}`);
  };

  const update = (field: keyof FormState, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="container mx-auto max-w-4xl px-4 py-6">
          <div className="flex items-center gap-4">
            <Button asChild variant="ghost" size="sm"><Link href="/utility/court-booking">
                <ArrowLeft className="h-4 w-4 mr-2" aria-hidden="true" />
                뒤로가기
              </Link></Button>
            <div>
              <h1 className="text-2xl font-bold">코트 예약 흐름 데모</h1>
              <p className="text-gray-700">예시 코트로 단계를 체험하는 화면입니다. 입력한 정보는 전송·저장되지 않으며 실제 예약이나 결제가 진행되지 않습니다.</p>
              <p className="text-sm text-gray-700">실제 공공 테니스장 예약 방법은 지역마다 다릅니다. 서울시는 체육시설·회의실·문화행사 등 공공서비스 예약을 서울시 공공서비스예약(yeyak.seoul.go.kr)에서 받는다고 안내합니다({" "}<a href="https://news.seoul.go.kr/gov/archives/529543" target="_blank" rel="noopener noreferrer" className="underline">서울시 안내</a>). 다른 지역은 시·군·구 시설관리공단이나 구청 누리집을 확인하세요.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border-b">
        <div className="container mx-auto max-w-4xl px-4 py-4">
          <ol className="flex flex-wrap items-center gap-4 text-sm" aria-label="데모 단계">
            <li className="flex items-center gap-2 font-medium text-blue-700" aria-current="step">
              <span className="w-8 h-8 bg-blue-700 text-white rounded-full flex items-center justify-center font-semibold">1</span>
              예시 코트·일정 고르기
            </li>
            <li className="flex items-center gap-2 text-gray-600">
              <span className="w-8 h-8 bg-gray-300 text-gray-700 rounded-full flex items-center justify-center font-semibold">2</span>
              예시 결과 보기
            </li>
          </ol>
        </div>
      </div>

      <div className="container mx-auto max-w-4xl px-4 py-8">
        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" aria-hidden="true" />
                예시 코트 고르기
              </CardTitle>
            </CardHeader>
            <CardContent>
              <fieldset>
                <legend className="mb-3 text-sm text-gray-700">가상의 코트입니다. 위치·가격·빈자리 정보는 없습니다.</legend>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {DEMO_COURTS.map((court) => (
                    <label
                      key={court.id}
                      className={`flex cursor-pointer items-start gap-3 rounded-lg border-2 p-4 ${formData.court === court.id ? 'border-blue-600 bg-blue-50' : 'border-gray-200 bg-white'}`}
                    >
                      <input
                        type="radio"
                        name="court"
                        value={court.id}
                        checked={formData.court === court.id}
                        onChange={() => update('court', court.id)}
                        className="mt-1 h-4 w-4 accent-blue-700"
                      />
                      <span>
                        <span className="block font-medium">{court.name}</span>
                        <span className="block text-sm text-gray-700">{court.surface}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" aria-hidden="true" />
                날짜·시간·인원
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="date">날짜 *</Label>
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => update('date', e.target.value)}
                    min={today}
                  />
                </div>
                <div>
                  <Label id="time-label">시작 시간 *</Label>
                  <Select value={formData.time} onValueChange={(value) => update('time', value)}>
                    <SelectTrigger aria-labelledby="time-label">
                      <SelectValue placeholder="시간 선택" />
                    </SelectTrigger>
                    <SelectContent>
                      {DEMO_TIMES.map((time) => (
                        <SelectItem key={time} value={time}>{time}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label id="duration-label">이용 시간 *</Label>
                  <Select value={formData.duration} onValueChange={(value) => update('duration', value)}>
                    <SelectTrigger aria-labelledby="duration-label">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {DEMO_DURATIONS.map((option) => (
                        <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label id="players-label">인원 수</Label>
                <Select value={formData.players} onValueChange={(value) => update('players', value)}>
                  <SelectTrigger className="w-32" aria-labelledby="players-label">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {DEMO_PLAYERS.map((count) => (
                      <SelectItem key={count} value={count}>{count}명</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <Checkbox
                  id="confirm-demo"
                  checked={formData.confirmedDemo}
                  onCheckedChange={(checked) => update('confirmedDemo', !!checked)}
                />
                <div>
                  <Label htmlFor="confirm-demo" className="text-sm font-medium">
                    데모 화면임을 확인했습니다 *
                  </Label>
                  <p className="text-xs text-gray-600 mt-1">
                    이 화면은 이름·연락처를 묻지 않고, 고른 값을 외부 예약처나 결제사로 보내지 않습니다. 결제 단계도 없습니다.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div aria-live="polite">
            {issue && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm font-semibold text-red-800">{issue}</p>}
          </div>

          <div className="flex gap-4">
            <Button asChild variant="outline" className="flex-1"><Link href="/utility/court-booking">
                이전으로
              </Link></Button>
            <Button type="submit" className="flex-1 bg-blue-700 hover:bg-blue-800">
              예시 결과 보기
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
