"use client";

import React, { useState } from "react";
import { charToBinary8, xorBinaryStrings } from "@/lib/crypto";
import { ShieldAlert, Sparkles } from "lucide-react";

export function OtpXorViz() {
  const [plain, setPlain] = useState("HI");
  const [key, setKey] = useState("XQ");
  const [showKeyReuse, setShowKeyReuse] = useState(false);

  const pChars = (plain || "HI").slice(0, 4).toUpperCase().split("");
  const kChars = (key || "XQ").padEnd(pChars.length, "X").slice(0, pChars.length).toUpperCase().split("");

  return (
    <div className="space-y-5">
      {/* Inputs */}
      <div className="bg-[#F7F8FA] rounded-2xl p-4 border-2 border-[#E5E5E5] grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-black uppercase text-[#777777] mb-1">
            Plaintext M (max 4 chars)
          </label>
          <input
            type="text"
            maxLength={4}
            value={plain}
            onChange={(e) => setPlain(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border-2 border-[#DCDCDC] bg-white font-mono font-bold text-sm focus:border-[#1CB0F6] outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-black uppercase text-[#777777] mb-1">
            Random One-Time Key K (same length)
          </label>
          <input
            type="text"
            maxLength={4}
            value={key}
            onChange={(e) => setKey(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border-2 border-[#DCDCDC] bg-white font-mono font-bold text-sm focus:border-[#58CC02] outline-none"
          />
        </div>
      </div>

      {/* Bit-by-Bit XOR */}
      <div className="bg-white rounded-2xl border-2 border-[#E5E5E5] p-4 space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-black uppercase text-[#777777]">
            Bitwise XOR Encryption & Decryption (C = M ⊕ K, M = C ⊕ K)
          </h4>
          <span className="text-[11px] font-mono font-bold text-[#1CB0F6]">
            0⊕0=0 | 1⊕1=0 | 0⊕1=1
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {pChars.map((ch, idx) => {
            const kCh = kChars[idx];
            const pBin = charToBinary8(ch);
            const kBin = charToBinary8(kCh);
            const cBin = xorBinaryStrings(pBin, kBin);
            const recBin = xorBinaryStrings(cBin, kBin);
            const cHex = parseInt(cBin, 2).toString(16).toUpperCase().padStart(2, "0");

            return (
              <div
                key={idx}
                className="p-3.5 rounded-2xl border-2 border-[#E5E5E5] bg-[#FAFAFA] font-mono text-xs space-y-1.5"
              >
                <div className="flex justify-between font-bold text-[#1899D6]">
                  <span>M[{idx}] = &lsquo;{ch}&rsquo;</span>
                  <span>{pBin}</span>
                </div>
                <div className="flex justify-between font-bold text-[#E68600]">
                  <span>⊕ K[{idx}] = &lsquo;{kCh}&rsquo;</span>
                  <span>{kBin}</span>
                </div>
                <div className="border-t border-[#DCDCDC] pt-1 flex justify-between font-black text-[#46A302]">
                  <span>C[{idx}] = 0x{cHex}</span>
                  <span>{cBin}</span>
                </div>
                <div className="flex justify-between text-[11px] font-bold text-[#777777]">
                  <span>Decrypt C⊕K:</span>
                  <span>{recBin} (&lsquo;{ch}&rsquo;)</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Perfect Secrecy + Key Reuse Toggle */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-[#EAFFDB] border-2 border-[#BCEF9E] rounded-2xl p-4">
          <div className="flex items-center gap-2 text-xs font-black text-[#46A302] uppercase mb-1">
            <Sparkles className="w-4 h-4" /> Perfect Secrecy Proof
          </div>
          <p className="text-xs font-bold text-[#3C3C3C] leading-relaxed">
            For any ciphertext <code className="font-mono">C</code> and any message{" "}
            <code className="font-mono">M</code>, there is exactly ONE key{" "}
            <code className="font-mono">K = M ⊕ C</code> that maps M to C. Since K is uniform,{" "}
            <strong>P(M | C) = P(M)</strong>!
          </p>
        </div>

        <button
          onClick={() => setShowKeyReuse(!showKeyReuse)}
          className="cursor-pointer text-left bg-[#FFF5F5] border-2 border-[#FFCECE] rounded-2xl p-4 hover:bg-[#FFEBEB] transition"
        >
          <div className="flex items-center gap-2 text-xs font-black text-[#D93838] uppercase mb-1">
            <ShieldAlert className="w-4 h-4" />
            {showKeyReuse ? "Key Reuse Vulnerability (Active)" : "Click to See: Why Never Reuse K!"}
          </div>
          <p className="text-xs font-bold text-[#555555]">
            {showKeyReuse
              ? "C₁ ⊕ C₂ = (M₁ ⊕ K) ⊕ (M₂ ⊕ K) = M₁ ⊕ M₂. The key K cancels out completely!"
              : "Reusing a One-Time Pad key destroys perfect secrecy instantly."}
          </p>
        </button>
      </div>
    </div>
  );
}
