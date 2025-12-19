import { InteriorStyle } from '@/types/styles';
import { create } from 'zustand';
import { generatePlan2D, optimizeSpace } from '../services/api';

export type AppPhase = 'landing' | 'camera' | 'processing' | 'result';

interface AppState {
  // État de l'application
  phase: AppPhase;
  capturedImage: string | null;
  generatedImage: string | null;
  planImage: string | null;
  isFlashOn: boolean;
  error: string | null;
  isGeneratingPlan: boolean;

  // Actions
  setPhase: (phase: AppPhase) => void;
  processImage: (image: string, style?: InteriorStyle) => Promise<void>;
  loadPlan: () => Promise<void>;
  toggleFlash: () => void;
  resetApp: () => void;
  setError: (msg: string | null) => void;
}

/**
 * Fonction utilitaire pour extraire le message d'erreur
 */
function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  if (typeof error === 'string') {
    return error;
  }
  return 'Erreur de connexion';
}

/**
 * Réinitialise l'état en cas d'erreur
 */
function resetOnError() {
  return {
    phase: 'landing' as AppPhase,
    capturedImage: null,
    generatedImage: null,
    error: null,
  };
}

export const useAppStore = create<AppState>((set, get) => ({
  // État initial
  phase: 'landing',
  capturedImage: null,
  generatedImage: null,
  planImage: null,
  isFlashOn: false,
  error: null,
  isGeneratingPlan: false,

  // Actions simples
  setPhase: (phase) => set({ phase }),
  toggleFlash: () => set((state) => ({ isFlashOn: !state.isFlashOn })),
  setError: (msg) => set({ error: msg }),

  // Action: Traitement de l'image avec style
  processImage: async (image, style = InteriorStyle.MODERN) => {
    set({ capturedImage: image, phase: 'processing', error: null });

    try {
      const resultImage = await optimizeSpace(image, style);
      set({ generatedImage: resultImage, phase: 'result' });
    } catch (error: unknown) {
      console.error('Erreur lors du traitement de l\'image:', error);
      set({
        ...resetOnError(),
        error: getErrorMessage(error),
      });
    }
  },

  // Action: Génération du plan 2D
  loadPlan: async () => {
    const { capturedImage, planImage } = get();
    
    if (planImage || !capturedImage) return;

    set({ isGeneratingPlan: true, error: null });

    try {
      const result = await generatePlan2D(capturedImage);
      set({ planImage: result, isGeneratingPlan: false });
    } catch (error: unknown) {
      console.error('Erreur lors de la génération du plan:', error);
      set({
        isGeneratingPlan: false,
        error: getErrorMessage(error),
      });
    }
  },

  // Action: Réinitialisation complète
  resetApp: () => set({
    phase: 'landing',
    capturedImage: null,
    generatedImage: null,
    planImage: null,
    error: null,
    isGeneratingPlan: false,
  }),
}));
