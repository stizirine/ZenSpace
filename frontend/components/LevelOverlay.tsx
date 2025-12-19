'use client';

import { startTransition, useEffect, useRef, useState } from 'react';
import { useOrientation } from '../hooks/useOrientation';

export default function LevelOverlay() {
  const { orientation, requestPermission } = useOrientation();
  const [showPermissionBtn, setShowPermissionBtn] = useState(false);
  const hasRequestedPermission = useRef(false);

  const { beta, gamma, permissionGranted } = orientation;

  // Seuil de tolérance pour dire que c'est "Vert" (parfait)
  const isLevel = Math.abs(gamma) < 2 && Math.abs(beta - 90) < 3; 

  // Demande de permission une seule fois au montage
  useEffect(() => {
    if (!hasRequestedPermission.current) {
      hasRequestedPermission.current = true;
      requestPermission();
    }
  }, [requestPermission]);

  // Affichage du bouton après délai si permission non accordée
  useEffect(() => {
    if (permissionGranted) {
      // Si la permission est accordée, on cache le bouton (mise à jour non-urgente)
      startTransition(() => {
        setShowPermissionBtn(false);
      });
      return;
    }

    // Sinon, on affiche le bouton après 1 seconde
    const showTimer = setTimeout(() => {
      setShowPermissionBtn(true);
    }, 1000);

    return () => clearTimeout(showTimer);
  }, [permissionGranted]);

  if (showPermissionBtn && !permissionGranted) {
    return (
      <div className="absolute top-20 left-1/2 -translate-x-1/2 z-20">
        <button 
          onClick={() => { requestPermission(); setShowPermissionBtn(false); }}
          className="bg-black/50 backdrop-blur px-4 py-2 rounded-full text-xs text-white border border-white/20"
        >
          Activer le niveau
        </button>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-10">
      
      {/* 1. La Ligne d'Horizon (Rotation selon Gamma) */}
      <div 
        className={`w-64 h-0.5 transition-colors duration-300 ${isLevel ? 'bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.8)]' : 'bg-white/30'}`}
        style={{ transform: `rotate(${gamma}deg)` }}
      >
        {/* Repère central */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-white rounded-full"></div>
      </div>

      {/* 2. Indicateur Vertical (Inclinaison Beta - Avant/Arrière) */}
      {/* On veut que le téléphone soit à 90° (vertical). Si Beta = 90, offset = 0 */}
      <div 
        className="absolute w-1 h-20 rounded-full overflow-hidden bg-white/10"
        style={{ transform: `translateY(${(beta - 90) * 2}px)` }} // Le facteur 2 amplifie le mouvement
      >
        <div className={`w-full h-full transition-colors ${isLevel ? 'bg-green-400' : 'bg-white'}`}></div>
      </div>

      {/* Message d'aide discret */}
      {!isLevel && (
        <div className="absolute mt-32 text-[10px] font-mono text-white/50 tracking-widest uppercase">
          Alignez les repères
        </div>
      )}
    </div>
  );
}
