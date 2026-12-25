"use client";

import { useMemo, useState } from 'react';
import { Brain, CheckCircle2, Shield, Swords, Target } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

type Style = 'aggressive' | 'defensive' | 'all-court' | 'net-rusher';
type Mental = 'stable' | 'average' | 'shaky';
type CopyState = 'idle' | 'copied' | 'failed';

const STYLE_LABELS: Record<Style, string> = {
  aggressive: '공격형 베이스라이너',
  defensive: '수비형 베이스라이너',
  'all-court': '올코트 플레이어',
  'net-rusher': '네트 러셔',
};

const MENTAL_LABELS: Record<Mental, string> = {
  stable: '안정적',
  average: '보통',
  shaky: '압박에 흔들림',
};


export default function OpponentAnalyzerPage() {
  const [name, setName] = useState('');
  const [style, setStyle] = useState<Style>('aggressive');
  const [strength, setStrength] = useState(3);
  const [weakness, setWeakness] = useState('백핸드');
  const [mental, setMental] = useState<Mental>('average');
  const [copyState, setCopyState] = useState<CopyState>('idle');

  const analysis = useMemo(() => {
    const plan: string[] = [];
    const cautions: string[] = [];

    if (style === 'aggressive') {
      plan.push('리턴과 첫 두 샷에서 깊이를 먼저 확보해 상대의 선공 타이밍을 늦추세요.');
      plan.push('높은 볼이나 느린 볼을 섞어 상대가 같은 리듬으로 치지 못하게 해 보세요.');
    }
    if (style === 'defensive') {
      plan.push('코스를 자주 바꾸기보다 짧은 볼을 만들어 앞으로 끌어내는 전개가 좋습니다.');
      plan.push('무리한 위닝샷보다 패턴 누적으로 흔드는 편이 안정적입니다.');
    }
    if (style === 'all-court') {
      plan.push('한 가지 패턴만 고집하지 말고, 서브 후 첫 샷 방향을 다양하게 가져가세요.');
      plan.push('네트 접근 시도를 예상해 패싱샷 준비를 미리 해두는 편이 좋습니다.');
    }
    if (style === 'net-rusher') {
      plan.push('로브와 낮은 패싱샷을 번갈아 써서 네트 접근 타이밍을 흔드세요.');
      plan.push('서브 리턴을 낮게 발밑으로 보내 첫 발리를 어렵게 만드는 시도를 해 보세요.');
    }

    const weaknessText = weakness.trim();
    if (weaknessText) {
      plan.push(`${weaknessText} 쪽으로 여러 번 보내 보며 실제 약점인지 초반에 먼저 확인하세요.`);
    }

    if (mental === 'shaky') {
      plan.push('실수를 서두르지 말고 랠리를 한두 번 더 이어 가며, 듀스 같은 접전에서 상대가 서두르는지 지켜보세요.');
    }

    if (strength >= 4) {
      cautions.push('상대 강도가 높은 편이므로 무리한 하이리스크 샷 비중을 줄이는 편이 좋습니다.');
    }
    if (mental === 'stable') {
      cautions.push('멘탈이 안정적인 타입이면 초반에 흔들리지 않았다고 바로 플랜을 바꾸지 않는 편이 좋습니다.');
    }

    return { plan, cautions };
  }, [mental, strength, style, weakness]);

  const handleCopy = async () => {
    const lines = [
      `상대: ${name.trim() || '미입력'}`,
      `스타일: ${STYLE_LABELS[style]} / 체감 강도: ${strength}/5 / 멘탈: ${MENTAL_LABELS[mental]}`,
      '추천 플랜:',
      ...analysis.plan.map((item) => `- ${item}`),
      ...(analysis.cautions.length > 0 ? ['주의 포인트:', ...analysis.cautions.map((item) => `- ${item}`)] : []),
    ];
    try {
      if (!navigator.clipboard) throw new Error('clipboard unavailable');
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopyState('copied');
    } catch {
      setCopyState('failed');
    }
  };

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,_#f5f3ff_0%,_#ffffff_34%,_#f8fafc_100%)]">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <section className="rounded-[32px] bg-gradient-to-r from-violet-600 to-indigo-500 px-8 py-10 text-white shadow-xl">
          <Badge className="bg-white/15 text-white hover:bg-white/15">상대 분석</Badge>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">상대 스타일에 맞는 경기 플랜 만들기</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-violet-50">
            상대를 다 알 수는 없으니, 초반 몇 게임 동안 무엇을 시험해 볼지 정해 두는 것이 목적입니다.
            고른 스타일·강도·멘탈과 적은 약점에 따라 미리 써 둔 편집부 문장을 골라 보여 줍니다. 상대를 실제로 분석하거나 승률을 예측하지 않으며, 입력값은 저장하지 않습니다.
          </p>
        </section>

        <section className="mt-8 grid gap-8 lg:grid-cols-[340px_minmax(0,1fr)]">
          <Card className="border-slate-200 bg-white shadow-sm">
            <CardHeader>
              <CardTitle>상대 정보</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div>
                <Label htmlFor="opponent-name">이름</Label>
                <Input id="opponent-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="예: 김민수" />
              </div>
              <div>
                <Label className="mb-2 block">플레이 스타일</Label>
                <Select value={style} onValueChange={(value: Style) => setStyle(value)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="aggressive">공격형 베이스라이너</SelectItem>
                    <SelectItem value="defensive">수비형 베이스라이너</SelectItem>
                    <SelectItem value="all-court">올코트 플레이어</SelectItem>
                    <SelectItem value="net-rusher">네트 러셔</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="strength">체감 강도 (1~5)</Label>
                <Input id="strength" type="number" min="1" max="5" value={strength} onChange={(e) => setStrength(Math.min(5, Math.max(1, Math.round(Number(e.target.value)) || 1)))} />
              </div>
              <div>
                <Label htmlFor="weakness">의심 약점</Label>
                <Input id="weakness" value={weakness} onChange={(e) => setWeakness(e.target.value)} placeholder="예: 백핸드, 짧은 볼 처리" />
              </div>
              <div>
                <Label className="mb-2 block">멘탈 상태</Label>
                <Select value={mental} onValueChange={(value: Mental) => setMental(value)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="stable">안정적</SelectItem>
                    <SelectItem value="average">보통</SelectItem>
                    <SelectItem value="shaky">압박에 흔들림</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-3">
              <Card className="border-slate-200 bg-white shadow-sm"><CardContent className="p-5"><p className="text-sm text-slate-500">상대</p><p className="mt-2 text-xl font-bold text-slate-900">{name || '미입력'}</p></CardContent></Card>
              <Card className="border-slate-200 bg-white shadow-sm"><CardContent className="p-5"><p className="text-sm text-slate-500">스타일</p><p className="mt-2 text-xl font-bold text-slate-900">{STYLE_LABELS[style]}</p></CardContent></Card>
              <Card className="border-slate-200 bg-white shadow-sm"><CardContent className="p-5"><p className="text-sm text-slate-500">강도</p><p className="mt-2 text-xl font-bold text-slate-900">{strength}/5</p></CardContent></Card>
            </div>

            <Card className="border-slate-200 bg-white shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-violet-600" />
                  추천 플랜
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {analysis.plan.map((item) => (
                  <div key={item} className="rounded-2xl bg-violet-50 p-4 text-sm leading-6 text-violet-950">
                    {item}
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-slate-200 bg-white shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-amber-600" />
                  주의 포인트
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {analysis.cautions.length === 0 ? (
                  <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">특별히 큰 경고 포인트는 없습니다. 초반 테스트를 통해 플랜을 확인하세요.</div>
                ) : (
                  analysis.cautions.map((item) => (
                    <div key={item} className="rounded-2xl bg-amber-50 p-4 text-sm leading-6 text-amber-950">
                      {item}
                    </div>
                  ))
                )}
              </CardContent>
            </Card>

            <Card className="border-slate-200 bg-slate-50">
              <CardContent className="grid gap-4 p-6 md:grid-cols-3">
                <div>
                  <div className="flex items-center gap-2 text-slate-900"><Swords className="h-4 w-4 text-violet-600" />초반 테스트</div>
                  <p className="mt-2 text-sm leading-6 text-slate-600">첫 두 게임 안에 약점 방향과 상대의 리턴 위치를 먼저 확인하세요.</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-slate-900"><Brain className="h-4 w-4 text-violet-600" />포인트 설계</div>
                  <p className="mt-2 text-sm leading-6 text-slate-600">한 포인트 안에 너무 많은 선택을 넣기보다 2단계 패턴으로 단순화하는 편이 좋습니다.</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-slate-900"><CheckCircle2 className="h-4 w-4 text-violet-600" />플랜 유지</div>
                  <p className="mt-2 text-sm leading-6 text-slate-600">한두 포인트 실패만으로 전략을 바꾸지 말고 최소 두 게임은 확인하세요.</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-slate-200 bg-white shadow-sm">
              <CardContent className="p-6 text-sm leading-6 text-slate-600">
                <p className="font-semibold text-slate-900">플랜을 점검할 시간</p>
                <p className="mt-2">
                  국제테니스연맹(ITF) <a href="https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf" target="_blank" rel="noopener noreferrer" className="font-semibold text-violet-700 underline">2026 테니스 규칙</a> 29조는 포인트 사이 최대 25초, 게임 뒤 코트를 바꿀 때 최대 90초, 세트 사이 최대 120초를 허용합니다. 플랜을 바꿀지는 포인트 사이가 아니라 코트를 바꾸는 휴식 때 한 번에 정하는 편이 차분합니다. 클럽 경기는 이 시간을 따로 정하지 않는 경우도 많습니다.
                </p>
              </CardContent>
            </Card>

            <div className="space-y-2">
              <Button onClick={handleCopy} className="bg-violet-600 text-white hover:bg-violet-700">플랜 텍스트 복사</Button>
              <p className="text-sm text-slate-600" role="status">
                {copyState === 'copied' && '플랜을 클립보드에 복사했습니다. 메모 앱 등에 붙여 넣으세요.'}
                {copyState === 'failed' && '이 브라우저에서 복사를 허용하지 않아 복사하지 못했습니다. 화면의 문장을 직접 옮겨 적어 주세요.'}
                {copyState === 'idle' && '복사 버튼은 지금 화면의 플랜을 글자로 클립보드에 복사할 뿐, 사이트에 저장하지 않습니다.'}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
