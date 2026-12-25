"use client";

import Link from 'next/link';
import { BookOpen, CheckCircle2, ClipboardList, Target, Video } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const highlights = [
  {
    title: '직접 찍고 직접 봅니다',
    description: '이 페이지는 영상을 올리거나 자동으로 분석하지 않습니다. 휴대폰으로 찍은 영상을 직접 돌려 보며 확인할 점을 정리해 둔 안내입니다.',
    icon: <Video className="h-5 w-5 text-violet-600" />,
  },
  {
    title: '한 번에 한 가지만',
    description: '아래 네 가지(준비 자세, 옆으로 서기, 타점, 마무리) 중 오늘 볼 항목을 하나만 정하고 같은 장면을 여러 번 보는 편이 정리하기 쉽습니다.',
    icon: <Target className="h-5 w-5 text-violet-600" />,
  },
  {
    title: '메모로 남기기',
    description: '본 내용은 아래 표처럼 짧게 적어 두고, 다음 연습에서 한 가지만 바꿔 다시 찍어 비교하세요.',
    icon: <ClipboardList className="h-5 w-5 text-violet-600" />,
  },
];

const checkpoints = [
  { label: '준비 자세', question: '상대가 치기 전에 라켓을 몸 앞에 두고 움직일 준비가 되어 있는지' },
  { label: '옆으로 서기', question: '공이 오기 전에 몸을 옆으로 돌려 준비하고 있는지' },
  { label: '타점', question: '공을 몸 바로 앞이 아니라 몸 옆쪽 조금 앞에서 맞히는지, 몸 뒤쪽으로 밀려 늦게 맞히지 않는지' },
  { label: '마무리', question: '맞힌 뒤 스윙을 끝까지 이어 편한 자세로 끝내는지' },
];

export default function SwingAnalyzerPage() {
  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,_#f5f3ff_0%,_#ffffff_35%,_#f8fafc_100%)]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <section className="rounded-[32px] bg-gradient-to-r from-violet-600 to-indigo-500 px-8 py-10 text-white shadow-xl">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">스윙 영상 셀프 복기 가이드</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-violet-50">
            직접 찍은 스윙 영상을 볼 때 무엇부터 확인할지 정리한 읽기용 안내입니다. 영상 업로드나 자동 분석 기능은 없으며,
            판단은 영상을 보는 본인이나 코치가 합니다.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button asChild size="lg" className="bg-white text-violet-600 hover:bg-violet-50"><Link href="/utility/match-video-review-template">
                영상 리뷰 템플릿 보기
              </Link></Button>
          </div>
        </section>

        <section className="mt-10 grid gap-6 md:grid-cols-3">
          {highlights.map((item) => (
            <Card key={item.title} className="border-slate-200 bg-white shadow-sm">
              <CardContent className="p-6">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-slate-100">{item.icon}</div>
                <h2 className="text-lg font-semibold text-slate-900">{item.title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </section>

        <section className="mt-10 rounded-[28px] bg-slate-900 px-8 py-8 text-white shadow-xl">
          <h2 className="text-2xl font-semibold">영상에서 확인할 네 가지</h2>
          <p className="mt-2 text-sm text-slate-300">아래 항목은 포핸드 기준입니다. 백핸드나 서브 영상에는 그대로 맞지 않을 수 있습니다.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-4">
            {checkpoints.map((item) => (
              <div key={item.label}>
                <p className="text-sm text-slate-300">{item.label}</p>
                <p className="mt-2 font-semibold">{item.question}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm leading-6 text-slate-300">
            이 네 항목은 영국테니스협회(LTA)의 포핸드 안내 순서(준비 자세, 옆으로 서기, 몸 앞에서 맞히기, 끝까지 스윙하기)를 따랐습니다.
            미국테니스협회(USTA)의 포핸드 기초 안내도 공을 몸 바로 앞이 아니라 몸 옆쪽 조금 앞에서 맞히라고 설명합니다.
          </p>
          <ul className="mt-3 space-y-1 text-sm">
            <li>
              <a
                href="https://www.lta.org.uk/play/tennis-tips-and-techniques/how-to-play-a-tennis-forehand/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-violet-200 underline"
              >
                LTA, How to play a tennis forehand
              </a>
            </li>
            <li>
              <a
                href="https://www.usta.com/en/home/improve/tips-and-instruction/national/learning-the-basics--forehand.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-violet-200 underline"
              >
                USTA, Tennis 101: The Forehand
              </a>
            </li>
          </ul>
        </section>

        <section className="mt-10 rounded-[28px] bg-white px-8 py-8 shadow-sm border border-slate-200">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-violet-600" />
            <h2 className="text-2xl font-semibold text-slate-900">찍을 때 (편집부 제안)</h2>
          </div>
          <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-700 list-disc pl-5">
            <li>정면에서 한 번, 옆에서 한 번 찍으면 타점의 앞뒤 위치와 몸의 방향을 나눠 보기 쉽습니다.</li>
            <li>휴대폰을 고정해 머리부터 발까지, 공이 맞는 순간까지 화면에 들어오게 하세요.</li>
            <li>느린 재생이나 일시정지가 되는 기본 영상 앱으로 충분합니다.</li>
            <li>볼 때는 한 번은 보통 속도로 전체를 보고, 그다음 느린 재생으로 준비 자세 → 옆으로 서기 → 타점 → 마무리 순서로 장면마다 멈춰 보세요.</li>
            <li>다른 사람이 화면에 나온다면 찍기 전에 동의를 받고, 공유할 때도 다시 확인하세요.</li>
          </ul>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-left text-sm border border-slate-200">
              <caption className="mb-2 text-left text-sm text-slate-500">복기 메모 예시 (종이나 메모 앱에 옮겨 적어 쓰세요)</caption>
              <thead className="bg-slate-50">
                <tr>
                  <th scope="col" className="p-3 border-b">날짜</th>
                  <th scope="col" className="p-3 border-b">찍은 방향</th>
                  <th scope="col" className="p-3 border-b">오늘 본 항목</th>
                  <th scope="col" className="p-3 border-b">보인 것</th>
                  <th scope="col" className="p-3 border-b">다음에 바꿀 한 가지</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" className="p-3 font-medium text-slate-900">예: 연습일</th>
                  <td className="p-3">옆</td>
                  <td className="p-3">타점</td>
                  <td className="p-3">빠른 공에서 타점이 몸 뒤쪽으로 밀리는 장면이 많음</td>
                  <td className="p-3">준비를 더 일찍 시작하기</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-10">
          <Card className="border-0 bg-violet-50 shadow-sm">
            <CardContent className="flex flex-col gap-4 p-8 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="flex items-center gap-2 text-violet-700">
                  <CheckCircle2 className="h-5 w-5" />
                  <p className="font-semibold">혼자 판단하기 어렵다면</p>
                </div>
                <p className="mt-2 text-sm leading-6 text-violet-900">영상과 메모를 레슨 때 코치에게 보여 주면 무엇을 먼저 고칠지 함께 정하기 쉽습니다.</p>
              </div>
              <Button asChild className="bg-violet-600 text-white hover:bg-violet-700"><Link href="/utility/match-video-review-template">복기 템플릿 보기</Link></Button>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
