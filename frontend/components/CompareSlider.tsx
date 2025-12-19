'use client';

import { MoveHorizontal } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

interface CompareSliderProps {
  beforeImage: string;
  afterImage: string;
}

export default function CompareSlider({ beforeImage, afterImage }: CompareSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50); // Pourcentage (50 = milieu)
  const [isResizing, setIsResizing] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Gestion du glisser (Touch & Mouse)
  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setSliderPosition(percent);
  }, []);

  // Arrêter le glisser
  const stopResizing = () => setIsResizing(false);

  // Gestion du touch start (nécessite un listener natif pour être non-passif)
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleTouchStart = (e: TouchEvent) => {
      e.preventDefault();
      setIsResizing(true);
      if (e.touches.length > 0) {
        handleMove(e.touches[0].clientX);
      }
    };

    container.addEventListener('touchstart', handleTouchStart, { passive: false });

    return () => {
      container.removeEventListener('touchstart', handleTouchStart);
    };
  }, [handleMove]);

  // Écouteurs globaux pour le mouvement et le relâchement
  useEffect(() => {
    if (isResizing) {
      const handleGlobalMouseMove = (e: MouseEvent) => {
        e.preventDefault();
        handleMove(e.clientX);
      };
      
      const handleGlobalTouchMove = (e: TouchEvent) => {
        e.preventDefault();
        if (e.touches.length > 0) {
          handleMove(e.touches[0].clientX);
        }
      };

      window.addEventListener('mousemove', handleGlobalMouseMove);
      window.addEventListener('touchmove', handleGlobalTouchMove, { passive: false });
      window.addEventListener('mouseup', stopResizing);
      window.addEventListener('touchend', stopResizing);
      
      return () => {
        window.removeEventListener('mousemove', handleGlobalMouseMove);
        window.removeEventListener('touchmove', handleGlobalTouchMove);
        window.removeEventListener('mouseup', stopResizing);
        window.removeEventListener('touchend', stopResizing);
      };
    }
  }, [isResizing, handleMove]);

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-full overflow-hidden select-none touch-none"
      onMouseDown={(e) => {
        e.preventDefault();
        setIsResizing(true);
        handleMove(e.clientX);
      }}
    >
      {/* Image APRÈS (Fond) */}
      <img 
        src={afterImage} 
        alt="After" 
        className="absolute inset-0 w-full h-full object-cover" 
        draggable={false}
      />

      {/* Image AVANT (Superposée et coupée) */}
      <div 
        className="absolute inset-0 w-full h-full overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        <img 
          src={beforeImage} 
          alt="Before" 
          className="absolute inset-0 w-full h-full object-cover" 
          draggable={false}
        />
        
        {/* Label "Original" - Positionné en bas à gauche pour éviter les boutons */}
        <div className="absolute bottom-20 left-4 bg-black/80 backdrop-blur-md text-white text-sm font-bold px-4 py-2 rounded-full border border-white/30 shadow-xl">
          Original
        </div>
      </div>

      {/* Label "ZenSpace" - Positionné en bas à droite pour éviter les boutons */}
      <div className="absolute bottom-20 right-4 bg-cyan-600/95 backdrop-blur-md text-white text-sm font-bold px-4 py-2 rounded-full border border-cyan-400/40 shadow-xl">
        ZenSpace
      </div>

      {/* La ligne de séparation (Curseur) */}
      <div 
        className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize shadow-[0_0_10px_rgba(0,0,0,0.5)] z-20"
        style={{ left: `${sliderPosition}%` }}
      >
        {/* Le bouton rond au milieu de la ligne */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg transform active:scale-110 transition-transform">
          <MoveHorizontal size={16} className="text-cyan-600" />
        </div>
      </div>
    </div>
  );
}
