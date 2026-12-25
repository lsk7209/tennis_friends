import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "주간 테니스 시간 배분 가이드",
  description:
    "NHS 성인 신체활동 권장량을 기준으로, 한 주에 낼 수 있는 시간에 맞춰 레슨·랠리·경기·근력·쉬는 날을 나누는 예시와 주간 계획표를 정리한 읽기 자료입니다.",
  path: "/utility/tennis-time-availability-planner",
  type: "website",
  tags: ["테니스 시간 관리", "주간 훈련 계획", "테니스 플래너"],
});

const NHS_ACTIVITY_URL = "https://www.nhs.uk/live-well/exercise/exercise-guidelines/physical-activity-guidelines-for-adults-aged-19-to-64/";

const nhsLines = [
  "19~64세 성인은 일주일에 중강도 활동 150분 이상 또는 고강도 활동 75분 이상을 합니다. 중강도, 고강도, 아주 높은 강도의 활동을 섞어서 채워도 됩니다.",
  "몸의 주요 근육을 모두 쓰는 근력 운동을 일주일에 최소 2일 합니다.",
  "운동은 일주일에 4~5일 또는 매일로 고르게 나눕니다.",
  "앉아 있거나 누워 있는 시간을 줄이고, 오래 움직이지 않는 시간을 활동으로 끊어 줍니다.",
  "NHS는 중강도 활동의 예로 복식 테니스를 듭니다. 단식 테니스는 중강도·고강도 예시 어디에도 따로 적혀 있지 않습니다.",
] as const;

const weeklyPlans = [
  {
    hours: "코트 시간 주 3시간 이하",
    focus: "한두 번을 알차게",
    items: [
      "코트에 가는 날은 1~2번으로 두고, 한 번은 레슨이나 기술 연습, 한 번은 랠리나 게임으로 나눕니다.",
      "코트에 못 가는 날 중 이틀은 집이나 헬스장에서 근력 운동을 넣습니다(NHS 주 2일 기준).",
      "그 주에 고칠 기술은 서브, 리턴, 발 움직임 중 하나만 고릅니다.",
    ],
  },
  {
    hours: "코트 시간 주 4~6시간",
    focus: "기술·실전·근력 나누기",
    items: [
      "기술 연습 2번, 게임 1번처럼 목적이 다른 날을 섞습니다.",
      "평일 짧은 연습과 주말 긴 세션을 섞는다면, 긴 세션 다음 날은 쉬거나 가볍게 움직이는 날로 둡니다.",
      "근력 운동 2일은 코트 시간과 따로 계획합니다.",
    ],
  },
  {
    hours: "코트 시간 주 7시간 이상",
    focus: "강약과 쉬는 날 정하기",
    items: [
      "기술, 게임, 근력, 쉬는 날을 요일별로 따로 적습니다.",
      "힘든 세션을 이틀 연달아 넣지 않도록 사이에 가벼운 날을 둡니다.",
      "경기 기록이나 영상 복기 시간을 따로 잡아 다음 주 과제를 정합니다.",
    ],
  },
] as const;

const planningSteps = [
  "이번 주에 실제로 낼 수 있는 시간을 요일별로 적습니다. 이동 시간도 넣습니다.",
  "경기나 대회가 있다면 그 날짜를 먼저 표에 넣고, 경기 직전에는 새 기술보다 익숙한 패턴을 연습합니다.",
  "그 주에 가장 급한 기술 과제 하나를 정해 가장 긴 코트 시간에 배치합니다.",
  "근력 운동 2일과 쉬는 날을 넣고, 칸이 넘치면 코트 시간부터 줄여 실제 가능한 일정으로 맞춥니다.",
] as const;

const checklist = [
  "이번 주 경기 일정이 있는가",
  "아프거나 많이 지친 곳이 있어 강도를 낮추거나 쉬어야 하는가",
  "서브, 리턴, 랠리 중 가장 급한 과제가 무엇인가",
  "혼자 연습할지 파트너와 칠지 정해졌는가",
] as const;

const days = ["월", "화", "수", "목", "금", "토", "일"] as const;

