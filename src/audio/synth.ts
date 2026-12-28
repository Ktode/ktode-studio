import { CASSETTE_TRACKS, type CassetteTrack } from '../data/studio';

class KatodeAudioEngine {
  private ctx: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private masterGain: GainNode | null = null;
  private sfxEnabled = false;
  private playing = false;
  private trackIndex = 0;
  private step = 0;
  private timer: number | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.22;
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 256;
      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public isSfxEnabled(): boolean {
    return this.sfxEnabled;
  }

  public toggleSfx(): boolean {
    this.sfxEnabled = !this.sfxEnabled;
    if (this.sfxEnabled) {
      this.playClick(true);
    }
    return this.sfxEnabled;
  }

  /** Crisp hardware relay / CRT switch tick */
  public playClick(force = false): void {
    if (!this.sfxEnabled && !force) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1180, now);
    osc.frequency.exponentialRampToValueAtTime(190, now + 0.032);
    gain.gain.setValueAtTime(0.28, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.036);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.04);
  }

  /** Subtle CRT channel switch hum */
  public playChannelSwitch(): void {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(640, now + 0.06);
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.08);
  }

  public isTapePlaying(): boolean {
    return this.playing;
  }

  public getTrack(): CassetteTrack {
    return CASSETTE_TRACKS[this.trackIndex];
  }

  public setTrack(index: number): CassetteTrack {
    this.trackIndex = ((index % CASSETTE_TRACKS.length) + CASSETTE_TRACKS.length) % CASSETTE_TRACKS.length;
    this.step = 0;
    if (this.playing) {
      this.stopTape(true);
      this.startTape();
    } else {
      this.playClick(false);
    }
    return this.getTrack();
  }

  public toggleTape(): boolean {
    if (this.playing) {
      this.stopTape();
    } else {
      this.startTape();
    }
    return this.playing;
  }

  private startTape(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    this.playing = true;
    this.playClick(true);

    const track = this.getTrack();
    const stepMs = Math.round((60 / track.bpm / 2) * 1000);

    const tick = () => {
      if (!this.playing || !this.ctx || !this.masterGain) return;
      const now = this.ctx.currentTime;
      const noteFreq = track.notes[this.step % track.notes.length];
      const bassFreq = track.bass[this.step % track.bass.length];

      // Lead synth voice filtered warm like analog tape
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const env = this.ctx.createGain();
      osc.type = track.wave;
      osc.frequency.setValueAtTime(noteFreq, now);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1650, now);
      filter.frequency.exponentialRampToValueAtTime(520, now + stepMs / 1000);
      env.gain.setValueAtTime(0.001, now);
      env.gain.linearRampToValueAtTime(0.24, now + 0.015);
      env.gain.exponentialRampToValueAtTime(0.001, now + (stepMs / 1000) * 0.92);
      osc.connect(filter);
      filter.connect(env);
      env.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + stepMs / 1000);

      // Sub bass pulse on even steps
      if (this.step % 2 === 0) {
        const sub = this.ctx.createOscillator();
        const subGain = this.ctx.createGain();
        sub.type = 'triangle';
        sub.frequency.setValueAtTime(bassFreq, now);
        subGain.gain.setValueAtTime(0.001, now);
        subGain.gain.linearRampToValueAtTime(0.32, now + 0.02);
        subGain.gain.exponentialRampToValueAtTime(0.001, now + (stepMs / 1000) * 1.7);
        sub.connect(subGain);
        subGain.connect(this.masterGain);
        sub.start(now);
        sub.stop(now + (stepMs / 1000) * 1.75);
      }

      this.step++;
    };

    tick();
    this.timer = window.setInterval(tick, stepMs);
  }

  public stopTape(silent = false): void {
    this.playing = false;
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
    if (!silent) {
      this.playClick(false);
    }
  }

  public getWaveformData(target: Uint8Array<ArrayBuffer>): boolean {
    if (!this.analyser || !this.playing) return false;
    this.analyser.getByteTimeDomainData(target);
    return true;
  }
}

export const audioEngine = new KatodeAudioEngine();
