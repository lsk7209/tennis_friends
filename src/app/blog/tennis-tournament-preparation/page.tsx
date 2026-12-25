import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import AuthorByline from "@/components/AuthorByline";
import { getSiteUrl } from "@/lib/site";

const siteUrl = getSiteUrl();
const pageUrl = `${siteUrl}/blog/tennis-tournament-preparation`;
const title = "테니스 대회 준비 가이드 — 요강 확인부터 D-7·전날·당일 체크리스트";
const description =
  "동호인 테니스 대회를 앞두고 요강에서 확인할 경기 방식·공·몸 풀기 시간, D-7부터 당일까지 할 일, 더운 날 지킬 질병관리청 안내를 ITF 규칙과 공식 자료로 확인해 정리했습니다(2026년 12월 26일 확인).";
const publishedAt = "2026-06-01";
const updatedAt = "2026-12-26";

const faqItems = [
  {
    question: "대회 요강에 경기 방식이 안 나와 있으면 어떻게 하나요?",
    answer:
      "ITF 규칙 6조는 세트 방식(어드밴티지 세트 또는 타이브레이크 세트)을 대회 전에 미리 알리도록 하고, 3조는 경기에 쓰는 공의 개수와 공 교체 방식을 주최 측이 미리 알리도록 합니다. 요강에 없으면 대회 전에 주최 측에 문의해 노애드 여부, 마지막 세트를 매치 타이브레이크로 하는지, 노렛 방식인지까지 확인하세요.",
  },
  {
    question: "경기 전 몸 풀기는 얼마나 할 수 있나요?",
    answer:
      "ITF 규칙 29조는 몸 풀기 시간을 최대 5분으로 하되 주최 측이 달리 정할 수 있다고 합니다. 코트에서 할 수 있는 시간이 짧을 수 있으니 줄넘기나 가벼운 달리기 같은 몸 풀기는 코트에 들어가기 전에 해 두는 편이 좋습니다(편집부 제안).",
  },
  {
    question: "대회 직전에 라켓이나 스트링을 바꿔도 되나요?",
    answer:
      "이 부분은 규칙이나 공식 자료가 정한 것이 아니라 편집부 제안입니다. 새 장비는 대회 전 연습 경기에서 몇 차례 써 보고 결정하는 것이 안전합니다. 스트링이 끊어질 때를 대비해 평소 쓰던 라켓을 한 자루 더 챙기세요.",
  },
  {
    question: "더운 날 경기 중 어지러우면 어떻게 하나요?",
    answer:
      "점수와 상관없이 경기를 멈추고 주최 측에 알린 뒤 서늘한 곳에서 쉬세요. 질병관리청은 열탈진의 주요 증상으로 심한 갈증, 피로감, 현기증, 식욕감퇴, 두통, 구역, 구토를 들고, 서늘한 곳에서 열을 식히고 쉬며 염분과 수분을 보충하라고 안내합니다. 물은 부르는 말에 응답이 명료하고 의식이 뚜렷할 때에만 먹입니다. 의식이 저하되거나 땀이 나지 않는 등 열사병이 의심되면 물을 먹이지 말고 즉시 119에 연락합니다. 의식이 없는 사람에게는 물이 기도로 흘러 들어가 질식할 수 있으므로 절대 물을 먹이지 않습니다.",
  },
];

