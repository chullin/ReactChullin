import { Metadata } from 'next';
import AboutContent from './AboutContent';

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
    'Software Engineer Taiwan',
    'Air-gapped AI',
    'Technical Transfer'
  ],
  authors: [{ name: 'Joseph Chen 陳憲億', url: 'https://chullin.tw' }],
  alternates: {
    canonical: 'https://chullin.tw/about',
  },
};

export default function AboutPage() {
  return <AboutContent />;
}
