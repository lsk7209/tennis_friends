import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import AuthorByline from "@/components/AuthorByline";
import { getSiteUrl } from "@/lib/site";

const siteUrl = getSiteUrl();
const title = "테니스 수분·전해질 관리 — 물이 기본, 전해질은 언제, 내 땀 양 기록표";
const description =
  "테니스 연습과 경기에서 물과 전해질 음료를 언제 생각할지 NHS·질병관리청·CDC NIOSH·USTA 안내로 확인하고, USTA 방법으로 내 땀 양을 적는 기록표와 진료 기준을 정리했습니다(2026년 12월 25일 확인).";
const publishedAt = "2026-03-07";
const updatedAt = "2026-12-25";

const faqItems = [
  {
    question:
      "한 시간 연습에도 이온음료를 마셔야 하나요?",
    answer:
      "이번에 확인한 자료 가운데 한 시간 연습에 전해질 음료가 필요하다고 정한 곳은 없었습니다. NHS는 물이나 설탕 없는 묽은 음료를 기본으로 안내하고, NIOSH는 몇 시간 동안 땀을 흘릴 때 전해질이 균형 잡힌 스포츠음료를 권합니다.",
  },
  {
    question:
      "물을 많이 마실수록 좋은가요?",
    answer:
      "아닙니다. 더위 속 작업자를 위한 NIOSH 권고는 대체로 시간당 6컵(약 1.4리터)을 넘지 않도록 합니다. 질환 때문에 물 섭취 지침을 받았다면 그 지침을 따르세요.",
  },
  {
    question:
      "운동 전후 체중은 꼭 재야 하나요?",
    answer:
      "필수는 아닙니다. USTA가 자기 땀 양을 알아보는 쉬운 방법으로 소개할 뿐입니다. 재 본다면 같은 조건에서 몇 번 모아 마시는 계획을 세우는 참고로 쓰고, 목표 섭취량으로 바꾸지는 마세요.",
  },
  {
    question:
      "소변 색은 어떻게 보나요?",
    answer:
      "NHS는 하루 동안 소변이 옅은 색으로 유지될 만큼 마시라고 합니다. 짙은 노란색에 냄새가 강한 소변이나 평소보다 덜 자주 보는 소변은 NHS가 꼽는 탈수 신호입니다. NHS는 소변이 짙은 노란색이거나 평소보다 소변을 적게 보면(아기라면 젖은 기저귀가 평소보다 적으면) 서둘러 진료를 받으라고 합니다(영국 기준 당일 GP 진료나 NHS 111).",
  },
];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${siteUrl}/blog/tennis-hydration-electrolyte-guide` },
  openGraph: {
    title,
    description,
    type: "article",
    locale: "ko_KR",
    siteName: "TennisFriends",
    url: `${siteUrl}/blog/tennis-hydration-electrolyte-guide`,
    publishedTime: publishedAt,
    modifiedTime: updatedAt,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function TennisHydrationElectrolyteGuidePage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-slate-50">
      <BreadcrumbSchema
        items={[
          { name: "TennisFriends", item: siteUrl },
          { name: "블로그", item: `${siteUrl}/blog` },
          { name: title, item: `${siteUrl}/blog/tennis-hydration-electrolyte-guide` },
        ]}
      />
      <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-14">
        <header className="mb-6">
          <p className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-300">
            영양·건강 가이드
          </p>
          <h1 className="mb-4 text-3xl font-bold leading-tight sm:text-4xl">
            {title}
          </h1>
          <AuthorByline publishedAt={publishedAt} updatedAt={updatedAt} />
        </header>

        <section className="prose prose-lg max-w-none dark:prose-invert">
          <div className="article-summary">
          <p><strong>먼저 정리하면</strong></p>
          <ul>
          <li>평소 연습의 기본은 물입니다. NHS는 물(또는 설탕 없는 묽은 음료)을 규칙적으로 마시고, 더운 날과 운동할 때는 더 마시며, 하루 동안 소변이 옅은 색으로 유지될 만큼 마시라고 합니다.</li>
          <li>이번에 확인한 출처에서 전해질 음료가 나오는 상황은 좁습니다. 미국 NIOSH는 몇 시간 동안 땀을 흘리는 작업에서 전해질이 균형 잡힌 스포츠음료를, NHS는 열탈진 처치 때 염분을 보충하는 스포츠음료나 수분 보충 분말을 언급합니다.</li>
          <li>땀 양은 사람마다 크게 다릅니다. USTA는 운동 전후 체중으로 자기 땀 양을 재 보는 방법을 소개합니다. 아래 기록표로 내 숫자를 모아 보세요.</li>
          </ul>
          <p>이 글은 2026년 12월 25일 NHS, 질병관리청, 미국 CDC·NIOSH, USTA 자료를 직접 열어 확인해 다시 썼습니다. 일반 건강 정보이며 진단이나 치료, 개인 섭취량 처방을 대신하지 않습니다.</p>
          </div>
          <h2>1. 물이 기본인 이유와 마시는 시점</h2>
          <p><a href="https://www.nhs.uk/conditions/dehydration" target="_blank" rel="noopener noreferrer">NHS 탈수 안내</a>는 성인과 어린이의 탈수 신호로 목마름, 두통과 머리가 띵한 느낌, 짙은 노란색에 냄새가 강한 소변, 평소보다 소변을 덜 자주 보는 것, 어지럽거나 머리가 띵한 느낌, 피곤함, 입·입술·혀가 마름, 눈이 꺼져 보임의 여덟 가지를 꼽습니다. 예방으로는 물이나 설탕 없는 묽은 음료를 규칙적으로 마시고, 더운 날·운동할 때·구토나 설사가 있을 때 더 마시며, 소변이 옅은 색으로 유지될 만큼 마시라고 합니다.</p>
          <p>시점은 질병관리청 <a href="https://health.kdca.go.kr/healthinfo/biz/health/gnrlzHealthInfo/gnrlzHealthInfo/gnrlzHealthInfoView.do?cntnts_sn=3848" target="_blank" rel="noopener noreferrer">폭염 건강 안내</a>가 구체적입니다. 폭염 속 활동 전 약 2컵(1/2리터), 활동 중 20분마다 한 컵을 마시고 갈증이 날 때까지 기다리지 말라고 합니다. 테니스에서는 체인지오버나 게임 사이 쉬는 시간이 이 간격을 지키기 쉬운 순간입니다(편집부 적용).</p>
          <p>시간대도 같은 질병관리청 안내에 나옵니다. 가장 힘든 육체 활동은 그날 가장 시원한 시간대에 하고, 가장 더운 시간에는 활동 강도를 낮추며 더 자주 쉬라고 안내합니다. 폭염경보가 내려지면 야외행사와 활동을 하지 말고, 장시간 활동을 피하며, 오후 2~5시 옥외활동을 멈추라고 합니다. 오후 2~5시 외출과 활동 자체를 피하라는 문장은 취약계층을 위한 안내입니다. 연습 시간을 고를 수 있다면 그날 가장 더운 시간을 피해 잡는 편이 이 안내에 맞습니다(편집부 적용).</p>
          <h2>2. 전해질은 언제 생각하나</h2>
          <p><a href="https://www.usta.com/en/home/improve/tennis-health---fitness/national/hydration-matters.html" target="_blank" rel="noopener noreferrer">USTA 수분 안내</a>는 나트륨이 땀으로 잃는 주된 전해질이며, 땀 1리터에 담긴 나트륨이 200mg에서 2000mg까지 사람마다 크게 다르다고 설명합니다. 땀 양과 땀 속 나트륨 농도가 모두 사람마다 달라 한 가지 방식이 모두에게 맞지 않는다는 것이 USTA의 요지입니다.</p>
          <p>그래서 이 글은 전해질 음료를 언제 마시라고 정해 주지 않고, 출처가 언급한 상황만 표로 나눴습니다.</p>
          <table>
          <caption>출처별로 본 물과 전해질 음료 (2026년 12월 25일 확인, 개인 처방 아님)</caption>
          <thead><tr><th scope="col">상황</th><th scope="col">출처가 말하는 것</th><th scope="col">출처</th></tr></thead>
          <tbody>
          <tr><th scope="row">평소 연습과 더운 날</th><td>물이나 설탕 없는 묽은 음료를 규칙적으로, 더운 날과 운동할 때 더 마신다</td><td>NHS 탈수 안내</td></tr>
          <tr><th scope="row">2시간 미만의 중간 강도 더위 속 활동</th><td>15~20분마다 물 1컵(8온스, 약 240ml)</td><td>CDC NIOSH(작업자 대상)</td></tr>
          <tr><th scope="row">몇 시간 동안 땀을 흘릴 때</th><td>전해질이 균형 잡힌 스포츠음료를 마신다</td><td>CDC NIOSH(작업자 대상)</td></tr>
          <tr><th scope="row">마시는 양의 상한</th><td>대체로 시간당 6컵(약 1.4리터)을 넘지 않는다</td><td>CDC NIOSH(작업자 대상)</td></tr>
          <tr><th scope="row">열탈진 처치 중</th><td>물을 충분히 주거나, 땀으로 잃은 염분을 보충하는 스포츠음료나 수분 보충 분말을 준다</td><td>NHS 열탈진·열사병 안내</td></tr>
          <tr><th scope="row">구토·설사로 수분을 많이 잃었을 때</th><td>약사가 물에 타서 마시는 경구 수분 보충 용액을 권할 수 있다</td><td>NHS 탈수 안내</td></tr>
          </tbody>
          </table>
          <p><a href="https://www.cdc.gov/niosh/heat-stress/recommendations/index.html" target="_blank" rel="noopener noreferrer">NIOSH 권고</a>는 더운 환경에서 일하는 사람을 위한 안내라 동호인 경기에 그대로 맞는 기준은 아닙니다. 다만 '몇 시간 동안 땀을 흘리는 날'과 '한 시간 남짓 치는 날'을 나눠 생각하는 데 참고가 됩니다. 염분 섭취를 제한하라는 의료진 지침을 받았다면 스포츠음료나 보충제를 더하기 전에 의료진과 상의하세요(편집부 권고).</p>
          <h2>3. 내 땀 양 기록표</h2>
          <p>USTA가 소개하는 방법은 다음과 같습니다. 방광을 비우고, 운동 전에 체중을 재고, 한 시간 운동한 뒤, 다시 체중을 잽니다. 그동안 화장실에 가지 않고 아무것도 마시지 않았다면 줄어든 체중이 그 시간의 땀 양입니다(USTA는 1파운드를 16액량온스로 환산합니다. 미터법으로는 대략 1kg이 1리터 안팎입니다). USTA는 탈수로 체중의 2%만 줄어도 경련, 메스꺼움과 구토, 피로, 두통, 어지럼, 정신 상태 변화, 저나트륨혈증이 생길 수 있다고 적습니다.</p>
          <p>USTA 방법은 1시간 운동을 기준으로 합니다. 테니스 연습은 90분이나 2시간인 날이 많으니, 운동 시간이 1시간이 아니면 시간당 값으로 나눠 적어야 날마다 비교할 수 있습니다. 아래 계산은 편집부가 USTA 방법을 옮긴 것입니다.</p>
          <ol>
          <li>땀 양(kg) = 운동 전 체중 − 운동 후 체중 + 그동안 마신 양. 마신 양 1리터를 대략 1kg으로 봅니다. USTA 방법은 아무것도 마시지 않는 것을 전제로 하므로, 마신 양을 더하는 것은 편집부가 덧붙인 근사입니다.</li>
          <li>시간당 땀 양 = 땀 양 ÷ 운동한 시간(시간 단위로, 90분이면 1.5, 2시간이면 2).</li>
          <li>중간에 화장실에 갔다면 그 회차는 '정확하지 않음'으로 표시하고 비교에서 뺍니다.</li>
          </ol>
          <p>예시(가상의 숫자, 편집부 계산): 90분 연습 전 70.0kg, 연습 후 69.4kg이고 그동안 0.5리터를 마셨다면 땀 양은 0.6 + 0.5 = 1.1kg, 대략 1.1리터입니다. 1.5시간으로 나누면 시간당 약 0.7리터입니다. 이 숫자는 그날 그 날씨에서 나온 내 기록일 뿐 목표 섭취량이 아닙니다.</p>
          <table>
          <caption>연습 날 땀 양 기록표 (USTA 방법을 옮긴 편집부 양식, 첫 줄은 가상의 예시, 나머지 빈칸은 직접 적기)</caption>
          <thead><tr><th scope="col">회차</th><th scope="col">날짜·시간대</th><th scope="col">기온·날씨 메모</th><th scope="col">운동 시간</th><th scope="col">운동 전 체중</th><th scope="col">운동 후 체중</th><th scope="col">그동안 마신 양</th><th scope="col">시간당 땀 양(계산)</th><th scope="col">몸 상태 메모</th></tr></thead>
          <tbody>
          <tr><th scope="row">예시(가상)</th><td>7월 토요일 오전</td><td>맑고 더움</td><td>1.5시간</td><td>70.0kg</td><td>69.4kg</td><td>0.5리터</td><td>약 0.7리터</td><td>특이 신호 없음</td></tr>
          <tr><th scope="row">1회차</th><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
          <tr><th scope="row">2회차</th><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
          <tr><th scope="row">3회차</th><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
          </tbody>
          </table>
          <p>읽는 법(편집부 기준): 비슷한 기온과 비슷한 운동 시간의 회차끼리 시간당 값을 비교합니다. 세 번쯤 모이면 '이 정도 날씨면 나는 시간당 이만큼 흘린다'는 감이 생깁니다. 이 숫자로 목표 섭취량을 정하지는 말고, 위 출처의 마시는 시점과 상한 안에서 계획을 세우는 데 쓰세요. 기록을 계획으로 옮길 때는 <Link href="/utility/hydration-planner">수분 섭취 플래너</Link>를 쓸 수 있습니다. 체중 변화가 크거나 어지럼·두통이 함께 있었다면 다음 연습은 강도를 낮추고(편집부 권고), 아래 기준에 해당하면 진료를 받으세요.</p>
          <h2>4. 이럴 땐 운동을 멈추고 진료를 받으세요</h2>
          <h3>탈수 신호가 가라앉지 않으면</h3>
          <p><a href="https://www.nhs.uk/conditions/dehydration" target="_blank" rel="noopener noreferrer">NHS 탈수 안내</a>는 다음 중 하나라도 있으면 서둘러 진료를 받으라고 합니다(영국 기준 당일 GP 진료나 NHS 111).</p>
          <ul>
          <li>평소와 다르게 피곤하다(아이라면 처지고 졸려 한다)</li>
          <li>일어설 때 어지럽고, 그 어지럼이 가시지 않는다</li>
          <li>소변이 짙은 노란색이거나 평소보다 소변을 적게 본다(아기라면 젖은 기저귀가 평소보다 적다)</li>
          <li>본인이나 아이가 숨을 빠르게 쉬거나 심장이 빨리 뛴다</li>
          <li>아기나 어린이가 울 때 눈물이 거의 없거나 전혀 없다</li>
          <li>아기 머리의 말랑한 부분(대천문)이 안쪽으로 꺼져 있다</li>
          </ul>
          <p>NHS가 든 여섯 항목을 줄이지 않고 모두 옮겼습니다. 아기·어린이 항목은 테니스와 직접 관계가 없어 보여도, 더운 날 코트에 아이를 데려온 경우를 위해 그대로 둡니다.</p>
          <p>본인이나 다른 사람에게 탈수 신호가 있으면서 다음 중 하나라도 있으면 NHS는 999(국내 119)에 전화하거나 응급실로 가라고 합니다. 탈수의 심각한 합병증인 쇼크의 신호일 수 있다고 설명합니다. 응급실에 직접 운전해서 가지 말고 다른 사람에게 운전을 부탁하거나 119를 불러 구급차를 요청하고, 먹고 있는 약을 챙기세요.</p>
          <ul>
          <li>피부, 입술, 혀가 파랗거나 회색이거나 창백하거나 얼룩덜룩하다(갈색이나 검은 피부에서는 손바닥이나 발바닥에서 더 잘 보일 수 있음)</li>
          <li>피부가 차갑게 느껴진다</li>
          <li>숨쉬기 어렵거나, 숨을 빠르게 많이 쉰다</li>
          <li>혼란스러워한다</li>
          <li>평소보다 졸리거나, 깨우기 어렵다</li>
          </ul>
          <h3>열탈진 신호가 보이면: 그날 경기는 멈추고 식히기</h3>
          <p>NHS가 꼽는 열탈진 신호는 피로, 어지럼, 두통, 메스꺼움이나 구토, 땀을 많이 흘리며 창백하고 축축한 피부(갈색이나 검은 피부에서는 색 변화가 잘 보이지 않을 수 있음), 팔·다리·배의 근육 경련(쥐), 높은 체온, 심한 갈증, 짜증입니다. NHS가 안내하는 처치는 네 가지입니다.</p>
          <ol>
          <li>시원한 곳으로 옮기고 불필요한 옷을 벗깁니다.</li>
          <li>물을 충분히 마시게 합니다. 땀으로 잃은 염분을 보충하는 스포츠음료(등장성 음료)나 수분 보충 분말도 됩니다.</li>
          <li>시원한 물을 뿌리거나 적시고 부채질하거나, 천으로 감싼 냉찜질팩을 겨드랑이나 목에 댑니다.</li>
          <li>회복될 때까지 곁에 있습니다. 30분 안에 나아지기 시작해야 합니다.</li>
          </ol>
          <p>NHS는 30분 안에 몸이 식으면 열탈진은 대개 응급 도움이 필요하지 않다고 합니다. 처치하기 어렵거나 조언이 필요하면 진료나 상담을 받으세요(영국 기준 NHS 111). 30분은 기다리는 시간이 아니라 처치하며 지켜보는 시간입니다. 그 사이 아래 열사병 신호가 하나라도 나오면 30분을 채우지 말고 바로 119에 연락하세요.</p>
          <h3>열사병이 의심되면: 물을 먹이지 말고 바로 119</h3>
          <p>질병관리청 <a href="https://health.kdca.go.kr/healthinfo/biz/health/gnrlzHealthInfo/gnrlzHealthInfo/gnrlzHealthInfoView.do?cntnts_sn=3848" target="_blank" rel="noopener noreferrer">폭염 건강 안내</a>는 의식이 저하되거나 땀이 나지 않는 등 열사병이 의심되면 물을 먹이지 말고 즉시 119에 연락하는 것이 가장 중요하다고 안내합니다. 물은 부르는 말에 분명하게 대답하고 의식이 있을 때에만 줍니다. 의식이 없는 사람에게 물을 먹이면 기도로 흘러 들어가 질식할 수 있기 때문입니다.</p>
          <p><a href="https://www.nhs.uk/conditions/heat-exhaustion-and-heatstroke/" target="_blank" rel="noopener noreferrer">NHS 열탈진·열사병 안내</a>가 응급 번호(영국 999, 국내 119)로 바로 연락하라고 꼽는 경우입니다. 하나라도 있으면 119에 연락하세요.</p>
          <ul>
          <li>시원한 곳에서 30분 동안 쉬고, 몸을 식히고, 수분을 마셨는데도 여전히 몸이 좋지 않다</li>
          <li>체온이 매우 높다</li>
          <li>피부가 뜨겁고 땀이 나지 않는다(붉게 보일 수 있음)</li>
          <li>심장이 빨리 뛴다</li>
          <li>숨이 빠르거나 숨이 차다</li>
          <li>혼란스러워하고 몸을 제대로 가누지 못한다</li>
          <li>발작(경련 발작)을 일으킨다</li>
          <li>의식을 잃었다</li>
          </ul>
          <p>위 목록은 NHS 원문 여덟 항목을 줄이지 않고 옮긴 것입니다. 이와 별도로 질병관리청은 의식이 저하되거나 땀이 나지 않는 등 열사병이 의심되면 물을 먹이지 말고 즉시 119에 연락하라고 안내하고, NHS 탈수 안내도 탈수 신호와 함께 혼란스러워하면 999로 안내합니다(이 글의 탈수 목록 참고). 혼란이나 의식 저하가 보이면 다른 신호가 함께 있는지 기다리지 말고 119에 연락하세요(편집부 권고).</p>
          <p>구급대를 기다리는 동안에는 NHS 안내대로 시원하고 젖은 천으로 감싸거나, 부채질하거나, 찬물로 적셔 줍니다. 질병관리청은 통풍이 잘 되는 그늘이나 냉방이 되는 실내로 옮기고, 옷을 벗겨 드러난 피부에 물을 뿌리며 부채나 선풍기로 식히라고 합니다. 의식을 잃으면 회복 자세로 눕히고 구급대에 알리며, 호흡과 맥박을 확인해 생명 징후가 없으면 심폐소생술을 시작합니다. NHS는 응급실에 직접 차로 데려가지 말고 상담원의 안내를 따르라고 합니다.</p>
          <p>한국에서는 응급 신호가 있으면 119에 연락하고, 서둘러 진료가 필요하면 당일 진료가 되는 의료기관이나 응급실을 이용하세요. NHS의 111·999는 영국 기준 연락처입니다.</p>
          <p>더운 날 경기 시간대와 운영은 <Link href="/blog/tennis-hot-weather-performance">더운 날 테니스 컨디션 관리</Link>에 정리했습니다.</p>
          <h2>참고한 자료</h2>
          <ul>
          <li><a href="https://www.nhs.uk/conditions/dehydration" target="_blank" rel="noopener noreferrer">NHS, Dehydration</a>: 2026년 5월 1일 검토, 다음 검토 2029년 5월 1일. 탈수 신호 8가지, 소변이 옅은 색이 될 만큼 마시기, 더운 날과 운동 때 더 마시기, 서둘러 진료(GP·111) 6항목과 999 5항목, 쇼크, 직접 운전 금지</li>
          <li><a href="https://health.kdca.go.kr/healthinfo/biz/health/gnrlzHealthInfo/gnrlzHealthInfo/gnrlzHealthInfoView.do?cntnts_sn=3848" target="_blank" rel="noopener noreferrer">질병관리청 국가건강정보포털, 기후변화에 의한 폭염</a>: 2026년 8월 3일 업데이트. 활동 전 약 2컵(1/2리터), 활동 중 20분마다 한 컵, 갈증을 기다리지 않기, 가장 힘든 활동은 가장 시원한 시간대에·가장 더운 시간에는 활동 강도를 낮추기, 폭염경보 때 야외행사·활동 금지와 오후 2~5시 옥외활동 중지, 취약계층은 오후 2~5시 외출·활동 피하기, 열사병 의심 시 물을 먹이지 않고 즉시 119, 응급조치</li>
          <li><a href="https://www.usta.com/en/home/improve/tennis-health---fitness/national/hydration-matters.html" target="_blank" rel="noopener noreferrer">USTA, Hydration Matters</a>: 날짜 표시 없음. 땀 양과 땀 속 나트륨 농도는 사람마다 크게 다름, 나트륨은 땀으로 잃는 주된 전해질(1리터당 200~2000mg), 운동 전후 체중으로 땀 양 재는 방법, 체중의 2% 손실과 증상</li>
          <li><a href="https://www.cdc.gov/niosh/heat-stress/recommendations/index.html" target="_blank" rel="noopener noreferrer">CDC NIOSH, Heat Stress Recommendations</a>: 2026년 7월 16일 날짜 표시. 작업자 대상 안내: 2시간 미만 중간 강도 활동은 15~20분마다 1컵(8온스), 몇 시간 동안 땀을 흘리면 전해질이 균형 잡힌 스포츠음료, 시간당 6컵을 넘지 않기, 7~14일에 걸친 적응</li>
          <li><a href="https://www.nhs.uk/conditions/heat-exhaustion-and-heatstroke/" target="_blank" rel="noopener noreferrer">NHS, Heat exhaustion and heatstroke</a>: 2026년 5월 28일 검토, 다음 검토 2029년 5월 28일. 열탈진 신호와 네 단계 처치, 30분 기준, 111 기준, 열사병 999 기준, 기다리는 동안 할 일, 예방 수칙(오전 11시~오후 3시 햇볕 피하기 등)</li>
          </ul>
          <p>모든 자료는 2026년 12월 25일에 직접 열어 확인했습니다. 어느 자료도 테니스 동호인의 전해질 섭취량을 정해 주지 않습니다. 기록표와 읽는 법은 편집부가 USTA 방법을 옮긴 양식입니다.</p>
        </section>

        <section className="mt-12 rounded-lg bg-white p-6 shadow-sm dark:bg-slate-900">
          <h2 className="mb-4 text-2xl font-bold">자주 묻는 질문</h2>
          <div className="space-y-3">
            {faqItems.map((item) => (
              <details
                key={item.question}
                className="rounded-md border border-slate-200 p-4 dark:border-slate-700"
              >
                <summary className="cursor-pointer font-semibold">
                  {item.question}
                </summary>
                <p className="mt-3 text-slate-700 dark:text-slate-300">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-10 rounded-lg bg-slate-900 p-6 text-white">
          <h2 className="mb-3 text-2xl font-bold">다음에 해 볼 것</h2>
          <p className="mb-4 text-white">
            다음 연습에서 땀 양 기록표 한 줄을 채워 보세요. 어지럼이나 두통이 있으면 기록보다 멈추는 것이 먼저입니다.
          </p>
          <Link
            href="/utility/hydration-planner"
            className="inline-flex rounded-md bg-white px-4 py-2 font-semibold text-slate-900"
          >
            수분 섭취 플래너 열기
          </Link>
        </section>
      </article>
    </div>
  );
}
