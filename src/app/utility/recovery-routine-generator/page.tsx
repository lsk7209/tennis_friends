import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "테니스 회복 루틴 체크리스트",
  description:
    "가벼운 연습 후, 강한 경기 후, 연속 일정 중 세 상황별로 쿨다운, 수분, 수면, 통증 확인 순서를 정리한 고정 체크리스트입니다. 입력값으로 루틴을 만들어 주는 계산기가 아닙니다.",
  path: "/utility/recovery-routine-generator",
  type: "website",
  tags: ["테니스 회복", "경기 후 루틴", "쿨다운", "회복 체크리스트"],
});

const AHA_URL = "https://www.heart.org/en/healthy-living/fitness/fitness-basics/warm-up-cool-down";
const NHS_STRETCH_URL = "https://www.nhs.uk/live-well/exercise/how-to-stretch-after-exercising/";
const NHS_WATER_URL = "https://www.nhs.uk/live-well/eat-well/food-guidelines-and-food-labels/water-drinks-nutrition/";
const CDC_SLEEP_URL = "https://www.cdc.gov/sleep/about/index.html";
const NHS_SPRAINS_URL = "https://www.nhs.uk/conditions/sprains-and-strains/";

const routines = [
  {
    label: "가벼운 연습 후",
    items: [
      "5~10분 동안 걷는 속도를 줄이며 쿨다운",
      "하체 위주 스트레칭을 반동 없이, 아프지 않게",
      "땀을 흘렸다면 물 더 마시기",
      "평소 잠자는 시간 지키기",
    ],
  },
  {
    label: "강한 경기 후",
    items: [
      "쿨다운 걷기와 스트레칭을 평소보다 길게",
      "땀을 많이 흘렸다면 물을 나눠서 더 마시기",
      "끼니를 거르지 말고 평소처럼 식사하기",
      "아픈 곳이 있는지 경기 직후와 다음 날 아침 확인",
    ],
  },
  {
    label: "연속 일정 중",
    items: [
      "경기 사이 그늘이나 실내에서 쉬기",
      "통증이 생기면 그날 남은 경기는 쉬고, 아래 진료 신호 확인",
      "다음 날 연습은 강도와 시간을 줄여 계획",
      "통증이 없을 때만 다음 경기 전 워밍업 5~10분 다시 하기",
    ],
  },
] as const;

const priorities = [
  "경기 중 통증이 생기면 그날은 플레이를 멈춥니다. 회복 루틴은 통증을 치료하는 방법이 아닙니다.",
  "피곤한 날에는 연습 시간이나 강도를 줄이는 것도 계획에 넣습니다.",
  "경기 날짜, 한 일, 다음 날 몸 상태를 짧게 적어 두면 나에게 맞는 순서를 찾기 쉽습니다.",
] as const;

const sourceRows = [
  { item: "쿨다운", detail: "운동 후 5~10분 동안 걷는 속도를 줄이고, 스트레칭은 10~30초씩 반동 없이, 강하지만 아프지 않게", source: "AHA", url: AHA_URL },
  { item: "운동 후 스트레칭", detail: "엉덩이, 허벅지 뒤·안쪽·앞쪽, 종아리 스트레칭을 약 5분, 각 15~20초 유지", source: "NHS", url: NHS_STRETCH_URL },
  { item: "수분", detail: "하루 6~8잔은 참고치이고, 더운 곳에 있거나 오래 운동했거나 땀을 흘렸다면 더 마시기. 소변이 맑은 연노란색이 되도록", source: "NHS", url: NHS_WATER_URL },
  { item: "수면", detail: "18~60세 성인은 하루 7시간 이상, 같은 시간에 자고 일어나기, 오후·저녁 카페인 피하기", source: "CDC", url: CDC_SLEEP_URL },
] as const;

