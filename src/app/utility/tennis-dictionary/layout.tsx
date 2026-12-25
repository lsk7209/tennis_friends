
import { Metadata } from 'next';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://tennisfrens.com';

export const metadata: Metadata = {
    title: '테니스 용어 사전 | 47개 용어 뜻과 예문',
    description: '러브, 듀스, 타이브레이크, 렛부터 서브 앤 발리까지 테니스 용어 47개의 뜻과 예문을 검색하고, 즐겨찾기를 이 브라우저에 저장할 수 있습니다.',
    alternates: {
        canonical: `${siteUrl}/utility/tennis-dictionary`,
    },
    openGraph: {
        title: '테니스 용어 사전 | 47개 용어 뜻과 예문',
        description: '러브, 듀스, 타이브레이크, 렛부터 서브 앤 발리까지 테니스 용어 47개의 뜻과 예문을 검색하고, 즐겨찾기를 이 브라우저에 저장할 수 있습니다.',
        url: `${siteUrl}/utility/tennis-dictionary`,
        type: 'article',
    },
};

export default function TennisDictionaryLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
