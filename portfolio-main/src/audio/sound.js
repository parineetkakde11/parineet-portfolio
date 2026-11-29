/*
 * All sounds are synthesised live with the Web Audio API — no audio files,
 * so nothing to download and no third-party sound assets.
 *
 *  - click:   short "stone button" tick for UI presses
 *  - travel:  soft airy whoosh when moving between scenes
 *  - chime:   bright two-note ding (achievements, sent message)
 *  - ambient: slow, calm generative music plus quiet night crickets
 */

const PREF_KEY = 'mc-sound';
const SCALE = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99]; // C major pentatonic

let ctx = null;
let master = null;
let musicBus = null;
let sfxBus = null;
let noiseBuffer = null;
let enabled = readPref();
let ambientTimer = 0;
let cricketTimer = 0;
const listeners = new Set();

function readPref() {
  try {
    return localStorage.getItem(PREF_KEY) !== 'off';
  } catch {
    return true;
  }
}

function ensureContext() {
  if (ctx) return ctx;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  ctx = new AudioCtx();

  master = ctx.createGain();
  master.gain.value = enabled ? 1 : 0;
  master.connect(ctx.destination);

  sfxBus = ctx.createGain();
  sfxBus.gain.value = 0.5;
  sfxBus.connect(master);

  // Music goes through a soft low-pass and a feedback echo for a spacious feel.
  musicBus = ctx.createGain();
  musicBus.gain.value = 0.22;
  const lowpass = ctx.createBiquadFilter();
  lowpass.type = 'lowpass';
  lowpass.frequency.value = 2400;
  const delay = ctx.createDelay(2);
  delay.delayTime.value = 0.42;
  const feedback = ctx.createGain();
  feedback.gain.value = 0.38;
  musicBus.connect(lowpass);
  lowpass.connect(master);
  lowpass.connect(delay);
  delay.connect(feedback);
  feedback.connect(delay);
  delay.connect(master);

  noiseBuffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const data = noiseBuffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  return ctx;
}

function ready() {
  if (!enabled) return null;
  const c = ensureContext();
  if (c?.state === 'suspended') c.resume();
  return c;
}

function noise(duration) {
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer;
  src.loop = duration > 1;
  return src;
}

/* ---------- Sound effects ---------- */

export function playClick() {
  const c = ready();
  if (!c) return;
  const t = c.currentTime;
  // Woody tick: filtered noise burst + quick pitched thump.
  const src = noise(0.05);
  const bp = c.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.value = 2200;
  bp.Q.value = 1.2;
  const g = c.createGain();
  g.gain.setValueAtTime(0.7, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
  src.connect(bp).connect(g).connect(sfxBus);
  src.start(t);
  src.stop(t + 0.06);

  const osc = c.createOscillator();
  osc.type = 'square';
  osc.frequency.setValueAtTime(420, t);
  osc.frequency.exponentialRampToValueAtTime(180, t + 0.05);
  const og = c.createGain();
  og.gain.setValueAtTime(0.12, t);
  og.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
  osc.connect(og).connect(sfxBus);
  osc.start(t);
  osc.stop(t + 0.07);
}

export function playTravel() {
  const c = ready();
  if (!c) return;
  const t = c.currentTime;
  const src = noise(0.7);
  const bp = c.createBiquadFilter();
  bp.type = 'bandpass';
  bp.Q.value = 0.8;
  bp.frequency.setValueAtTime(300, t);
  bp.frequency.exponentialRampToValueAtTime(1600, t + 0.35);
  bp.frequency.exponentialRampToValueAtTime(500, t + 0.7);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.28, t + 0.2);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.7);
  src.connect(bp).connect(g).connect(sfxBus);
  src.start(t);
  src.stop(t + 0.75);
}

export function playChime() {
  const c = ready();
  if (!c) return;
  const t = c.currentTime;
  [[1046.5, 0], [1568, 0.09]].forEach(([freq, offset]) => {
    const osc = c.createOscillator();
    osc.type = 'triangle';
    osc.frequency.value = freq;
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t + offset);
    g.gain.exponentialRampToValueAtTime(0.25, t + offset + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + offset + 0.6);
    osc.connect(g).connect(sfxBus);
    osc.start(t + offset);
    osc.stop(t + offset + 0.65);
  });
}

