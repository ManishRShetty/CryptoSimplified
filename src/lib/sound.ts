"use client";

let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playTone(
  type: "click" | "step" | "success" | "error" | "complete",
  enabled = true
) {
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime;

  const playNote = (
    freq: number,
    start: number,
    duration: number,
    wave: OscillatorType = "sine",
    gainVal = 0.08
  ) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(gainVal, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration);
  };

  if (type === "click") {
    playNote(520, now, 0.05, "triangle", 0.06);
  } else if (type === "step") {
    playNote(660, now, 0.07, "sine", 0.06);
  } else if (type === "success") {
    playNote(523.25, now, 0.1, "triangle", 0.09);
    playNote(659.25, now + 0.08, 0.16, "triangle", 0.09);
  } else if (type === "error") {
    playNote(220, now, 0.14, "sawtooth", 0.05);
    playNote(180, now + 0.1, 0.18, "sawtooth", 0.05);
  } else if (type === "complete") {
    playNote(523.25, now, 0.12, "triangle", 0.1);
    playNote(659.25, now + 0.1, 0.12, "triangle", 0.1);
    playNote(783.99, now + 0.2, 0.12, "triangle", 0.1);
    playNote(1046.5, now + 0.3, 0.28, "triangle", 0.11);
  }
}