export default function RecoveryRoutineGeneratorPage() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-12">
      <section className="rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">Recovery Checklist</p>
        <h1 className="mt-3 text-3xl font-bold text-gray-900">테니스 회복 루틴 체크리스트</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-gray-700">
          경기 뒤에 무엇부터 할지 헷갈릴 때 보는 상황별 고정 체크리스트입니다. 입력값을 받아 루틴을 새로 만들어 주지는 않습니다.
          아래 세 상황 중 오늘에 가까운 것을 골라 순서대로 확인하세요. 의학적 진단이나 치료를 대신하지 않습니다.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/utility/sleep-readiness-check"
            className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white"
          >
            수면 준비도 체크
          </Link>
          <Link
            href="/utility/hydration-planner"
            className="rounded-full border border-blue-600 px-5 py-2.5 text-sm font-semibold text-blue-700"
          >
            수분 플래너 보기
          </Link>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {routines.map((routine) => (
          <article key={routine.label} className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900">{routine.label}</h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-gray-700">
              {routine.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="rounded-3xl border border-gray-200 bg-gray-50 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">회복 루틴 우선순위</h2>
        <ul className="mt-4 space-y-3 text-sm leading-6 text-gray-700">
          {priorities.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">체크리스트의 근거</h2>
        <p className="mt-2 text-sm leading-6 text-gray-600">
          체크리스트의 시간과 방법은 아래 공식 자료의 일반 안내를 옮긴 것입니다. 세 상황으로 나눈 방식은 TennisFriends 편집 기준입니다. 2026년 12월 확인.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-700">
            <caption className="mb-2 text-left text-sm text-gray-500">항목별 공식 안내 요약</caption>
            <thead>
              <tr className="border-b border-gray-200">
                <th scope="col" className="py-2 pr-4 font-semibold">항목</th>
                <th scope="col" className="py-2 pr-4 font-semibold">공식 안내 내용</th>
                <th scope="col" className="py-2 font-semibold">출처</th>
              </tr>
            </thead>
            <tbody>
              {sourceRows.map((row) => (
                <tr key={row.item} className="border-b border-gray-100 align-top">
                  <td className="py-2 pr-4 font-medium">{row.item}</td>
                  <td className="py-2 pr-4">{row.detail}</td>
                  <td className="py-2">
                    <a href={row.url} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
                      {row.source}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-3xl border border-red-200 bg-red-50 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-red-900">회복 루틴보다 진료가 먼저인 경우</h2>
        <p className="mt-2 text-sm leading-6 text-red-900">
          NHS의 삐거나 접질림 안내를 옮겼습니다. 한국에서는 119나 가까운 응급실, 병원을 이용하세요.{" "}
          <a href={NHS_SPRAINS_URL} target="_blank" rel="noopener noreferrer" className="underline">
            NHS 원문 보기
          </a>
        </p>
        <h3 className="mt-4 text-base font-semibold text-red-900">바로 응급 진료(119 또는 응급실) — 하나라도 해당하면</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-red-900">
          <li>다칠 때 뚝 하는 소리를 들었다</li>
          <li>다친 부위의 모양이 변했거나 이상한 각도로 꺾여 있다</li>
          <li>다친 부위에 감각이 없거나, 따끔거리거나, 저리다</li>
          <li>다친 부위 주변 피부색이 파랗거나 회색으로 변하는 등 달라졌거나, 만지면 차갑다</li>
        </ul>
        <p className="mt-2 text-sm leading-6 text-red-900">
          NHS는 뼈가 부러졌을 수 있어 엑스레이가 필요하다고 설명합니다. 직접 운전하지 말고 다른 사람에게 데려다 달라고 하거나 구급차를 부르고, 복용 중인 약을 챙기세요.
        </p>
        <h3 className="mt-4 text-base font-semibold text-red-900">빨리 진료를 받아야 하는 경우 — 하나라도 해당하면</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-red-900">
          <li>매우 아프거나 통증이 점점 심해진다</li>
          <li>붓기나 멍이 많거나 점점 심해진다</li>
          <li>체중을 전혀 실을 수 없거나 몇 걸음 이상 걷지 못한다</li>
          <li>매우 뻣뻣하거나 움직이기 어렵다</li>
          <li>스스로 관리했는데도 나아지지 않는다</li>
          <li>체온이 매우 높거나, 덥거나 춥거나 떨린다 (NHS는 감염일 수 있다고 설명합니다)</li>
        </ul>
      </section>
    </div>
  );
}
