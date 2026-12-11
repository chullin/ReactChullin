import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Test Management System (TMS) | 漸進式重構教學',
  description: '以假想的測試管理系統為例，說明如何維持既有 API 相容、拆分程式責任並分階段驗證重構。',
  alternates: {
    canonical: 'https://chullin.tw/blog/ai/ep09-tms',
  },
  openGraph: {
    title: 'Test Management System (TMS) | 漸進式重構教學',
    description: '以假想的測試管理系統為例，說明如何維持既有 API 相容、拆分程式責任並分階段驗證重構。',
    type: 'article',
    publishedTime: '2025-05-10T00:00:00.000Z',
    authors: ['陳憲億 Joseph Chen'],
    images: ['/assets/profile3.webp'],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
