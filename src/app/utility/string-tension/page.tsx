import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calculator, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import SoftwareApplicationSchema from "@/components/seo/SoftwareApplicationSchema";
import FAQSection from "@/components/seo/FAQSection";
import { getSiteUrl } from "@/lib/site";

const WILSON_TENSION_URL =
  "https://www.wilson.com/en-us/blogs/blog/what-string-tension-should-i-use-in-my-tennis-racket";

const pageDescription =
  "라켓 헤드 크기, 스트링 재질, 플레이 성향, 타구감, 참고 NTRP(선택)를 고르면 Wilson 재질별 구간에서 출발해 편집 규칙으로 조정한, 처음 맬 때 고를 시작 텐션과 ±1lb 범위를 보여줍니다.";

export const metadata: Metadata = generatePageMetadata({
  title: "스트링 텐션 계산기",
  description: pageDescription,
  path: "/utility/string-tension",
  type: "website",
  tags: ["스트링 텐션", "테니스 라켓", "테니스 장비"],
});

const adjustmentRows = [
  { item: "스트링 재질", choices: "폴리 · 멀티필라멘트 · 천연 거트 · 하이브리드(메인 기준)", rule: "출발 구간을 정함(아래 Wilson 표). 멀티·거트는 나일론과 같은 구간, 따로 보정 없음" },
  { item: "플레이 성향", choices: "컨트롤형 · 파워형 · 스핀형 · 올라운더", rule: "파워형: Wilson 파워 구간 가운데 · 컨트롤형: Wilson 컨트롤 구간 가운데 · 올라운더: 재질 범위 가운데 · 스핀형: 재질 범위 가운데 +1lb(편집 규칙)" },
  { item: "라켓 헤드 크기(편집 구분)", choices: "Small(95 sq in 이하) · Mid(96~100) · Oversize(101 이상)", rule: "Small +2lb · Mid 0 · Oversize −2lb (편집 규칙)" },
  { item: "선호 타구감", choices: "부드럽게 · 적당히 · 단단하게", rule: "부드럽게 −2lb · 적당히 0 · 단단하게 +2lb (편집 규칙)" },
  { item: "참고 NTRP(선택)", choices: "2.5 · 3.0 · 3.5 · 4.0 · 4.5 이상 · 건너뛰기", rule: "2.5 −1lb · 4.0 이상 +1lb · 나머지와 건너뛰기 0 (편집 규칙)" },
];

const rangeRows = [
  { material: "폴리(폴리에스터)", range: "44~54lb", power: "44~49lb", control: "50~54lb" },
  { material: "하이브리드", range: "46~56lb", power: "46~51lb", control: "52~56lb" },
  { material: "나일론·천연 거트 (멀티필라멘트는 나일론 계열로 봄)", range: "50~60lb", power: "50~55lb", control: "56~60lb" },
];

const faqItems = [
  {
    question: "이 계산기는 무엇을 계산하나요?",
    answer:
      "고른 재질과 성향으로 Wilson 텐션 안내의 구간에서 출발값을 정하고(파워형·컨트롤형은 Wilson 파워·컨트롤 구간의 가운데, 스핀형·올라운더는 재질 범위의 가운데), 헤드 크기·타구감·참고 NTRP에 따라 ±1~2lb를 더하거나 뺀 뒤 그 구간 안으로 맞춘 값을 보여줍니다. 그 값의 ±1lb를 시작 범위로, kg 값을 함께 표시합니다. 조정 폭은 TennisFriends 편집 규칙이며 측정이나 연구로 정한 값이 아닙니다.",
  },
  {
    question: "팔이나 팔꿈치가 아픈데, 이 계산기로 텐션을 정해도 되나요?",
    answer:
      "이 계산기는 팔이나 팔꿈치 상태를 묻지 않고 계산에도 넣지 않습니다. 통증이 있다면 텐션 조정으로 해결하려 하기보다 그날은 무리하지 말고, 통증이 계속되면 의사나 물리치료사와 상담하세요.",
  },
  {
    question: "계절이나 기온은 왜 묻지 않나요?",
    answer:
      "확인한 Wilson 텐션 안내에는 계절이나 기온에 따른 보정이 없습니다. 근거 없는 보정을 넣지 않으려고 2026년 12월부터 계절·환경 질문을 뺐습니다. 날씨에 따라 느낌이 다르면 쳐 본 느낌으로 1~2lb씩 조정해 비교하세요.",
  },
  {
    question: "라켓에 적힌 권장 텐션과 결과가 다르면 어떻게 하나요?",
    answer:
      "라켓이나 스트링 포장에 권장 범위가 적혀 있다면 그 범위를 먼저 따르세요. 라켓 제조사 제품 페이지에도 모델별 범위가 적혀 있습니다(예: Wilson Clash 100 v3 제품 페이지의 50~60파운드). 이 계산기의 값은 그 범위 안에서 처음 고를 지점을 정할 때 참고하는 편집 기준값입니다.",
  },
  {
    question: "결과로 나온 텐션이 맞는지 어떻게 확인하나요?",
    answer:
      "처음 고른 텐션으로 2~3번 쳐 본 뒤, 공이 자꾸 길게 나가면 1~2lb 올리고 짧게 떨어지면 1~2lb 내려서 다시 비교하세요. 텐션, 스트링, 라켓 가운데 한 번에 한 가지만 바꿔야 무엇 때문에 달라졌는지 알 수 있습니다.",
  },
];

