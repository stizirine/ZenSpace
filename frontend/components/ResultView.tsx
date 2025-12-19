'use client';

import { InteriorStyle } from '@/types/styles';
import { ArrowDown, ArrowLeft, Check, Loader2, Map, Save, Share2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useMemo, useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import CompareSlider from './CompareSlider';

type ViewMode = 'design' | 'plan';



// Composant: Overlay de chargement
function LoadingOverlay({ message }: { message: string }) {
  return (
    <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm text-white">
      <Loader2 className="w-12 h-12 animate-spin mb-4 text-cyan-500" />
      <p className="font-medium animate-pulse">{message}</p>
    </div>
  );
}

// Composant: Vue Design avec slider
function DesignView({ 
  capturedImage, 
  generatedImage, 
  isProcessing 
}: { 
  capturedImage: string; 
  generatedImage: string | null; 
  isProcessing: boolean;
}) {
  if (generatedImage && !isProcessing) {
    return <CompareSlider beforeImage={capturedImage} afterImage={generatedImage} />;
  }
  return (
    <img 
      src={capturedImage} 
      className="w-full h-full object-cover opacity-50" 
      alt="Original" 
    />
  );
}

// Composant: Vue Plan 2D combinée (Photo + Toggle + Plan)
function PlanViewCombined({ 
  capturedImage, 
  planImage, 
  isGeneratingPlan, 
  isPlanEnabled,
  onTogglePlan,
  t 
}: { 
  capturedImage: string;
  planImage: string | null; 
  isGeneratingPlan: boolean; 
  isPlanEnabled: boolean;
  onTogglePlan: () => void;
  t: (key: string) => string;
}) {
  return (
    <div className="h-full w-full flex flex-col bg-white">
      {/* Photo originale en haut (50%) */}
      <div className="h-1/2 w-full relative overflow-hidden">
        <img 
          src={capturedImage} 
          alt="Original" 
          className="w-full h-full object-cover" 
        />
      </div>

      {/* Toggle Switch au milieu */}
      <div className="w-full bg-white border-y border-gray-200 px-4 py-3 flex items-center justify-between">
        <span className="text-sm font-medium text-gray-900">{t('result.plan')}</span>
        <button
          onClick={onTogglePlan}
          className={`relative w-12 h-7 rounded-full transition-colors duration-200 ${
            isPlanEnabled ? 'bg-blue-600' : 'bg-gray-300'
          }`}
          aria-label={t('result.plan')}
        >
          <span
            className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full shadow-md transform transition-transform duration-200 ${
              isPlanEnabled ? 'translate-x-5' : 'translate-x-0'
            }`}
          >
            {isPlanEnabled && (
              <Check size={14} className="text-blue-600 m-0.5" />
            )}
          </span>
        </button>
      </div>

      {/* Plan 2D en bas (50%) */}
      <div className="h-1/2 w-full bg-white flex items-center justify-center p-4">
        {isGeneratingPlan ? (
          <div className="flex flex-col items-center text-gray-600 gap-3">
            <Loader2 className="w-10 h-10 animate-spin text-cyan-600" />
            <p className="font-medium animate-pulse text-sm">{t('processing.generatingPlan')}</p>
          </div>
        ) : planImage ? (
          <img 
            src={planImage} 
            alt="Plan 2D" 
            className="w-full h-full object-contain" 
          />
        ) : (
          <div className="text-gray-400 text-sm">{t('result.plan')}</div>
        )}
      </div>
    </div>
  );
}

// Composant: Barre d'outils moderne en haut (pour mode Design)
function TopToolbar({ 
  onBack,
  onDownload,
  onTogglePlan,
  disabled,
  t
}: { 
  onBack: () => void;
  onDownload: () => void;
  onTogglePlan: () => void;
  disabled: boolean;
  t: (key: string, values?: Record<string, string>) => string;
}) {
  return (
    <div className="absolute top-0 left-0 right-0 z-50">
      <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4">
        {/* Actions de gauche - Boutons primaires */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={onBack}
            className="flex items-center justify-center w-11 h-11 rounded-full bg-cyan-600 hover:bg-cyan-700 text-white transition-all active:scale-95 shadow-lg shadow-cyan-500/30"
            aria-label={t('result.back')}
          >
            <ArrowLeft size={20} />
          </button>
          
          <button
            onClick={onDownload}
            className="flex items-center justify-center w-11 h-11 rounded-full bg-cyan-600 hover:bg-cyan-700 text-white transition-all active:scale-95 shadow-lg shadow-cyan-500/30"
            aria-label={t('result.download')}
          >
            <ArrowDown size={20} />
          </button>
        </div>

        {/* Bouton Plan à droite - Blanc avec icône */}
        <button
          onClick={onTogglePlan}
          disabled={disabled}
          className="flex items-center justify-center w-11 h-11 rounded-full bg-white hover:bg-gray-100 text-gray-900 transition-all active:scale-95 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label={t('result.plan')}
        >
          <Map size={20} />
        </button>
      </div>
    </div>
  );
}

// Composant: Header pour mode Plan (comme sur l'image)
function PlanHeader({ 
  onBack,
  onShare,
  t
}: { 
  onBack: () => void;
  onShare: () => void;
  t: (key: string) => string;
}) {
  return (
    <div className="absolute top-0 left-0 right-0 z-50 bg-white border-b border-gray-200">
      <div className="flex items-center justify-between px-4 py-3">
        <button
          onClick={onBack}
          className="p-2 -ml-2"
          aria-label={t('result.back')}
        >
          <ArrowLeft size={20} className="text-gray-900" />
        </button>
        
        <h1 className="text-lg font-semibold text-gray-900">{t('common.title')}</h1>
        
        <button
          onClick={onShare}
          className="p-2 -mr-2"
          aria-label={t('result.share')}
        >
          <Share2 size={20} className="text-gray-900" />
        </button>
      </div>
    </div>
  );
}

// Composant: Footer pour mode Plan (Save et Share)
function PlanFooter({ 
  onSave,
  onShare,
  t
}: { 
  onSave: () => void;
  onShare: () => void;
  t: (key: string) => string;
}) {
  return (
    <div className="absolute bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200">
      <div className="flex items-center justify-between px-6 py-4">
        <button
          onClick={onSave}
          className="flex items-center gap-2 text-gray-900 font-medium"
        >
          <Save size={20} />
          <span>{t('result.save')}</span>
        </button>
        
        <button
          onClick={onShare}
          className="flex items-center gap-2 text-gray-900 font-medium"
        >
          <Share2 size={20} />
          <span>{t('result.share')}</span>
        </button>
      </div>
    </div>
  );
}

// Composant: Sélecteur de styles moderne (flottant en bas) - Style tags ovales améliorés
function StyleSelector({ 
  styles, 
  activeStyle, 
  onStyleChange, 
  disabled,
  isVisible,
  t
}: { 
  styles: Array<{ id: InteriorStyle; labelKey: string }>; 
  activeStyle: InteriorStyle; 
  onStyleChange: (style: InteriorStyle) => void; 
  disabled: boolean;
  isVisible: boolean;
  t: (key: string) => string;
}) {
  return (
    <div 
      className={`absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-40 transition-all duration-300 ${
        isVisible 
          ? 'opacity-100 translate-y-0' 
          : 'opacity-0 translate-y-10 pointer-events-none'
      }`}
    >
      <div className="flex items-center gap-2 sm:gap-2.5">
        {styles.map((style) => (
          <button
            key={style.id}
            onClick={() => onStyleChange(style.id)}
            disabled={disabled}
            className={`
              shrink-0 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-bold transition-all active:scale-95 min-w-[44px] sm:min-w-0
              ${
                activeStyle === style.id
                  ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-500/50 scale-105 ring-2 ring-cyan-400/50'
                  : 'bg-gray-900/80 backdrop-blur-md text-white/80 hover:bg-gray-800/90 hover:text-white border border-white/10 hover:border-white/20'
              }
            `}
            aria-label={t(`styles.${style.labelKey}`)}
          >
            {t(`styles.${style.labelKey}`)}
          </button>
        ))}
      </div>
    </div>
  );
}


export default function ResultView() {
  const t = useTranslations();
  const { 
    generatedImage, 
    capturedImage, 
    planImage, 
    phase, 
    isGeneratingPlan, 
    processImage, 
    loadPlan, 
    resetApp 
  } = useAppStore();

  const [viewMode, setViewMode] = useState<ViewMode>('design');
  const [activeStyle, setActiveStyle] = useState(InteriorStyle.MODERN);
  const [isPlanEnabled, setIsPlanEnabled] = useState(false);

  const isProcessingStyle = phase === 'processing';
  
  // Configuration des styles avec clés de traduction
  const styles = useMemo(() => [
    { id: InteriorStyle.MODERN, labelKey: 'modern' },
    { id: InteriorStyle.SCANDINAVIAN, labelKey: 'scandinavian' },
    { id: InteriorStyle.INDUSTRIAL, labelKey: 'industrial' },
    { id: InteriorStyle.ZEN, labelKey: 'zen' },
    { id: InteriorStyle.LUXURY, labelKey: 'luxury' },
  ], []);

  const activeStyleLabel = useMemo(
    () => {
      const style = styles.find(s => s.id === activeStyle);
      return style ? t(`styles.${style.labelKey}`) : '';
    },
    [activeStyle, styles, t]
  );

  const handleTogglePlan = () => {
    if (viewMode === 'design') {
      if (!planImage) loadPlan();
      setViewMode('plan');
      setIsPlanEnabled(true); // Activé par défaut
    } else {
      setViewMode('design');
    }
  };

  const handleTogglePlanSwitch = () => {
    setIsPlanEnabled(!isPlanEnabled);
    if (!isPlanEnabled && !planImage) {
      loadPlan();
    }
  };

  const handleShare = () => {
    // TODO: Implémenter le partage
    const imageToShare = viewMode === 'plan' ? planImage : generatedImage;
    if (imageToShare && navigator.share) {
      // Utiliser l'API Web Share si disponible
      navigator.share({
        title: 'ZenSpace',
        text: 'Découvrez mon espace optimisé !',
        url: window.location.href,
      }).catch(() => {
        // Fallback: copier dans le presse-papier
        handleDownload();
      });
    } else {
      handleDownload();
    }
  };

  const handleStyleChange = (style: InteriorStyle) => {
    if (activeStyle === style || isProcessingStyle || !capturedImage) return;
    setActiveStyle(style);
    processImage(capturedImage, style);
  };

  const handleDownload = () => {
    // On détermine quelle image télécharger (Plan ou Design)
    const imageToSave = viewMode === 'plan' ? planImage : generatedImage;
    
    if (!imageToSave) return;

    // Création d'un lien temporaire pour forcer le téléchargement
    const link = document.createElement('a');
    link.href = imageToSave;
    
    // Nom du fichier avec timestamp pour être unique
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    link.download = `ZenSpace-${viewMode}-${timestamp}.png`;
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!capturedImage) return null;

  // Mode Plan avec présentation combinée
  if (viewMode === 'plan') {
    return (
      <div className="relative h-full w-full bg-white flex flex-col">
        {/* Header */}
        <PlanHeader 
          onBack={() => setViewMode('design')}
          onShare={handleShare}
          t={t}
        />

        {/* Vue combinée Photo + Toggle + Plan */}
        <div className="flex-1 overflow-hidden pt-14 pb-16">
          <PlanViewCombined
            capturedImage={capturedImage}
            planImage={planImage}
            isGeneratingPlan={isGeneratingPlan}
            isPlanEnabled={isPlanEnabled}
            onTogglePlan={handleTogglePlanSwitch}
            t={t}
          />
        </div>

        {/* Footer */}
        <PlanFooter
          onSave={handleDownload}
          onShare={handleShare}
          t={t}
        />
      </div>
    );
  }

  // Mode Design (vue originale)
  return (
    <div className="relative h-full w-full bg-black flex flex-col">
      {/* Zone d'affichage principale */}
      <div className="flex-1 relative overflow-hidden bg-zinc-900">
        {/* Overlay de chargement */}
        {isProcessingStyle && (
          <LoadingOverlay message={t('processing.applyingStyle', { style: activeStyleLabel })} />
        )}

        {/* Vue Design */}
        <DesignView 
          capturedImage={capturedImage} 
          generatedImage={generatedImage} 
          isProcessing={isProcessingStyle}
        />
      </div>

      {/* Barre d'outils moderne en haut */}
      <TopToolbar
        onBack={resetApp}
        onDownload={handleDownload}
        onTogglePlan={handleTogglePlan}
        disabled={isGeneratingPlan || isProcessingStyle}
        t={t}
      />

      {/* Sélecteur de styles flottant en bas */}
      <StyleSelector
        styles={styles}
        activeStyle={activeStyle}
        onStyleChange={handleStyleChange}
        disabled={isProcessingStyle}
        isVisible={true}
        t={t}
      />
    </div>
  );
}
