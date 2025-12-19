'use client';

import { useTranslations } from 'next-intl';
import CameraView from '../../components/CameraView';
import LandingPage from '../../components/LandingPage';
import ResultView from '../../components/ResultView';
import { useAppStore } from '../../store/useAppStore';

export default function Home() {
  const t = useTranslations();
  const phase = useAppStore((state) => state.phase);

  return (
    <main className="h-dvh w-screen overflow-hidden bg-black text-white">
      {phase === 'landing' && <LandingPage />}
      
      {phase === 'camera' && <CameraView />}

      {phase === 'processing' && (
        <div className="flex h-full flex-col items-center justify-center bg-zinc-900">
          <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mb-4"></div>
          <h2 className="text-xl font-medium animate-pulse">{t('processing.title')}</h2>
          <p className="text-sm text-gray-500 mt-2">{t('processing.subtitle')}</p>
        </div>
      )}

      {phase === 'result' && <ResultView />}
    </main>
  );
}

