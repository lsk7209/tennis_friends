import Article from '@/components/blog/Article';
import TOC from '@/components/blog/TOC';
import { FAQ } from '@/components/blog/FAQ';

export const metadata = {
  title: '실수 직후 다음 포인트까지: 25초 안에 쓰는 테니스 회복 루틴 | TennisFriends',
  description: 'ITF 규칙이 정한 포인트 사이 최대 25초 안에서 실수 뒤 호흡, 시선, 다음 포인트 계획을 정리하는 루틴 예시와 경기 기록표입니다.',
  keywords: ['테니스 멘탈', '실수 후 회복', '포인트 사이 루틴', '25초 규칙', '경기 집중'],
  alternates: {
    canonical: 'https://tennisfrens.com/blog/tennis-mental-focus-recovery',
  },
  openGraph: {
    title: '실수 직후 다음 포인트까지: 25초 안에 쓰는 테니스 회복 루틴 | TennisFriends',
    description: 'ITF 규칙이 정한 포인트 사이 최대 25초 안에서 실수 뒤 호흡, 시선, 다음 포인트 계획을 정리하는 루틴 예시와 경기 기록표입니다.',
    url: 'https://tennisfrens.com/blog/tennis-mental-focus-recovery',
    siteName: 'TennisFriends',
    locale: 'ko_KR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '실수 직후 다음 포인트까지: 25초 안에 쓰는 테니스 회복 루틴 | TennisFriends',
    description: 'ITF 규칙이 정한 포인트 사이 최대 25초 안에서 실수 뒤 호흡, 시선, 다음 포인트 계획을 정리하는 루틴 예시와 경기 기록표입니다.',
  },
  robots: {
    index: false,
    follow: true,
  },
};

const tocItems: Array<{ id: string; text: string; depth: 2 | 3 }> = [
  { id: 'time-you-have', text: '1. 실수 뒤에 쓸 수 있는 시간', depth: 2 },
  { id: 'routine-example', text: '2. 25초 안의 루틴 예시', depth: 2 },
  { id: 'what-to-avoid', text: '3. 실수 직후 피할 행동', depth: 2 },
  { id: 'cue-words', text: '4. 나만의 신호 말 정하기', depth: 2 },
  { id: 'match-record', text: '5. 경기 뒤 기록표', depth: 2 },
  { id: 'practice', text: '6. 연습에서 미리 익히기', depth: 2 },
  { id: 'sources', text: '참고한 자료', depth: 2 },
];

const faqs = [
  {
    q: '포인트 사이에는 몇 초까지 쓸 수 있나요?',
    a: 'ITF 테니스 규칙 29조는 포인트 사이 최대 25초, 게임 끝 코트 교대 때 최대 90초, 세트 끝 세트 브레이크 최대 120초를 정합니다. 동호회 경기는 대회나 클럽이 정한 규정을 따르세요.',
  },
  {
    q: '이 루틴을 하면 실수가 줄어드나요?',
    a: '이 글의 루틴은 편집부 예시이며 효과를 보장하지 않습니다. 몇 경기 동안 기록표로 실수 뒤 다음 포인트 결과를 비교해 나에게 맞는지 확인하세요.',
  },
  {
    q: '복식에서는 어떻게 하나요?',
    a: '파트너와 실수 뒤에 할 말을 미리 하나 정해 두면 좋습니다. 예를 들어 다음 포인트의 서브 방향이나 위치 하나만 말하고 지난 포인트 이야기는 경기 뒤로 미룹니다(편집부 권고).',
  },
  {
    q: '경기 중 코치가 조언해 줘도 되나요?',
    a: 'ITF 규칙 30조는 포인트 중 코칭을 허용하지 않고, 코트 위 코칭은 팀 경기의 주장처럼 정해진 경우에만 허용합니다. 코트 밖 코칭은 대회 주최 측이 정할 수 있으니 참가하는 대회 규정을 확인하세요.',
  },
];

