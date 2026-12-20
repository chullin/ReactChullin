import { Metadata } from 'next';
import HomeHero from '@/components/home/HomeHero';
import HomeAbout from '@/components/home/HomeAbout';

export const metadata: Metadata = {
  title: 'Joseph Chen 陳憲億 | Software Engineer',
  description: 'Joseph Chen（陳憲億）是鴻海軟體工程師，具備 3 年以上軟體開發、系統整合與流程自動化經驗，專注企業離線 AI、工作流設計與工程工具。',
  keywords: [
    'Joseph Chen',
    '陳憲億',
    'Joseph Chen Taiwan',
    'Joseph Chen Portfolio',
    'AI Application Engineer',
    'Automation Engineer',
    'Foxconn',
    'Offline AI',
    'Ollama',
    'Dify',
    'Python Automation',
    'Smart Manufacturing',
    'Software Engineer Taiwan'
  ],
  authors: [{ name: 'Joseph Chen 陳憲億', url: 'https://chullin.tw' }],
  alternates: {
    canonical: 'https://chullin.tw',
  },
  openGraph: {
    title: 'Joseph Chen 陳憲億 | Software Engineer',
    description: 'Joseph Chen（陳憲億）是鴻海軟體工程師，專注企業 AI 應用、系統整合與流程自動化。',
    url: 'https://chullin.tw',
    siteName: 'Joseph Chen Portfolio',
    images: [
      {
        url: '/assets/profile3.webp',
        width: 800,
        height: 800,
      },
    ],
    locale: 'zh_TW',
    type: 'website',
  },
};

import HomeProjects from '@/components/home/HomeProjects';

export default function Home() {
  return (
    <div className="bg-white min-h-screen">
      <HomeHero />
      <HomeAbout />
      <HomeProjects />
    </div>
  );
}
