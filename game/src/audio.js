// audio.js — bunyi sintesis WebAudio: ketemu, meleset, petunjuk, menang. Tanpa berkas suara.

let ctx = null;
let enabled = true;

export function setSoundEnabled(value) { enabled = value; }
export function isSoundEnabled() { return enabled; }

function tone(freq, start, dur, type = "sine", gain = 0.16) {
  if (!enabled) return;
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === "suspended") ctx.resume();
    const osc = ctx.createOscillator(), amp = ctx.createGain();
    const t = ctx.currentTime + start;
    osc.type = type; osc.frequency.setValueAtTime(freq, t);
    amp.gain.setValueAtTime(gain, t);
    amp.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(amp).connect(ctx.destination);
    osc.start(t); osc.stop(t + dur + 0.02);
  } catch { /* suara opsional */ }
}

export const sfx = {
  found(combo = 1) { tone(660 + combo * 60, 0, 0.14, "triangle"); tone(990 + combo * 60, 0.09, 0.2, "triangle"); },
  miss() { tone(160, 0, 0.22, "sawtooth", 0.07); },
  hint() { tone(1180, 0, 0.16, "sine", 0.1); tone(1560, 0.12, 0.22, "sine", 0.1); },
  tick() { tone(880, 0, 0.06, "square", 0.05); },
  win() { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.13, 0.34, "triangle", 0.18)); },
  lose() { [392, 330, 262].forEach((f, i) => tone(f, i * 0.2, 0.36, "triangle", 0.14)); },
};
