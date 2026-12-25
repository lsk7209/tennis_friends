import Link from "next/link";
import Article from "@/components/blog/Article";
import TOC from "@/components/blog/TOC";
import { FAQ } from "@/components/blog/FAQ";

const title = "서울 테니스 생활권 고르기 — 공공 코트 5곳의 위치·교통·강습 안내 기준";
const excerpt =
  "올림픽공원, 목동, 서울어린이대공원, 한강 광나루·이촌 테니스장을 기준으로 생활권을 나누고, 운영 기관이 공개한 주소·교통·주차·강습·단체 이용 안내를 2026년 12월 25일 기준으로 정리했습니다.";

export const metadata = {
  title: "서울 테니스 생활권 고르기 | 공공 코트 5곳 위치·교통·강습 안내",
  description:
    "서울 공공 테니스장 5곳을 기준으로 생활권을 나누고, 운영 기관이 공개한 주소·대중교통·주차·강습·단체 이용 안내와 동호회·레슨을 고를 때 물어볼 점을 정리했습니다.",
  keywords: [
    "서울 테니스 생활권",
    "서울 공공 테니스장",
    "테니스장 가는 길",
    "테니스 강습",
    "한강공원 테니스장",
  ],
  alternates: {
    canonical: "https://tennisfrens.com/blog/top-5-tennis-districts-seoul",
  },
  openGraph: {
    title,
    description: excerpt,
    url: "https://tennisfrens.com/blog/top-5-tennis-districts-seoul",
    siteName: "TennisFriends",
    locale: "ko_KR",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: excerpt,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const tocItems: Array<{ id: string; text: string; depth: 2 | 3 }> = [
  { id: "why-district", text: "코트보다 생활권을 먼저 정하는 이유", depth: 2 },
  { id: "district-table", text: "생활권별 위치와 교통", depth: 2 },
  { id: "district-notes", text: "생활권별로 알아 둘 점", depth: 2 },
  { id: "lessons-clubs", text: "강습과 동호회를 고를 때 물어볼 것", depth: 2 },
  { id: "how-to-choose", text: "내 생활권 고르는 순서", depth: 2 },
  { id: "references", text: "참고한 공식 자료", depth: 2 },
];

const faqs = [
  {
    q: "서울에서 테니스를 시작하기 좋은 지역은 어디인가요?",
    a: "정해진 1위는 없습니다. 이 글은 운영 기관이 이용 안내를 공개한 공공 코트 다섯 곳을 기준으로 생활권을 나눴고, 그중 집이나 직장에서 같은 요일·시간대에 꾸준히 오갈 수 있는 곳을 고르기를 권합니다. 이 판단 기준은 TennisFriends 편집부의 제안입니다.",
  },
  {
    q: "공공 테니스장에서 강습을 받을 수 있나요?",
    a: "2026년 12월 25일 확인 기준으로 목동테니스장은 이용 안내에 강습회원 항목이 있고 관리사무소 방문이나 전화 상담으로 신청한다고 적혀 있습니다. 올림픽테니스장 홈페이지에는 강좌 안내와 온라인 수강 신청 메뉴가 있습니다. 어린이대공원과 한강공원 테니스장은 확인한 공식 페이지에 강습 안내가 없어, 예약 화면의 문의처에 물어봐야 합니다.",
  },
  {
    q: "동호회가 코트를 정기적으로 쓰는 방법이 있나요?",
    a: "시설마다 다릅니다. 올림픽테니스장 공지사항에는 2026년 11월 23일 자로 '2027년도 올림픽테니스장 연간 월코트 이용단체 공개모집'이 올라와 있고, 목동테니스장은 1면을 09:00~17:00 동안 쓰는 전용사용을 방문·전화로 신청받습니다. 자격과 조건은 각 공지와 안내 페이지에서 확인하세요.",
  },
  {
    q: "이 글과 서울 공공 테니스장 예약 조건 비교 글은 무엇이 다른가요?",
    a: "이 글은 어느 생활권을 중심으로 운동할지 고르는 글로, 위치·교통·주차·강습·단체 이용을 다룹니다. 시설별 요금, 예약 오픈 시각, 취소 위약금, 우천 환불 규칙은 예약 조건 비교 글에 표로 정리했습니다.",
  },
];

export default function Top5TennisDistrictsSeoulPage() {
  return (
    <Article
      slug="top-5-tennis-districts-seoul"
      date="2026-05-03"
      title={title}
      excerpt={excerpt}
      category="테니스 생활권"
      readingTime="8분"
    >
      <div className="article-summary">
        <p>
          <strong>핵심 요약</strong>
        </p>
        <ul>
          <li>생활권은 순위가 아니라, 운영 기관이 이용 안내를 공개한 공공 코트 다섯 곳(한강은 광나루·이촌 두 곳)을 기준으로 나눴습니다.</li>
          <li>주소·교통·주차·강습·단체 이용 정보는 2026년 12월 25일에 각 기관 페이지와 서울시 공공서비스예약 화면을 열어 확인했고, 페이지에 없는 정보는 "안내 없음"으로 적었습니다.</li>
          <li>예약 오픈 시각, 요금, 취소·우천 규칙은 이 글에서 반복하지 않고 예약 조건 비교 글로 연결했습니다.</li>
        </ul>
        <p>
          생활권을 고르는 순서와 강습·동호회 체크리스트는 공식 자료가 아니라 TennisFriends 편집부의 제안입니다.
        </p>
      </div>

      <TOC items={tocItems} />

      <section id="why-district" className="mt-10">
        <h2>코트보다 생활권을 먼저 정하는 이유</h2>
        <p>
          테니스를 처음 시작하면 한 번 가 볼 유명한 코트보다, 같은 요일과 시간대에 반복해서 갈 수 있는 곳이 더 중요해집니다. 퇴근길에 들를 수 있는지, 차를 가져가도 되는지, 강습이나 모임이 그 코트에서 이어지는지는 코트 표면이나 요금보다 먼저 꾸준함을 좌우합니다. 그래서 이 글은 코트를 비교하는 대신, 코트가 있는 곳을 중심으로 오가는 길과 그곳에서 이어갈 수 있는 강습·단체 이용 안내를 모았습니다.
        </p>
      </section>

      <section id="district-table" className="mt-10">
        <h2>생활권별 위치와 교통</h2>
        <table>
          <caption>생활권별 기준 코트의 주소·교통·주차 안내(2026년 12월 25일 공식 페이지 확인, 페이지에 없는 항목은 "안내 없음")</caption>
          <thead>
            <tr>
              <th scope="col">생활권</th>
              <th scope="col">기준 코트와 공식 주소</th>
              <th scope="col">공식 페이지의 대중교통 안내</th>
              <th scope="col">주차 안내</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">올림픽공원권(송파)</th>
              <td>올림픽공원 테니스장, 서울 송파구 올림픽로 424(방이동) 올림픽공원 실내테니스장 내</td>
              <td>지하철 5호선·9호선 올림픽공원역 3·4번 출구. 테니스장 정문 쪽 버스 노선도 따로 안내</td>
              <td>2시간 이상 예약 시 1인 1매 5,000원 주차권 신청 가능</td>
            </tr>
            <tr>
              <th scope="row">목동(양천)권</th>
              <td>목동테니스장, 서울 양천구 목동동로 298(목동 환승주차장 내)</td>
              <td>버스 정류장 "행복한세상"(6624, 6637, 571, 603). 지하철 안내 없음</td>
              <td>코트 대관 회원은 이용 시간과 1시간, 강습 회원은 1시간 무료(초과 시간은 요금 부과)</td>
            </tr>
            <tr>
              <th scope="row">어린이대공원권(광진)</th>
              <td>서울어린이대공원 테니스장, 서울 광진구 능동로 216(능동)</td>
              <td>예약 화면 안내 기준 5호선 아차산역 3번 출구 약 731m(도보 약 7분), 7호선 어린이대공원역 2번 출구 약 1.5km(도보 약 23분)</td>
              <td>어린이대공원 주차장 이용 후 도보 약 10분(예약 화면 안내)</td>
            </tr>
            <tr>
              <th scope="row">한강 동쪽(광나루)권</th>
              <td>광나루 한강공원 테니스장, 서울 강동구 암사동 637-4</td>
              <td>안내 없음</td>
              <td>안내 없음</td>
            </tr>
            <tr>
              <th scope="row">한강 도심(이촌)권</th>
              <td>이촌 한강공원 테니스장, 서울 용산구 용산동6가 450-1</td>
              <td>안내 없음</td>
              <td>안내 없음</td>
            </tr>
          </tbody>
        </table>
        <p>
          미래한강본부 안내에는 뚝섬, 난지, 잠원, 망원 한강공원에도 테니스장이 있다고 나옵니다. 다만 체육시설 목록에 이 네 곳의 개별 항목이 없어 표에서는 나누지 않았습니다. 한강공원 테니스장은 확인한 공식 페이지에 대중교통·주차 안내가 없으니, 지도 앱으로 공식 주소를 찍어 실제 이동 시간을 재 보세요.
        </p>
      </section>

      <section id="district-notes" className="mt-10">
        <h2>생활권별로 알아 둘 점</h2>
        <h3>올림픽공원권(송파)</h3>
        <p>
          한곳에 실내 4면과 실외 14면(이용 안내 기준)이 있고, 실내와 실외 요금이 따로 안내돼 있습니다. 다만 비 오는 날 실외 예약을 실내로 바꿔 준다는 규정은 안내에 없고, 우천 시에는 실외 이용료 환불만 안내합니다. 지하철역 출구가 안내돼 있어 퇴근 후 대중교통으로 오가는 동선을 짜기 쉽습니다. 강습은 올림픽테니스장 홈페이지의 강좌 안내와 온라인 수강 신청 메뉴에서 확인할 수 있습니다.
        </p>
        <h3>목동(양천)권</h3>
        <p>
          양천구민에게 우선 예약 시간(09:00~09:30)이 있어 양천구에 사는 사람에게 유리한 생활권입니다. 이용 안내에 강습회원 항목이 따로 있어 관리사무소 방문이나 전화 상담으로 신청하고, 평일·주말 월 단위 강습료가 안내돼 있습니다. 목동 환승주차장 안에 있고 대관·강습 회원에게 무료 주차 시간이 있어 차로 오는 사람에게 편하지만, 지하철 안내는 없으니 대중교통이라면 버스 노선을 먼저 확인하세요.
        </p>
        <h3>어린이대공원권(광진)</h3>
        <p>
          실내 1면, 실외 2면의 작은 시설이라 시간대를 고정해 두고 다니기보다 다른 생활권의 보조 코트로 쓰기 좋습니다. 공공서비스예약에서 코트와 시간대별로 예약 화면이 따로 열리고, 확인한 화면은 선착순·1회 1팀 신청이었습니다. 확인한 공식 페이지에는 강습 안내가 없습니다.
        </p>
        <h3>한강권(광나루·이촌)</h3>
        <p>
          미래한강본부 안내에서 한강공원 테니스장은 위탁(사용수익허가) 체육시설로 분류되고, 그 항목에는 위치, 공통 요금(1회 2시간 8,000원, 주말·공휴일·조명 30% 가산), 예약 경로(서울시 공공서비스예약)만 적혀 있습니다. 2026년 12월 25일에 열어 본 공공서비스예약의 한강 테니스장 예약 화면들에는 공원별 운영 업체가 문의처로 적혀 있었으므로, 강습 여부나 장비 대여처럼 안내 페이지에 없는 내용은 그 문의처에 물어보세요. 야외 코트뿐이라, 실내 코트가 있는 생활권을 대체지로 하나 정해 두면 비 오는 주에도 일정을 이어가기 쉽습니다.
        </p>
      </section>

      <section id="lessons-clubs" className="mt-10">
        <h2>강습과 동호회를 고를 때 물어볼 것</h2>
        <p>
          공식 페이지에서 확인할 수 있는 단체 이용 방식은 두 가지였습니다. 올림픽테니스장 공지사항에는 2026년 11월 23일 자로 "2027년도 올림픽테니스장 연간 월코트 이용단체 공개모집"이 올라와 있고, 목동테니스장은 1면을 09:00~17:00 동안 쓰는 전용사용(평일 70,000원, 주말·공휴일 91,000원)을 방문·전화로 신청받아 승인 후 결제하게 돼 있습니다. 즉 모임마다 코트를 개인 예약으로 잡는지, 단체 이용으로 확보하는지가 다를 수 있습니다.
        </p>
        <p>아래는 TennisFriends 편집부가 제안하는 확인 목록입니다. 모임이나 강습에 들어가기 전에 물어보면 생활권을 잘못 고르는 일을 줄일 수 있습니다.</p>
        <ol>
          <li>코트는 누가 잡나요? 회원이 돌아가며 개인 예약을 하는지, 단체 이용(월코트·전용사용 등)으로 확보하는지 물어봅니다. 개인 예약이라면 예약 부담이 나에게도 돌아옵니다.</li>
          <li>정기 시간대가 내 일정과 맞나요? 평일 저녁인지 주말 아침인지, 그 시간에 내가 그 생활권에 있을 수 있는지 봅니다.</li>
          <li>회비·강습료는 어떻게 안내하나요? 금액과 포함 항목(코트비, 공, 강습)을 글로 받아 두면 나중에 비교하기 쉽습니다. 공단 강습은 각 기관 안내 페이지의 금액을 기준으로 봅니다.</li>
          <li>비 오는 날에는 어떻게 하나요? 실내 코트로 옮기는지, 쉬는지, 다른 날로 미루는지 확인합니다.</li>
          <li>주차와 교통은 어떤가요? 위 표의 공식 안내와 모임 장소가 같은 코트인지 확인합니다.</li>
        </ol>
      </section>

      <section id="how-to-choose" className="mt-10">
        <h2>내 생활권 고르는 순서</h2>
        <p>아래 순서도 TennisFriends 편집부의 제안입니다.</p>
        <ol>
          <li>주로 칠 시간대를 정합니다. 평일 퇴근 후인지, 주말 아침인지에 따라 오가는 길이 달라집니다.</li>
          <li>집과 직장 사이에서 위 표의 공식 주소까지 실제 이동 시간을 재 보고, 오가기 쉬운 생활권을 두 곳 고릅니다. 하나는 실내 코트가 있는 곳(올림픽공원, 목동, 어린이대공원)으로 고르면 비 오는 날 대체지가 됩니다.</li>
          <li>강습이 필요하면 공식 강습 안내가 있는 곳(목동, 올림픽테니스장)부터 확인하고, 동호회를 찾는다면 위 확인 목록으로 코트 확보 방식을 물어봅니다.</li>
          <li>두 곳의 예약 규칙을 확인합니다. 예약 오픈 시각과 취소·우천 규칙은 예약 조건 비교 글에 정리했습니다.</li>
          <li>한 달 동안 실제로 몇 번 쳤는지 적어 보고, 예약이나 이동이 계속 막히면 다른 생활권으로 바꿉니다.</li>
        </ol>
        <p>
          시설별 요금, 취소 위약금, 우천 환불 방법은{" "}
          <Link href="/blog/seoul-best-tennis-courts">서울 공공 테니스장 예약 조건 비교</Link>
          에 표로 정리했습니다. 칠 수 있는 시간대는{" "}
          <Link href="/utility/tennis-time-availability-planner">테니스 시간표 플래너</Link>
          로 먼저 정리해 보세요.
        </p>
      </section>

      <section id="references" className="mt-10">
        <h2>참고한 공식 자료</h2>
        <ul>
          <li><a href="https://www.ksponco.or.kr/online/tennis/directns.do" target="_blank" rel="noopener noreferrer">국민체육진흥공단, 올림픽테니스장 오시는 길</a> — 주소, 지하철역과 출구, 버스 안내. 게시일 표시 없음.</li>
          <li><a href="https://www.ksponco.or.kr/online/tennis/usage_guide.do" target="_blank" rel="noopener noreferrer">국민체육진흥공단, 올림픽공원 테니스장 이용 안내</a> — 코트 구성, 실내·실외 요금 구분, 우천 환불, 주차권. 게시일 표시 없음.</li>
          <li><a href="https://www.ksponco.or.kr/sports/olparktennis" target="_blank" rel="noopener noreferrer">국민체육진흥공단, 올림픽테니스장 홈페이지</a> — 강좌 안내·온라인 수강 신청 메뉴.</li>
          <li><a href="https://www.ksponco.or.kr/sports/menu.es?mid=a70301000000" target="_blank" rel="noopener noreferrer">국민체육진흥공단, 올림픽테니스장 공지사항</a> — "2027년도 올림픽테니스장 연간 월코트 이용단체 공개모집"(2026년 11월 23일) 제목.</li>
          <li><a href="https://www.ycs.or.kr/fmcs/166" target="_blank" rel="noopener noreferrer">양천구시설관리공단, 목동테니스장 찾아오시는 길</a> — 주소, 버스 정류장과 노선.</li>
          <li><a href="https://www.ycs.or.kr/fmcs/34" target="_blank" rel="noopener noreferrer">양천구시설관리공단, 목동테니스장 이용 안내</a> — 구민 우선 예약, 주차, 강습회원 신청 방법, 전용사용. 게시일 표시 없음.</li>
          <li><a href="https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S251222165235004651" target="_blank" rel="noopener noreferrer">서울시 공공서비스예약, 어린이대공원 테니스장 A코트(토·공휴일 야간)</a> — 주소, 지하철 출구와 도보 거리, 주차, 선착순·1회 1팀.</li>
          <li><a href="https://hangang.seoul.go.kr/www/contents/777.do?mid=516" target="_blank" rel="noopener noreferrer">서울시 미래한강본부, 체육시설 이용 안내</a> — 한강공원 테니스장 위치, 공통 요금, 예약 경로(위탁 체육시설 항목). 2026년 4월 17일 수정 표시.</li>
          <li><a href="https://hangang.seoul.go.kr/www/facility/typeDashBoard.do?mid=515&opt3=SPORTS" target="_blank" rel="noopener noreferrer">서울시 미래한강본부, 체육(운동)시설 목록</a> — 광나루·이촌 테니스장 주소와 위탁시설 표시.</li>
          <li><a href="https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260221191436528942" target="_blank" rel="noopener noreferrer">서울시 공공서비스예약, 난지 한강공원 테니스장 3번 코트(2026년 3월분, 서비스 종료)</a> — 한강 테니스장 예약 화면에 운영 업체가 문의처로 적힌 예.</li>
        </ul>
      </section>

      <FAQ items={faqs} jsonLdId="district-faq-jsonld" />
    </Article>
  );
}
