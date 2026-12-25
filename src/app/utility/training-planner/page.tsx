"use client";

import Link from "next/link";
import { AlertTriangle, Calendar, ClipboardList, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import FAQSection from "@/components/seo/FAQSection";
import SoftwareApplicationSchema from "@/components/seo/SoftwareApplicationSchema";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://tennisfrens.com";
const NHS_ACTIVITY_URL = "https://www.nhs.uk/live-well/exercise/physical-activity-guidelines-for-adults-aged-19-to-64/";
const AHA_WARMUP_URL = "https://www.heart.org/en/healthy-living/fitness/fitness-basics/warm-up-cool-down";
const NHS_RUNNING_INJURIES_URL = "https://www.nhs.uk/live-well/exercise/knee-pain-and-other-running-injuries/";

const steps = [
  "실력, 구력, 체력 상태를 고릅니다.",
  "플레이 스타일과 목표를 고릅니다.",
  "주당 훈련 시간과 세션 한 번의 시간을 넣습니다.",
  "집중하고 싶은 영역을 고르고, 입력값을 확인한 뒤 계획을 만듭니다.",
];

const inputRows = [
  { input: "현재 실력", effect: "계획 기간: 초보자 12주 · 중급자 8주 · 고급자 6주 · 상급(경기 경험 많음) 4주. 초보자는 기술 세션에 포핸드·백핸드 기본 스트로크가, 나머지는 '포핸드 방향·스핀 바꾸기 연습'이 들어갑니다." },
  { input: "주당 훈련 시간", effect: "3시간 미만이면 계획 기간을 1.5배로 늘립니다(올림). 한 주 세션 수는 주당 시간을 세션 시간으로 나눈 값(내림)이며 1~7세션입니다. 나머지 시간은 배치하지 않고, 결과 화면에 입력한 주당 시간과 계획에 들어간 시간을 함께 보여 줍니다." },
  { input: "세션 시간", effect: "각 세션의 길이(0.5시간 이상)입니다. 45분 이상이면 워밍업 10분, 그보다 짧으면 5분, 쿨다운 5분을 넣습니다. 연습 항목은 남은 시간에 맞춰 5분 단위로 줄이기만 하고 늘리지 않으며, 그러고도 남는 시간은 '자유 랠리·마무리' 항목으로 채워 항목 시간의 합이 세션 시간과 같게 합니다(남는 시간이 5분보다 짧으면 마지막 연습 항목에 더함)." },
  { input: "체력 상태", effect: "'보통'이나 '개선 필요'를 고르면 '높음' 강도 표시를 '중간'으로 낮춥니다. '개선 필요'면 NHS의 'GP(의사)와 먼저 상의' 안내를 다음 단계 맨 위에 붙입니다." },
  { input: "플레이 스타일", effect: "계획 이름에 들어갑니다. 공격형이면 전술 세션에 공격적 샷 연습이 하나 더 들어가고, 다른 스타일은 세션 내용이 같습니다." },
  { input: "집중 영역", effect: "고른 영역은 우선순위 '높음'으로 표시합니다. 아무것도 고르지 않으면 기본 스트로크와 서브만 '높음'입니다. 체력을 고르면 준비물에 콘(선택)이 추가됩니다." },
  { input: "목표, 구력", effect: "값이 범위 안인지만 검사합니다. 목표는 확인 화면과 결과 화면에 '(계획에는 반영하지 않음)'으로 보여 주며, 계획 내용은 바뀌지 않습니다." },
];

const faqItems = [
  {
    question: "이 플래너는 내 운동량이 적당한지 알려 주나요?",
    answer:
      "아니요. 넣은 주당 시간과 세션 시간을 그대로 나눠 세션을 배치할 뿐, 그 양이 지금 몸 상태에 맞는지는 판단하지 않습니다. 예를 들어 주당 20시간, 세션 2시간을 넣으면 하루도 쉬지 않는 주 7세션(14시간) 계획이 나옵니다. 양은 스스로 정하고, 피곤하거나 아프면 세션을 줄이거나 쉬세요.",
  },
  {
    question: "세션 종류는 어떻게 정해지나요?",
    answer:
      "매주 기술 → 전술 → 체력 순서 목록에서 앞에서부터 차례로 씁니다. 짝수 주에는 목록 끝에 연습 경기, 3의 배수 주에는 회복 세션이 붙고, 세션이 목록보다 많으면 처음(기술)부터 다시 씁니다. 순환은 매주 기술부터 다시 시작하므로 주 1세션이면 모든 주가 기술, 주 2세션이면 기술·전술, 주 3세션이면 기술·전술·체력만 들어가고 연습 경기와 회복 세션은 나오지 않습니다. 연습 경기는 주 4세션 이상일 때 짝수 주에 들어가고, 회복 세션은 주 4세션이면 3·9·15주차에만, 주 5세션 이상이면 3의 배수 주마다 들어갑니다.",
  },
  {
    question: "강도 '높음', '중간', '낮음'은 무엇을 기준으로 하나요?",
    answer:
      "세션 종류마다 정해 둔 편집 규칙입니다(전술·체력·연습 경기는 높음, 기술은 중간, 회복은 낮음). 심박수나 체력 측정으로 정한 값이 아니며, 체력 상태를 '보통'이나 '개선 필요'로 고르면 높음을 중간으로 낮춰 표시합니다.",
  },
  {
    question: "계획대로 하면 실력이 늘거나 부상을 막을 수 있나요?",
    answer:
      "그렇게 보장하지 않습니다. 이 계획은 입력값에 규칙을 적용해 만든 예시입니다. 운동 중 아프면 그날은 멈추세요. 이는 TennisFriends 편집 안내로, NHS 달리기 부상 안내의 '아플 때는 달리지 말고, 무릎 통증이 심하거나 부었으면 바로 GP(의사)에게, 일주일 쉬어도 아프면 GP나 물리치료사에게 보이라'는 안내를 테니스 연습에 옮긴 것입니다.",
  },
  {
    question: "입력한 내용은 저장되나요?",
    answer:
      "따로 저장하지 않습니다. 입력값은 결과 페이지 주소에만 담기고, 결과 페이지는 그 값으로 같은 규칙을 다시 적용해 계획을 보여줍니다.",
  },
];

export default function Page() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <SoftwareApplicationSchema
        name="테니스 훈련 플래너"
        description="실력, 체력 상태, 주당 시간과 세션 시간, 집중 영역을 고르면 정해진 규칙으로 4~18주 주간 일정과 중간 점검 항목이 든 훈련 계획 예시를 만듭니다. 주간 운동량이 적당한지 판단하지 않습니다."
        url={`${siteUrl}/utility/training-planner`}
        featureList={["규칙 기반 4~18주 계획", "주 1~7세션 요일 배치", "세션마다 워밍업·쿨다운 포함", "중간 점검 항목"]}
        offers={{ price: "0", priceCurrency: "KRW" }}
      />

      <section className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <Card className="border-violet-100 bg-gradient-to-br from-violet-50 via-white to-fuchsia-50">
          <CardHeader>
            <Badge className="w-fit bg-violet-600 text-white">Planning Utility</Badge>
            <h1 className="mt-3 text-4xl font-semibold leading-none">
              테니스 훈련 플래너
            </h1>
            <p className="text-base leading-7 text-muted-foreground">
              실력, 체력 상태, 주당 시간과 세션 시간, 집중 영역을 고르면 정해진 규칙으로 주간 일정과 중간 점검 항목이 든 훈련 계획 예시를 만듭니다.
              코치가 짠 개인 맞춤 계획이 아니며, 주간 운동량이 적당한지 판단하지 않습니다.
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            {steps.map((step, index) => (
              <div key={step} className="flex items-start gap-3 rounded-xl border bg-white p-4">
                <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-violet-600 text-sm font-semibold text-white">
                  {index + 1}
                </div>
                <p className="text-sm leading-6">{step}</p>
              </div>
            ))}
            <div className="flex flex-wrap gap-3 pt-2">
              <Button asChild className="bg-violet-600 hover:bg-violet-700"><Link href="/utility/training-planner/test">
                  <Calendar className="mr-2 h-4 w-4" />
                  플래너 시작
                </Link></Button>
              <Button asChild variant="outline"><Link href="/utility/ntrp-test">
                  <ClipboardList className="mr-2 h-4 w-4" />
                  실력 테스트 먼저 보기
                </Link></Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">결과에 들어 있는 것</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-6">
            <div className="flex gap-3 rounded-xl border p-4">
              <Info className="mt-0.5 h-5 w-5 flex-shrink-0 text-violet-600" />
              <p>주차별 세션 요일, 종류(기술·전술·체력, 주 4세션 이상이면 주차에 따라 연습 경기·회복), 강도 표시, 연습 항목과 시간(남는 시간은 &lsquo;자유 랠리·마무리&rsquo;), 입력한 주당 시간과 계획에 들어간 시간</p>
            </div>
            <div className="flex gap-3 rounded-xl border p-4">
              <Info className="mt-0.5 h-5 w-5 flex-shrink-0 text-violet-600" />
              <p>
                세션마다 워밍업(5~10분)과 쿨다운(5분). 미국심장협회(AHA)는 운동 전 5~10분 워밍업, 운동 후 5~10분 동안 걷는 속도를 줄이는 쿨다운을 안내합니다.{" "}
                <a href={AHA_WARMUP_URL} target="_blank" rel="noopener noreferrer" className="underline">AHA 워밍업·쿨다운 안내</a>
              </p>
            </div>
            <div className="flex gap-3 rounded-xl border p-4">
              <Info className="mt-0.5 h-5 w-5 flex-shrink-0 text-violet-600" />
              <p>계획 기간의 1/4, 1/2, 3/4 지점과 마지막 주에 스스로 기록해 볼 점검 항목(연속 랠리 수, 서브 성공 개수, 피로와 통증 등)</p>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="mt-10" aria-labelledby="planner-inputs-heading">
        <h2 id="planner-inputs-heading" className="text-2xl font-semibold">입력값이 계획을 바꾸는 방식</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          아래 규칙은 모두 TennisFriends 편집 규칙이며 연구나 측정으로 정한 값이 아닙니다. 같은 입력이면 언제나 같은 계획이 나옵니다.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border bg-white">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">훈련 플래너 입력값별로 계획이 바뀌는 규칙</caption>
            <thead className="bg-slate-50">
              <tr>
                <th scope="col" className="p-3 font-semibold">입력</th>
                <th scope="col" className="p-3 font-semibold">계획에 미치는 영향</th>
              </tr>
            </thead>
            <tbody>
              {inputRows.map((row) => (
                <tr key={row.input} className="border-t">
                  <th scope="row" className="w-32 p-3 align-top font-medium">{row.input}</th>
                  <td className="p-3">{row.effect}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 rounded-xl border bg-white p-4 text-sm leading-6">
          <h3 className="font-semibold">계산 예시</h3>
          <p className="mt-1">
            중급자, 올라운드, 체력 보통, 주당 4.5시간, 세션 1.5시간: 8주 계획, 한 주 3세션(월·수·토, 한 주 270분), 매주 기술·전술·체력 세션이 하나씩 들어가고,
            체력 상태가 보통이라 강도는 모두 &lsquo;중간&rsquo;으로 표시됩니다. 세션이 3개라 연습 경기와 회복 세션은 들어가지 않습니다.
            90분 기술 세션은 워밍업 10분, 포핸드 방향·스핀 바꾸기 연습 25분, 서브 연습 15분, 자유 랠리·마무리 35분, 쿨다운 5분입니다.
            전술 세션은 포지셔닝 연습 20분에 자유 랠리·마무리 55분, 체력 세션은 코트 이동 15분·지구력 20분에 자유 랠리·마무리 40분이 붙습니다.
          </p>
        </div>
      </section>

      <section className="mt-10 rounded-xl border border-amber-200 bg-amber-50 p-6 text-sm leading-6 text-amber-950" aria-labelledby="planner-volume-heading">
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 h-5 w-5 flex-shrink-0 text-amber-600" />
          <div>
            <h2 id="planner-volume-heading" className="text-lg font-semibold">운동량은 스스로 정하세요</h2>
            <p className="mt-2">
              이 플래너는 주간 운동량이 많은지 적은지 판단하지 않습니다. 넣은 시간만큼 세션을 배치하므로, 주당 시간을 크게 넣으면 하루도 쉬지 않는 주 7세션 계획도 나옵니다.
            </p>
            <p className="mt-2">
              참고로 NHS는 19~64세 성인에게 한 주에 중간 강도 150분 이상 또는 높은 강도 75분 이상, 주 2일 이상 근력 운동을 권하고, 운동을 한 주 4~5일이나 매일로 고르게 나누라고 안내합니다.
              이는 최소 권장량이지 테니스 훈련의 상한이 아니므로, 이 숫자로 계획이 과한지를 가릴 수는 없습니다. 한동안 운동하지 않았거나 질환이나 걱정이 있으면 먼저 의사와 상의하라는 것도 NHS 안내입니다.{" "}
              <a href={NHS_ACTIVITY_URL} target="_blank" rel="noopener noreferrer" className="underline">NHS 성인 신체활동 안내</a> (2026년 12월 확인)
            </p>
            <p className="mt-2">
              이 계획은 실력 향상이나 부상 예방을 보장하지 않습니다. 운동 중 아프면 그날은 멈추세요. 이 문장은 TennisFriends 편집 안내로, NHS 달리기 부상 안내의 &lsquo;아플 때는 달리지 말고 충분히 회복한 뒤 다시 시작하라&rsquo;, &lsquo;무릎 통증이 심하거나 부었으면 바로 GP(의사)에게, 일주일 쉬어도 아프면 GP나 물리치료사에게 보이라&rsquo;는 안내를 테니스 연습에 옮긴 것입니다.{" "}
              <a href={NHS_RUNNING_INJURIES_URL} target="_blank" rel="noopener noreferrer" className="underline">NHS 달리기 부상 안내</a> (2026년 12월 확인)
            </p>
          </div>
        </div>
      </section>

      <FAQSection items={faqItems} title="자주 묻는 질문" className="mt-10" />
    </div>
  );
}
