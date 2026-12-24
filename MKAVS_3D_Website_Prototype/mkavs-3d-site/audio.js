// Procedural Web Audio API sound engine for MKAVS Chrome Machine.
// Zero external assets. Muted by default until explicitly enabled by the user.

export function createClawAudio() {
  let ctx = null;
  let enabled = false;
  let master = null;
  let noiseBuffer = null;
  let humOsc = null;
  let humGain = null;
  let airSource = null;
  let airFilter = null;
  let airGain = null;

  function ensureContext() {
    if (ctx) {
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    ctx = new AudioCtx();
    master = ctx.createGain();
    master.gain.value = 0.0;
    master.connect(ctx.destination);

    // Pre-generate 2 seconds of soft filtered noise for pneumatic hiss & impacts
    const sr = ctx.sampleRate;
    noiseBuffer = ctx.createBuffer(1, sr * 2, sr);
    const data = noiseBuffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < data.length; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.08 * white) / 1.08;
      data[i] = last * 2.2;
    }

    // Continuous subtle spring/actuator resonance (modulated by velocity)
    humOsc = ctx.createOscillator();
    humOsc.type = 'triangle';
    humOsc.frequency.value = 96;
    humGain = ctx.createGain();
    humGain.gain.value = 0;
    const humFilter = ctx.createBiquadFilter();
    humFilter.type = 'bandpass';
    humFilter.frequency.value = 180;
    humFilter.Q.value = 2.4;
    humOsc.connect(humFilter);
    humFilter.connect(humGain);
    humGain.connect(master);
    humOsc.start();

    // Continuous pneumatic air bed (modulated by vertical velocity)
    airSource = ctx.createBufferSource();
    airSource.buffer = noiseBuffer;
    airSource.loop = true;
    airFilter = ctx.createBiquadFilter();
    airFilter.type = 'bandpass';
    airFilter.frequency.value = 620;
    airFilter.Q.value = 1.6;
    airGain = ctx.createGain();
    airGain.gain.value = 0;
    airSource.connect(airFilter);
    airFilter.connect(airGain);
    airGain.connect(master);
    airSource.start();
  }

  function setEnabled(next) {
    enabled = Boolean(next);
    if (enabled) {
      ensureContext();
      if (master && ctx) {
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setTargetAtTime(0.45, ctx.currentTime, 0.04);
      }
      playClick(0.35, 1180);
    } else if (master && ctx) {
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0.0, ctx.currentTime, 0.04);
    }
    return enabled;
  }

  function playClick(gainLevel = 0.22, freq = 1400) {
    if (!enabled || !ctx || !master) return;
    const now = ctx.currentTime;

    // Crisp metallic transient
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.42, now + 0.045);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(gainLevel, now + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
    osc.connect(g);
    g.connect(master);
    osc.start(now);
    osc.stop(now + 0.07);

    // Subtle high-passed mechanical tick
    if (noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = noiseBuffer;
      const filt = ctx.createBiquadFilter();
      filt.type = 'highpass';
      filt.frequency.value = 2600;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(gainLevel * 0.45, now);
      ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.028);
      src.connect(filt);
      filt.connect(ng);
      ng.connect(master);
      src.start(now, Math.random() * 1.2, 0.035);
    }
  }

  function playLock() {
    if (!enabled || !ctx || !master) return;
    const now = ctx.currentTime;

    // Heavy solenoid latch thump
    const thump = ctx.createOscillator();
    const tg = ctx.createGain();
    thump.type = 'triangle';
    thump.frequency.setValueAtTime(165, now);
    thump.frequency.exponentialRampToValueAtTime(52, now + 0.11);
    tg.gain.setValueAtTime(0.5, now);
    tg.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);
    thump.connect(tg);
    tg.connect(master);
    thump.start(now);
    thump.stop(now + 0.14);

    // High chrome ring ping
    const ring = ctx.createOscillator();
    const rg = ctx.createGain();
    ring.type = 'sine';
    ring.frequency.setValueAtTime(2150, now + 0.005);
    ring.frequency.exponentialRampToValueAtTime(1680, now + 0.24);
    rg.gain.setValueAtTime(0.0001, now);
    rg.gain.linearRampToValueAtTime(0.11, now + 0.01);
    rg.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
    ring.connect(rg);
    rg.connect(master);
    ring.start(now);
    ring.stop(now + 0.26);
  }

  function playBounce(intensity = 1.0) {
    if (!enabled || !ctx || !master) return;
    const now = ctx.currentTime;
    const amp = Math.min(0.45, Math.max(0.05, intensity * 0.34));

    // Glassy/weighted studio floor impact
    const body = ctx.createOscillator();
    const bg = ctx.createGain();
    body.type = 'sine';
    body.frequency.setValueAtTime(220 + intensity * 65, now);
    body.frequency.exponentialRampToValueAtTime(78, now + 0.09);
    bg.gain.setValueAtTime(amp, now);
    bg.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
    body.connect(bg);
    bg.connect(master);
    body.start(now);
    body.stop(now + 0.12);

    const glass = ctx.createOscillator();
    const gg = ctx.createGain();
    glass.type = 'sine';
    glass.frequency.setValueAtTime(3420, now);
    gg.gain.setValueAtTime(amp * 0.12, now);
    gg.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
    glass.connect(gg);
    gg.connect(master);
    glass.start(now);
    glass.stop(now + 0.13);
  }

  function playSpringTension(pitchOffset = 0) {
    if (!enabled || !ctx || !master) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(420 + pitchOffset, now);
    osc.frequency.exponentialRampToValueAtTime(610 + pitchOffset * 0.6, now + 0.28);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.045, now + 0.05);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);
    osc.connect(g);
    g.connect(master);
    osc.start(now);
    osc.stop(now + 0.34);
  }

  function updateMotion(verticalSpeed, horizontalSpeed) {
    if (!enabled || !ctx || !humGain || !airGain) return;
    const now = ctx.currentTime;
    const vNorm = Math.min(1, Math.abs(verticalSpeed) / 3.2);
    const hNorm = Math.min(1, Math.abs(horizontalSpeed) / 2.2);

    humOsc.frequency.setTargetAtTime(76 + vNorm * 68 + hNorm * 22, now, 0.05);
    humGain.gain.setTargetAtTime(vNorm * 0.09 + hNorm * 0.035, now, 0.05);

    airFilter.frequency.setTargetAtTime(420 + vNorm * 780 + hNorm * 220, now, 0.06);
    airGain.gain.setTargetAtTime(vNorm * 0.085 + hNorm * 0.02, now, 0.05);
  }

  function unlock() {
    ensureContext();
  }

  function playTing(gainLevel = 0.14) {
    ensureContext();
    if (!ctx || ctx.state === 'suspended') return;
    const now = ctx.currentTime;

    // Subtle metallic/glass coin "ting" (clean fundamental + shimmer overtone)
    const fundamental = ctx.createOscillator();
    const fg = ctx.createGain();
    fundamental.type = 'sine';
    fundamental.frequency.setValueAtTime(2620, now);
    fundamental.frequency.exponentialRampToValueAtTime(2580, now + 0.32);
    fg.gain.setValueAtTime(0.0001, now);
    fg.gain.linearRampToValueAtTime(gainLevel, now + 0.004);
    fg.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);
    fundamental.connect(fg);
    fg.connect(ctx.destination);
    fundamental.start(now);
    fundamental.stop(now + 0.36);

    const overtone = ctx.createOscillator();
    const og = ctx.createGain();
    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(3940, now);
    og.gain.setValueAtTime(0.0001, now);
    og.gain.linearRampToValueAtTime(gainLevel * 0.38, now + 0.003);
    og.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
    overtone.connect(og);
    og.connect(ctx.destination);
    overtone.start(now);
    overtone.stop(now + 0.20);
  }

  function dispose() {
    if (ctx) {
      ctx.close().catch(() => {});
      ctx = null;
    }
  }

  return {
    isEnabled: () => enabled,
    setEnabled,
    unlock,
    playClick,
    playLock,
    playBounce,
    playSpringTension,
    playTing,
    updateMotion,
    dispose,
  };
}
