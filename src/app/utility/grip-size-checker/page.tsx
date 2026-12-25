import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

const TITLE = "그립 사이즈 확인 가이드";
const DESCRIPTION =
  "라켓 그립 사이즈 표기(숫자·인치·L 표기)를 읽는 법과 자로 재는 법, 검지 넣기 확인법을 영국테니스협회(LTA)와 라켓 제조사 공식 안내 기준으로 정리했습니다.";

export const metadata: Metadata = generatePageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/utility/grip-size-checker",
  type: "website",
  tags: ["그립 사이즈", "테니스 라켓 그립", "테니스 장비"],
});

const CHECKED_AT = "2026-12-25";

const sources = [
  {
    key: "lta",
    label: "LTA(영국테니스협회)",
    title: "Understanding tennis racket grip sizes & overgrips",
    url: "https://www.lta.org.uk/play/tennis-equipment-guide/understanding-tennis-racket-grip-sizes-and-overgrips",
  },
  {
    key: "head",
    label: "HEAD",
    title: "How To Measure Your Tennis Grip Size",
    url: "https://www.head.com/en/tennis/how-tos/how-to-measure-your-tennis-grip-size",
  },
  {
    key: "wilson",
    label: "Wilson",
    title: "Four Steps to Determine Your Tennis Racket Grip Size",
    url: "https://www.wilson.com/en-us/blog/tennis/how-tos/four-steps-determine-your-tennis-racket-grip-size",
  },
] as const;

const sizeRows = [
  { size: "0", inches: "4" },
  { size: "1", inches: "4 1/8" },
  { size: "2", inches: "4 1/4" },
  { size: "3", inches: "4 3/8" },
  { size: "4", inches: "4 1/2" },
  { size: "5", inches: "4 5/8" },
] as const;

const rulerSteps = [
  "재려는 손(라켓을 쥐는 손)을 펴고 손가락을 붙입니다.",
  "손바닥 아래쪽을 가로지르는 주름을 찾습니다.",
  "그 주름에서 약지(넷째 손가락) 끝까지 길이를 잽니다.",
  "잰 값을 그립 사이즈 표와 비교합니다.",
] as const;

function SourceTag({ label }: { label: string }) {
  return (
    <span className="ml-1 whitespace-nowrap rounded bg-gray-100 px-1.5 py-0.5 text-xs font-medium text-gray-600">
      출처: {label}
    </span>
  );
}

