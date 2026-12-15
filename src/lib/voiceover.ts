"use client";

import { ExamQuestion } from "@/data/questions";

export function buildVoiceoverScript(q: ExamQuestion): string {
  const parts: string[] = [
    `Welcome to Question ${q.id}: ${q.shortTitle}.`,
    `Here is the core idea to remember for your exam: ${q.examNotes.keyIdea}`,
    ...q.examNotes.points.map((pt, idx) => `Point ${idx + 1}: ${pt}`),
  ];

  if (q.examNotes.formulas && q.examNotes.formulas.length > 0) {
    parts.push(
      `And don't forget the key formula: ${q.examNotes.formulas.join(". ")}`
    );
  }

  return parts
    .join(" ")
    .replace(/→/g, " maps to ")
    .replace(/⊕/g, " XOR ")
    .replace(/≡/g, " is congruent to ")
    .replace(/×/g, " times ")
    .replace(/⁻¹/g, " inverse ")
    .replace(/₀/g, " 0 ")
    .replace(/₁/g, " 1 ")
    .replace(/₂/g, " 2 ")
    .replace(/ᵢ/g, " i ");
}

export function stopVoiceover() {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
}

export function speakVoiceover(
  text: string,
  rate = 1,
  onStart?: () => void,
  onEnd?: () => void
) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    onEnd?.();
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = rate;
  utterance.pitch = 1.02;

  const voices = window.speechSynthesis.getVoices();
  const preferred =
    voices.find(
      (v) =>
        v.lang.startsWith("en") &&
        (v.name.includes("Natural") ||
          v.name.includes("Google") ||
          v.name.includes("Samantha") ||
          v.name.includes("Aria"))
    ) || voices.find((v) => v.lang.startsWith("en"));

  if (preferred) {
    utterance.voice = preferred;
  }

  utterance.onstart = () => onStart?.();
  utterance.onend = () => onEnd?.();
  utterance.onerror = () => onEnd?.();

  window.speechSynthesis.speak(utterance);
}
