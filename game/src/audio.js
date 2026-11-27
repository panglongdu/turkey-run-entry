// Turkey Run — synthesised WebAudio sounds (no audio files).
export class SoundBank {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  ensure() {
    if (!this.ctx) {
      try {
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      } catch (e) {
        this.ctx = null;
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  }

  tone(freq, dur, type, vol, slideTo) {
    if (!this.ctx || this.muted) return;
    const t0 = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    gain.gain.setValueAtTime(vol || 0.12, t0);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    osc.connect(gain).connect(this.ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  jump() { this.tone(320, 0.16, 'square', 0.08, 620); }
  dash() { this.tone(180, 0.2, 'sawtooth', 0.1, 720); }
  corn() { this.tone(880, 0.1, 'sine', 0.12, 1320); }
  hit() { this.tone(140, 0.3, 'sawtooth', 0.16, 60); }
  gobble() {
    // Two quick gobble bursts.
    this.tone(220, 0.09, 'square', 0.1, 160);
    setTimeout(() => this.tone(200, 0.09, 'square', 0.1, 150), 110);
  }
  alarm() { this.tone(520, 0.22, 'triangle', 0.12, 780); }
  fanfare() {
    [523, 659, 784, 1046].forEach((f, i) => {
      setTimeout(() => this.tone(f, 0.28, 'triangle', 0.14), i * 130);
    });
  }
}
