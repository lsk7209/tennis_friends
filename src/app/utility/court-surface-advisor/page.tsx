import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import { getSiteUrl } from "@/lib/site";

export const metadata: Metadata = generatePageMetadata({
  title: "코트 표면 가이드",
  description:
    "ITF가 코트 속도를 5단계로 나누는 기준과, 하드·클레이·잔디·실내 코트에서 처음 칠 때 직접 확인할 점, 코트별 기록표를 정리한 읽기 자료입니다.",
  path: "/utility/court-surface-advisor",
  type: "website",
  tags: ["tennis utility", "court surface", "코트 표면", "코트 속도"],
});

const ITF_RULES_URL = "https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf";
const ITF_CLASSIFIED_URL = "https://www.world.tennis/en/about-us/tennis-tech/classified-surfaces/";
const ITF_BROCHURE_URL = "https://m.itftennis.com/media/2014/itf-court-surface-assessment-programmes-brochure.pdf";

const paceCategories = [
  { category: "1", name: "느림(slow)", rating: "0~29", ball: "타입 1(빠른 공)" },
  { category: "2", name: "중간-느림(medium-slow)", rating: "30~34", ball: "타입 2(중간 공)" },
  { category: "3", name: "중간(medium)", rating: "35~39", ball: "타입 2(중간 공)" },
  { category: "4", name: "중간-빠름(medium-fast)", rating: "40~44", ball: "타입 2(중간 공)" },
  { category: "5", name: "빠름(fast)", rating: "45 이상", ball: "타입 3(느린 공)" },
] as const;

const surfaces = [
  {
    id: "hard",
    heading: "하드코트",
    body: "같은 하드코트라도 표면 코팅의 거칠기와 낡은 정도가 코트마다 다릅니다. 처음 가는 하드코트라면 랠리 첫 5분 동안 공이 튄 뒤 얼마나 앞으로 빨리 오는지부터 확인하세요. 비가 그친 뒤나 이슬이 남은 아침에는 같은 코트도 발이 미끄러질 수 있으니 젖은 자리가 있는지 먼저 둘러보세요.",
  },
  {
    id: "clay",
    heading: "클레이코트",
    body: "흙 표면이라 물을 뿌리고 고른 직후와 마른 뒤의 느낌이 다를 수 있습니다. 발이 얼마나 미끄러지는지, 선 근처에 흙이 쌓여 바운드가 튀는 곳이 있는지 먼저 걸어 보며 확인하세요. 코트를 정리한 시간과 그날 날씨를 기록표에 함께 적어 두면 다음에 비교하기 쉽습니다.",
  },
  {
    id: "grass",
    heading: "잔디·인조잔디코트",
    body: "천연잔디와 모래를 채운 인조잔디는 서로 다른 표면입니다. 인조잔디는 모래가 고르게 깔렸는지에 따라 미끄러짐과 바운드가 달라질 수 있으니 신발 바닥과 발 디딤을 먼저 점검하세요. 비가 온 뒤에는 물기가 남은 곳과 모래가 몰린 곳이 생기기 쉬우니 코트 전체를 한 번 걸어 보세요.",
  },
  {
    id: "indoor",
    heading: "실내코트",
    body: "바람과 햇빛 변수가 없어 같은 동작을 반복해 보기 쉽습니다. 다만 바닥 재질은 실내마다 다르므로 실내라는 이유만으로 빠르다거나 느리다고 단정하지 마세요. 바닥에 먼지가 쌓였거나 습한 날에는 발 디딤이 달라질 수 있으니 처음 몇 걸음으로 확인하세요.",
  },
] as const;

const firstVisitChecks = [
  "가볍게 친 공이 튄 뒤 허리 아래, 허리, 어깨 중 어느 높이까지 오는지 봅니다.",
  "공이 튄 뒤 앞으로 미끄러지듯 빨리 오는지, 떠서 천천히 오는지 비교합니다.",
  "옆으로 몇 걸음 뛰고 멈춰 보며 발이 미끄러지는 정도를 확인합니다. 미끄러우면 첫 게임은 무리한 방향 전환을 줄입니다.",
  "선 근처, 배수구 주변, 젖은 자리처럼 바운드나 발 디딤이 달라지는 곳이 있는지 둘러봅니다.",
] as const;