export default function TennisTimeAvailabilityPlannerPage() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-12">
      <section className="rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-50 via-white to-cyan-50 p-8 shadow-sm">
        <p className="text-sm font-semibold tracking-[0.18em] text-emerald-800">계획 안내</p>
        <h1 className="mt-3 text-3xl font-bold text-gray-900">주간 테니스 시간 배분 가이드</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-gray-700">
          시간이 부족할수록 무엇을 뺄지보다 무엇을 남길지가 중요합니다. 이 페이지는 영국 국민보건서비스(NHS)의 성인
          신체활동 권장량을 기준점으로 삼아, 한 주에 낼 수 있는 시간에 따라 레슨·랠리·경기·근력·쉬는 날을 나누는 예시를
          정리한 읽기 자료입니다. 시간을 입력하거나 계산하는 기능은 없고, 아래 계획표를 종이에 옮겨 쓰도록 만들었습니다.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/utility/training-planner"
            className="rounded-full bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white"
          >
            훈련 플래너로 이어서 보기
          </Link>
          <Link
            href="/utility/match-recorder"
            className="rounded-full border border-emerald-700 px-5 py-2.5 text-sm font-semibold text-emerald-800"
          >
            경기 기록과 함께 쓰기
          </Link>
        </div>
      </section>

      <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">기준점: NHS 성인 신체활동 권장량</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-gray-700">
          {nhsLines.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <p className="mt-3 text-sm leading-6 text-gray-700">
          코트 예약 시간 안에는 공을 줍고 쉬는 시간도 들어 있으니, 예약한 시간이 곧 활동한 시간은 아닙니다. 테니스만으로
          권장량을 채웠는지 따지기보다, 근력 운동 2일과 고르게 나눈 활동일을 함께 챙기는 데 쓰세요.
        </p>
        <p className="mt-3 text-xs leading-5 text-gray-600">
          출처:{" "}
          <a href={NHS_ACTIVITY_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-emerald-800 underline underline-offset-2">
            NHS 19~64세 성인 신체활동 지침
          </a>
          .
        </p>
      </section>

      <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-xl font-bold text-gray-900">코트 시간별 배분 예시</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {weeklyPlans.map((plan) => (
            <article key={plan.hours} className="rounded-3xl border border-gray-200 bg-gray-50 p-6">
              <p className="text-sm font-semibold text-emerald-800">{plan.hours}</p>
              <h3 className="mt-2 text-xl font-bold text-gray-900">{plan.focus}</h3>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-gray-700">
                {plan.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="mt-3 text-xs leading-5 text-gray-600">
          시간 구간과 배분 예시는 TennisFriends 편집 제안입니다. 근력 운동 2일만 NHS 지침에서 가져왔습니다.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
        <article className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900">주간 계획 세우는 순서</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-gray-700">
            {planningSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <p className="mt-3 text-xs leading-5 text-gray-600">
            계획 순서와 경기 직전 연습 같은 조언은 TennisFriends 편집 제안이며, 4번의 근력 운동 2일은 NHS 지침입니다.
          </p>
        </article>

        <aside className="rounded-3xl border border-gray-200 bg-gray-50 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900">계획 전 체크리스트</h2>
          <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-6 text-gray-700">
            {checklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-3 text-xs leading-5 text-gray-600">체크리스트는 TennisFriends 편집 제안입니다.</p>
        </aside>
      </section>

      <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">주간 계획표</h2>
        <p className="mt-2 text-sm leading-6 text-gray-700">
          할 일 칸에는 레슨, 랠리, 게임, 근력, 쉼 중 하나를 적고, 주말에 실제로 한 것을 옆 칸에 적어 계획과 비교하세요. 이
          페이지는 아무것도 저장하지 않으니 종이에 옮겨 적거나 화면을 캡처하세요.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-sm">
            <caption className="sr-only">요일별 가능한 시간, 계획한 할 일, 실제로 한 것을 적는 주간 계획표</caption>
            <thead>
              <tr className="border-b border-gray-200 text-left text-gray-700">
                <th scope="col" className="p-2">요일</th>
                <th scope="col" className="p-2">가능한 시간</th>
                <th scope="col" className="p-2">할 일</th>
                <th scope="col" className="p-2">실제로 한 것</th>
              </tr>
            </thead>
            <tbody>
              {days.map((day) => (
                <tr key={day} className="border-b border-gray-100">
                  <th scope="row" className="p-2 text-left font-medium text-gray-900">{day}</th>
                  <td className="p-2" />
                  <td className="p-2" />
                  <td className="p-2" />
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-gray-300">
                <th scope="row" className="p-2 text-left font-medium text-gray-900">합계</th>
                <td className="p-2 text-gray-600" colSpan={3}>
                  활동한 날 ____일 / 근력 운동 ____일(NHS 기준 주 2일 이상)
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>
    </div>
  );
}
