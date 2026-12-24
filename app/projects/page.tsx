import { Metadata } from 'next';
import ProjectsClient from '@/components/projects/ProjectsClient';

export const metadata: Metadata = {
  title: '專案作品 精選實戰 | 陳憲億 Joseph Chen',
  description: '陳憲億（Joseph Chen）的作品集，收錄企業離線 AI 平台、結構化英文報告生成、Issue 語意查重、AI Agent、測試自動化與 iOS App 漫步回憶。',
  keywords: [
    'Joseph Chen',
    '陳憲億',
    '專案作品',
    'Projects Portfolio',
    'Automated Testing',
    'Transformer TTS',
    'Voice Switch',
    'Voice Conversion',
    'VAD',
    'KWS',
    'LoRa',
    'Arduino',
    'Embedded Systems'
  ],
  alternates: {
    canonical: 'https://chullin.tw/projects',
  },
};

export default function ProjectsPage() {
  return <ProjectsClient />;
}
