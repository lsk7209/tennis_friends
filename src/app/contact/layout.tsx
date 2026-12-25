import { Metadata } from 'next';

export const metadata: Metadata = {
  title: '문의하기',
  description: 'TennisFriends에 대한 문의, 오류 신고, 기능 제안은 이메일 contact@tennisfrens.com으로 보내 주세요. 문의 양식은 내용을 서버에 저장하지 않고 사용자의 메일 앱에 초안으로 넘깁니다.',
  keywords: ['TennisFriends 문의', '테니스프렌즈 문의', '오류 신고', '제안하기', '피드백'],
  alternates: {
    canonical: 'https://tennisfrens.com/contact',
  },
  openGraph: {
    title: '문의하기 | TennisFriends',
    description: 'TennisFriends에 대한 문의, 오류 신고, 기능 제안은 이메일로 보내 주세요.',
    url: 'https://tennisfrens.com/contact',
    type: 'website',
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