export default function GripSizeCheckerPage() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-12">
      <section className="rounded-3xl border border-green-100 bg-gradient-to-br from-green-50 via-white to-emerald-50 p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-green-700">Equipment Guide</p>
        <h1 className="mt-3 text-3xl font-bold text-gray-900">{TITLE}</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-gray-700">
          라켓 손잡이 굵기(그립 사이즈)를 스스로 점검할 때 참고할 수 있도록, 영국테니스협회(LTA)와 라켓
          제조사(HEAD, Wilson)가 공개한 안내를 한국어로 정리했습니다.
        </p>
        <p className="mt-3 max-w-3xl rounded-2xl bg-white/80 p-4 text-sm leading-6 text-gray-700">
          이 페이지는 손 치수를 넣으면 사이즈를 계산해 주는 도구가 아닙니다. 표기 읽는 법과 측정 방법을
          모은 안내이며, 마지막 판단은 실제 라켓을 쥐어 보고 하시는 것이 좋습니다.
        </p>
      </section>

      <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">1. 그립 사이즈 표기 읽는 법</h2>
        <ul className="mt-4 space-y-3 text-sm leading-6 text-gray-700">
          <li>
            미국에서는 그립 사이즈를 인치로 적고, 다른 대부분 지역에서는 숫자로 적는다고 Wilson은 설명합니다.
            <SourceTag label="Wilson" />
          </li>
          <li>
            라켓에 인쇄된 &lsquo;L&rsquo; 숫자가 손잡이 사이즈이며, L1은 4⅛인치, L2는 4¼인치, L3는 4⅜인치,
            L4는 4½인치로 손잡이 둘레를 잰 값이라고 LTA는 설명합니다. 숫자가 클수록 그립이 두껍습니다.
            <SourceTag label="LTA" />
          </li>
          <li>
            HEAD는 자사 테니스 라켓이 1부터 5까지 번호가 붙은 다섯 가지 사이즈로 나오며, 사이즈는 손잡이
            끝에서 확인할 수 있다고 안내합니다.
            <SourceTag label="HEAD" />
          </li>
        </ul>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[320px] border-collapse text-left text-sm">
            <caption className="mb-2 text-left text-sm font-semibold text-gray-900">
              숫자 표기와 인치 둘레 (LTA·Wilson 표에서 공통으로 확인되는 0~5번)
            </caption>
            <thead>
              <tr className="border-b border-gray-200 text-gray-600">
                <th className="py-2 pr-4 font-semibold">숫자 표기</th>
                <th className="py-2 pr-4 font-semibold">손잡이 둘레(인치)</th>
              </tr>
            </thead>
            <tbody>
              {sizeRows.map((row) => (
                <tr key={row.size} className="border-b border-gray-100 text-gray-800">
                  <td className="py-2 pr-4">{row.size}</td>
                  <td className="py-2 pr-4">{row.inches}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-2 text-xs leading-5 text-gray-500">
            LTA 표에는 6번(4 3/4인치, 특수 사이즈)까지 실려 있습니다. 밀리미터 환산값은 위 출처들이 제시하지
            않아 싣지 않았습니다.
          </p>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <article className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900">2. 자로 재는 방법</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-6 text-gray-700">
            {rulerSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <p className="mt-4 text-sm leading-6 text-gray-700">
            LTA가 안내하는 순서입니다. HEAD도 손바닥 아래쪽 가로 주름에서 약지 끝까지 재어 표와 비교하는 같은
            방식을 소개합니다.
            <SourceTag label="LTA" />
            <SourceTag label="HEAD" />
          </p>
        </article>

        <article className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900">3. 검지 넣기 확인법</h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-gray-700">
            <li>
              LTA: 라켓을 이스턴 그립으로 쥔 뒤, 반대쪽 손 검지를 손가락 끝과 그립의 손바닥 쪽 사이에 넣어
              봅니다. 공간이 너무 많으면 그립이 크고, 공간이 없으면 그립이 작은 것입니다.
              <SourceTag label="LTA" />
            </li>
            <li>
              HEAD: 라켓을 쥔 손의 손가락과 엄지 사이에 다른 손 검지가 들어갈 수 있어야 한다고 설명합니다. 손가락이
              들어가지 않으면 작고, 넣고도 공간이 남으면 크다고 봅니다.
              <SourceTag label="HEAD" />
            </li>
          </ul>
        </article>
      </section>

      <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">4. 두 사이즈 사이라면, 그리고 오버그립</h2>
        <ul className="mt-4 space-y-3 text-sm leading-6 text-gray-700">
          <li>
            측정값이 두 사이즈 사이에 있으면 작은 쪽을 고르고, 나중에 오버그립을 감아 키울 수 있다고 LTA는
            안내합니다.
            <SourceTag label="LTA" />
          </li>
          <li>
            HEAD도 일반 원칙으로 두 사이즈 중 작은 쪽을 권하고, 필요한 굵기가 될 때까지 오버그립으로 키울 수
            있다고 설명합니다.
            <SourceTag label="HEAD" />
          </li>
          <li>
            Wilson은 확신이 없으면 작은 쪽을 고르라고 하며, 오버그립을 더해 손잡이 두께를 키울 수 있다고
            설명합니다. 또 먼저 지금 쓰는 라켓의 그립 사이즈를 확인하고, 그 사이즈가 마음에 든다면 그대로
            유지하라고 권합니다.
            <SourceTag label="Wilson" />
          </li>
          <li>
            LTA에 따르면 오버그립은 기존 교체용 그립 위에 감는 것으로, 편안함을 높이고 땀을 흡수하며 손잡이
            크기를 약간 늘립니다.
            <SourceTag label="LTA" />
          </li>
        </ul>
      </section>

      <section className="rounded-3xl border border-amber-200 bg-amber-50 p-6">
        <h2 className="text-xl font-bold text-gray-900">5. 표는 출발점일 뿐입니다</h2>
        <p className="mt-3 text-sm leading-6 text-gray-700">
          LTA는 표에 적힌 &lsquo;일반적인 사용자&rsquo; 예시만 보고 고르기보다, 자 측정이나 검지 테스트로 손에
          편안한 사이즈를 찾으라고 권합니다. 측정값은 후보를 좁히는 기준으로 쓰고, 실제로 쥐었을 때의 느낌을
          함께 보세요.
          <SourceTag label="LTA" />
        </p>
      </section>

      <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-xl font-bold text-gray-900">고르기 어렵다면</h2>
          <span className="rounded-full bg-gray-900 px-3 py-1 text-xs font-semibold text-white">편집부 의견</span>
        </div>
        <p className="mt-2 text-xs leading-5 text-gray-500">
          아래 내용은 위 출처가 아니라 TennisFriends 편집부의 일반적인 제안입니다.
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-gray-700">
          <li>매장에서 같은 모델의 서로 다른 그립 사이즈를 번갈아 쥐어 보고 비교해 보세요.</li>
          <li>레슨을 받고 있다면 코치에게 평소 그립을 쥐는 모습을 보여 주고 의견을 들어 보세요.</li>
          <li>
            지금 쓰는 라켓의 사이즈 표기를 먼저 확인해 두면, 새 라켓을 볼 때 비교 기준으로 쓰기 좋습니다.
          </li>
          <li>손이나 팔에 통증이 계속된다면 장비를 바꾸기 전에 의료 전문가와 먼저 상담하세요.</li>
        </ul>
      </section>

      <section className="rounded-3xl border border-gray-200 bg-gray-50 p-6">
        <h2 className="text-lg font-bold text-gray-900">참고한 자료</h2>
        <p className="mt-1 text-xs text-gray-500">모든 자료는 {CHECKED_AT}에 확인했습니다.</p>
        <ul className="mt-4 space-y-2 text-sm leading-6 text-gray-700">
          {sources.map((source) => (
            <li key={source.key}>
              {source.label} —{" "}
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-green-700 underline underline-offset-2"
              >
                {source.title}
              </a>{" "}
              (확인일 {CHECKED_AT})
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <Link
            href="/utility"
            className="inline-block rounded-full border border-green-600 px-5 py-2.5 text-sm font-semibold text-green-700"
          >
            다른 테니스 도구 보기
          </Link>
        </div>
      </section>
    </div>
  );
}
