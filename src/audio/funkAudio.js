/**
 * Jet Set Radio / Street Funk Synthesized WebAudio Engine (Zero external audio bloat, zero mosquito buzz!)
 * - 118 BPM funky slap-bass + warm Rhodes electric piano chord stabs + crisp funk snare & 16th-note hi-hat shuffle
 * - Responsive skateboard rolling rumble, rhythmic concrete expansion-joint wheel clacks (clack-clack),
 *   crisp landing wood thud, shimmering boost-gate synth sweep, snappy wooden Ollie pop & combo chime!
 */
export class FunkAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.noiseBuf = null;
    this.muted = false;
    this.started = false;
    this.stepIdx = 0;
    this.stepTimer = 0;
    this.rollGain = null;
    this.grindGain = null;
    this.grindOsc = null;
    this.clackDist = 0;
  }

  ensureStarted() {
    if (this.started) {
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 0.42;
    this.master.connect(this.ctx.destination);

    // Filtered wheel rolling rumble (pinkish noise) + reusable crisp noise buffer for drums/clacks
    const bufSize = this.ctx.sampleRate * 2;
    const noiseBuf = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    let b0 = 0, b1 = 0;
    for (let i = 0; i < bufSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.92 * b0 + white * 0.08;
      b1 = 0.75 * b1 + white * 0.25;
      data[i] = (b0 + b1) * 0.5;
    }
    this.noiseBuf = noiseBuf;

    const rollSrc = this.ctx.createBufferSource();
    rollSrc.buffer = noiseBuf;
    rollSrc.loop = true;
    const rollFilter = this.ctx.createBiquadFilter();
    rollFilter.type = 'bandpass';
    rollFilter.frequency.value = 190;
    rollFilter.Q.value = 1.4;
    this.rollGain = this.ctx.createGain();
    this.rollGain.gain.value = 0;
    rollSrc.connect(rollFilter).connect(this.rollGain).connect(this.master);
    rollSrc.start();

    // Metallic rail grind shimmer loop
    const grindSrc = this.ctx.createBufferSource();
    grindSrc.buffer = noiseBuf;
    grindSrc.loop = true;
    const grindFilter = this.ctx.createBiquadFilter();
    grindFilter.type = 'bandpass';
    grindFilter.frequency.value = 2600;
    grindFilter.Q.value = 3.2;
    this.grindGain = this.ctx.createGain();
    this.grindGain.gain.value = 0;
    grindSrc.connect(grindFilter).connect(this.grindGain).connect(this.master);
    grindSrc.start();

    this.started = true;
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.muted ? 0 : 0.42, this.ctx.currentTime, 0.04);
    }
    return this.muted;
  }

  playOllie() {
    if (!this.started || this.muted) return;
    const t = this.ctx.currentTime;
    // Crisp wooden tail-snap pop
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(235, t);
    osc.frequency.exponentialRampToValueAtTime(74, t + 0.095);
    g.gain.setValueAtTime(0.46, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.115);
    osc.connect(g).connect(this.master);
    osc.start(t);
    osc.stop(t + 0.12);
  }

  playLand(impact = 10) {
    if (!this.started || this.muted) return;
    const t = this.ctx.currentTime;
    const intensity = Math.max(0.22, Math.min(1.0, impact / 15));

    // Deep plywood deck thud
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(148 + intensity * 24, t);
    osc.frequency.exponentialRampToValueAtTime(42, t + 0.11);
    g.gain.setValueAtTime(0.42 * intensity, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.13);
    osc.connect(g).connect(this.master);
    osc.start(t);
    osc.stop(t + 0.135);

    // Crisp truck/wheel urethane touchdown transient
    if (this.noiseBuf) {
      const nSrc = this.ctx.createBufferSource();
      nSrc.buffer = this.noiseBuf;
      const filt = this.ctx.createBiquadFilter();
      filt.type = 'bandpass';
      filt.frequency.setValueAtTime(920, t);
      filt.Q.setValueAtTime(1.8, t);
      const ng = this.ctx.createGain();
      ng.gain.setValueAtTime(0.24 * intensity, t);
      ng.gain.exponentialRampToValueAtTime(0.001, t + 0.055);
      nSrc.connect(filt).connect(ng).connect(this.master);
      nSrc.start(t, Math.random() * 1.2, 0.06);
    }
  }

  playBoostGate() {
    if (!this.started || this.muted) return;
    const t = this.ctx.currentTime;
    // Shimmering Jet Set Radio turbo synth sweep (A major-9th hyper chord)
    const freqs = [440, 554.37, 659.25, 880, 1174.66];
    freqs.forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      const filt = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();
      osc.type = idx % 2 === 0 ? 'sawtooth' : 'triangle';
      const startT = t + idx * 0.024;
      osc.frequency.setValueAtTime(f * 0.85, startT);
      osc.frequency.exponentialRampToValueAtTime(f * 1.25, startT + 0.28);
      filt.type = 'lowpass';
      filt.frequency.setValueAtTime(700, startT);
      filt.frequency.exponentialRampToValueAtTime(4200, startT + 0.24);
      g.gain.setValueAtTime(0.11, startT);
      g.gain.exponentialRampToValueAtTime(0.001, startT + 0.32);
      osc.connect(filt).connect(g).connect(this.master);
      osc.start(startT);
      osc.stop(startT + 0.34);
    });
  }

  playManualTick() {
    if (!this.started || this.muted) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(587.33, t);
    osc.frequency.exponentialRampToValueAtTime(880, t + 0.055);
    g.gain.setValueAtTime(0.09, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.065);
    osc.connect(g).connect(this.master);
    osc.start(t);
    osc.stop(t + 0.07);
  }

  _playWheelClack(speed) {
    if (!this.started || this.muted) return;
    const t = this.ctx.currentTime;
    // Double-tap "clack-clack" as front & rear trucks cross a concrete slab joint!
    const delay = Math.max(0.034, Math.min(0.082, 1.12 / Math.max(6, speed)));
    const vol = Math.min(0.15, Math.max(0.04, speed * 0.0055));
    [0, delay].forEach((offset, idx) => {
      const hitT = t + offset;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(idx === 0 ? 520 : 460, hitT);
      osc.frequency.exponentialRampToValueAtTime(140, hitT + 0.024);
      g.gain.setValueAtTime(vol * (idx === 0 ? 1.0 : 0.85), hitT);
      g.gain.exponentialRampToValueAtTime(0.001, hitT + 0.028);
      osc.connect(g).connect(this.master);
      osc.start(hitT);
      osc.stop(hitT + 0.032);
    });
  }

  playTrickChime(combo = 1) {
    if (!this.started || this.muted) return;
    const t = this.ctx.currentTime;
    const base = 523.25 * Math.pow(1.06, Math.min(combo, 8)); // Rising C5 scale
    [1, 1.25, 1.5].forEach((mul, i) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(base * mul, t + i * 0.045);
      g.gain.setValueAtTime(0.18, t + i * 0.045);
      g.gain.exponentialRampToValueAtTime(0.001, t + i * 0.045 + 0.24);
      osc.connect(g).connect(this.master);
      osc.start(t + i * 0.045);
      osc.stop(t + i * 0.045 + 0.25);
    });
  }

  playTransitionWhoosh() {
    if (!this.started || this.muted) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(240, t);
    osc.frequency.exponentialRampToValueAtTime(880, t + 0.42);
    g.gain.setValueAtTime(0.16, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.48);
    osc.connect(g).connect(this.master);
    osc.start(t);
    osc.stop(t + 0.5);
  }

  playWallBump(impact = 1.0) {
    if (!this.started || this.muted || !this.ctx) return;
    const t = this.ctx.currentTime;
    const mag = Math.min(1.0, Math.max(0.25, impact));
    // Punchy skateboard-nose wood/concrete bump thud
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(140 + mag * 45, t);
    osc.frequency.exponentialRampToValueAtTime(42, t + 0.11);
    g.gain.setValueAtTime(0.32 * mag, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
    osc.connect(g).connect(this.master);
    osc.start(t);
    osc.stop(t + 0.13);

    // Crisp wall-scrape deck clack harmonic
    const clack = this.ctx.createOscillator();
    const cg = this.ctx.createGain();
    clack.type = 'square';
    clack.frequency.setValueAtTime(340, t);
    clack.frequency.exponentialRampToValueAtTime(110, t + 0.045);
    cg.gain.setValueAtTime(0.09 * mag, t);
    cg.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
    clack.connect(cg).connect(this.master);
    clack.start(t);
    clack.stop(t + 0.055);
  }

  _playBeatStep(step) {
    const t = this.ctx.currentTime;
    const s16 = step % 16;

    // 16-step funky bassline (E minor pentatonic groove)
    const bassNotes = [82.41, 0, 82.41, 98.0, 0, 110.0, 0, 123.47, 82.41, 0, 146.83, 123.47, 110.0, 0, 98.0, 0];
    const freq = bassNotes[s16];
    if (freq > 0) {
      const osc = this.ctx.createOscillator();
      const filt = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, t);
      filt.type = 'lowpass';
      filt.frequency.setValueAtTime(780, t);
      filt.frequency.exponentialRampToValueAtTime(220, t + 0.14);
      g.gain.setValueAtTime(0.18, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.17);
      osc.connect(filt).connect(g).connect(this.master);
      osc.start(t);
      osc.stop(t + 0.18);
    }

    // Punchy funk kick on 0, 6, 8, 10
    if (s16 === 0 || s16 === 6 || s16 === 8 || s16 === 10) {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.frequency.setValueAtTime(135, t);
      osc.frequency.exponentialRampToValueAtTime(42, t + 0.1);
      g.gain.setValueAtTime(s16 === 6 ? 0.21 : 0.28, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
      osc.connect(g).connect(this.master);
      osc.start(t);
      osc.stop(t + 0.13);
    }

    // Crisp offbeat funk snare on 4 & 12 + ghost snare on 15
    if (s16 === 4 || s16 === 12 || s16 === 15) {
      const isGhost = s16 === 15;
      const bodyOsc = this.ctx.createOscillator();
      const bodyGain = this.ctx.createGain();
      bodyOsc.type = 'triangle';
      bodyOsc.frequency.setValueAtTime(215, t);
      bodyOsc.frequency.exponentialRampToValueAtTime(92, t + 0.065);
      bodyGain.gain.setValueAtTime(isGhost ? 0.05 : 0.15, t);
      bodyGain.gain.exponentialRampToValueAtTime(0.001, t + 0.075);
      bodyOsc.connect(bodyGain).connect(this.master);
      bodyOsc.start(t);
      bodyOsc.stop(t + 0.08);

      if (this.noiseBuf) {
        const snSrc = this.ctx.createBufferSource();
        snSrc.buffer = this.noiseBuf;
        const snFilt = this.ctx.createBiquadFilter();
        snFilt.type = 'highpass';
        snFilt.frequency.setValueAtTime(1450, t);
        const snGain = this.ctx.createGain();
        snGain.gain.setValueAtTime(isGhost ? 0.045 : 0.16, t);
        snGain.gain.exponentialRampToValueAtTime(0.001, t + (isGhost ? 0.05 : 0.11));
        snSrc.connect(snFilt).connect(snGain).connect(this.master);
        snSrc.start(t, Math.random() * 0.8, 0.12);
      }
    }

    // Crisp 16th-note funk hi-hat shuffle (open accent on 2 & 14)
    if (this.noiseBuf) {
      const isOpen = s16 === 2 || s16 === 14;
      const isOffbeat = s16 % 2 === 1;
      const hhSrc = this.ctx.createBufferSource();
      hhSrc.buffer = this.noiseBuf;
      const hhFilt = this.ctx.createBiquadFilter();
      hhFilt.type = 'highpass';
      hhFilt.frequency.setValueAtTime(5800, t);
      const hhGain = this.ctx.createGain();
      const hhDur = isOpen ? 0.095 : (isOffbeat ? 0.025 : 0.036);
      const hhVol = isOpen ? 0.068 : (isOffbeat ? 0.028 : 0.048);
      hhGain.gain.setValueAtTime(hhVol, t);
      hhGain.gain.exponentialRampToValueAtTime(0.001, t + hhDur);
      hhSrc.connect(hhFilt).connect(hhGain).connect(this.master);
      hhSrc.start(t, (s16 * 0.11) % 1.5, hhDur + 0.01);
    }

    // Warm Rhodes chord stabs on offbeats 4 & 12
    if (s16 === 4 || s16 === 12) {
      const chord = step % 32 < 16 ? [329.63, 392.0, 493.88, 587.33] : [293.66, 349.23, 440.0, 523.25];
      for (const n of chord) {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(n, t);
        g.gain.setValueAtTime(0.045, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
        osc.connect(g).connect(this.master);
        osc.start(t);
        osc.stop(t + 0.24);
      }
    }
  }

  update(dt, { speed = 0, onGround = false, grinding = false, inDashboard = false } = {}) {
    if (!this.started || !this.ctx || this.muted) return;
    const t = this.ctx.currentTime;

    // Continuous rolling & grinding texture
    const targetRoll = (!inDashboard && onGround && !grinding) ? Math.min(0.22, speed * 0.009) : 0;
    this.rollGain.gain.setTargetAtTime(targetRoll, t, 0.06);

    const targetGrind = (!inDashboard && grinding) ? 0.28 : 0;
    this.grindGain.gain.setTargetAtTime(targetGrind, t, 0.03);

    // Concrete slab expansion-joint rhythmic wheel clacks (clack-clack every ~4.6m on ground)
    if (!inDashboard && onGround && !grinding && speed > 3.2) {
      this.clackDist += speed * dt;
      if (this.clackDist >= 4.6) {
        this.clackDist %= 4.6;
        this._playWheelClack(speed);
      }
    } else if (!onGround || grinding) {
      this.clackDist = 2.8;
    }

    // 118 BPM 16th-note funk sequencer (softer in dashboard mode)
    if (!inDashboard) {
      const stepDur = 60 / 118 / 4;
      this.stepTimer += dt;
      if (this.stepTimer >= stepDur) {
        this.stepTimer -= stepDur;
        this._playBeatStep(this.stepIdx++);
      }
    }
  }
}
