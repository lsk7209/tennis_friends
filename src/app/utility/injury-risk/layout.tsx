import { Metadata } from 'next';
import { generatePageMetadata } from '@/lib/seo/metadata-helpers';

// Enhanced metadata with Naver optimization
export const metadata: Metadata = generatePageMetadata({
  title: '테니스 부상 예방 참고 점검',
  description: '플레이 빈도와 시간, 부상 이력, 워밍업, 장비와 코트 환경 10개 질문에 편집 가산점을 더해 0~100점으로 환산한 참고 점수와 일반 안내를 보여줍니다. 진단이나 부상 확률 예측이 아닙니다.',
  alternates: { canonical: "https://tennisfrens.com/utility/injury-risk" },
  path: '/utility/injury-risk',
  type: 'website',
  tags: ['부상 예방', '테니스 부상', '테니스 워밍업', '테니스 안전', '자가 점검'],
});

export default function InjuryRiskLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
