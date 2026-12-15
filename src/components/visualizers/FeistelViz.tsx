"use client";

import React, { useState } from "react";
import { RefreshCw, Zap } from "lucide-react";

function toyRoundF(rBits: string, kBits: string): string {
  // Simple non-linear toy F: rotate + XOR + S-box-like bit mix
  const rotated = rBits.slice(1) + rBits[0];
  let out = "";
  for (let i = 0; i < 4; i++) {
    const a = rotated[i] === "1" ? 1 : 0;
    const b = kBits[i] === "1" ? 1 : 0;
    out += (a ^ b).toString();
  }
  return out;
}

function xor4(a: string, b: string): string {
  let out = "";
  for (let i = 0; i < 4; i++) {
    out += a[i] === b[i] ? "0" : "1";
  }
  return out;
}

export function FeistelViz() {
  const [left0, setLeft0] = useState("1010");
  const [right0, setRight0] = useState("0110");
  const [key1, setKey1] = useState("1100");
  const [roundDone, setRoundDone] = useState(true);
  const [flipBit, setFlipBit] = useState(false);

  const activeRight = flipBit
    ? (right0[0] === "1" ? "0" : "1") + right0.slice(1)
    : right0;

  const fOut = toyRoundF(activeRight, key1);
  const left1 = activeRight;
  const right1 = xor4(left0, fOut);

  // Compare baseline vs flipped for Avalanche Effect
  const baseF = toyRoundF(right0, key1);
  const baseR1 = xor4(left0, baseF);
  const baseBlock = right0 + baseR1;
  const flippedBlock = left1 + right1;
  let diffCount = 0;
  for (let i = 0; i < 8; i++) {
    if (baseBlock[i] !== flippedBlock[i]) diffCount++;
  }

  return (
    <div className="space-y-5">
      {/* Controls */}
      <div className="bg-[#F7F8FA] rounded-2xl p-4 border-2 border-[#E5E5E5] grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="block text-[11px] font-black uppercase text-[#777777] mb-1">
            L₀ (4 bits)
          </label>
          <input
            type="text"
            maxLength={4}
            value={left0}
            onChange={(e) => setLeft0(e.target.value.replace(/[^01]/g, "").padEnd(4, "0").slice(0, 4))}
            className="w-full px-3 py-1.5 rounded-xl border-2 border-[#DCDCDC] bg-white font-mono font-black text-sm"
          />
        </div>
        <div>
          <label className="block text-[11px] font-black uppercase text-[#777777] mb-1">
            R₀ (4 bits)
          </label>
          <input
            type="text"
            maxLength={4}
            value={right0}
            onChange={(e) => setRight0(e.target.value.replace(/[^01]/g, "").padEnd(4, "0").slice(0, 4))}
            className="w-full px-3 py-1.5 rounded-xl border-2 border-[#DCDCDC] bg-white font-mono font-black text-sm"
          />
        </div>
        <div>
          <label className="block text-[11px] font-black uppercase text-[#777777] mb-1">
            Subkey K₁ (4 bits)
          </label>
          <input
            type="text"
            maxLength={4}
            value={key1}
            onChange={(e) => setKey1(e.target.value.replace(/[^01]/g, "").padEnd(4, "0").slice(0, 4))}
            className="w-full px-3 py-1.5 rounded-xl border-2 border-[#DCDCDC] bg-white font-mono font-black text-sm"
          />
        </div>
      </div>

      {/* Feistel Round Diagram */}
      <div className="bg-white rounded-3xl border-2 border-[#E5E5E5] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-xs font-black uppercase text-[#777777]">
            Feistel Round i: Lᵢ = Rᵢ₋₁ , Rᵢ = Lᵢ₋₁ ⊕ F(Rᵢ₋₁, Kᵢ)
          </h4>
          <button
            onClick={() => setFlipBit(!flipBit)}
            className={`px-3 py-1.5 rounded-xl text-xs font-black flex items-center gap-1.5 cursor-pointer border-b-3 transition ${
              flipBit
                ? "bg-[#FFC800] border-[#D9A700] text-[#3C3C3C]"
                : "bg-[#F0F2F5] border-[#DCDCDC] text-[#555555]"
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            {flipBit ? "1 Input Bit Flipped! (Avalanche)" : "Flip 1 Bit in R₀"}
          </button>
        </div>

        <div className="grid grid-cols-2 gap-6 max-w-md mx-auto text-center font-mono">
          {/* Top Inputs */}
          <div className="p-3 rounded-2xl bg-[#E8F7FF] border-2 border-[#BCE8FF]">
            <div className="text-[10px] font-black text-[#1899D6]">L₀</div>
            <div className="text-lg font-black text-[#3C3C3C]">{left0}</div>
          </div>
          <div className="p-3 rounded-2xl bg-[#FFF4E0] border-2 border-[#FFE0A3]">
            <div className="text-[10px] font-black text-[#E68600]">R₀</div>
            <div className="text-lg font-black text-[#3C3C3C]">{activeRight}</div>
          </div>

          {/* Middle F-box & XOR */}
          <div className="p-3 rounded-2xl bg-[#F7EBFF] border-2 border-[#E4C2FF]">
            <div className="text-[10px] font-black text-[#A555D9]">L₀ ⊕ F(R₀, K₁)</div>
            <div className="text-sm font-black text-[#3C3C3C]">
              {left0} ⊕ {fOut} = <span className="text-[#46A302]">{right1}</span>
            </div>
          </div>
          <div className="p-3 rounded-2xl bg-[#F0F2F5] border-2 border-[#DCDCDC]">
            <div className="text-[10px] font-black text-[#555555]">F(R₀, K₁)</div>
            <div className="text-sm font-black text-[#A555D9]">{fOut}</div>
          </div>

          {/* Bottom Swapped Outputs */}
          <div className="p-3 rounded-2xl bg-[#EAFFDB] border-2 border-[#58CC02]">
            <div className="text-[10px] font-black text-[#46A302]">L₁ = R₀</div>
            <div className="text-lg font-black text-[#46A302]">{left1}</div>
          </div>
          <div className="p-3 rounded-2xl bg-[#EAFFDB] border-2 border-[#58CC02]">
            <div className="text-[10px] font-black text-[#46A302]">R₁ = L₀ ⊕ F</div>
            <div className="text-lg font-black text-[#46A302]">{right1}</div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 text-xs font-bold text-[#777777]">
          <RefreshCw className="w-3.5 h-3.5 text-[#58CC02]" />
          {flipBit
            ? `Avalanche Demo: 1 input bit flipped → ${diffCount}/8 output bits changed!`
            : "Notice how L₁ takes R₀ directly while R₁ mixes L₀ with F(R₀, K₁)."}
        </div>
      </div>

      {/* S-Box vs P-Box Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-[#F7EBFF] border-2 border-[#E4C2FF] rounded-2xl p-4">
          <h5 className="text-xs font-black uppercase text-[#A555D9] mb-1">
            S-Box (Substitution) → CONFUSION
          </h5>
          <p className="text-xs font-bold text-[#4B4B4B]">
            Non-linear lookup table that hides the statistical relationship between the secret key and the ciphertext.
          </p>
        </div>
        <div className="bg-[#E8F7FF] border-2 border-[#BCE8FF] rounded-2xl p-4">
          <h5 className="text-xs font-black uppercase text-[#1899D6] mb-1">
            P-Box (Permutation) → DIFFUSION
          </h5>
          <p className="text-xs font-bold text-[#4B4B4B]">
            Shuffles bit positions so changing a single plaintext bit spreads its influence across the entire block.
          </p>
        </div>
      </div>
    </div>
  );
}
