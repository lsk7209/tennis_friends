import { Metadata } from 'next';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://tennisfrens.com';

export const metadata: Metadata = {
    title: '테니스화 유형 고르기 | 안정형·경량형·균형형 체크',
    description: '발볼, 플레이 스타일, 우선순위를 고르면 정해진 규칙으로 안정형·경량형·균형형 가운데 먼저 신어 볼 유형을 보여 주고, 매장에서 확인할 착화 체크리스트를 제공합니다. 특정 모델이나 가격은 추천하지 않습니다.',
    keywords: ['테니스화 고르기', '테니스 신발', '발볼 넓은 테니스화', '테니스화 착화 체크리스트', '테니스화 선택 가이드'],
    alternates: {
        canonical: `${siteUrl}/utility/shoe-recommender`,
    },
    openGraph: {
        title: '테니스화 유형 고르기 | 안정형·경량형·균형형 체크',
        description: '정해진 규칙으로 먼저 신어 볼 테니스화 유형을 보여 주고, 매장 착화 체크리스트를 제공합니다.',
        url: `${siteUrl}/utility/shoe-recommender`,
        siteName: 'TennisFriends',
        locale: 'ko_KR',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: '테니스화 유형 고르기 | TennisFriends',
        description: '정해진 규칙으로 먼저 신어 볼 테니스화 유형을 보여 주고, 매장 착화 체크리스트를 제공합니다.',
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function ShoeRecommenderLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
