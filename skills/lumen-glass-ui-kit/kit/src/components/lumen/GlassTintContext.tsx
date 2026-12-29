'use client';
import React, { createContext, useContext, useEffect, useState } from 'react';

interface GlassTintContextValue {
  tint: number;
  savedTint: number;
  setTint: (value: number) => void;
  saveTint: () => void;
  resetTint: () => void;
}

const GlassTintContext = createContext<GlassTintContextValue | null>(null);

export interface GlassTintProviderProps {
  initialTint?: number;
  children: React.ReactNode;
}

export function GlassTintProvider({ initialTint = 72, children }: GlassTintProviderProps) {
  const [tint, setTint] = useState(initialTint);
  const [savedTint, setSavedTint] = useState(initialTint);

  useEffect(() => {
    const opacity = (0.35 + 0.0065 * tint).toFixed(4);
    document.documentElement.style.setProperty('--lumen-glass', opacity);
  }, [tint]);

  return (
    <GlassTintContext.Provider
      value={{
        tint,
        savedTint,
        setTint,
        saveTint: () => setSavedTint(tint),
        resetTint: () => setTint(savedTint),
      }}
    >
      {children}
    </GlassTintContext.Provider>
  );
}

export function useGlassTint(): GlassTintContextValue {
  return (
    useContext(GlassTintContext) ?? {
      tint: 72,
      savedTint: 72,
      setTint: () => {},
      saveTint: () => {},
      resetTint: () => {},
    }
  );
}
