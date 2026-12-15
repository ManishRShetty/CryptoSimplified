"use client";

import React from "react";
import { X } from "lucide-react";

interface CramSheetModalProps {
  onClose: () => void;
}

export function CramSheetModal({ onClose }: CramSheetModalProps) {
  const formulas = [
    {
      title: "Caesar Cipher",
      eq: "C = (p + k) mod 26   |   p = (C - k) mod 26",
      note: "Only 25 keys → broken by Brute-Force.",
    },
    {
      title: "Vigenère Cipher",
      eq: "Cᵢ = (Pᵢ + Kᵢ mod m) mod 26   |   Pᵢ = (Cᵢ - Kᵢ mod m + 26) mod 26",
      note: "Polyalphabetic: flattens single-letter frequency.",
    },
    {
      title: "Playfair Cipher (5×5 Matrix, I/J combined)",
      eq: "Same Row → Right (+1) | Same Col → Down (+1) | Rectangle → Swap Cols",
      note: "Pad duplicate pairs or odd length with 'X'.",
    },
    {
      title: "Hill Cipher",
      eq: "C = K · P (mod 26)   |   Known-Plaintext Attack: K = C · P⁻¹ (mod 26)",
      note: "Valid key requires gcd(det(K), 26) = 1.",
    },
    {
      title: "One-Time Pad (Vernam)",
      eq: "C = M ⊕ K   |   M = C ⊕ K   |   Perfect Secrecy: P(M|C) = P(M)",
      note: "Never reuse K: C₁ ⊕ C₂ = M₁ ⊕ M₂.",
    },
    {
      title: "Feistel & DES",
      eq: "Lᵢ = Rᵢ₋₁   |   Rᵢ = Lᵢ₋₁ ⊕ F(Rᵢ₋₁, Kᵢ)",
      note: "DES: 64-bit block, 56-bit key, 16 rounds, 8 S-Boxes (Confusion), P-Box (Diffusion).",
    },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-2xl rounded-3xl border-2 border-[#E5E5E5] shadow-2xl overflow-hidden animate-pop-in max-h-[90vh] flex flex-col">
        <div className="px-5 py-4 border-b-2 border-[#E5E5E5] flex items-center justify-between bg-[#FAFAFA]">
          <div>
            <h3 className="text-lg font-black text-[#3C3C3C]">
              ⚡ Module 1 Exam Formula Cheat Sheet
            </h3>
            <p className="text-xs font-bold text-[#777777]">
              Quick 30-second revision before your exam!
            </p>
          </div>
          <button
            onClick={onClose}
            className="btn-duo-white p-2 rounded-xl cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-3">
          {formulas.map((f) => (
            <div
              key={f.title}
              className="p-3.5 rounded-2xl border-2 border-[#E5E5E5] bg-[#FAFAFA] space-y-1"
            >
              <div className="text-xs font-black uppercase text-[#1899D6]">
                {f.title}
              </div>
              <div className="font-mono font-black text-xs sm:text-sm text-[#3C3C3C] bg-white px-3 py-1.5 rounded-xl border border-[#E5E5E5]">
                {f.eq}
              </div>
              <div className="text-xs font-bold text-[#666666]">{f.note}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
