/**
 * Tiny synthesized sound engine — no audio files, no dependencies.
 * Every effect is a few oscillator blips shaped with a gain envelope,
 * so the whole "jukebox" costs a couple of KB and starts instantly.
 *
 * Sound can be toggled at runtime via preferences (`sound` key);
 * playback is also a no-op when the browser blocks audio before the
 * first user gesture.
 */

import { getPref } from "./preferences";

export type SfxName =
  | "tap" // button press / advance a line
  | "correct" // a puzzle piece landed right
  | "wrong" // mistake — heart lost
  | "clear" // chapter cleared
  | "heart" // heart shattered
  | "powerup" // mission complete / celebration
  | "submit"; // report transmitted

let ctx: AudioContext | null = null;

const audioCtx = (): AudioContext | null => {
  try {
    if (!ctx) {
      const Ctor =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return null;
      ctx = new Ctor();
    }
    if (ctx.state === "suspended") void ctx.resume().catch(() => undefined);
    return ctx;
  } catch {
    return null;
  }
};

type ToneOpts = {
  freq: number;
  at?: number; // seconds from now
  dur?: number;
  type?: OscillatorType;
  vol?: number;
  glideTo?: number; // frequency to slide to
};

const tone = (c: AudioContext, o: ToneOpts) => {
  const { freq, at = 0, dur = 0.12, type = "triangle", vol = 0.14, glideTo } = o;
  const t0 = c.currentTime + at;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (glideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(40, glideTo), t0 + dur);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain).connect(c.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
};

const RECIPES: Record<SfxName, (c: AudioContext) => void> = {
  tap: (c) => tone(c, { freq: 620, dur: 0.05, type: "triangle", vol: 0.06 }),
  correct: (c) => {
    tone(c, { freq: 740, dur: 0.09, type: "sine", vol: 0.12 });
    tone(c, { freq: 988, at: 0.07, dur: 0.12, type: "sine", vol: 0.12 });
  },
  wrong: (c) => {
    tone(c, { freq: 320, dur: 0.14, type: "square", vol: 0.07, glideTo: 190 });
    tone(c, { freq: 150, at: 0.1, dur: 0.16, type: "sine", vol: 0.1, glideTo: 90 });
  },
  clear: (c) => {
    tone(c, { freq: 660, dur: 0.09, vol: 0.1 });
    tone(c, { freq: 880, at: 0.08, dur: 0.09, vol: 0.1 });
    tone(c, { freq: 1175, at: 0.16, dur: 0.16, vol: 0.11 });
  },
  heart: (c) => tone(c, { freq: 220, dur: 0.28, type: "sawtooth", vol: 0.08, glideTo: 70 }),
  powerup: (c) => {
    [523, 659, 784, 1047].forEach((f, i) =>
      tone(c, { freq: f, at: i * 0.09, dur: i === 3 ? 0.3 : 0.12, vol: 0.12 }),
    );
    tone(c, { freq: 1568, at: 0.38, dur: 0.34, vol: 0.1 });
  },
  submit: (c) => {
    tone(c, { freq: 420, dur: 0.22, type: "sine", vol: 0.1, glideTo: 940 });
    tone(c, { freq: 1245, at: 0.2, dur: 0.2, vol: 0.09 });
  },
};

/** Play a short effect. Silent when sound is off or audio is unavailable. */
export const playSfx = (name: SfxName) => {
  if (!getPref("sound")) return;
  try {
    const c = audioCtx();
    if (!c || c.state === "closed") return;
    RECIPES[name](c);
  } catch {
    /* audio blocked — never let sound break the game */
  }
};
