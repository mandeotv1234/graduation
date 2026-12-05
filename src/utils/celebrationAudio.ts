/**
 * Lush, warm, studio-like Web Audio API Graduation Celebration Soundtrack.
 * Features warm electric piano chords (Maj9/Add9 voicings), expressive celesta-piano
 * lead melody, warm acoustic bass, gentle brushed groove, harp glissandos,
 * and a stereo feedback delay bus so it sounds genuinely musical and uplifting.
 */

type AudioStateListener = (isPlaying: boolean) => void;

const FREQ: Record<string, number> = {
  C2: 65.41,
  D2: 73.42,
  E2: 82.41,
  F2: 87.31,
  G2: 98.0,
  A2: 110.0,
  Bb2: 116.54,
  C3: 130.81,
  D3: 146.83,
  E3: 164.81,
  F3: 174.61,
  G3: 196.0,
  A3: 220.0,
  Bb3: 233.08,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  Bb4: 466.16,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
  A5: 880.0,
  Bb5: 932.33,
  C6: 1046.5,
};

interface ChordEvent {
  step: number;
  bass: string;
  voicing: string[];
  arp?: string[];
}

// 64 eighth-note steps (8 full bars in warm F Major — bright, nostalgic, uplifting graduation feel)
const CHORDS: ChordEvent[] = [
  // Bar 1: Fmaj9
  { step: 0, bass: 'F2', voicing: ['F3', 'A3', 'C4', 'E4', 'G4'] },
  // Bar 2: Cmaj7/E (warm passing)
  { step: 8, bass: 'E2', voicing: ['G3', 'C4', 'E4', 'G4'] },
  // Bar 3: Dm9
  { step: 16, bass: 'D2', voicing: ['F3', 'A3', 'C4', 'E4'] },
  // Bar 4: Bbmaj7 -> C6 sparkle
  { step: 24, bass: 'Bb2', voicing: ['F3', 'A3', 'D4', 'F4'], arp: ['F4', 'A4', 'C5', 'F5'] },
  // Bar 5: Gm9
  { step: 32, bass: 'G2', voicing: ['G3', 'Bb3', 'D4', 'F4', 'A4'] },
  // Bar 6: Am7
  { step: 40, bass: 'A2', voicing: ['G3', 'C4', 'E4', 'A4'] },
  // Bar 7: Bbmaj9
  { step: 48, bass: 'Bb2', voicing: ['F3', 'A3', 'C4', 'D4', 'F4'] },
  // Bar 8: C9sus4 -> C7 bright turnaround
  { step: 56, bass: 'C2', voicing: ['G3', 'Bb3', 'D4', 'F4'], arp: ['C4', 'E4', 'G4', 'C5'] },
];

