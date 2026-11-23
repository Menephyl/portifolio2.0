import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import { soundEngine } from "@/lib/soundEngine";

interface SoundContextType {
  isSoundEnabled: boolean;
  enableSound: () => void;
  disableSound: () => void;
  toggleSound: () => boolean;
  playHoverTick: () => void;
  playClickConfirm: () => void;
  playThemeSwitch: (toTheme?: "dark" | "light") => void;
  playModalOpen: () => void;
  setVideoElement: (video: HTMLVideoElement | null) => void;
  initSound: (enableSound: boolean, video?: HTMLVideoElement | null) => void;
}

const SoundContext = createContext<SoundContextType | undefined>(undefined);

export function SoundProvider({ children }: { children: ReactNode }) {
  const [isSoundEnabled, setIsSoundEnabled] = useState(!soundEngine.getMuted());

  useEffect(() => {
    return soundEngine.subscribe((muted) => {
      setIsSoundEnabled(!muted);
    });
  }, []);

  const enableSound = useCallback(() => {
    soundEngine.enableSound();
  }, []);

  const disableSound = useCallback(() => {
    soundEngine.disableSound();
  }, []);

  const toggleSound = useCallback(() => {
    return soundEngine.toggleMute();
  }, []);

  const playHoverTick = useCallback(() => {
    soundEngine.playHoverTick();
  }, []);

  const playClickConfirm = useCallback(() => {
    soundEngine.playClickConfirm();
  }, []);

  const playThemeSwitch = useCallback((toTheme?: "dark" | "light") => {
    soundEngine.playThemeSwitch(toTheme);
  }, []);

  const playModalOpen = useCallback(() => {
    soundEngine.playModalOpen();
  }, []);

  const setVideoElement = useCallback((video: HTMLVideoElement | null) => {
    soundEngine.setVideo(video);
  }, []);

  const initSound = useCallback((enable: boolean, video?: HTMLVideoElement | null) => {
    soundEngine.init(enable, video);
  }, []);

  return (
    <SoundContext.Provider
      value={{
        isSoundEnabled,
        enableSound,
        disableSound,
        toggleSound,
        playHoverTick,
        playClickConfirm,
        playThemeSwitch,
        playModalOpen,
        setVideoElement,
        initSound,
      }}
    >
      {children}
    </SoundContext.Provider>
  );
}

export function useSound() {
  const context = useContext(SoundContext);
  if (!context) {
    throw new Error("useSound deve ser utilizado dentro de um SoundProvider");
  }
  return context;
}