const goalExamples = [
  { goal: "폼을 바꾸는 연습", pick: "바람이 적은 날이나 실내처럼 변수가 적은 곳", why: "같은 동작을 같은 조건에서 반복해야 바뀐 점을 비교하기 쉽습니다." },
  { goal: "긴 랠리와 발 움직임", pick: "공이 높게 튀고 천천히 오는 코트", why: "공에 다가갈 시간이 조금 더 있어 스텝을 맞춰 보기 좋습니다." },
  { goal: "빠른 반응과 짧은 포인트", pick: "공이 낮게 빨리 오는 코트", why: "준비 동작을 일찍 끝내는 연습이 필요한 조건입니다." },
  { goal: "대회 준비", pick: "대회가 열리는 코트와 같은 표면", why: "대회 코트와 다른 조건에서만 연습하면 첫 게임에 적응 시간이 필요할 수 있습니다." },
] as const;

const recordRows = ["코트 1", "코트 2", "코트 3"] as const;

export default function Page() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-12">
      <BreadcrumbSchema items={[
        { name: '홈', item: getSiteUrl() },
        { name: '유틸리티', item: `${getSiteUrl()}/utility` },
        { name: '코트 표면 가이드', item: `${getSiteUrl()}/utility/court-surface-advisor` }
      ]} />
      <section className="rounded-3xl border border-black/5 bg-white p-8 shadow-sm">
        <p className="mb-3 text-sm font-semibold tracking-[0.18em] text-emerald-700">코트 안내</p>
        <h1 className="mb-4 text-3xl font-bold text-gray-900">코트 표면 가이드</h1>
        <p className="max-w-3xl text-base leading-7 text-gray-700">
          같은 공을 쳐도 코트에 따라 공이 튀는 높이와 빠르기가 달라집니다. 이 페이지는 국제테니스연맹(ITF)이 코트
          속도를 나누는 기준과, 처음 가는 코트에서 직접 확인할 점을 정리한 읽기 자료입니다. 코트를 추천하거나 계산하는
          기능은 없고, 아래 기록표는 종이에 옮겨 적거나 화면을 캡처해 쓰도록 만든 것입니다.
        </p>
      </section>

      <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">ITF가 코트 속도를 나누는 방법</h2>
        <p className="mt-3 text-sm leading-6 text-gray-700">
          ITF는 표면 종류가 아니라 측정한 코트 속도 등급(Court Pace Rating)으로 코트를 5단계로 나눕니다. 측정은 공을
          표면에 쏘아 튀기 전과 후의 속도를 재는 방식입니다. ITF 안내에 따르면 표면이 거칠수록 공과의 마찰이 커져 튄 뒤
          앞으로 가는 속도가 줄고, 공이 높게 튀는 표면은 공에 다가갈 시간이 늘어 더 느리게 느껴집니다.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-sm">
            <caption className="sr-only">ITF 코트 속도 등급 5단계와 등급별로 쓰도록 정한 공 종류</caption>
            <thead>
              <tr className="border-b border-gray-200 text-left text-gray-700">
                <th scope="col" className="p-2">단계</th>
                <th scope="col" className="p-2">이름</th>
                <th scope="col" className="p-2">코트 속도 등급</th>
                <th scope="col" className="p-2">쓰도록 정한 공</th>
              </tr>
            </thead>
            <tbody>
              {paceCategories.map((row) => (
                <tr key={row.category} className="border-b border-gray-100">
                  <th scope="row" className="p-2 text-left font-medium text-gray-900">{row.category}</th>
                  <td className="p-2 text-gray-800">{row.name}</td>
                  <td className="p-2 text-gray-800">{row.rating}</td>
                  <td className="p-2 text-gray-800">{row.ball}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-gray-700">
          <li>속도 등급 구간과 공 종류는 ITF 2026 테니스 규칙 부록 I에 나옵니다.</li>
          <li>ITF는 같은 코트라도 날씨, 사용량, 관리에 따라 성질이 바뀔 수 있어 측정 결과는 측정한 날 기준이라고 밝힙니다.</li>
          <li>ITF는 분류를 받은 표면 제품 목록(ITF Classified Surfaces)을 따로 두고, 분류는 코트 속도 등급만으로 정하며 ITF의 승인이나 보증을 뜻하지 않는다고 밝힙니다. 자주 가는 코트라면 운영자에게 표면 제품명과 ITF 분류를 받은 제품인지 물어보세요.</li>
          <li>제품명을 모르거나 측정 기록을 확인하기 어렵다면, 아래 점검처럼 직접 쳐 보며 판단하는 편이 현실적입니다.</li>
        </ul>
        <p className="mt-3 text-xs leading-5 text-gray-600">
          출처:{" "}
          <a href={ITF_RULES_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-emerald-700 underline underline-offset-2">
            ITF 2026 테니스 규칙(Rules of Tennis) 부록 I
          </a>
          ,{" "}
          <a href={ITF_CLASSIFIED_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-emerald-700 underline underline-offset-2">
            ITF 표면 분류 안내
          </a>
          ,{" "}
          <a href={ITF_BROCHURE_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-emerald-700 underline underline-offset-2">
            ITF 코트 표면 평가 프로그램 안내서
          </a>
          (PDF, 문서 끝 표기 01/23)
          .
        </p>
      </section>

      <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-xl font-bold text-gray-900">표면별로 먼저 확인할 점</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {surfaces.map((section) => (
            <article key={section.id} className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
              <h3 className="mb-2 text-lg font-semibold text-gray-900">{section.heading}</h3>
              <p className="text-sm leading-6 text-gray-700">{section.body}</p>
            </article>
          ))}
        </div>
        <p className="mt-3 text-xs leading-5 text-gray-600">
          표면별 설명은 TennisFriends 편집팀의 관찰입니다. ITF 안내서는 코트 성질이 날씨, 사용량, 관리에 따라 바뀔 수 있다고 설명하며, ITF 분류는 표면 종류와 속도 단계를 짝지어 정하지 않습니다.
        </p>
      </section>

      <section className="rounded-3xl border border-gray-200 bg-gray-50 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">처음 가는 코트에서 5분 점검</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-6 text-gray-700">
          {firstVisitChecks.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </section>

      <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">연습 목적별로 고르는 기준</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-sm">
            <caption className="sr-only">연습 목적별로 고를 만한 코트 조건과 이유</caption>
            <thead>
              <tr className="border-b border-gray-200 text-left text-gray-700">
                <th scope="col" className="p-2">연습 목적</th>
                <th scope="col" className="p-2">고를 만한 조건</th>
                <th scope="col" className="p-2">이유</th>
              </tr>
            </thead>
            <tbody>
              {goalExamples.map((row) => (
                <tr key={row.goal} className="border-b border-gray-100">
                  <th scope="row" className="p-2 text-left font-medium text-gray-900">{row.goal}</th>
                  <td className="p-2 text-gray-800">{row.pick}</td>
                  <td className="p-2 text-gray-800">{row.why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs leading-5 text-gray-600">
          이 표는 TennisFriends 편집 기준입니다. 표면 이름보다 위 5분 점검에서 느낀 바운드 높이와 빠르기로 고르세요.
        </p>
      </section>

      <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">내가 치는 코트 기록표</h2>
        <p className="mt-2 text-sm leading-6 text-gray-700">
          자주 가는 코트마다 한 줄씩 적어 두면 대회나 약속 장소를 정할 때 비교하기 쉽습니다. 이 페이지는 아무것도 저장하지
          않으니 종이에 옮겨 적거나 화면을 캡처하세요.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-sm">
            <caption className="sr-only">코트별 표면, 바운드 높이, 빠르기, 발 디딤을 적는 기록표</caption>
            <thead>
              <tr className="border-b border-gray-200 text-left text-gray-700">
                <th scope="col" className="p-2">코트</th>
                <th scope="col" className="p-2">표면</th>
                <th scope="col" className="p-2">바운드 높이</th>
                <th scope="col" className="p-2">공이 오는 빠르기</th>
                <th scope="col" className="p-2">발 디딤·메모</th>
              </tr>
            </thead>
            <tbody>
              {recordRows.map((row) => (
                <tr key={row} className="border-b border-gray-100">
                  <th scope="row" className="p-2 text-left font-medium text-gray-900">{row}</th>
                  <td className="p-2" />
                  <td className="p-2 text-gray-600">허리 아래 / 허리 / 어깨</td>
                  <td className="p-2 text-gray-600">느림 / 보통 / 빠름</td>
                  <td className="p-2" />
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/utility/court-conditions" className="rounded-full bg-emerald-700 px-4 py-2 text-sm font-semibold text-white">
            코트 환경 적합도 체크
          </Link>
          <Link href="/utility/training-planner" className="rounded-full border border-emerald-700 px-4 py-2 text-sm font-semibold text-emerald-700">
            테니스 훈련 플래너
          </Link>
        </div>
      </section>
    </div>
  );
}
