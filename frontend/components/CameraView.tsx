'use client';

import { useAppStore } from '@/store/useAppStore';
import { ArrowLeft, Zap, ZapOff } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useCallback, useRef } from 'react';
import Webcam from 'react-webcam';
import LevelOverlay from './LevelOverlay';

const videoConstraints = {
  facingMode: 'environment', // Caméra arrière par défaut
  aspectRatio: 9 / 16,       // Ratio vertical smartphone
};

export default function CameraView() {
  const t = useTranslations();
  const webcamRef = useRef<Webcam>(null);
  
  // On récupère les actions du store
  const { processImage, isFlashOn, toggleFlash, setPhase } = useAppStore();

  const capture = useCallback(() => {
    const imageSrc = webcamRef.current?.getScreenshot();
    if (imageSrc) {
      processImage(imageSrc);
    }
  }, [webcamRef, processImage]);

  return (
    <div className="relative h-full w-full bg-black">
      {/* Flux Vidéo */}
      <Webcam
        audio={false}
        ref={webcamRef}
        screenshotFormat="image/jpeg"
        videoConstraints={videoConstraints}
        className="h-full w-full object-cover"
        forceScreenshotSourceSize={true} // Important pour la qualité
      />
      <LevelOverlay />
      {/* Overlay UI (Contrôles) */}
      <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-start z-10 safe-area-top">
        {/* Bouton Retour */}
        <button 
          onClick={() => setPhase('landing')}
          className="p-3 rounded-full bg-black/30 backdrop-blur-md text-white hover:bg-black/50 transition active:scale-95"
          aria-label={t('camera.back')}
        >
          <ArrowLeft size={24} />
        </button>
        
        {/* Bouton Flash */}
        <button 
          onClick={toggleFlash}
          className="p-3 rounded-full bg-black/30 backdrop-blur-md text-white hover:bg-black/50 transition active:scale-95"
          aria-label={t('camera.flash')}
        >
          {isFlashOn ? <Zap size={24} className="fill-yellow-400 text-yellow-400" /> : <ZapOff size={24} />}
        </button>
      </div>

      {/* Bouton Déclencheur (En bas) */}
      <div className="absolute bottom-10 left-0 w-full flex justify-center items-center z-10 pb-8">
        <button
          onClick={capture}
          className="group relative flex items-center justify-center"
        >
          {/* Cercle extérieur */}
          <div className="w-20 h-20 rounded-full border-4 border-white transition-transform group-active:scale-95"></div>
          {/* Cercle intérieur (Plein) */}
          <div className="absolute w-16 h-16 rounded-full bg-white transition-transform group-active:scale-90"></div>
        </button>
      </div>
      
      {/* Grille de composition (Règle des tiers - Optionnel) */}
      <div className="pointer-events-none absolute inset-0 opacity-20">
        <div className="w-full h-1/3 border-b border-white"></div>
        <div className="w-full h-1/3 border-b border-white top-1/3 absolute"></div>
        <div className="h-full w-1/3 border-r border-white left-0 absolute top-0"></div>
        <div className="h-full w-1/3 border-r border-white right-1/3 absolute top-0"></div>
      </div>
    </div>
  );
}
