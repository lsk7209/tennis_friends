import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "테니스화 마모 점검표",
  description:
    "밑창 패턴, 쿠셔닝, 옆면 지지 세 부위를 직접 확인하고 코트에서 미끄러진 장면과 함께 날짜별로 적어 두는 테니스화 교체 점검표입니다.",
  path: "/utility/shoe-wear-tracker",
  type: "website",
  tags: ["테니스화", "신발 마모", "테니스 장비 관리"],
});

const areas = [
  {
    name: "밑창",
    description: "자주 닿는 바깥쪽과 앞꿈치 패턴이 닳아 미끄러움이 생기지 않는지 확인합니다.",
  },
  {
    name: "쿠셔닝",
    description: "중창을 손가락으로 눌러 보고 주름이 깊게 남았는지, 착지할 때 전보다 딱딱하게 느껴지는지 확인합니다. 쿠셔닝은 신지 않아도 시간이 지나면 약해질 수 있습니다.",
  },
  {
    name: "갑피",
    description: "끈을 맨 상태에서 옆면이 늘어나 발이 신발 안에서 미끄러지는지, 뒤꿈치가 들뜨는지 확인합니다.",
  },
] as const;

const questions = [
  "최근 코트에서 미끄러지는 장면이 늘었는가",
  "같은 시간을 쳐도 경기 뒤 발이 전보다 불편하게 느껴지는가",
  "신발 측면이 주저앉아 발을 잘 잡아주지 못하는가",
  "경기 중 급정지할 때 불안감이 느껴지는가",
] as const;

export default function ShoeWearTrackerPage() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-12">
      <section className="rounded-3xl border border-orange-100 bg-gradient-to-br from-orange-50 via-white to-amber-50 p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-orange-700">Equipment Utility</p>
        <h1 className="mt-3 text-3xl font-bold text-gray-900">테니스화 마모 점검표</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-gray-700">
          아래 세 카드(밑창·쿠셔닝·갑피)로 신발 바닥과 옆면을 직접 확인하고, 코트에서 미끄러진 장면이 있었는지와 함께 기록표 양식에 날짜별로 적어 두는 점검 가이드입니다.
          이 페이지는 입력을 받거나 저장하지 않으므로 기록은 메모장이나 종이에 옮겨 적으세요.
        </p>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-gray-600">
          미국정형외과학회(AAOS)는 테니스화 같은 코트화가 모든 방향의 안정성을 위해 만들어지며, 종목에 맞는 신발이 편안함과 경기력,
          부상 예방에 중요하다고 설명합니다. 또 신발 쿠셔닝은 신지 않아도 시간이 지나면서 약해질 수 있다고 안내합니다(
          <a href="https://www.orthoinfo.org/bodypart/foot-ankle/athletic-shoes" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">AAOS OrthoInfo, 운동화 안내</a>
          ). 다만 이 점검표는 교체 시점을 스스로 판단하도록 돕는 도구일 뿐, 부상을 막아 준다고 보장하지는 않습니다.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/utility/shoe-recommender"
            className="rounded-full bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white"
          >
            신발 추천 보기
          </Link>
          <Link
            href="/utility/court-surface-advisor"
            className="rounded-full border border-orange-600 px-5 py-2.5 text-sm font-semibold text-orange-700"
          >
            코트 표면 가이드
          </Link>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {areas.map((area) => (
          <article key={area.name} className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900">{area.name}</h2>
            <p className="mt-4 text-sm leading-6 text-gray-700">{area.description}</p>
          </article>
        ))}
      </section>

      <section className="rounded-3xl border border-gray-200 bg-gray-50 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">교체 판단 질문</h2>
        <p className="mt-2 text-sm leading-6 text-gray-600">
          두 개 이상에 &lsquo;예&rsquo;라면 같은 조건에서 다른 신발과 비교해 보거나, 테니스 전문 매장에서 상태를 봐 달라고 요청해 보세요.
          몇 개 이상이면 반드시 바꿔야 한다는 공식 기준은 없습니다.
        </p>
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {questions.map((question) => (
            <li key={question} className="rounded-2xl bg-white p-4 text-sm leading-6 text-gray-700">
              {question}
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">기록표 양식</h2>
        <p className="mt-2 text-sm leading-6 text-gray-600">
          한 달에 한 번 정도 같은 기준으로 적어 두면, 마모가 갑자기 늘었는지 천천히 늘었는지 비교할 수 있습니다. 상태는 &lsquo;괜찮음 / 조금 닳음 / 많이 닳음&rsquo;처럼
          스스로 정한 같은 말로 적으세요.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm text-gray-700">
            <caption className="sr-only">테니스화 마모 기록표 양식</caption>
            <thead>
              <tr className="border-b border-gray-200 bg-orange-50">
                <th scope="col" className="px-3 py-2 font-semibold">점검 날짜</th>
                <th scope="col" className="px-3 py-2 font-semibold">밑창 패턴</th>
                <th scope="col" className="px-3 py-2 font-semibold">쿠셔닝</th>
                <th scope="col" className="px-3 py-2 font-semibold">옆면·뒤꿈치</th>
                <th scope="col" className="px-3 py-2 font-semibold">미끄러진 장면</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="px-3 py-2 text-gray-400">예: 1월 첫째 주</td>
                <td className="px-3 py-2 text-gray-400">앞꿈치 바깥쪽 조금 닳음</td>
                <td className="px-3 py-2 text-gray-400">괜찮음</td>
                <td className="px-3 py-2 text-gray-400">괜찮음</td>
                <td className="px-3 py-2 text-gray-400">없음</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="px-3 py-2">&nbsp;</td>
                <td className="px-3 py-2">&nbsp;</td>
                <td className="px-3 py-2">&nbsp;</td>
                <td className="px-3 py-2">&nbsp;</td>
                <td className="px-3 py-2">&nbsp;</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-3xl border border-amber-200 bg-amber-50 p-6 text-sm leading-6 text-amber-900">
        <h2 className="text-lg font-bold">신발이 아니라 몸이 보내는 신호일 때</h2>
        <p className="mt-2">
          발, 발목, 무릎에 통증이 생기거나 붓기가 가라앉지 않으면 신발 탓으로만 넘기지 말고 플레이를 멈추고 의료진이나 물리치료사와 상담하세요.
          이 점검표로 통증의 원인을 판단할 수는 없습니다.
        </p>
      </section>
    </div>
  );
}
