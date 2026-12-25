import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'UTR 참고 추정 계산기 | 비공식 경기 결과 기반 추정',
    description: '상대 UTR과 게임 수를 직접 입력하면 TennisFriends의 단순 공식으로 참고용 추정치를 계산합니다. UTR Sports의 공식 레이팅이나 알고리즘이 아니며 실력을 측정하지 않습니다.',
  alternates: { canonical: "https://tennisfrens.com/utility/utr-calculator" },
    openGraph: {
        title: 'UTR 참고 추정 계산기 | 비공식 경기 결과 기반 추정',
        description: '직접 입력한 경기 결과로 단순 공식의 참고용 추정치를 계산합니다. 공식 UTR 레이팅이 아닙니다.',
        url: 'https://tennisfrens.com/utility/utr-calculator',
        type: 'website',
    },
};

export default function UTRCalculatorLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
