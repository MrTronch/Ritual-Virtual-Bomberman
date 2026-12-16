// ---------------------------------------------------------------------------
// Sound effects using the Web Audio API, including the Fruitbite death sample.
// Fruitbite (348271) by metekavruk, embedded for local file and offline playback.
const FRUITBITE_MP3 = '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';
// ---------------------------------------------------------------------------

class Sfx {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.volume = .4; // master effects volume (0..1)
    this.suppressed = false; // true while the title-screen demo runs
    this.onReady = null; // called once the context is running
  }

  // Must be called from a user gesture (key press / click) before sounds play.
  ensure() {
    if (!this.ctx) {
      try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        this.ctx = Ctx ? new Ctx() : null;
      } catch (err) {
        this.ctx = null;
      }
    }
    if (this.ctx) this.loadDeathSample();
    // iOS reports 'interrupted' after a call or Control Center; treat any
    // non-running state as something to resume.
    if (this.ctx && this.ctx.state !== 'running') {
      this.ctx.resume().then(() => this.onReady && this.onReady()).catch(() => {});
    } else if (this.ctx && this.onReady) {
      this.onReady();
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  tone(freq, duration, { type = 'square', volume = 0.12, slideTo = null, delay = 0, force = false } = {}) {
    if (this.muted || !this.ctx || (this.suppressed && !force)) return;
    volume *= this.volume;
    if (volume <= 0) return;
    const t = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + duration);
    gain.gain.setValueAtTime(volume, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.connect(gain).connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + duration + 0.02);
  }

  noise(duration, volume = 0.25) {
    if (this.muted || !this.ctx || this.suppressed) return;
    volume *= this.volume;
    if (volume <= 0) return;
    const ctx = this.ctx;
    if (!this.noiseBuffer) {
      // One shared half-second noise buffer; the gain envelope shapes each hit.
      const length = Math.floor(ctx.sampleRate * 0.5);
      this.noiseBuffer = ctx.createBuffer(1, length, ctx.sampleRate);
      const data = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
    }
    duration = Math.min(duration, 0.5);
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1200, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(120, ctx.currentTime + duration);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    src.connect(filter).connect(gain).connect(ctx.destination);
    src.start();
    src.stop(ctx.currentTime + duration + 0.02);
  }

  placeBomb() {
    this.tone(240, 0.08, { type: 'square', volume: 0.08, slideTo: 160 });
  }

  explosion() {
    if(this.muted||this.suppressed||this.volume<=0)return;
    if(!this.ctx)this.ensure();if(!this.ctx)return;
    if(this.ctx.state!=='running'&&typeof this.ctx.startRendering!=='function'){
      if(!this.pendingBlast){this.pendingBlast=true;this.ctx.resume().then(()=>{this.pendingBlast=false;if(this.ctx.state==='running')this.explosion();}).catch(()=>{this.pendingBlast=false;});}return;
    }
    const ctx=this.ctx,t=ctx.currentTime,duration=.48;
    // Stepped pseudo-random noise gives the hit a classic 8-bit crunch.
    if(!this.blastBuffer){const buffer=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*duration),ctx.sampleRate),data=buffer.getChannelData(0);let bits=0x5a17,phase=0,value=0;for(let i=0;i<data.length;i++){const q=i/data.length;phase+=(5200*(1-q)+350)/ctx.sampleRate;if(phase>=1){phase-=1;bits=(bits>>1)|(((bits^(bits>>1))&1)<<14);value=(bits&1)?1:-1;}data[i]=value*(1-q)*(.75+.25*Math.sin(q*90));}this.blastBuffer=buffer;}
    const src=ctx.createBufferSource(),gain=ctx.createGain();src.buffer=this.blastBuffer;
    gain.gain.setValueAtTime(.0001,t);gain.gain.linearRampToValueAtTime(.30*this.volume,t+.004);gain.gain.linearRampToValueAtTime(.18*this.volume,t+.09);gain.gain.linearRampToValueAtTime(.06*this.volume,t+.25);gain.gain.exponentialRampToValueAtTime(.0001,t+duration);
    src.connect(gain).connect(ctx.destination);src.start(t);src.stop(t+duration);
    this.tone(135,.36,{type:'triangle',volume:.12,slideTo:32});
  }

  powerup() {
    this.tone(523, 0.08, { type: 'triangle', volume: 0.12 });
    this.tone(659, 0.08, { type: 'triangle', volume: 0.12, delay: 0.08 });
    this.tone(784, 0.14, { type: 'triangle', volume: 0.12, delay: 0.16 });
  }

  enemyDie() {
    this.tone(700, 0.22, { type: 'square', volume: 0.09, slideTo: 180 });
  }

  loadDeathSample() {
    if (!this.deathSample) {
      const bytes = Uint8Array.from(atob(FRUITBITE_MP3), c => c.charCodeAt(0));
      this.deathSample = this.ctx.decodeAudioData(bytes.buffer).catch(() => null);
    }
    return this.deathSample;
  }

  async death() {
    const ctx = this.ctx;
    if (!ctx || this.muted || this.suppressed || this.volume <= 0) return;
    const buffer = await this.loadDeathSample();
    if (this.muted || this.suppressed || this.volume <= 0 ||
        (ctx.state !== 'running' && typeof ctx.startRendering !== 'function')) return;
    if (!buffer) {
      this.tone(420, 0.7, { type: 'sawtooth', volume: 0.12, slideTo: 60 });
      return;
    }
    const source = ctx.createBufferSource(), gain = ctx.createGain();
    source.buffer = buffer;
    gain.gain.value = this.volume * .6;
    source.connect(gain).connect(ctx.destination);
    source.start();
  }

  levelClear() {
    const notes = [523, 659, 784, 1047];
    notes.forEach((n, i) => this.tone(n, 0.16, { type: 'square', volume: 0.1, delay: i * 0.13, force: true }));
  }

  victory() {
    const notes = [523, 659, 784, 1047, 784, 1047, 1319];
    notes.forEach((n, i) => this.tone(n, i === notes.length - 1 ? 0.5 : 0.14, { type: 'square', volume: 0.1, delay: i * 0.12, force: true }));
    notes.forEach((n, i) => this.tone(n / 2, i === notes.length - 1 ? 0.5 : 0.14, { type: 'triangle', volume: 0.1, delay: i * 0.12, force: true }));
  }

  gameOverJingle() {
    const notes = [392, 370, 349, 330, 262];
    notes.forEach((n, i) => this.tone(n, i === notes.length - 1 ? 0.6 : 0.22, { type: 'square', volume: 0.09, delay: i * 0.22, force: true }));
  }

  bossHit() {
    this.noise(0.15, 0.25);
    this.tone(220, 0.25, { type: 'sawtooth', volume: 0.12, slideTo: 110 });
  }

  bossRoar() {
    this.tone(80, 0.6, { type: 'sawtooth', volume: 0.14, slideTo: 55 });
    this.tone(120, 0.6, { type: 'square', volume: 0.06, slideTo: 70, delay: 0.05 });
  }

  countdown() {
    this.tone(660, 0.1, { type: 'square', volume: 0.08 });
  }

  go() {
    this.tone(880, 0.25, { type: 'square', volume: 0.1 });
    this.tone(1320, 0.25, { type: 'square', volume: 0.05, delay: 0.02 });
  }

  tally() {
    this.tone(1000, 0.03, { type: 'square', volume: 0.04, force: true });
  }

  menu() {
    this.tone(700, 0.05, { type: 'square', volume: 0.05, force: true });
  }

  exitOpen() {
    this.tone(392, 0.12, { type: 'triangle', volume: 0.1 });
    this.tone(523, 0.2, { type: 'triangle', volume: 0.1, delay: 0.12 });
  }

  tick() {
    this.tone(1200, 0.04, { type: 'square', volume: 0.05 });
  }

  alarm() {
    for (let i = 0; i < 3; i++) {
      this.tone(880, 0.12, { type: 'square', volume: 0.09, delay: i * 0.25 });
      this.tone(660, 0.12, { type: 'square', volume: 0.09, delay: i * 0.25 + 0.12 });
    }
  }

  kick() {
    this.tone(300, 0.07, { type: 'triangle', volume: 0.1, slideTo: 500 });
  }

  thud() {
    this.noise(0.12, 0.18);
    this.tone(70, 0.15, { type: 'sine', volume: 0.15, slideTo: 40 });
  }

  curse() {
    this.tone(200, 0.35, { type: 'sawtooth', volume: 0.08, slideTo: 90 });
    this.tone(150, 0.35, { type: 'square', volume: 0.05, slideTo: 60, delay: 0.1 });
  }
}
