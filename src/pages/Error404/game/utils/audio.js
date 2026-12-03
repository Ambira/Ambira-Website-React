// Tiny synthesized sound engine using the Web Audio API directly.
// This means the game has working sound with zero external audio files.
//
// To swap in real royalty-free audio later: put files in
// src/assets/404-game/audio/ and load them with scene.sound in Phaser,
// then call that sound instead of sfx.play(name) below.

let ctx = null;
let muted = false;
let ambienceNodes = null;

function getCtx() {
  if (!ctx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    ctx = new AudioCtx();
  }
  return ctx;
}

function tone({ freq = 440, duration = 0.15, type = 'square', gain = 0.08, slideTo = null }) {
  if (muted) return;
  const c = getCtx();
  const osc = c.createOscillator();
  const amp = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, c.currentTime);
  if (slideTo) osc.frequency.linearRampToValueAtTime(slideTo, c.currentTime + duration);
  amp.gain.setValueAtTime(gain, c.currentTime);
  amp.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + duration);
  osc.connect(amp).connect(c.destination);
  osc.start();
  osc.stop(c.currentTime + duration);
}

export const sfx = {
  setMuted(v) {
    muted = v;
    if (ambienceNodes) ambienceNodes.gain.gain.value = v ? 0 : ambienceNodes.baseGain;
  },
  isMuted() {
    return muted;
  },
  sword() {
    tone({ freq: 520, slideTo: 200, duration: 0.12, type: 'sawtooth', gain: 0.09 });
  },
  hit() {
    tone({ freq: 140, duration: 0.2, type: 'square', gain: 0.12 });
  },
  dash() {
    tone({ freq: 300, slideTo: 700, duration: 0.15, type: 'sine', gain: 0.07 });
  },
  pickup() {
    tone({ freq: 440, slideTo: 880, duration: 0.25, type: 'triangle', gain: 0.1 });
    setTimeout(() => tone({ freq: 660, slideTo: 990, duration: 0.2, type: 'triangle', gain: 0.08 }), 90);
  },
  portal() {
    tone({ freq: 200, slideTo: 60, duration: 0.6, type: 'sine', gain: 0.1 });
  },
  ui() {
    tone({ freq: 700, duration: 0.06, type: 'square', gain: 0.05 });
  },
  error() {
    tone({ freq: 120, duration: 0.3, type: 'sawtooth', gain: 0.1 });
  },
  startAmbience() {
    if (ambienceNodes || muted) return;
    try {
      const c = getCtx();
      const osc = c.createOscillator();
      const gainNode = c.createGain();
      const baseGain = 0.015;
      osc.type = 'sine';
      osc.frequency.value = 55;
      gainNode.gain.value = muted ? 0 : baseGain;
      osc.connect(gainNode).connect(c.destination);
      osc.start();
      ambienceNodes = { osc, gain: gainNode, baseGain };
    } catch (e) {
      // ignore autoplay restrictions until user interacts
    }
  },
  stopAmbience() {
    if (ambienceNodes) {
      ambienceNodes.osc.stop();
      ambienceNodes = null;
    }
  },
};
