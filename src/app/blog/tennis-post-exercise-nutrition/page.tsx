import Article from '@/components/blog/Article';
import TOC from '@/components/blog/TOC';
import { FAQ } from '@/components/blog/FAQ';

export const metadata = {
  title: '테니스 친 뒤 무엇을 먹을까 — 회복 식사의 시간·구성·수분 기준',
  description: '호주 빅토리아주 보건부 Better Health Channel 자료로 정리한 운동 후 회복 식사 기준입니다. 언제 먹는지, 탄수화물과 단백질, 수분, 술과 보충제 주의점을 다룹니다.',
  keywords: ['테니스 영양', '운동 후 식사', '회복 식단', '운동 후 단백질', '운동 후 수분 보충'],
  alternates: {
    canonical: 'https://tennisfrens.com/blog/tennis-post-exercise-nutrition',
  },
  openGraph: {
    title: '테니스 친 뒤 무엇을 먹을까 — 회복 식사의 시간·구성·수분 기준',
    description: '운동 후 회복 식사의 시간, 탄수화물·단백질, 수분, 술·보충제 주의점을 공식 자료로 정리했습니다.',
    url: 'https://tennisfrens.com/blog/tennis-post-exercise-nutrition',
    siteName: 'TennisFriends',
    locale: 'ko_KR',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: '테니스 친 뒤 무엇을 먹을까 — 회복 식사의 시간·구성·수분 기준',
    description: '운동 후 회복 식사의 시간, 탄수화물·단백질, 수분, 술·보충제 주의점을 공식 자료로 정리했습니다.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const tocItems: Array<{ id: string; text: string; depth: 2 | 3 }> = [
  { id: 'who-needs-it', text: '1. 회복 식사가 특히 중요한 사람', depth: 2 },
  { id: 'timing-and-content', text: '2. 언제, 무엇을: Better Health 기준', depth: 2 },
  { id: 'fluids', text: '3. 수분은 소변 색과 체중으로', depth: 2 },
  { id: 'alcohol-supplements', text: '4. 술과 보충제', depth: 2 },
  { id: 'see-a-doctor', text: '5. 이럴 땐 운동을 멈추고 진료를 받으세요', depth: 2 },
  { id: 'references', text: '참고한 자료', depth: 2 },
];

const faqs = [
  {
    q: '운동 후 45분 안에 먹지 않으면 근육이 빠지나요?',
    a: '확인한 공식 자료에서 그런 근거를 찾지 못해 이 글에서 뺐습니다. Better Health Channel은 회복을 시작하기 가장 좋은 때를 훈련 후 첫 30분 또는 가능한 한 빨리라고 하고, 약 2시간 뒤에 평소 식사 등으로 더 먹으라고 안내합니다.',
  },
  {
    q: '단백질 보충제를 꼭 먹어야 하나요?',
    a: 'Better Health Channel은 단백질 보충제가 운동 수행 능력을 직접 높인다는 근거가 현재 부족하다고 하고, 비타민·무기질 보충제는 식사가 부족하거나 결핍이 진단된 경우에만 도움이 되며, 보충제는 의사나 공인 스포츠 영양사(Accredited Sports Dietitian)의 조언과 지도 없이 먹지 말라고 합니다. 이 글은 보충제 용량을 제시하지 않습니다.',
  },
  {
    q: '친 뒤 맥주 한 잔은 괜찮나요?',
    a: 'Better Health Channel은 과음이 운동 수행과 운동 후 회복을 방해할 수 있다며, 특히 운동 직후에는 술을 줄이거나 피하라고 합니다.',
  },
];

export default function TennisPostExerciseNutritionPage() {
  const title = '테니스 친 뒤 무엇을 먹을까 — 회복 식사의 시간·구성·수분 기준';
  const excerpt = '친 뒤 언제, 무엇을, 얼마나 마시면 되는지 호주 빅토리아주 보건부 자료를 기준으로 정리했습니다. 개인 사정에 맞춘 조언은 스포츠 영양사에게 받으세요.';

  return (
    <Article ymylTopic="nutrition"
      slug="tennis-post-exercise-nutrition" date="2024-01-01" title={title} excerpt={excerpt}>
      <div className="article-summary">
        <p><strong>핵심 요약</strong></p>
        <ul>
          <li>회복 식사는 친 뒤 첫 30분 또는 가능한 한 빨리 시작하고, 약 2시간 뒤에 평소 식사를 합니다.</li>
          <li>목마를 때까지 기다리지 말고, 소변으로 수분이 충분한지 봅니다.</li>
          <li>운동 직후 술은 줄이거나 피하고, 보충제는 의사나 공인 스포츠 영양사의 조언 없이 먹지 않습니다.</li>
        </ul>
        <p>이 글은 건강한 성인을 위한 일반 정보이며 의학적·영양학적 상담을 대신하지 않습니다. 당뇨, 신장 질환 등으로 식사나 수분 제한이 있다면 담당 의료진의 지시가 우선입니다.</p>
      </div>

      <TOC items={tocItems} />

      <section id="who-needs-it" className="mt-12">
        <h2>1. 회복 식사가 특히 중요한 사람</h2>
        <p>
          호주 스포츠영양사협회(Sports Dietitians Australia)는 운동 후 영양을 잘 챙기면 다음 훈련의 질을 유지하는 데 도움이 되고, 회복에서 영양을 소홀히 하면 피로와 수행 저하로 이어질 수 있다고 설명합니다. 특히 하루에 두 번 이상 훈련하는 선수에게 목표를 정한 영양 관리가 중요하다고 하며, 스포츠 영양은 사람마다 많이 다르다고 강조합니다(
          <a href="https://www.sportsdietitians.com.au/factsheets/recovery-nutrition" target="_blank" rel="noopener noreferrer">Sports Dietitians Australia, Recovery nutrition</a>).
        </p>
        <p>
          동호인 기준으로 옮기면, 오전·오후 연달아 치는 대회 날이나 이틀 연속 치는 주말처럼 다음 경기까지 시간이 짧은 날일수록 회복 식사를 미리 계획할 이유가 큽니다. 가볍게 한두 게임 친 날과 같은 기준으로 볼 필요는 없다는 것이 이 글의 해석입니다.
        </p>
      </section>

      <section id="timing-and-content" className="mt-12">
        <h2>2. 언제, 무엇을: Better Health 기준</h2>
        <p>
          호주 빅토리아주 보건부의 Better Health Channel(2026년 12월 9일 검토)은 운동 후 회복 식사를 이렇게 안내합니다(
          <a href="https://betterhealth.vic.gov.au/health/healthyliving/sporting-performance-and-food" target="_blank" rel="noopener noreferrer">Better Health Channel, Sporting performance and food</a>).
        </p>
        <ul>
          <li>회복을 시작하기 가장 좋은 때는 훈련 후 첫 30분, 또는 가능한 한 빨리입니다.</li>
          <li>이때 먹는 음식에는 단백질 15~20g과 체중 1kg당 탄수화물 1g이 들어 있어야 한다고 합니다.</li>
          <li>시작하기 좋은 예로 시리얼과 저지방 우유, 저지방 가공(맛) 우유, 샌드위치를 듭니다.</li>
          <li>약 2시간 뒤에 더 먹어야 하며, 평소 식사로 해도 된다고 합니다.</li>
        </ul>
        <table>
          <caption>친 뒤 시간대별 회복 식사 계획 예시(Better Health 기준을 옮긴 것)</caption>
          <thead>
            <tr>
              <th scope="col">시점</th>
              <th scope="col">Better Health 안내</th>
              <th scope="col">코트에서 준비할 것(예시)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">끝난 직후~30분</th>
              <td>단백질 15~20g, 체중 1kg당 탄수화물 1g을 가능한 한 빨리</td>
              <td>가방에 저지방 맛 우유나 샌드위치 챙기기</td>
            </tr>
            <tr>
              <th scope="row">약 2시간 뒤</th>
              <td>더 먹기, 평소 식사로 가능</td>
              <td>귀가 후 평소 식사 시간에 맞추기</td>
            </tr>
            <tr>
              <th scope="row">다음 경기 전</th>
              <td>물은 운동 전 수분 보충에 알맞고 선호되는 음료</td>
              <td>물병 채워 두기</td>
            </tr>
          </tbody>
        </table>
        <p>
          예를 들어 체중 70kg이라면 탄수화물 1g/kg은 70g입니다. 이것은 Better Health의 일반 기준을 계산한 예일 뿐이며, 한 번에 맞춰야 하는 처방이 아닙니다. 음식별 탄수화물·단백질 양은 제품 영양성분표로 확인하세요.
        </p>
      </section>

      <section id="fluids" className="mt-12">
        <h2>3. 수분은 소변 색과 체중으로</h2>
        <p>Better Health Channel의 수분 안내는 다음과 같습니다.</p>
        <ul>
          <li>목마를 때까지 기다리지 말고, 충분히 마시는지는 소변으로 판단하는 것이 더 낫다고 합니다.</li>
          <li>운동 중 줄어든 체중 1kg마다 술이 아닌 음료 1.25~1.5L를 마시라고 합니다. 치기 전과 친 뒤에 체중을 재면 이 기준을 쓸 수 있습니다.</li>
          <li>스포츠음료는 2시간 넘는 운동, 시합, 더운 기후에서 쓰임이 있다고 설명합니다.</li>
        </ul>
        <p>이 수치는 테니스만을 위한 기준이 아니라 운동 전반의 일반 안내입니다. 경련과 더위 속 수분 보충은 같은 사이트의 수분·경련 글에서 따로 다룹니다.</p>
      </section>

      <section id="alcohol-supplements" className="mt-12">
        <h2>4. 술과 보충제</h2>
        <p>Better Health Channel은 과음이 운동 수행과 운동 후 회복을 방해할 수 있다며, 특히 운동 직후에는 술을 줄이거나 피하라고 합니다.</p>
        <p>보충제에 대해서는 다음과 같이 설명합니다.</p>
        <ul>
          <li>비타민·무기질 보충제는 식사가 부족하거나 결핍이 진단된 경우에만 도움이 된다.</li>
          <li>비타민을 더 먹는다고 운동 수행이 좋아진다는 근거는 없다.</li>
          <li>운동 효과를 내세우는 보충제 가운데 탄탄한 과학적 근거가 있는 것은 비교적 적고, 보충제는 위험할 수도 있다.</li>
          <li>의사나 공인 스포츠 영양사(Accredited Sports Dietitian)의 조언과 지도 없이 보충제를 먹지 말아야 한다.</li>
        </ul>
        <p>그래서 이 글은 관절이나 회복에 좋다는 특정 영양제와 그 용량을 권하지 않습니다.</p>
      </section>

      <section id="see-a-doctor" className="mt-12">
        <h2>5. 이럴 땐 운동을 멈추고 진료를 받으세요</h2>
        <p>
          먹고 마시는 것으로 해결하려 하기보다 먼저 몸 상태를 봐야 하는 경우가 있습니다. 특히 더운 날 친 뒤라면 NHS의 열탈진·열사병 기준을 확인하세요(
          <a href="https://www.nhs.uk/conditions/heat-exhaustion-and-heatstroke/" target="_blank" rel="noopener noreferrer">NHS, Heat exhaustion and heatstroke</a>, 2026년 5월 28일 검토).
        </p>
        <ul>
          <li>
            친 뒤 피로, 어지럼, 두통, 메스꺼움이나 구토, 지나친 땀과 창백하고 끈적한 피부, 팔·다리·배의 경련, 높은 체온, 심한 갈증, 짜증이 나타나면 NHS가 말하는 열탈진 신호일 수 있습니다. 시원한 곳으로 옮기고, 불필요한 옷을 벗고, 물(또는 스포츠음료나 경구 수분 보충 분말을 탄 물)을 충분히 마시고, 시원한 물을 뿌리거나 부채질해 피부를 식힙니다. NHS는 30분 안에 식고 나아지기 시작해야 한다고 합니다.
          </li>
          <li>
            다음 중 하나라도 있으면 열사병일 수 있으니 바로 119에 전화하세요. NHS는 열사병을 응급 상황으로 봅니다.
            <ul>
              <li>시원한 곳에서 쉬고, 몸을 식히고, 수분을 마신 지 30분이 지나도 여전히 몸이 좋지 않다</li>
              <li>체온이 매우 높다</li>
              <li>피부가 뜨겁고 땀이 나지 않으며 붉게 보일 수 있다(갈색이나 검은 피부에서는 잘 안 보일 수 있음)</li>
              <li>심장이 빨리 뛴다</li>
              <li>숨이 빠르거나 숨이 차다</li>
              <li>혼란스러워하고 몸을 잘 가누지 못한다</li>
              <li>발작이나 경련 발작이 있다</li>
              <li>의식을 잃었다</li>
            </ul>
          </li>
          <li>
            질병관리청 국가건강정보포털은 부르는 말에 응답이 명료하고 의식이 뚜렷할 때에만 물을 먹이라고 하고, 의식이 저하되거나 땀이 나지 않는 등 열사병이 의심되면 물을 먹이지 말고 바로 119에 연락하라고 합니다(
            <a href="https://health.kdca.go.kr/healthinfo/biz/health/gnrlzHealthInfo/gnrlzHealthInfo/gnrlzHealthInfoView.do?cntnts_sn=3848" target="_blank" rel="noopener noreferrer">질병관리청 국가건강정보포털, 온열질환</a>). 의식이 없는 사람에게 물을 먹이면 물이 기도로 들어가 질식할 수 있습니다.
          </li>
          <li>당뇨, 신장 질환 등으로 식사나 수분 조절을 지시받았거나 보충제를 먹을지 고민된다면, 먼저 담당 의사와 상의하세요. Better Health Channel은 보충제를 의사나 공인 스포츠 영양사의 조언 없이 먹지 말라고 합니다.</li>
        </ul>
      </section>

      <section id="references" className="mt-12">
        <h2>참고한 자료</h2>
        <ul>
          <li>
            <a href="https://betterhealth.vic.gov.au/health/healthyliving/sporting-performance-and-food" target="_blank" rel="noopener noreferrer">Better Health Channel(호주 빅토리아주 보건부), Sporting performance and food</a> — 회복 식사 시간·구성·예시, 소변으로 수분 판단, 체중 1kg 감소당 1.25~1.5L, 스포츠음료 쓰임, 술, 보충제. 2026년 12월 9일 검토.
          </li>
          <li>
            <a href="https://www.sportsdietitians.com.au/factsheets/recovery-nutrition" target="_blank" rel="noopener noreferrer">Sports Dietitians Australia, Recovery nutrition</a> — 회복 영양의 역할, 하루 두 번 이상 훈련하는 선수에게 특히 중요. 전체 자료는 회원 전용이라 공개된 요약 부분만 확인했습니다.
          </li>
          <li>
            <a href="https://www.nhs.uk/conditions/heat-exhaustion-and-heatstroke/" target="_blank" rel="noopener noreferrer">NHS, Heat exhaustion and heatstroke</a> — 열탈진 신호와 식히는 방법, 30분 기준, 열사병 신호. 2026년 5월 28일 검토.
          </li>
          <li>
            <a href="https://health.kdca.go.kr/healthinfo/biz/health/gnrlzHealthInfo/gnrlzHealthInfo/gnrlzHealthInfoView.do?cntnts_sn=3848" target="_blank" rel="noopener noreferrer">질병관리청 국가건강정보포털, 온열질환</a> — 의식이 뚜렷할 때만 물, 열사병 의심 시 물 금지와 119. 2026년 8월 3일 업데이트.
          </li>
        </ul>
        <p>모든 자료는 2026년 12월 24일에 확인했습니다.</p>
      </section>

      <FAQ items={faqs} />
    </Article>
  );
}
