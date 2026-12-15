"use client";

import React, { useState } from "react";
import { ALPHABET, ENGLISH_FREQ, computeFrequency } from "@/lib/crypto";

// Fixed demo monoalphabetic key
const DEMO_MAP: Record<string, string> = {
  A: "Q", B: "W", C: "E", D: "R", E: "T", F: "Y", G: "U", H: "I", I: "O",
  J: "P", K: "A", L: "S", M: "D", N: "F", O: "G", P: "H", Q: "J", R: "K",
  S: "L", T: "Z", U: "X", V: "C", W: "V", X: "B", Y: "N", Z: "M",
};

export function MonoalphabeticViz() {
  const [plaintext, setPlaintext] = useState(
    "THE QUICK BROWN FOX JUMPS OVER THE LAZY DOG AND THE SECRET MESSAGE IS HIDDEN IN FREQUENCY"
  );

  const ciphertext = plaintext
    .toUpperCase()
    .split("")
    .map((ch) => DEMO_MAP[ch] ?? ch)
    .join("");

  const cipherFreqs = computeFrequency(ciphertext);
  const topCipher = [...cipherFreqs].sort((a, b) => b.pct - a.pct).slice(0, 5);

  return (
    <div className="space-y-5">
      <div className="bg-[#F7F8FA] rounded-2xl p-4 border-2 border-[#E5E5E5] space-y-3">
        <div>
          <label className="block text-xs font-black uppercase text-[#777777] mb-1">
            Type or Edit Plaintext (Watch Frequencies Leak!)
          </label>
          <textarea
            rows={2}
            value={plaintext}
            onChange={(e) => setPlaintext(e.target.value.toUpperCase())}
            className="w-full px-3 py-2 rounded-xl border-2 border-[#DCDCDC] bg-white font-mono font-bold text-xs focus:border-[#1CB0F6] outline-none"
          />
        </div>
        <div>
          <span className="text-xs font-black uppercase text-[#777777]">
            Monoalphabetic Ciphertext:
          </span>
          <div className="mt-1 p-3 rounded-xl bg-[#EAFFDB] border border-[#BCEF9E] font-mono font-bold text-xs text-[#46A302] break-all">
            {ciphertext}
          </div>
        </div>
      </div>

      {/* Frequency Bar Chart Comparison */}
      <div className="bg-white rounded-2xl border-2 border-[#E5E5E5] p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-xs font-black uppercase text-[#777777]">
            Ciphertext Letter Frequency (%) vs Standard English
          </h4>
          <div className="flex items-center gap-3 text-[11px] font-black">
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 rounded bg-[#1CB0F6] inline-block" /> Ciphertext %
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 rounded bg-[#FFC800] inline-block" /> Standard English %
            </span>
          </div>
        </div>

        <div className="overflow-x-auto pb-2">
          <div className="min-w-[620px] h-40 flex items-end gap-1.5 pt-4 border-b-2 border-[#E5E5E5]">
            {ALPHABET.split("").map((ch, idx) => {
              const cPct = cipherFreqs[idx].pct;
              const ePct = ENGLISH_FREQ[ch];
              return (
                <div key={ch} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                  <div className="w-full flex items-end justify-center gap-0.5 h-28">
                    <div
                      className="w-2.5 bg-[#1CB0F6] rounded-t transition-all duration-300"
                      style={{ height: `${Math.min(cPct * 5, 100)}%` }}
                      title={`Cipher ${ch}: ${cPct}%`}
                    />
                    <div
                      className="w-2.5 bg-[#FFC800] rounded-t opacity-80"
                      style={{ height: `${Math.min(ePct * 5, 100)}%` }}
                      title={`English ${ch}: ${ePct}%`}
                    />
                  </div>
                  <span className="font-mono text-[10px] font-black text-[#4B4B4B]">
                    {ch}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Digram & Trigram Clues */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-[#E8F7FF] border-2 border-[#BCE8FF] rounded-2xl p-4">
          <h5 className="text-xs font-black uppercase text-[#1899D6] mb-2">
            Top Ciphertext Letters Detected
          </h5>
          <div className="flex flex-wrap gap-2">
            {topCipher.map((item) => (
              <span
                key={item.letter}
                className="px-2.5 py-1 rounded-xl bg-white border border-[#BCE8FF] font-mono text-xs font-black text-[#1899D6]"
              >
                {item.letter}: {item.pct}%
              </span>
            ))}
          </div>
          <p className="text-[11px] font-bold text-[#4B4B4B] mt-2">
            In English, <strong>E (12.7%)</strong>, <strong>T (9.1%)</strong>, and <strong>A (8.2%)</strong> dominate — attackers match the tallest bars!
          </p>
        </div>

        <div className="bg-[#FFF4E0] border-2 border-[#FFE0A3] rounded-2xl p-4">
          <h5 className="text-xs font-black uppercase text-[#E68600] mb-2">
            Digram & Trigram Fingerprints
          </h5>
          <p className="text-xs font-bold text-[#555555] leading-relaxed">
            Common English digrams (<strong>TH, HE, IN, ER</strong>) and trigrams (<strong>THE, AND, ING</strong>) map to repeated ciphertext groups (like{" "}
            <code className="font-mono bg-white px-1.5 py-0.5 rounded">ZIT</code> for{" "}
            <code className="font-mono bg-white px-1.5 py-0.5 rounded">THE</code>), letting cryptanalysts crack all 26! keys in minutes.
          </p>
        </div>
      </div>
    </div>
  );
}