// Singable, joyful 64-step melody with phrasing & breathing room (null = sustain/rest)
const MELODY: Array<{ note: string; dur: number; vel?: number } | null> = [
  // Bar 1 (Fmaj9)
  { note: 'A4', dur: 0.45, vel: 0.85 }, null, { note: 'C5', dur: 0.4, vel: 0.9 }, { note: 'F5', dur: 0.7, vel: 1.0 },
  null, { note: 'E5', dur: 0.35, vel: 0.82 }, { note: 'D5', dur: 0.35, vel: 0.85 }, { note: 'C5', dur: 0.55, vel: 0.9 },
  // Bar 2 (C/E)
  { note: 'G4', dur: 0.75, vel: 0.88 }, null, null, { note: 'C5', dur: 0.4, vel: 0.9 },
  { note: 'D5', dur: 0.4, vel: 0.92 }, { note: 'E5', dur: 0.7, vel: 0.98 }, null, null,
  // Bar 3 (Dm9)
  { note: 'F5', dur: 0.5, vel: 0.95 }, null, { note: 'E5', dur: 0.38, vel: 0.86 }, { note: 'D5', dur: 0.5, vel: 0.9 },
  { note: 'C5', dur: 0.45, vel: 0.88 }, null, { note: 'A4', dur: 0.6, vel: 0.84 }, null,
  // Bar 4 (Bbmaj7)
  { note: 'D5', dur: 0.75, vel: 0.94 }, null, { note: 'C5', dur: 0.4, vel: 0.85 }, { note: 'A4', dur: 0.4, vel: 0.82 },
  { note: 'G4', dur: 0.85, vel: 0.88 }, null, null, null,
  // Bar 5 (Gm9 — uplifting chorus lift!)
  { note: 'Bb4', dur: 0.42, vel: 0.9 }, { note: 'D5', dur: 0.42, vel: 0.92 }, { note: 'F5', dur: 0.55, vel: 1.0 }, null,
  { note: 'G5', dur: 0.65, vel: 1.0 }, null, { note: 'F5', dur: 0.45, vel: 0.9 }, { note: 'D5', dur: 0.45, vel: 0.88 },
  // Bar 6 (Am7)
  { note: 'E5', dur: 0.8, vel: 0.96 }, null, null, { note: 'C5', dur: 0.42, vel: 0.88 },
  { note: 'G5', dur: 0.55, vel: 0.98 }, null, { note: 'E5', dur: 0.5, vel: 0.9 }, null,
  // Bar 7 (Bbmaj9 — joyful peak!)
  { note: 'F5', dur: 0.5, vel: 0.98 }, null, { note: 'G5', dur: 0.45, vel: 1.0 }, { note: 'A5', dur: 0.85, vel: 1.0 },
  null, { note: 'G5', dur: 0.42, vel: 0.92 }, { note: 'F5', dur: 0.45, vel: 0.9 }, { note: 'D5', dur: 0.45, vel: 0.86 },
  // Bar 8 (C9sus4 — warm resolution)
  { note: 'C5', dur: 0.7, vel: 0.92 }, null, { note: 'D5', dur: 0.45, vel: 0.9 }, { note: 'E5', dur: 0.5, vel: 0.94 },
  { note: 'G5', dur: 0.9, vel: 0.96 }, null, { note: 'C5', dur: 0.5, vel: 0.82 }, null,
];

class CelebrationAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private dryBus: GainNode | null = null;
  private delaySend: GainNode | null = null;
  private isPlaying = false;
  private timerId: number | null = null;
  private stepIndex = 0;
  private listeners = new Set<AudioStateListener>();

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      const ctx = new AudioCtx();
      this.ctx = ctx;

      // Master chain: warm lowpass + compressor + subtle stereo-feel echo send
      const master = ctx.createGain();
      master.gain.value = 0.72;

      const warmthFilter = ctx.createBiquadFilter();
      warmthFilter.type = 'lowpass';
      warmthFilter.frequency.value = 6800;

      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -16;
      compressor.ratio.value = 3;

      const dry = ctx.createGain();
      dry.gain.value = 1.0;

      // Lush ambient delay tail (gives piano & harp a studio acoustic room feel)
      const delaySend = ctx.createGain();
      delaySend.gain.value = 0.3;

      const delayNode = ctx.createDelay(1.0);
      delayNode.delayTime.value = 0.34;

      const delayFilter = ctx.createBiquadFilter();
      delayFilter.type = 'lowpass';
      delayFilter.frequency.value = 2600;

      const delayFeedback = ctx.createGain();
      delayFeedback.gain.value = 0.34;

      dry.connect(warmthFilter);
      delaySend.connect(delayNode);
      delayNode.connect(delayFilter);
      delayFilter.connect(delayFeedback);
      delayFeedback.connect(delayNode);
      delayFilter.connect(warmthFilter);

      warmthFilter.connect(compressor);
      compressor.connect(master);
      master.connect(ctx.destination);

      this.masterGain = master;
      this.dryBus = dry;
      this.delaySend = delaySend;
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private notify(): void {
    for (const listener of this.listeners) {
      listener(this.isPlaying);
    }
  }

  public subscribe(listener: AudioStateListener): () => void {
    this.listeners.add(listener);
    listener(this.isPlaying);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public getPlayingState(): boolean {
    return this.isPlaying;
  }

  /** Warm Rhodes / Acoustic Piano voice with soft bell harmonic & gentle filter envelope */
  private playWarmPiano(
    ctx: AudioContext,
    freq: number,
    startTime: number,
    duration: number,
    volume: number,
    sendToEcho = true
  ): void {
    if (!this.dryBus || !this.delaySend) return;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const oscBell = ctx.createOscillator();

    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, startTime);

    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 1.002, startTime); // subtle chorus warmth

    oscBell.type = 'sine';
    oscBell.frequency.setValueAtTime(freq * 2, startTime);

    const bellGain = ctx.createGain();
    bellGain.gain.setValueAtTime(volume * 0.24, startTime);
    bellGain.gain.exponentialRampToValueAtTime(0.0005, startTime + Math.min(0.22, duration * 0.5));

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(volume, startTime + 0.018);
    env.gain.exponentialRampToValueAtTime(volume * 0.45, startTime + duration * 0.45);
    env.gain.exponentialRampToValueAtTime(0.0005, startTime + duration);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.min(4800, freq * 6), startTime);
    filter.frequency.exponentialRampToValueAtTime(Math.max(900, freq * 2.2), startTime + duration);

    osc1.connect(filter);
    osc2.connect(filter);
    oscBell.connect(bellGain);
    bellGain.connect(filter);
    filter.connect(env);

    env.connect(this.dryBus);
    if (sendToEcho) {
      env.connect(this.delaySend);
    }

    osc1.start(startTime);
    osc2.start(startTime);
    oscBell.start(startTime);
    const stopAt = startTime + duration + 0.05;
    osc1.stop(stopAt);
    osc2.stop(stopAt);
    oscBell.stop(stopAt);
  }

  /** Soft rolled acoustic chord pad (gentle strummed feel) */
  private playChordPad(ctx: AudioContext, notes: string[], startTime: number, duration: number): void {
    notes.forEach((n, idx) => {
      const f = FREQ[n];
      if (!f) return;
      this.playWarmPiano(ctx, f, startTime + idx * 0.024, duration, 0.042, true);
    });
  }

  /** Deep warm acoustic bass */
  private playBass(ctx: AudioContext, freq: number, startTime: number, duration: number): void {
    if (!this.dryBus) return;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(0.14, startTime + 0.025);
    env.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(env);
    env.connect(this.dryBus);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.04);
  }

  /** Soft organic percussion: muted kick + silky brush */
  private playSoftKick(ctx: AudioContext, startTime: number): void {
    if (!this.dryBus) return;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(118, startTime);
    osc.frequency.exponentialRampToValueAtTime(48, startTime + 0.09);

    env.gain.setValueAtTime(0.095, startTime);
    env.gain.exponentialRampToValueAtTime(0.001, startTime + 0.14);

    osc.connect(env);
    env.connect(this.dryBus);
    osc.start(startTime);
    osc.stop(startTime + 0.16);
  }

  private playSilkyBrush(ctx: AudioContext, startTime: number, accent: boolean): void {
    if (!this.dryBus) return;
    const length = Math.floor(ctx.sampleRate * 0.045);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 1.8);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(accent ? 3600 : 5200, startTime);
    filter.Q.value = 1.2;

    const env = ctx.createGain();
    env.gain.setValueAtTime(accent ? 0.024 : 0.011, startTime);
    env.gain.exponentialRampToValueAtTime(0.0005, startTime + 0.045);

    noise.connect(filter);
    filter.connect(env);
    env.connect(this.dryBus);
    noise.start(startTime);
  }

  public startMusic(): void {
    if (this.isPlaying) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.isPlaying = true;
    this.notify();

    // Cheerful, relaxed 108 BPM eighth-note pulse (~278ms per eighth note)
    const stepMs = 278;

    const tick = () => {
      if (!this.isPlaying || !this.ctx) return;
      const now = this.ctx.currentTime + 0.025;
      const step = this.stepIndex % 64;
      const barStep = step % 8;

      // Chord + Bass on downbeat of each bar
      const chord = CHORDS.find((c) => c.step === step);
      if (chord) {
        this.playChordPad(this.ctx, chord.voicing, now, 2.05);
        if (FREQ[chord.bass]) {
          this.playBass(this.ctx, FREQ[chord.bass], now, 0.95);
        }
      }

      // Gentle rhythmic acoustic bass bounce on beat 3 (barStep === 4)
      if (barStep === 4) {
        const activeChord = CHORDS[Math.floor(step / 8)];
        if (activeChord && FREQ[activeChord.bass]) {
          this.playBass(this.ctx, FREQ[activeChord.bass] * 1.5, now, 0.55);
        }
        // Soft mid-bar chord shimmer
        if (activeChord) {
          this.playChordPad(this.ctx, activeChord.voicing.slice(1, 4), now, 0.9);
        }
      }

      // Delicate harp glissando sparkle on bar 4 & bar 8 tail
      if (barStep === 6) {
        const activeChord = CHORDS[Math.floor(step / 8)];
        if (activeChord?.arp) {
          activeChord.arp.forEach((noteName, i) => {
            if (FREQ[noteName] && this.ctx) {
              this.playWarmPiano(this.ctx, FREQ[noteName], now + i * 0.06, 0.55, 0.045, true);
            }
          });
        }
      }

      // Expressive Lead Melody
      const mel = MELODY[step];
      if (mel && FREQ[mel.note]) {
        this.playWarmPiano(
          this.ctx,
          FREQ[mel.note],
          now,
          mel.dur,
          0.088 * (mel.vel ?? 1),
          true
        );
      }

      // Warm Acoustic Groove (kick on 1 & "and" of 2; brush on 2 & 4)
      if (barStep === 0 || barStep === 5) {
        this.playSoftKick(this.ctx, now);
      }
      if (barStep === 2 || barStep === 6) {
        this.playSilkyBrush(this.ctx, now, true);
      } else if (barStep % 2 === 1) {
        this.playSilkyBrush(this.ctx, now, false);
      }

      this.stepIndex += 1;
    };

    tick();
    this.timerId = window.setInterval(tick, stepMs);
  }

  public stopMusic(): void {
    if (!this.isPlaying) return;
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    this.notify();
  }

  public toggleMusic(): boolean {
    if (this.isPlaying) {
      this.stopMusic();
    } else {
      this.startMusic();
    }
    return this.isPlaying;
  }

  public playEnvelopeOpenFanfare(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + 0.02;
    const notes = ['F4', 'A4', 'C5', 'E5', 'F5', 'A5'];
    notes.forEach((n, idx) => {
      if (FREQ[n]) {
        this.playWarmPiano(ctx, FREQ[n], now + idx * 0.07, 0.85, 0.095, true);
      }
    });
  }

  public playFireworkPop(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.dryBus) return;
    const now = ctx.currentTime + 0.01;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.11);

    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

    osc.connect(gain);
    gain.connect(this.dryBus);
    osc.start(now);
    osc.stop(now + 0.14);

    ['C5', 'F5', 'A5'].forEach((n, idx) => {
      if (FREQ[n]) {
        this.playWarmPiano(ctx, FREQ[n], now + 0.06 + idx * 0.055, 0.45, 0.065, true);
      }
    });
  }

  public playPetalChime(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + 0.01;
    ['A4', 'C5', 'E5', 'G5'].forEach((n, idx) => {
      if (FREQ[n]) {
        this.playWarmPiano(ctx, FREQ[n], now + idx * 0.065, 0.5, 0.06, true);
      }
    });
  }
}

export const celebrationAudio = new CelebrationAudioEngine();
