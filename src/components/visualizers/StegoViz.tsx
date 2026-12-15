"use client";

import React, { useState } from "react";
import { charToBinary8 } from "@/lib/crypto";

export function StegoViz() {
  const [secretChar, setSecretChar] = useState("A");
  const safeChar = secretChar.slice(0, 1) || "A";
  const secretBits = charToBinary8(safeChar).split("");

  // 8 cover pixel RGB values (Red channel shown)
  const coverPixels = [174, 176, 172, 178, 175, 173, 177, 174];

  return (
    <div className="space-y-5">
      {/* Interactive LSB Encoder */}
      <div className="bg-[#F7F8FA] rounded-2xl p-4 border-2 border-[#E5E5E5] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <label className="block text-xs font-black uppercase text-[#777777] mb-1">
            Secret Character to Hide in Image Pixels
          </label>
          <input
            type="text"
            maxLength={1}
            value={secretChar}
            onChange={(e) => setSecretChar(e.target.value)}
            className="w-20 px-3 py-2 rounded-xl border-2 border-[#DCDCDC] bg-white font-mono font-black text-lg text-center focus:border-[#1CB0F6] outline-none"
          />
        </div>
        <div className="bg-white px-4 py-2.5 rounded-xl border-2 border-[#E5E5E5]">
          <div className="text-[11px] font-black uppercase text-[#777777]">
            8-Bit ASCII Binary of &ldquo;{safeChar}&rdquo;
          </div>
          <div className="font-mono font-black text-base text-[#1CB0F6] tracking-widest mt-0.5">
            {secretBits.join(" ")}
          </div>
        </div>
      </div>

      {/* Pixel LSB Grid */}
      <div className="bg-white rounded-2xl border-2 border-[#E5E5E5] p-4 space-y-3">
        <h4 className="text-xs font-black uppercase text-[#777777]">
          Least Significant Bit (LSB) Image Steganography — Invisible to Human Eye!
        </h4>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {coverPixels.map((val, idx) => {
            const origBin = val.toString(2).padStart(8, "0");
            const newBin = origBin.slice(0, 7) + secretBits[idx];
            const newVal = parseInt(newBin, 2);
            const changed = origBin[7] !== secretBits[idx];

            return (
              <div
                key={idx}
                className="p-3 rounded-2xl border-2 border-[#E5E5E5] bg-[#FAFAFA] space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black text-[#777777]">
                    Pixel #{idx + 1}
                  </span>
                  <div className="flex items-center gap-1">
                    <span
                      className="w-4 h-4 rounded border border-black/10"
                      style={{ backgroundColor: `rgb(${val}, 110, 140)` }}
                      title="Original Color"
                    />
                    <span className="text-[10px]">→</span>
                    <span
                      className="w-4 h-4 rounded border border-black/10"
                      style={{ backgroundColor: `rgb(${newVal}, 110, 140)` }}
                      title="Stego Color"
                    />
                  </div>
                </div>
                <div className="font-mono text-xs">
                  <div className="text-[#777777]">
                    Orig: {origBin.slice(0, 7)}
                    <span className="font-black text-[#3C3C3C]">{origBin[7]}</span>
                  </div>
                  <div className="text-[#46A302] font-bold">
                    Stego: {newBin.slice(0, 7)}
                    <span
                      className={`px-1 rounded ${
                        changed ? "bg-[#58CC02] text-white" : "bg-[#EAFFDB]"
                      }`}
                    >
                      {secretBits[idx]}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Comparison Table */}
      <div className="bg-white rounded-2xl border-2 border-[#E5E5E5] overflow-hidden">
        <div className="bg-[#1CB0F6] text-white px-4 py-2.5 text-xs font-black uppercase">
          Cryptography vs Steganography (Exam Table)
        </div>
        <div className="divide-y divide-[#EEEEEE] text-xs">
          {[
            ["Goal", "Hides the MEANING of a message", "Hides the EXISTENCE of a message"],
            ["Output", "Unreadable ciphertext (looks suspicious)", "Normal cover media (image/audio/text)"],
            ["Key", "Always requires a secret key", "Optional (relies on hiding method)"],
            ["Failure", "Broken if ciphertext is decrypted", "Broken as soon as hidden data is detected"],
          ].map(([aspect, crypto, stego]) => (
            <div key={aspect} className="grid grid-cols-3 p-3 gap-2">
              <div className="font-black text-[#3C3C3C]">{aspect}</div>
              <div className="font-semibold text-[#555555]">{crypto}</div>
              <div className="font-semibold text-[#46A302]">{stego}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
