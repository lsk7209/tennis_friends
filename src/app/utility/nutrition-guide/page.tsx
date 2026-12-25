import type { Metadata } from "next";
import Link from "next/link";
import { Apple, ArrowRight, Droplets, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import { getSiteUrl } from "@/lib/site";

export const metadata: Metadata = generatePageMetadata({
  title: "테니스 영양 가이드",
  description: "NHS 균형 식사 안내(Eatwell Guide)를 바탕으로 테니스 동호인의 평소 식사 기본과, 경기 전후 식사를 스스로 기록해 맞춰 가는 방법을 정리했습니다.",
  path: "/utility/nutrition-guide",
  type: "website",
  tags: ["테니스 영양", "운동 전 식사", "균형 식사", "식사 기록"],
});

const EATWELL_URL = "https://www.nhs.uk/live-well/eat-well/food-guidelines-and-food-labels/the-eatwell-guide/";
const POSITION_URL = "https://pubmed.ncbi.nlm.nih.gov/26917108/";
const ED_URL = "https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/behaviours/eating-disorders/overview/";
const MAYO_URL = "https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/exercise/art-20045506";

const cards = [
  {
    icon: Apple,
    title: "평소 식사가 기본",
    body: "NHS 안내는 감자, 빵, 밥, 파스타 같은 전분 탄수화물을 식사의 바탕으로 삼고, 과일과 채소를 하루 적어도 5회분 다양하게 먹으라고 권합니다. 콩류, 생선, 달걀, 고기 같은 단백질 식품과 유제품(또는 대체품)도 조금씩 포함합니다.",
  },
  {
    icon: Droplets,
    title: "마실 것",
    body: "NHS 페이지는 영국 정부 권장으로 하루 6~8컵(잔)의 음료를 제시하고, 과일주스와 스무디는 합쳐서 하루 150ml까지로 안내합니다. 운동 중 수분은 날씨와 땀에 따라 달라지므로 따로 계획하세요.",
  },
  {
    icon: Zap,
    title: "경기 전후는 기록으로 맞추기",
    body: "Mayo Clinic의 운동과 식사 안내는 큰 식사는 운동 최소 3~4시간 전, 가벼운 식사나 간식은 1~3시간 전쯤 먹고, 운동 후에는 가능하면 2시간 안에 탄수화물과 단백질이 함께 든 식사를 하라고 제시합니다. 같은 안내는 사람마다 다르니 경험에 맞춰 정하라고 하므로, 이 시간을 기록표의 출발점으로 삼아 조정하세요. 운동 영양 공동 입장문도 개인 맞춤 계획은 등록 영양사에게 의뢰하라고 하며, 이 페이지는 섭취량을 숫자로 정해 주지 않습니다.",
  },
];

const recordRows = [
  { item: "경기·연습 전 마지막 식사", how: "무엇을, 시작 몇 시간 전에 먹었는지" },
  { item: "운동 중 속 상태", how: "더부룩함, 메스꺼움, 배고픔이 있었는지" },
  { item: "후반 컨디션", how: "마지막 세트나 마지막 30분에 힘이 떨어졌는지" },
  { item: "마신 양과 날씨", how: "가져간 물병 수, 기온, 땀을 얼마나 흘렸는지" },
  { item: "운동 후 식사", how: "언제 무엇을 먹었고 다음 날 몸 상태는 어땠는지" },
];

export default function Page() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <BreadcrumbSchema items={[
        { name: '홈', item: getSiteUrl() },
        { name: '유틸리티', item: `${getSiteUrl()}/utility` },
        { name: '테니스 영양 가이드', item: `${getSiteUrl()}/utility/nutrition-guide` }
      ]} />
      {/* 의료 면책 고지 */}
      <div className="rounded-xl border-l-4 border-amber-500 bg-amber-50 p-4 mb-8">
        <div className="flex items-start gap-3">
          <Zap className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
          <div>
            <p className="font-bold text-amber-900 text-sm">영양 정보 안내</p>
            <p className="text-sm text-amber-800 mt-1">
              본 가이드는 일반적인 참고 정보이며, 의사나 영양사의 개인 상담을 대체하지 않습니다.
              NHS는 특별한 식이 요구나 의학적 필요가 있는 사람은 균형 식사 안내를 자기에게 맞게 적용하는 방법을 등록 영양사와 확인해 볼 수 있다고 안내합니다. 질환이나 음식 알레르기가 있다면 담당 의료진과 먼저 상의하세요.
            </p>
          </div>
        </div>
      </div>

      <section className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <Card className="border-green-100 bg-gradient-to-br from-green-50 via-white to-yellow-50">
          <CardHeader>
            <Badge className="w-fit bg-green-600 text-white">Nutrition Utility</Badge>
            <h1 className="mt-3 text-4xl font-semibold leading-none">
              테니스 영양 가이드
            </h1>
            <p className="text-base leading-7 text-muted-foreground">
              동호인에게 필요한 것은 특별한 경기 식단보다 평소의 균형 잡힌 식사, 그리고 내 몸에 맞는 경기 전후 습관을 찾는 기록입니다.
              이 페이지는 칼로리나 영양소 목표를 계산하지 않고, 공식 식사 안내의 기본과 기록 방법을 정리합니다.
            </p>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            <Button asChild className="bg-green-600 hover:bg-green-700"><Link href="/utility/hydration-planner">
                <Droplets className="mr-2 h-4 w-4" />
                수분 플래너 보기
              </Link></Button>
            <Button asChild variant="outline"><a href={EATWELL_URL} target="_blank" rel="noopener noreferrer">
                <ArrowRight className="mr-2 h-4 w-4" />
                NHS Eatwell Guide 원문
              </a></Button>
          </CardContent>
        </Card>

        <div className="grid gap-4">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <Card key={card.title}>
                <CardContent className="flex gap-3 p-5">
                  <Icon className="mt-0.5 h-5 w-5 text-green-600" />
                  <div>
                    <h2 className="font-semibold">{card.title}</h2>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">{card.body}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="mt-10 rounded-2xl border border-gray-200 bg-white p-6">
        <h2 className="text-xl font-semibold text-gray-900">경기 전후 식사 기록표</h2>
        <p className="mt-2 text-sm leading-6 text-gray-700">
          같은 음식이라도 사람마다 소화되는 시간과 느낌이 다릅니다. 처음에는 위 Mayo Clinic 안내의 시간이나 평소 식사 시간을 그대로 두고,
          연습과 경기 4번 정도를 아래 항목으로 적어 보면 나에게 맞는 식사 시간과 양을 숫자 목표 없이도 찾을 수 있습니다.
          표의 칸은 화면에서 입력되지 않으니, 인쇄하거나 메모 앱·노트에 옮겨 적어 쓰세요. 표는 TennisFriends가 정리한 기록 양식이며 공식 기준이 아닙니다.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <caption className="mb-2 text-left text-sm text-gray-600">경기·연습 때마다 적어 볼 항목</caption>
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th scope="col" className="p-3 font-semibold">기록 항목</th>
                <th scope="col" className="p-3 font-semibold">적는 방법</th>
                <th scope="col" className="p-3 font-semibold">1회차</th>
                <th scope="col" className="p-3 font-semibold">2회차</th>
                <th scope="col" className="p-3 font-semibold">3회차</th>
                <th scope="col" className="p-3 font-semibold">4회차</th>
              </tr>
            </thead>
            <tbody>
              {recordRows.map((row) => (
                <tr key={row.item} className="border-b border-gray-100 align-top">
                  <th scope="row" className="p-3 font-medium text-gray-900">{row.item}</th>
                  <td className="p-3 text-gray-700">{row.how}</td>
                  <td className="p-3 text-gray-400">&nbsp;</td>
                  <td className="p-3 text-gray-400">&nbsp;</td>
                  <td className="p-3 text-gray-400">&nbsp;</td>
                  <td className="p-3 text-gray-400">&nbsp;</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm leading-6 text-gray-700">
          기록을 보고도 운동 중 속이 불편하거나 힘이 자주 떨어진다면, 기록표를 들고 의사나 영양사와 상담하면 이야기가 훨씬 구체적이 됩니다.
        </p>
      </section>

      <section className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 p-6">
        <h2 className="text-xl font-semibold text-gray-900">먹는 것이 걱정으로 바뀌었다면</h2>
        <p className="mt-2 text-sm leading-6 text-gray-800">
          NHS 섭식장애 안내는 섭식장애의 증상으로 다음을 듭니다.
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-gray-800">
          <li>체중과 체형을 걱정하느라 많은 시간을 보낸다</li>
          <li>음식이 나올 것 같은 모임이나 만남을 피한다</li>
          <li>아주 적게 먹는다</li>
          <li>먹은 뒤 일부러 토하거나 완하제(변비약)를 먹는다</li>
          <li>지나치게 운동한다</li>
          <li>음식에 대해 아주 엄격한 습관이나 루틴이 있다</li>
          <li>위축되거나, 불안하거나, 우울해지는 등 기분이 달라진다</li>
        </ul>
        <p className="mt-2 text-sm leading-6 text-gray-800">
          같은 페이지는 몸에 나타나는 신호도 따로 정리해 두었습니다. NHS 안내는 섭식장애가 있을지 모른다고 생각되면 가능한 한 빨리 GP(일반의)를 만나라고 합니다.
          국내에서는 가까운 의원 등에서 의사와 상담하세요. 친구나 가까운 사람과 함께 진료를 받으러 가면 더 수월할 수 있다고 같은 페이지는 덧붙입니다.
        </p>
      </section>

      <section className="mt-6 rounded-2xl border border-gray-200 bg-gray-50 p-6">
        <h2 className="text-xl font-semibold text-gray-900">출처 (2026-12-25 확인)</h2>
        <ul className="mt-3 space-y-2 text-sm leading-6 text-gray-700">
          <li>
            <a href={EATWELL_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-green-700 underline">NHS: The Eatwell Guide</a>
            {" "}— 전분 탄수화물, 과일·채소 5회분, 단백질·유제품, 음료 6~8컵, 주스·스무디 150ml, 특별한 식이 요구 시 영양사 상담. 2세 미만에게는 적용되지 않는 일반인 대상 안내입니다.
          </li>
          <li>
            <a href={POSITION_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-green-700 underline">Academy of Nutrition and Dietetics·Dietitians of Canada·ACSM 공동 입장문: Nutrition and Athletic Performance (2016)</a>
            {" "}— 운동 영양 지침의 범위와 개인 맞춤 계획은 등록 영양사에게 의뢰하라는 권고. 이 페이지는 입장문의 구체적 섭취량을 옮기지 않았습니다.
          </li>
          <li>
            <a href={ED_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-green-700 underline">NHS: Eating disorders overview</a>
            {" "}— 섭식장애 증상 목록과 GP 상담 권고(2024-01-23 검토).
          </li>
          <li>
            <a href={MAYO_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-green-700 underline">Mayo Clinic: Eating and exercise: 5 tips to maximize your workouts</a>
            {" "}— 운동 전 큰 식사 3~4시간 전·가벼운 식사나 간식 1~3시간 전, 운동 후 가능하면 2시간 안에 탄수화물과 단백질이 든 식사, 사람마다 다르니 경험에 맞추라는 안내.
          </li>
        </ul>
      </section>
    </div>
  );
}
