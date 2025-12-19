'use client';

import { Camera, Image as ImageIcon, Sparkles, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useRef } from 'react';
import { useAppStore } from '../store/useAppStore';
import LanguageSelector from './LanguageSelector';

export default function LandingPage() {
  const t = useTranslations();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { setPhase, processImage, setError, error } = useAppStore();

  const handleCameraClick = () => {
    setPhase('camera');
  };

  const handleGalleryClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validation du type de fichier
    if (!file.type.startsWith('image/')) {
      setError(t('errors.invalidImage'));
      setTimeout(() => setError(null), 3000);
      return;
    }

    // Validation de la taille (max 10MB)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      setError(t('errors.imageTooLarge'));
      setTimeout(() => setError(null), 3000);
      return;
    }

    // Conversion en base64
    const reader = new FileReader();
    reader.onerror = () => {
      setError(t('errors.readError'));
      setTimeout(() => setError(null), 3000);
    };
    reader.onload = (e) => {
      const base64Image = e.target?.result as string;
      if (base64Image) {
        processImage(base64Image);
      }
    };
    reader.readAsDataURL(file);
    
    // Réinitialiser l'input pour permettre de sélectionner le même fichier à nouveau
    event.target.value = '';
  };

  return (
    <div className="relative h-full w-full bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-900 flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* Sélecteur de langue en haut à droite */}
      <div className="absolute top-6 right-6 z-50">
        <LanguageSelector />
      </div>

      {/* Éléments décoratifs de fond */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Contenu principal */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-md">
        {/* Logo/Titre */}
        <div className="mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-12 h-12 sm:w-16 sm:h-16 text-cyan-400" />
            <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-teal-400 bg-clip-text text-transparent">
              {t('landing.title')}
            </h1>
          </div>
          <p className="text-white/80 text-sm sm:text-base font-medium">
            {t('landing.subtitle')}
          </p>
        </div>

        {/* Description */}
        <p className="text-white/60 text-sm sm:text-base mb-12 leading-relaxed">
          {t('landing.description')}
        </p>

        {/* Boutons d'entrée */}
        <div className="w-full flex flex-col sm:flex-row gap-4 sm:gap-6">
          {/* Bouton Caméra */}
          <button
            onClick={handleCameraClick}
            className="group flex-1 flex flex-col items-center justify-center gap-3 px-8 py-6 sm:py-8 bg-white/10 hover:bg-white/20 backdrop-blur-xl rounded-2xl border border-white/20 transition-all active:scale-95 shadow-lg hover:shadow-xl hover:border-cyan-400/40"
          >
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-cyan-600/20 group-hover:bg-cyan-600/30 flex items-center justify-center transition-all group-hover:scale-110">
              <Camera size={32} className="sm:w-10 sm:h-10 text-cyan-300" />
            </div>
            <div className="text-left w-full">
              <h3 className="text-white font-bold text-lg sm:text-xl mb-1">{t('landing.camera.title')}</h3>
              <p className="text-white/70 text-xs sm:text-sm">{t('landing.camera.description')}</p>
            </div>
          </button>

          {/* Bouton Galerie */}
          <button
            onClick={handleGalleryClick}
            className="group flex-1 flex flex-col items-center justify-center gap-3 px-8 py-6 sm:py-8 bg-white/10 hover:bg-white/20 backdrop-blur-xl rounded-2xl border border-white/20 transition-all active:scale-95 shadow-lg hover:shadow-xl hover:border-blue-400/40"
          >
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-blue-600/20 group-hover:bg-blue-600/30 flex items-center justify-center transition-all group-hover:scale-110">
              <ImageIcon size={32} className="sm:w-10 sm:h-10 text-blue-300" />
            </div>
            <div className="text-left w-full">
              <h3 className="text-white font-bold text-lg sm:text-xl mb-1">{t('landing.gallery.title')}</h3>
              <p className="text-white/70 text-xs sm:text-sm">{t('landing.gallery.description')}</p>
            </div>
          </button>
        </div>

        {/* Input file caché */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
          aria-label="Sélectionner une image depuis la galerie"
        />
      </div>

      {/* Indicateur en bas */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 text-xs">
        {t('landing.selectEntry')}
      </div>

      {/* Affichage des erreurs */}
      {error && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 max-w-md w-full px-4">
          <div className="bg-red-600/90 backdrop-blur-md text-white px-4 py-3 rounded-lg shadow-lg border border-red-500/50 flex items-center justify-between gap-3">
            <p className="text-sm font-medium flex-1">{error}</p>
            <button
              onClick={() => setError(null)}
              className="p-1 hover:bg-red-700/50 rounded transition"
              aria-label="Fermer"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