export default function Page() {
  const siteUrl = getSiteUrl();
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <BreadcrumbSchema items={[
        { name: '홈', item: siteUrl },
        { name: '유틸리티', item: `${siteUrl}/utility` },
        { name: '스트링 텐션 계산기', item: `${siteUrl}/utility/string-tension` }
      ]} />
      <SoftwareApplicationSchema
        name="스트링 텐션 계산기"
        description={pageDescription}
        url={`${siteUrl}/utility/string-tension`}
        applicationCategory="SportsApplication"
        featureList={["5가지 선택(참고 NTRP는 선택 사항)", "Wilson 재질별 파워·컨트롤 구간에서 출발", "항목별 ±1~2lb 편집 규칙 조정", "구간 끝에 맞춘 경우 표시", "시작점 ±1lb 범위와 kg 표시"]}
        offers={{ price: "0", priceCurrency: "KRW" }}
      />

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Card className="border-sky-100 bg-gradient-to-br from-sky-50 via-white to-emerald-50">
          <CardHeader>
            <Badge className="w-fit bg-sky-600 text-white">Equipment Utility</Badge>
            <h1 className="mt-3 text-4xl font-semibold leading-none">
              스트링 텐션 계산기
            </h1>
            <p className="text-base leading-7 text-muted-foreground">
              5가지를 고르면 처음 맬 때 고를 시작 텐션과 ±1lb 범위를 보여줍니다. Wilson이 안내한 재질별 파워·컨트롤 구간에서 출발하고, 나머지 답에 따라 정해진 만큼 더하거나 빼는 편집 규칙을 쓴 뒤 결과를 그 구간 안으로 맞춥니다.
              내 경기력을 측정하거나 몸 상태를 판단하는 도구가 아닙니다.
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-xl border bg-white p-4 text-sm leading-6">
              Wilson은 텐션이 높을수록 컨트롤이, 낮을수록 파워가 늘어난다고 설명하고, 재질마다 파워 구간과 컨트롤 구간을 따로 제시합니다. 파워형·컨트롤형 결과는 그 구간 안에서만 나옵니다.
            </div>
            <div className="rounded-xl border bg-white p-4 text-sm leading-6">
              Wilson은 폴리처럼 단단한 재질은 나일론보다 약 2lb 낮게 매라고도 안내합니다. 이 계산기는 재질별 구간을 따르므로 폴리 값이 나일론보다 2lb보다 더 낮게 나올 수 있습니다. 이미 나일론으로 맞는 텐션을 안다면 그 값에서 2lb 낮게 시작하세요.
            </div>
            <div className="rounded-xl border bg-white p-4 text-sm leading-6">
              라켓이나 스트링에 적힌 권장 범위가 있으면 그쪽을 먼저 따르세요. 이 값은 그 안에서 처음 고를 지점입니다.
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button asChild className="bg-sky-600 hover:bg-sky-700"><Link href="/utility/string-tension/test">
                  <Calculator className="mr-2 h-4 w-4" />
                  계산 시작
                </Link></Button>
              <Button asChild variant="outline"><Link href="/utility/equipment-recommendation">
                  <ArrowRight className="mr-2 h-4 w-4" />
                  장비 추천 보기
                </Link></Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">이 계산기가 하지 않는 것</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-6">
            <div className="flex gap-3 rounded-xl border p-4">
              <Info className="mt-0.5 h-5 w-5 flex-shrink-0 text-sky-600" />
              <p>팔이나 팔꿈치 통증은 묻지 않고 계산에도 넣지 않습니다. 통증이 계속되면 텐션을 바꾸기보다 의사나 물리치료사와 상담하세요.</p>
            </div>
            <div className="flex gap-3 rounded-xl border p-4">
              <Info className="mt-0.5 h-5 w-5 flex-shrink-0 text-sky-600" />
              <p>경기 기록이나 타구를 측정하지 않습니다. 고른 답만으로 계산하므로 같은 답이면 언제나 같은 결과가 나옵니다.</p>
            </div>
            <div className="flex gap-3 rounded-xl border p-4">
              <Info className="mt-0.5 h-5 w-5 flex-shrink-0 text-sky-600" />
              <p>계절·기온 보정은 하지 않습니다(확인한 Wilson 안내에 없음). 참고 NTRP도 공식 등급이 아니라 스스로 고르는 참고값입니다.</p>
            </div>
            <div className="flex gap-3 rounded-xl border p-4">
              <Info className="mt-0.5 h-5 w-5 flex-shrink-0 text-sky-600" />
              <p>입력값은 결과 페이지 주소에만 담기고 따로 저장하지 않습니다.</p>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="mt-10" aria-labelledby="tension-adjust-heading">
        <h2 id="tension-adjust-heading" className="text-2xl font-semibold">계산기가 묻는 5가지와 조정 폭</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          재질과 성향은 Wilson 구간으로 출발값을 정합니다. 헤드 크기·타구감·참고 NTRP의 ±1~2lb 조정은 세 가지 모두 근거 자료로 정한 값이 아닌 TennisFriends 편집 규칙입니다. Wilson 텐션 안내는 헤드 크기와 타구감을 다루지 않습니다. 수준별 값에서도 나일론·거트와 하이브리드는 상급일수록 낮게, 폴리는 상급일수록 높게 매도록 해 재질마다 방향이 다른데, 이 계산기의 참고 NTRP 조정은 재질과 상관없이 같은 편집 규칙이라 Wilson 수준별 값과 다를 수 있습니다.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border bg-white">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">스트링 텐션 계산기의 항목별 선택지와 출발값·조정 규칙</caption>
            <thead className="bg-slate-50">
              <tr>
                <th scope="col" className="p-3 font-semibold">항목</th>
                <th scope="col" className="p-3 font-semibold">선택지</th>
                <th scope="col" className="p-3 font-semibold">출발값·조정</th>
              </tr>
            </thead>
            <tbody>
              {adjustmentRows.map((row) => (
                <tr key={row.item} className="border-t">
                  <th scope="row" className="p-3 font-medium">{row.item}</th>
                  <td className="p-3">{row.choices}</td>
                  <td className="p-3">{row.rule}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10 grid gap-6 lg:grid-cols-2" aria-labelledby="tension-result-heading">
        <div>
          <h2 id="tension-result-heading" className="text-2xl font-semibold">결과 읽는 법</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            파워형·컨트롤형은 Wilson 파워·컨트롤 구간 안으로, 스핀형·올라운더는 재질 일반 범위 안으로 맞춥니다. 구간 끝에 걸리면 결과 화면에 &lsquo;상한·하한에 맞춤&rsquo;이라고 표시합니다. 범위는 Wilson 텐션 안내를 그대로 옮겼고, 멀티필라멘트는 Wilson이 따로 범위를 주지 않아 나일론 계열로 봅니다.
            결과는 시작점과 그 ±1lb(구간을 넘지 않게, 끝에서는 한쪽만)로 보여주고, kg은 lb×0.453592를 소수점 첫째 자리로 반올림합니다.
          </p>
          <div className="mt-4 overflow-x-auto rounded-xl border bg-white">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Wilson 안내의 스트링 재질별 일반 텐션 범위와 파워·컨트롤 구간</caption>
              <thead className="bg-slate-50">
                <tr>
                  <th scope="col" className="p-3 font-semibold">스트링 재질</th>
                  <th scope="col" className="p-3 font-semibold">일반 범위</th>
                  <th scope="col" className="p-3 font-semibold">파워 구간</th>
                  <th scope="col" className="p-3 font-semibold">컨트롤 구간</th>
                </tr>
              </thead>
              <tbody>
                {rangeRows.map((row) => (
                  <tr key={row.material} className="border-t">
                    <th scope="row" className="p-3 font-medium">{row.material}</th>
                    <td className="p-3">{row.range}</td>
                    <td className="p-3">{row.power}</td>
                    <td className="p-3">{row.control}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm">
            <a href={WILSON_TENSION_URL} target="_blank" rel="noopener noreferrer" className="underline">Wilson 텐션 안내 원문</a> (2026년 12월 확인)
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-semibold">계산 예시</h2>
          <ul className="mt-3 space-y-3 text-sm leading-6">
            <li className="rounded-xl border bg-white p-4">
              Mid 헤드, 폴리, 올라운더, 적당히, NTRP 건너뛰기: 폴리 범위 44~54lb의 가운데 49lb, 조정 없음. 시작 범위 48–50lb(21.8–22.7kg).
            </li>
            <li className="rounded-xl border bg-white p-4">
              Small 헤드, 천연 거트, 컨트롤형, 단단하게, NTRP 4.5 이상: 거트 컨트롤 구간 56~60lb의 가운데 58lb + 2 + 2 + 1 = 63lb가 구간 상한을 넘어 60lb에 맞춥니다. 시작 범위 59–60lb(26.8–27.2kg).
            </li>
          </ul>
          <h3 className="mt-6 text-lg font-semibold">결과를 받은 뒤</h3>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm leading-6">
            <li>시작 범위 안에서 한 값을 골라 매고 2~3번 쳐 봅니다.</li>
            <li>공이 자꾸 길게 나가면 다음에 1~2lb 올리고, 짧게 떨어지면 1~2lb 내립니다.</li>
            <li>텐션, 스트링, 라켓 가운데 한 번에 한 가지만 바꿔 비교합니다.</li>
            <li>매번 맨 텐션과 느낌을 적어 두면 다음 결정이 쉬워집니다.</li>
          </ol>
        </div>
      </section>

      <FAQSection items={faqItems} title="자주 묻는 질문" className="mt-10" />
    </div>
  );
}
