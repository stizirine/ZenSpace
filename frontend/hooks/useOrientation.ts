'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

// Interface pour typer la classe statique (le constructeur)
interface DeviceOrientationEventStatic {
  requestPermission?: () => Promise<'granted' | 'denied'>;
}

interface OrientationData {
  beta: number;  // Inclinaison Avant/Arrière
  gamma: number; // Inclinaison Gauche/Droite
  isSupported: boolean;
  permissionGranted: boolean;
}

export function useOrientation() {
  const [orientation, setOrientation] = useState<OrientationData>(() => ({
    beta: 0,
    gamma: 0,
    isSupported: typeof window !== 'undefined' && !!window.DeviceOrientationEvent,
    permissionGranted: false,
  }));

  // Utilisation d'une ref pour éviter les problèmes de closure dans les listeners
  const handleOrientationRef = useRef<(event: DeviceOrientationEvent) => void | undefined>(undefined);
  const handlerRef = useRef<((e: DeviceOrientationEvent) => void) | null>(null);

  const handleOrientation = useCallback((event: DeviceOrientationEvent) => {
    setOrientation(prev => ({
      ...prev,
      beta: event.beta ?? 0,
      gamma: event.gamma ?? 0,
      isSupported: true,
      permissionGranted: true
    }));
  }, []);

  // Mise à jour de la ref quand handleOrientation change
  useEffect(() => {
    handleOrientationRef.current = handleOrientation;
  }, [handleOrientation]);

  const requestPermission = useCallback(async () => {
    // Retirer l'ancien listener s'il existe
    if (handlerRef.current) {
      window.removeEventListener('deviceorientation', handlerRef.current);
      handlerRef.current = null;
    }

    // On "caste" l'objet global pour dire à TypeScript : "T'inquiète, je sais que requestPermission existe sur iOS"
    const DeviceOrientationEventIOS = DeviceOrientationEvent as unknown as DeviceOrientationEventStatic;

    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEventIOS.requestPermission === 'function') {
      try {
        const permissionState = await DeviceOrientationEventIOS.requestPermission();
        if (permissionState === 'granted') {
          // Utilisation de la ref pour éviter les problèmes de closure
          const handler = (e: DeviceOrientationEvent) => {
            handleOrientationRef.current?.(e);
          };
          handlerRef.current = handler;
          window.addEventListener('deviceorientation', handler);
          setOrientation(prev => ({ ...prev, permissionGranted: true }));
          return true;
        } else {
          setOrientation(prev => ({ ...prev, permissionGranted: false }));
          return false;
        }
      } catch (e) {
        console.error("Erreur permission orientation:", e);
        setOrientation(prev => ({ ...prev, permissionGranted: false }));
        return false;
      }
    } else {
      // Cas Android / Standard (pas besoin de permission explicite)
      const handler = (e: DeviceOrientationEvent) => {
        handleOrientationRef.current?.(e);
      };
      handlerRef.current = handler;
      window.addEventListener('deviceorientation', handler);
      setOrientation(prev => ({ ...prev, permissionGranted: true }));
      return true;
    }
  }, []);

  useEffect(() => {
    // Cleanup : on retire le listener si le composant est démonté
    return () => {
      if (handlerRef.current) {
        window.removeEventListener('deviceorientation', handlerRef.current);
        handlerRef.current = null;
      }
    };
  }, []);

  // On expose l'état et la fonction au reste de l'app
  return { orientation, requestPermission };
}