export default function TennisMentalFocusRecoveryPage() {
  const title = '실수 직후 다음 포인트까지: 25초 안에 쓰는 테니스 회복 루틴';
  const excerpt = '실수 뒤 다음 포인트까지 남은 시간을 호흡, 시선, 다음 계획 하나로 나눠 쓰는 루틴 예시와 경기 기록표입니다.';

  return (
    <Article slug="tennis-mental-focus-recovery" date="2024-01-01" title={title} excerpt={excerpt}>
      <div className="article-summary bg-blue-50 dark:bg-blue-950 p-6 rounded-lg mb-8">
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
          <strong>한 줄 답:</strong> 실수한 직후에는 지난 포인트를 고치려 하기보다 다음 포인트에서 할 일 하나를 정하는 데 시간을 쓰세요. ITF 규칙상 포인트 사이 시간은 최대 25초이므로, 그 안에서 반복할 수 있는 짧은 순서를 미리 정해 두는 것이 이 글의 제안입니다. 아래 순서와 시간 배분은 편집부 예시이며 효과를 보장하지 않습니다.
        </p>
      </div>

      <TOC items={tocItems} />

      <section id="time-you-have" className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">1. 실수 뒤에 쓸 수 있는 시간</h2>
        <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
          국제테니스연맹(ITF)의 <a href="https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf" target="_blank" rel="noopener noreferrer">2026 테니스 규칙</a> 29조(연속 경기)는 포인트 사이에 최대 25초, 게임이 끝나 코트를 바꿀 때 최대 90초, 세트가 끝난 뒤 세트 브레이크로 최대 120초를 허용합니다. 같은 조항은 각 세트의 첫 게임 뒤와 타이브레이크 중 코트를 바꿀 때는 쉬지 않고 이어서 경기하도록 정합니다.
        </p>
        <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
          동호회 경기에서 이 시간을 재는 사람은 거의 없지만, 기준이 있으면 루틴을 너무 길게 만들지 않게 됩니다. 클럽이나 대회가 따로 정한 규정이 있다면 그쪽을 따르세요.
        </p>
      </section>

      <section id="routine-example" className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">2. 25초 안의 루틴 예시</h2>
        <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
          아래 표는 편집부가 만든 시간 배분 예시입니다. 초 단위는 대략의 순서를 보여 주기 위한 것이며, 연구로 정해진 값이 아닙니다. 서버라면 마지막 단계를 서브 준비로, 리시버라면 리턴 위치 잡기로 바꾸세요.
        </p>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 dark:border-gray-600">
            <caption className="text-left text-sm text-gray-600 dark:text-gray-400 mb-2">실수 뒤 포인트 사이 루틴 (편집부 예시, ITF 최대 25초 기준)</caption>
            <thead>
              <tr className="bg-gray-100 dark:bg-gray-800">
                <th scope="col" className="border border-gray-300 dark:border-gray-600 p-3 text-left">단계</th>
                <th scope="col" className="border border-gray-300 dark:border-gray-600 p-3 text-left">할 일</th>
                <th scope="col" className="border border-gray-300 dark:border-gray-600 p-3 text-left">확인 질문</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row" className="border border-gray-300 dark:border-gray-600 p-3 text-left">처음 몇 초: 끊기</th>
                <td className="border border-gray-300 dark:border-gray-600 p-3">공에서 등을 돌리고 천천히 한두 번 숨을 내쉰다</td>
                <td className="border border-gray-300 dark:border-gray-600 p-3">방금 실수를 머릿속에서 다시 치고 있지 않은가</td>
              </tr>
              <tr>
                <th scope="row" className="border border-gray-300 dark:border-gray-600 p-3 text-left">중간: 정리</th>
                <td className="border border-gray-300 dark:border-gray-600 p-3">라켓 줄을 만지거나 수건을 쓰는 등 늘 하는 동작 하나</td>
                <td className="border border-gray-300 dark:border-gray-600 p-3">매번 같은 동작을 하고 있는가</td>
              </tr>
              <tr>
                <th scope="row" className="border border-gray-300 dark:border-gray-600 p-3 text-left">마지막: 계획</th>
                <td className="border border-gray-300 dark:border-gray-600 p-3">다음 포인트에서 할 일 하나를 정한다 (예: 첫 서브는 몸쪽)</td>
                <td className="border border-gray-300 dark:border-gray-600 p-3">한 문장으로 말할 수 있는가</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="what-to-avoid" className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">3. 실수 직후 피할 행동</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 dark:text-gray-300">
          <li><strong>바로 다음 포인트 시작하기:</strong> 서두르면 위 루틴을 건너뛰게 됩니다. 정해 둔 동작을 끝낸 뒤 시작하세요(편집부 권고).</li>
          <li><strong>기술 전체를 고치려 하기:</strong> 경기 중에는 스윙을 새로 만들기보다 코스나 높이처럼 바꾸기 쉬운 것 하나만 정합니다(편집부 권고).</li>
          <li><strong>파트너와 지난 포인트를 길게 따지기:</strong> 복식에서는 다음 포인트 계획만 짧게 나누고, 복기는 경기 뒤로 미룹니다(편집부 권고).</li>
          <li><strong>라켓을 던지거나 내리치기:</strong> 라켓이 상하거나 주변 사람이 다칠 수 있습니다. 감정은 다음 포인트 계획으로 돌리세요(편집부 권고).</li>
        </ul>
      </section>

      <section id="cue-words" className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">4. 나만의 신호 말 정하기</h2>
        <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
          루틴의 마지막 단계에서 다음 행동을 떠올리게 하는 짧은 말을 정해 두면 순서를 지키기 쉽습니다. 이 말이 감정을 바꾼다는 근거를 이 글이 확인한 것은 아니며, 순서를 기억하는 장치로 쓰는 편집부 예시입니다.
        </p>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 dark:text-gray-300">
          <li>행동을 담은 말: "깊게", "몸쪽", "첫 발"처럼 다음 공에서 할 일을 가리키는 말</li>
          <li>피할 말: "실수하지 마"처럼 하지 말아야 할 것만 담긴 말은 다음 행동을 알려 주지 않습니다(편집부 의견)</li>
          <li>개수: 경기 중 기억하기 쉽게 한두 개로 줄입니다</li>
        </ul>
      </section>

      <section id="match-record" className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">5. 경기 뒤 기록표</h2>
        <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
          루틴이 나에게 맞는지는 기록으로 확인합니다. 경기 직후 아래 세 가지만 적어 보세요(편집부 예시).
        </p>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 dark:text-gray-300">
          <li>실수가 연달아 나온 구간이 있었는가, 있었다면 어떤 점수 상황이었는가</li>
          <li>그 구간에서 루틴을 지켰는가, 건너뛰었는가</li>
          <li>루틴을 지킨 다음 포인트와 건너뛴 다음 포인트의 결과는 어땠는가</li>
        </ol>
        <p className="text-gray-700 dark:text-gray-300 mt-4 leading-relaxed">
          몇 경기를 모으면 루틴을 건너뛰는 상황(예: 듀스, 브레이크 포인트)이 보입니다. 그 상황만 골라 연습에서 반복하세요.
        </p>
      </section>

      <section id="practice" className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">6. 연습에서 미리 익히기</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 dark:text-gray-300">
          <li>연습 게임에서 실수할 때마다 루틴을 끝까지 하고 다음 포인트를 시작합니다(편집부 권고).</li>
          <li>함께 치는 사람에게 루틴을 건너뛰면 알려 달라고 부탁합니다.</li>
          <li>루틴 시간이 25초를 넘는 것 같다면 휴대폰 타이머로 몇 번 재 보고 단계를 줄입니다.</li>
        </ul>
        <p className="text-gray-700 dark:text-gray-300 mt-4 leading-relaxed">
          경기와 상관없이 기분이 가라앉은 상태가 오래 이어지거나 일상생활이 힘들다면, 경기 루틴으로 해결하려 하지 말고 의료진이나 상담 기관의 도움을 받으세요.
        </p>
      </section>

      <section id="sources" className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">참고한 자료</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 dark:text-gray-300">
          <li><a href="https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf" target="_blank" rel="noopener noreferrer">ITF, Rules of Tennis 2026</a>: 29조 포인트 사이 최대 25초, 코트 교대 최대 90초, 세트 브레이크 최대 120초, 30조 코칭 규정</li>
        </ul>
        <p className="text-gray-700 dark:text-gray-300 mt-4 text-sm">
          자료는 2026년 12월 24일에 확인했습니다. 루틴 순서, 시간 배분, 신호 말, 기록표, "편집부 권고"로 표시한 문장은 편집부 예시이며 규칙이나 연구 결과가 아닙니다.
        </p>
      </section>

      <FAQ items={faqs} />
    </Article>
  );
}