export const metadata: Metadata = {
  title,
  description,
  keywords: ["대회 준비", "토너먼트", "경기 준비", "대회 요강", "ITF 규칙"],
  alternates: { canonical: pageUrl },
  openGraph: {
    title,
    description,
    type: "article",
    locale: "ko_KR",
    siteName: "TennisFriends",
    url: pageUrl,
    publishedTime: publishedAt,
    modifiedTime: updatedAt,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function TennisTournamentPreparationPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-slate-50">
      <BreadcrumbSchema
        items={[
          { name: "TennisFriends", item: siteUrl },
          { name: "블로그", item: `${siteUrl}/blog` },
          { name: title, item: pageUrl },
        ]}
      />
      <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-14">
        <header className="mb-6">
          <p className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-300">
            대회 준비 가이드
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
              <li>대회 준비의 첫 단계는 연습이 아니라 요강 읽기입니다. 세트 방식, 공 개수와 교체, 몸 풀기 시간, 노렛 여부를 먼저 확인해야 연습도 그 방식에 맞출 수 있습니다.</li>
              <li>D-7부터는 새로운 것을 늘리기보다 정해진 경기 방식으로 연습 경기를 하고, 장비와 짐을 점검합니다(편집부 제안).</li>
              <li>더운 날에는 질병관리청 안내대로 갈증이 나기 전에 물을 마십니다. 의식이 흐려지거나 땀이 나지 않는 등 열사병이 의심되면 물을 먹이지 말고 경기보다 119 연락이 먼저입니다.</li>
            </ul>
            <p>이 글은 2026년 12월 26일 ITF 2026 테니스 규칙 원문과 질병관리청 국가건강정보포털을 직접 열어 확인해 다시 썼습니다. 특정 대회나 협회(KATO, KTA 등)의 규정은 이 글에서 확인하지 않았으므로 참가하는 대회의 요강과 주최 측 공지를 따르세요. 일정 제안은 편집부 의견으로 따로 표시했습니다.</p>
          </div>

          <p>동호인 대회 참가 신청을 하고 나면 "무엇부터 준비하지?"라는 생각이 듭니다. 체력과 마음가짐도 중요하지만, 이 글은 경기 방식부터 확인하기를 권합니다. 경기 방식을 미리 모르면 당일에 당황하기 쉽다는 것이 편집부 의견입니다. 예를 들어 듀스 없이 한 포인트로 게임을 끝내는 노애드 방식인지, 마지막 세트를 10포인트 매치 타이브레이크로 하는지에 따라 연습해야 할 장면이 달라집니다. 이 글은 요강 확인부터 당일까지를 순서대로 정리합니다.</p>

          <h2>1. 요강에서 먼저 확인할 것</h2>
          <p>ITF 규칙은 몇 가지를 주최 측이 미리 알리도록 정해 두었습니다. 규칙 6조는 어드밴티지 세트와 타이브레이크 세트 중 어느 방식을 쓸지 대회 전에 알리도록 하고, 3조는 경기에 쓰는 공의 개수(2, 3, 4, 6개)와 공 교체 방식을 미리 알리도록 합니다. 부록 VI에는 노애드 게임, 4게임 숏 세트, 7포인트·10포인트 매치 타이브레이크, 노렛 같은 대체 방식이 실려 있습니다. 참가하는 대회가 이런 대체 방식을 쓸 수 있으니 요강에서 아래 항목을 표시해 두세요.</p>
          <table>
            <caption>대회 요강 확인표 (근거는 ITF 2026 테니스 규칙, 내 메모 칸은 직접 적기, 2026년 12월 26일 확인)</caption>
            <thead>
              <tr>
                <th scope="col">확인 항목</th>
                <th scope="col">규칙에서 알 수 있는 것</th>
                <th scope="col">연습에 반영할 점 (편집부)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">세트 방식</th>
                <td>어드밴티지 세트인지 타이브레이크 세트인지 미리 알림(6조). 숏 세트는 2게임 차로 4게임을 먼저 따면 끝나고 4-4에서 타이브레이크, 관할 단체 재량으로 3-3에서 타이브레이크도 가능(부록 VI)</td>
                <td>6게임 세트인지 4게임 숏 세트인지에 맞춰 연습 경기 길이를 정한다</td>
              </tr>
              <tr>
                <th scope="row">듀스 처리</th>
                <td>노애드 게임은 듀스에서 한 포인트로 결정하고, 리시버가 오른쪽·왼쪽 중 받을 쪽을 고름(부록 VI)</td>
                <td>노애드라면 듀스 포인트에서 어느 쪽으로 받을지 파트너와 미리 정한다</td>
              </tr>
              <tr>
                <th scope="row">마지막 세트</th>
                <td>세트 스코어가 같을 때 마지막 세트 대신 7포인트 또는 10포인트 매치 타이브레이크를 할 수 있음(부록 VI)</td>
                <td>10포인트 타이브레이크를 연습 경기 끝에 한두 번 해 본다</td>
              </tr>
              <tr>
                <th scope="row">서브가 네트에 닿을 때</th>
                <td>노렛 방식이면 네트·스트랩·밴드에 닿은 서브도 인 플레이(부록 VI)</td>
                <td>노렛이라면 네트 맞고 떨어지는 서브에 대비해 리턴 위치를 연습한다</td>
              </tr>
              <tr>
                <th scope="row">공</th>
                <td>공 개수와 교체 방식을 주최 측이 미리 알림(3조)</td>
                <td>대회에서 쓰는 공 종류가 공지되어 있다면 같은 공으로 한 번 쳐 본다</td>
              </tr>
              <tr>
                <th scope="row">몸 풀기와 휴식 시간</th>
                <td>몸 풀기 최대 5분(주최 측이 달리 정할 수 있음), 포인트 사이 최대 25초, 게임 끝 코트 체인지 최대 90초, 세트 사이 최대 120초(29조)</td>
                <td>코트 밖에서 몸을 미리 풀고, 체인지오버 90초 안에 물 마시기와 수건 쓰기를 끝내는 연습을 한다</td>
              </tr>
            </tbody>
          </table>
          <p>표에 없는 참가 자격, 집합 시간, 대진 방식, 비가 올 때 처리, 복장 같은 사항은 대회마다 다르고 이 글에서 확인하지 않았습니다. 요강과 주최 측 공지에서 직접 확인하세요. 코트 체인지 순서는 <Link href="/blog/oct26-change-of-ends">코트 체인지 규칙</Link> 글에 따로 정리했습니다.</p>

          <h2>2. D-30~D-8: 경기 방식에 맞춘 연습</h2>
          <p>아래 일정은 편집부 제안이며 특정 훈련 효과를 약속하지 않습니다.</p>
          <ul>
            <li><strong>요강 방식으로 연습 경기하기:</strong> 대회가 노애드와 매치 타이브레이크를 쓴다면 연습 경기도 같은 방식으로 합니다. 낯선 점수 방식에서 생기는 실수를 대회 전에 미리 겪어 보는 것이 목적입니다.</li>
            <li><strong>규칙 다시 보기:</strong> 셀프 저지 대회라면 라인 콜, 서브 렛, 풋 폴트, 네트 터치처럼 다툼이 잦은 장면을 한 번씩 복습합니다.</li>
            <li><strong>장비 결정:</strong> 라켓, 스트링, 신발을 바꿀 생각이라면 이 기간 안에 바꾸고 연습 경기에서 써 봅니다.</li>
            <li><strong>복식 파트너와 약속:</strong> 서브 순서, 듀스 쪽 리턴 담당, 콜을 누가 할지 정해 둡니다.</li>
          </ul>

          <h2>3. D-7~D-2: 늘리지 말고 확인하기</h2>
          <p>이 시기 역시 편집부 제안입니다.</p>
          <ul>
            <li>새로운 기술이나 처음 해 보는 훈련은 대회 뒤로 미룹니다.</li>
            <li>대회 시간대와 비슷한 시간에 한 번 연습해 햇빛 방향과 기온을 겪어 봅니다.</li>
            <li>스트링 상태, 그립 테이프, 신발 밑창을 점검합니다. 교체가 필요하면 대회 며칠 전에 끝내 적응할 시간을 남깁니다.</li>
            <li>대회장 위치, 주차, 대중교통 시간을 확인합니다. 일정을 한곳에 모으려면 <Link href="/utility/tournament-schedule">대회 일정 도구</Link>를 쓸 수 있습니다.</li>
          </ul>

          <h2>4. 전날: 짐과 일정 정리</h2>
          <table>
            <caption>대회 전날 짐 점검표 (편집부 예시 목록)</caption>
            <thead>
              <tr>
                <th scope="col">분류</th>
                <th scope="col">챙길 것</th>
                <th scope="col">확인</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">장비</th>
                <td>평소 쓰는 라켓 2자루(가능하면), 여분 그립 테이프, 신발</td>
                <td>직접 표시</td>
              </tr>
              <tr>
                <th scope="row">옷</th>
                <td>갈아입을 상의, 양말, 모자, 요강에 복장 규정이 있으면 그에 맞는 옷</td>
                <td>직접 표시</td>
              </tr>
              <tr>
                <th scope="row">물과 간식</th>
                <td>충분한 물, 평소 경기 때 먹어 본 간식</td>
                <td>직접 표시</td>
              </tr>
              <tr>
                <th scope="row">서류와 연락</th>
                <td>참가 확인 문자나 메일, 주최 측 연락처, 대진표 확인 방법</td>
                <td>직접 표시</td>
              </tr>
            </tbody>
          </table>
          <p>짐 목록을 저장해 두고 쓰려면 <Link href="/utility/matchday-packing-checklist">경기 날 짐 체크리스트</Link>를, 전날 저녁 루틴은 <Link href="/blog/tennis-tournament-night-before">대회 전날 밤</Link> 글을 참고하세요.</p>

          <h2>5. 당일: 도착부터 첫 포인트까지</h2>
          <ol>
            <li>집합 시간보다 여유 있게 도착해 대진표, 코트 배정, 경기 순서를 확인합니다(편집부 제안).</li>
            <li>코트 위 몸 풀기는 ITF 규칙 29조 기준 최대 5분이고 주최 측이 다르게 정할 수 있으므로, 달리기나 동적 스트레칭은 코트에 들어가기 전에 끝냅니다. 루틴을 정해 두려면 <Link href="/utility/warmup-routine-builder">워밍업 루틴 만들기</Link>를 쓸 수 있습니다.</li>
            <li>경기 전 상대와 점수 방식, 노렛 여부, 콜 방식을 한 번 더 확인합니다.</li>
            <li>포인트 사이 최대 25초, 게임 끝 코트 체인지 최대 90초(29조)를 생각하며 물 마시기와 수건 쓰기를 짧게 끝냅니다.</li>
          </ol>
          <p>경기 중 다툼이 잦은 장면은 <Link href="/blog/oct26-line-call-basics">셀프 저지 라인 콜</Link>, <Link href="/blog/oct26-service-let-rules">서브 렛 규칙</Link>, <Link href="/blog/oct26-foot-fault-rules">풋 폴트 규칙</Link>, <Link href="/blog/oct26-net-touch-rules">네트 터치 규칙</Link> 글에서 미리 확인하세요.</p>

          <h2>6. 더운 날 대회라면: 질병관리청 안내</h2>
          <p>질병관리청 국가건강정보포털의 <a href="https://health.kdca.go.kr/healthinfo/biz/health/gnrlzHealthInfo/gnrlzHealthInfo/gnrlzHealthInfoView.do?cntnts_sn=3848" target="_blank" rel="noopener noreferrer">기후변화에 의한 폭염</a>(2026년 8월 3일 업데이트)은 다음과 같이 안내합니다.</p>
          <ul>
            <li>활동 전 약 2컵(1/2리터)의 물을 마시고, 활동 중에는 20분마다 물을 한 컵씩 마십니다. 갈증이 날 때까지 기다리지 않습니다.</li>
            <li>가장 힘든 육체 활동은 그날 가장 시원한 시간대에 하고, 가장 더운 시간에는 활동 강도를 낮춥니다. 폭염경보가 내려지면 오후 2~5시 옥외활동을 멈추도록 권고합니다.</li>
            <li>열사병이 의심되면 지체 없이 119나 의료기관에 연락하는 것이 가장 중요합니다. 기다리는 동안 그늘이나 냉방이 되는 곳으로 옮기고, 옷을 벗겨 드러난 피부에 물을 뿌리고 부채나 선풍기로 몸을 식힙니다.</li>
            <li>물은 부르는 말에 응답이 명료하고 의식이 뚜렷할 때에만 먹입니다. 의식이 저하되거나 땀이 나지 않는 등 열사병이 의심되면 물을 먹이지 말고 즉시 119에 연락합니다. 의식이 없는 사람에게는 물이 기도로 흘러 들어가 질식할 수 있으므로 절대 물을 먹이지 않습니다.</li>
            <li>열탈진의 주요 증상은 심한 갈증, 피로감, 현기증, 식욕감퇴, 두통, 구역, 구토입니다. 서늘한 곳으로 옮겨 열을 식히고 쉬게 하며 염분과 수분을 보충합니다. 의식이 뚜렷할 때에만 시원한 물이나 이온음료를 줍니다. 심한 경우에는 의료기관에서 생리식염수를 정맥주사한다고 설명합니다.</li>
          </ul>
          <p>대회 일정이 폭염경보 시간대와 겹치면 주최 측에 운영 방침을 확인하세요. 열탈진과 열사병 신호를 단계별로 나눠 보려면 <Link href="/blog/tennis-hot-weather-performance">더운 날 테니스 컨디션 관리</Link> 글을 함께 보세요. 이 내용은 일반 건강 정보이며 진단이나 치료를 대신하지 않습니다. 몸에 이상이 느껴지면 경기보다 멈추는 쪽을 고르세요.</p>

          <h2>7. 대회 뒤: 다음 대회를 위한 기록</h2>
          <p>대회가 끝나면 기억이 흐려지기 전에 짧게 적어 둡니다. 아래 양식은 편집부 예시입니다.</p>
          <table>
            <caption>대회 뒤 기록 양식 (편집부 예시, 칸은 직접 채우기)</caption>
            <thead>
              <tr>
                <th scope="col">항목</th>
                <th scope="col">적을 내용</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">경기 방식</th>
                <td>세트 방식, 노애드·매치 타이브레이크·노렛 여부, 미리 알고 있었는지</td>
              </tr>
              <tr>
                <th scope="row">점수 흐름</th>
                <td>세트별 게임 스코어, 타이브레이크 점수</td>
              </tr>
              <tr>
                <th scope="row">잘 된 것 하나</th>
                <td>다음에도 유지할 장면</td>
              </tr>
              <tr>
                <th scope="row">바꿀 것 하나</th>
                <td>다음 대회 전 연습에서 확인할 장면</td>
              </tr>
              <tr>
                <th scope="row">준비 과정</th>
                <td>빠뜨린 짐, 도착 시간, 몸 풀기 시간이 충분했는지</td>
              </tr>
            </tbody>
          </table>
          <p>경기 내용을 포인트 단위로 남기려면 <Link href="/utility/match-recorder">경기 기록 도구</Link>를 쓸 수 있습니다.</p>

          <h2>참고한 자료</h2>
          <ul>
            <li><a href="https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf" target="_blank" rel="noopener noreferrer">ITF, 2026 Rules of Tennis</a>: 3조(공 개수·교체 방식 사전 공지), 6조(세트 방식 사전 공지), 29조(포인트 사이 25초, 코트 체인지 90초, 세트 사이 120초, 몸 풀기 최대 5분), 부록 VI(노애드, 숏 세트, 매치 타이브레이크, 노렛). 2026년 12월 26일 확인.</li>
            <li><a href="https://health.kdca.go.kr/healthinfo/biz/health/gnrlzHealthInfo/gnrlzHealthInfo/gnrlzHealthInfoView.do?cntnts_sn=3848" target="_blank" rel="noopener noreferrer">질병관리청 국가건강정보포털, 기후변화에 의한 폭염</a>: 2026년 8월 3일 업데이트. 활동 전·중 물 마시기, 시간대별 활동 강도, 폭염경보 시 오후 2~5시 옥외활동 중지 권고, 열사병 의심 시 응급조치, 물을 먹이는 조건(응답이 명료하고 의식이 뚜렷할 때만)과 의식 저하·땀이 나지 않을 때 즉시 119, 열탈진 증상과 대처. 2026년 12월 26일 확인.</li>
          </ul>
          <p>KATO, KTA 등 국내 단체의 대회 규정은 이 글에서 확인하지 않았습니다. 참가하는 대회의 요강이 이 글보다 우선합니다.</p>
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
            참가할 대회 요강을 열어 위 확인표의 여섯 칸을 먼저 채워 보세요. 경기 방식을 알고 나면 남은 기간에 무엇을 연습할지 정하기 쉬워집니다.
          </p>
          <Link
            href="/utility/tournament-schedule"
            className="inline-flex rounded-md bg-white px-4 py-2 font-semibold text-slate-900"
          >
            대회 일정 도구 열기
          </Link>
        </section>
      </article>
    </div>
  );
}
