// Web Audio API Sound Engine & Interactive Sound Design Procedural
// Sem arquivos externos - Síntese analógica em tempo real de altíssima fidelidade

class SoundEngine {
  private ctx: AudioContext | null = null;
  private droneOsc1: OscillatorNode | null = null;
  private droneOsc2: OscillatorNode | null = null;
  private droneFilter: BiquadFilterNode | null = null;
  private droneGain: GainNode | null = null;
  private isMuted: boolean = true;
  private videoElement: HTMLVideoElement | null = null;
  private listeners: Set<(muted: boolean) => void> = new Set();

  private getContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public init(enableSound: boolean, video?: HTMLVideoElement | null): void {
    if (video) this.videoElement = video;

    if (!enableSound) {
      this.isMuted = true;
      if (this.videoElement) {
        this.videoElement.muted = true;
      }
      this.stopDrone();
      this.notify();
      return;
    }

    try {
      const ctx = this.getContext();
      if (ctx) {
        this.isMuted = false;
        this.startDrone();
        if (this.videoElement) {
          this.videoElement.muted = false;
          this.videoElement.volume = 0.4;
        }
        // Micro feedback de ativação
        this.playClickConfirm();
      }
    } catch (err) {
      console.warn("Falha ao inicializar AudioContext:", err);
    }
    this.notify();
  }

  public setVideo(video: HTMLVideoElement | null): void {
    this.videoElement = video;
    if (this.videoElement) {
      this.videoElement.muted = this.isMuted;
      if (!this.isMuted) {
        this.videoElement.volume = 0.4;
      }
    }
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (this.isMuted) {
      this.stopDrone();
      if (this.videoElement) {
        this.videoElement.muted = true;
      }
    } else {
      const ctx = this.getContext();
      if (ctx) {
        this.startDrone();
        if (this.videoElement) {
          this.videoElement.muted = false;
          this.videoElement.volume = 0.4;
        }
        this.playClickConfirm();
      }
    }
    this.notify();
    return this.isMuted;
  }

  public enableSound(): void {
    if (this.isMuted) {
      this.toggleMute();
    }
  }

  public disableSound(): void {
    if (!this.isMuted) {
      this.toggleMute();
    }
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public isEnabled(): boolean {
    return !this.isMuted;
  }

  public subscribe(callback: (muted: boolean) => void): () => void {
    this.listeners.add(callback);
    callback(this.isMuted);
    return () => {
      this.listeners.delete(callback);
    };
  }

  private notify(): void {
    this.listeners.forEach((cb) => cb(this.isMuted));
  }

  // 1. Ambient Drone (Hum Quântico) em baixíssima frequência durante o scroll
  public startDrone(): void {
    if (this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;
    if (this.droneOsc1) return;

    try {
      const now = ctx.currentTime;

      this.droneFilter = ctx.createBiquadFilter();
      this.droneFilter.type = "lowpass";
      this.droneFilter.frequency.setValueAtTime(120, now);

      this.droneGain = ctx.createGain();
      this.droneGain.gain.setValueAtTime(0.0001, now);
      this.droneGain.gain.exponentialRampToValueAtTime(0.035, now + 1.2);

      // Oscilador 1: Sub-bass 55Hz
      this.droneOsc1 = ctx.createOscillator();
      this.droneOsc1.type = "sine";
      this.droneOsc1.frequency.setValueAtTime(55, now);

      // Oscilador 2: Harmônico 110.4Hz
      this.droneOsc2 = ctx.createOscillator();
      this.droneOsc2.type = "triangle";
      this.droneOsc2.frequency.setValueAtTime(110.4, now);

      this.droneOsc1.connect(this.droneFilter);
      this.droneOsc2.connect(this.droneFilter);
      this.droneFilter.connect(this.droneGain);
      this.droneGain.connect(ctx.destination);

      this.droneOsc1.start(now);
      this.droneOsc2.start(now);
    } catch (e) {
      console.warn("Drone synth warning:", e);
    }
  }

  public updateDroneByScroll(progress: number): void {
    if (this.isMuted || !this.droneFilter || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const targetFreq = 110 + progress * 70; // 110Hz -> 180Hz
      this.droneFilter.frequency.setTargetAtTime(targetFreq, now, 0.1);
    } catch (_) {}
  }

  public stopDrone(): void {
    if (!this.ctx || !this.droneGain) return;
    try {
      const now = this.ctx.currentTime;
      this.droneGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
      setTimeout(() => {
        try {
          this.droneOsc1?.stop();
          this.droneOsc2?.stop();
          this.droneOsc1?.disconnect();
          this.droneOsc2?.disconnect();
          this.droneFilter?.disconnect();
          this.droneGain?.disconnect();
        } catch (_) {}
        this.droneOsc1 = null;
        this.droneOsc2 = null;
        this.droneFilter = null;
        this.droneGain = null;
      }, 320);
    } catch (_) {}
  }

  // 2. playHoverTick(): Pulso agudo sutil (sine/triangle 800Hz->1200Hz, 40ms)
  public playHoverTick(): void {
    if (this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(800, now);
      osc.frequency.exponentialRampToValueAtTime(1200, now + 0.04);

      gain.gain.setValueAtTime(0.02, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.045);
    } catch (_) {}
  }

  // Alias para retrocompatibilidade
  public playHoverTone(): void {
    this.playHoverTick();
  }

  // 3. playClickConfirm(): Acorde tecnológico rápido (2 notas harmônicas em 60ms)
  public playClickConfirm(): void {
    if (this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;

      // Nota 1: D5 (587.33Hz)
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = "triangle";
      osc1.frequency.setValueAtTime(587.33, now);

      gain1.gain.setValueAtTime(0.03, now);
      gain1.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);

      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.start(now);
      osc1.stop(now + 0.065);

      // Nota 2: A5 (880Hz) - Quinta harmônica
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = "sine";
      osc2.frequency.setValueAtTime(880, now);

      gain2.gain.setValueAtTime(0.02, now);
      gain2.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);

      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      osc2.start(now);
      osc2.stop(now + 0.065);
    } catch (_) {}
  }

  // Alias para retrocompatibilidade
  public playClickTone(): void {
    this.playClickConfirm();
  }

  // 4. playThemeSwitch(): Varredura de frequência (sweep) suave
  public playThemeSwitch(toTheme: "dark" | "light" = "light"): void {
    if (this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      if (toTheme === "light") {
        // Sweep ascendente e ensolarado
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.exponentialRampToValueAtTime(960, now + 0.12);
      } else {
        // Sweep descendente abissal
        osc.frequency.setValueAtTime(960, now);
        osc.frequency.exponentialRampToValueAtTime(320, now + 0.12);
      }

      gain.gain.setValueAtTime(0.03, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.14);
    } catch (_) {}
  }

  // 5. playModalOpen(): Chime futurista (3 micro-tons em arpejo)
  public playModalOpen(): void {
    if (this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const notes = [523.25, 659.25, 1046.5]; // C5, E5, C6

      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const noteStart = now + idx * 0.035;

        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, noteStart);

        gain.gain.setValueAtTime(0.0001, noteStart);
        gain.gain.linearRampToValueAtTime(0.025, noteStart + 0.005);
        gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + 0.1);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(noteStart);
        osc.stop(noteStart + 0.11);
      });
    } catch (_) {}
  }
}

export const soundEngine = new SoundEngine();
