import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "오버그립 교체 시기 가이드",
  description:
    "영국테니스협회(LTA)가 안내하는 오버그립 교체 신호 4가지와, 내 교체 주기를 직접 찾는 기록표를 정리한 읽기 자료입니다. 알림 기능은 없습니다.",
  path: "/utility/overgrip-replacement-reminder",
  type: "website",
  tags: ["오버그립 교체", "테니스 그립 관리", "테니스 장비"],
});

const LTA_GRIP_URL = "https://lta.org.uk/play/tennis-equipment-guide/understanding-tennis-racket-grip-sizes-and-overgrips";

const signs = [
  {
    title: "끈적임이 사라졌다",
    detail: "그립이 미끄럽거나 잡고 있기 힘들게 느껴집니다.",
  },
  {
    title: "해지고 얇아졌다",
    detail: "표면이 해지거나, 색이 변하거나, 소재가 얇아진 곳이 보입니다.",
  },
  {
    title: "땀을 너무 오래 머금었다",
    detail: "땀을 오래 흡수한 오버그립은 제 역할을 덜 합니다.",
  },
  {
    title: "딱딱하거나 납작해졌다",
    detail: "굳거나 눌린 오버그립은 물집과 불편함을 만들 수 있습니다.",
  },
] as const;

const types = [
  {
    title: "흡수형",
    detail: "LTA는 땀을 많이 흘리는 사람이라면 흡수형을 고를 수 있다고 안내합니다.",
  },
  {
    title: "접착형(끈적이는 타입)",
    detail: "손에 붙는 듯한 느낌으로 더 단단하게 잡히는 감각을 원할 때 고릅니다.",
  },
] as const;

const steps = [
  "새로 감은 날짜를 기록표에 적습니다.",
  "치고 나올 때마다 그 오버그립으로 친 횟수에 한 칸씩 표시합니다.",
  "위 네 가지 신호 중 하나가 처음 보인 날, 그때까지 친 횟수를 적습니다.",
  "두세 번 감아 보면 '나는 대략 몇 번 치면 신호가 온다'는 내 기준이 생깁니다. 땀이 많은 여름에는 그 기준이 짧아질 수 있으니 계절별로 따로 봅니다.",
] as const;

const recordRows = ["1번째", "2번째", "3번째"] as const;

export default function OvergripReplacementReminderPage() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-12">
      <section className="rounded-3xl border border-green-100 bg-gradient-to-br from-green-50 via-white to-emerald-50 p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-green-800">Equipment Utility</p>
        <h1 className="mt-3 text-3xl font-bold text-gray-900">오버그립 교체 시기 가이드</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-gray-700">
          오버그립은 원래 그립 위에 덧감는 얇은 테이프로, 손의 편안함과 땀 흡수를 돕고 손잡이를 조금 굵게 만듭니다.
          영국테니스협회(LTA)는 몇 주마다 바꾸라는 숫자 대신 정기적으로 바꾸라고 안내합니다. 그래서 이 페이지도 정해진
          주기를 내놓지 않고, 교체 신호와 내 주기를 직접 찾는 기록표를 정리했습니다. 날짜를 알려 주는 알림 기능은
          없습니다.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/utility/grip-size-checker"
            className="rounded-full bg-green-700 px-5 py-2.5 text-sm font-semibold text-white"
          >
            그립 사이즈 확인
          </Link>
          <Link
            href="/utility/equipment-maintenance-scheduler"
            className="rounded-full border border-green-700 px-5 py-2.5 text-sm font-semibold text-green-800"
          >
            장비 관리 스케줄러
          </Link>
        </div>
      </section>

      <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">바꿔야 한다는 신호 4가지</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {signs.map((sign) => (
            <article key={sign.title} className="rounded-2xl bg-gray-50 p-4">
              <h3 className="text-base font-semibold text-gray-900">{sign.title}</h3>
              <p className="mt-1 text-sm leading-6 text-gray-700">{sign.detail}</p>
            </article>
          ))}
        </div>
        <p className="mt-3 text-xs leading-5 text-gray-600">
          출처:{" "}
          <a href={LTA_GRIP_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-green-800 underline underline-offset-2">
            LTA 그립 사이즈와 오버그립 안내
          </a>
          . 네 가지 신호와 흡수형·접착형 설명은 이 안내를 우리말로 옮긴 것입니다.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        {types.map((type) => (
          <article key={type.title} className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900">{type.title}</h2>
            <p className="mt-3 text-sm leading-6 text-gray-700">{type.detail}</p>
          </article>
        ))}
      </section>

      <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">내 교체 주기 찾는 법</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-6 text-gray-700">
          {steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p className="mt-3 text-sm leading-6 text-gray-700">
          오버그립을 새로 감으면 손잡이 두께가 조금 달라집니다. 오버그립을 두 겹으로 감거나 두께가 다른 제품으로 바꾼 뒤 손에 맞지 않는 느낌이 들면 그립
          사이즈 확인 페이지에서 손잡이 굵기를 다시 점검해 보세요.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-sm">
            <caption className="sr-only">오버그립을 감은 날짜, 친 횟수, 처음 보인 교체 신호를 적는 기록표</caption>
            <thead>
              <tr className="border-b border-gray-200 text-left text-gray-700">
                <th scope="col" className="p-2">감은 순서</th>
                <th scope="col" className="p-2">감은 날짜</th>
                <th scope="col" className="p-2">친 횟수</th>
                <th scope="col" className="p-2">처음 보인 신호</th>
                <th scope="col" className="p-2">메모(계절·땀·실내외)</th>
              </tr>
            </thead>
            <tbody>
              {recordRows.map((row) => (
                <tr key={row} className="border-b border-gray-100">
                  <th scope="row" className="p-2 text-left font-medium text-gray-900">{row}</th>
                  <td className="p-2" />
                  <td className="p-2" />
                  <td className="p-2" />
                  <td className="p-2" />
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs leading-5 text-gray-600">
          이 페이지는 아무것도 저장하지 않습니다. 종이에 옮겨 적거나 화면을 캡처해 쓰세요. 기록하는 방법은 TennisFriends
          편집 제안입니다.
        </p>
      </section>
    </div>
  );
}