/** Opening reveal: a deep airy swell with a soft bell chord blooming on top. */
export function playOpening() {
  const c = ready();
  if (!c) return;
  const t = c.currentTime;

  const src = noise(2);
  const lp = c.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.setValueAtTime(180, t);
  lp.frequency.exponentialRampToValueAtTime(1400, t + 1.2);
  lp.frequency.exponentialRampToValueAtTime(300, t + 2);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.4, t + 0.9);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 2);
  src.connect(lp).connect(g).connect(sfxBus);
  src.start(t);
  src.stop(t + 2.05);

  // C – G – E bloom as the doors part.
  [[261.63, 0.6], [392, 0.75], [659.25, 0.9]].forEach(([freq, offset]) => {
    const osc = c.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = freq;
    const og = c.createGain();
    og.gain.setValueAtTime(0.0001, t + offset);
    og.gain.exponentialRampToValueAtTime(0.18, t + offset + 0.08);
    og.gain.exponentialRampToValueAtTime(0.0001, t + offset + 2.4);
    osc.connect(og).connect(sfxBus);
    osc.start(t + offset);
    osc.stop(t + offset + 2.5);
  });
}

/* ---------- Ambient music ---------- */

function playNote(freq, when, length) {
  const osc = ctx.createOscillator();
  osc.type = 'sine';
  osc.frequency.value = freq;
  const overtone = ctx.createOscillator();
  overtone.type = 'triangle';
  overtone.frequency.value = freq * 2;
  const og = ctx.createGain();
  og.gain.value = 0.12;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, when);
  g.gain.exponentialRampToValueAtTime(0.5, when + 0.04);
  g.gain.exponentialRampToValueAtTime(0.0001, when + length);
  osc.connect(g);
  overtone.connect(og).connect(g);
  g.connect(musicBus);
  osc.start(when);
  overtone.start(when);
  osc.stop(when + length + 0.1);
  overtone.stop(when + length + 0.1);
}

function scheduleMusic() {
  if (!ctx || !enabled) return;
  const now = ctx.currentTime + 0.05;
  // A short phrase of 1–3 notes, sometimes with a low root under it.
  const count = 1 + Math.floor(Math.random() * 3);
  let at = now;
  for (let i = 0; i < count; i++) {
    playNote(SCALE[Math.floor(Math.random() * SCALE.length)], at, 2.6 + Math.random() * 1.5);
    at += 0.35 + Math.random() * 0.5;
  }
  if (Math.random() < 0.45) playNote(SCALE[Math.floor(Math.random() * 4)] / 2, now, 4.5);
  ambientTimer = setTimeout(scheduleMusic, 2600 + Math.random() * 3800);
}

function chirp() {
  if (!ctx || !enabled) return;
  const t = ctx.currentTime;
  const pulses = 2 + Math.floor(Math.random() * 3);
  for (let i = 0; i < pulses; i++) {
    const at = t + i * 0.09;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = 4300 + Math.random() * 400;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(0.025, at + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, at + 0.05);
    osc.connect(g).connect(master);
    osc.start(at);
    osc.stop(at + 0.06);
  }
  cricketTimer = setTimeout(chirp, 900 + Math.random() * 2600);
}

export function startAmbient() {
  if (!ready() || ambientTimer) return;
  scheduleMusic();
  chirp();
}

function stopAmbient() {
  clearTimeout(ambientTimer);
  clearTimeout(cricketTimer);
  ambientTimer = 0;
  cricketTimer = 0;
}

/* ---------- On/off ---------- */

export function isSoundOn() {
  return enabled;
}

export function setSoundOn(on) {
  enabled = on;
  try {
    localStorage.setItem(PREF_KEY, on ? 'on' : 'off');
  } catch {
    /* storage unavailable: keep the choice for this visit only */
  }
  if (on) {
    ensureContext();
    ctx?.resume();
    master?.gain.setTargetAtTime(1, ctx.currentTime, 0.1);
    startAmbient();
  } else {
    master?.gain.setTargetAtTime(0, ctx.currentTime, 0.1);
    stopAmbient();
  }
  listeners.forEach((fn) => fn(on));
}

export function onSoundChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/**
 * Browsers only allow audio after a user gesture. Returning visitors skip the
 * title screen, so start the music on their first click or key press.
 */
export function startOnFirstGesture() {
  const start = () => {
    window.removeEventListener('pointerdown', start);
    window.removeEventListener('keydown', start);
    if (enabled) startAmbient();
  };
  window.addEventListener('pointerdown', start, { once: true });
  window.addEventListener('keydown', start, { once: true });
  return () => {
    window.removeEventListener('pointerdown', start);
    window.removeEventListener('keydown', start);
  };
}
