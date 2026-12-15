"use client";

import React, { useState, useEffect } from "react";
import { runHill } from "@/lib/crypto";
import { Play, Pause, RotateCcw, SkipForward, ShieldAlert } from "lucide-react";

interface HillCipherVizProps {
  mode: "2x2" | "3x3";
}

export function HillCipherViz({ mode }: HillCipherVizProps) {
  const defaultPlain = mode === "2x2" ? "HILLCIPHER" : "PAYMOREMONEY";
  const defaultKey =
    mode === "2x2"
      ? [
          [3, 2],
          [8, 5],
        ]
      : [
          [17, 17, 5],
          [21, 18, 21],
          [2, 2, 19],
        ];

  const [plaintext, setPlaintext] = useState(defaultPlain);
  const [keyMatrix, setKeyMatrix] = useState<number[][]>(defaultKey);
  const [activeBlock, setActiveBlock] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showAttack, setShowAttack] = useState(false);

  const { steps, ciphertext } = runHill(plaintext, keyMatrix);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setActiveBlock((prev) => {
        if (prev >= steps.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1200);
    return () => clearInterval(timer);
  }, [isPlaying, steps.length]);

  const current = steps[Math.min(activeBlock, Math.max(steps.length - 1, 0))];

  const updateKeyCell = (r: number, c: number, val: string) => {
    const num = Number(val);
    if (Number.isNaN(num)) return;
    const next = keyMatrix.map((row, ri) =>
      row.map((cell, ci) => (ri === r && ci === c ? ((num % 26) + 26) % 26 : cell))
    );
    setKeyMatrix(next);
    setActiveBlock(0);
  };

  return (
    <div className="space-y-5">
      {/* Inputs */}
      <div className="bg-[#F7F8FA] rounded-2xl p-4 border-2 border-[#E5E5E5] grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <div>
          <label className="block text-xs font-black uppercase text-[#777777] mb-1">
            Plaintext (auto-padded with X if needed)
          </label>
          <input
            type="text"
            value={plaintext}
            onChange={(e) => {
              setPlaintext(e.target.value.toUpperCase());
              setActiveBlock(0);
              setIsPlaying(false);
            }}
            className="w-full px-3 py-2 rounded-xl border-2 border-[#DCDCDC] bg-white font-mono font-bold text-sm focus:border-[#1CB0F6] outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-black uppercase text-[#777777] mb-1">
            Key Matrix K ({mode})
          </label>
          <div className="inline-flex flex-col gap-1.5 bg-white p-2.5 rounded-xl border-2 border-[#DCDCDC]">
            {keyMatrix.map((row, r) => (
              <div key={r} className="flex gap-1.5">
                {row.map((cell, c) => (
                  <input
                    key={`${r}-${c}`}
                    type="number"
                    value={cell}
                    onChange={(e) => updateKeyCell(r, c, e.target.value)}
                    className="w-12 h-9 text-center font-mono font-black text-sm rounded-lg bg-[#F7F8FA] border border-[#DCDCDC] focus:border-[#58CC02] outline-none"
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              if (activeBlock >= steps.length - 1) setActiveBlock(0);
              setIsPlaying(!isPlaying);
            }}
            className="btn-duo-green px-4 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {isPlaying ? "Pause" : "Animate Blocks"}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setActiveBlock((p) => Math.min(p + 1, steps.length - 1));
            }}
            className="btn-duo-white px-3 py-2 rounded-xl text-xs font-black flex items-center gap-1 cursor-pointer"
          >
            <SkipForward className="w-4 h-4" /> Next Block
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setActiveBlock(0);
            }}
            className="btn-duo-white px-3 py-2 rounded-xl text-xs font-black flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> Reset
          </button>
        </div>

        {mode === "3x3" && (
          <button
            onClick={() => setShowAttack(!showAttack)}
            className={`px-4 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 cursor-pointer border-b-4 transition ${
              showAttack
                ? "bg-[#FF4B4B] border-[#D93838] text-white"
                : "bg-[#FFF0F0] border-[#FFCECE] text-[#FF4B4B]"
            }`}
          >
            <ShieldAlert className="w-4 h-4" />
            {showAttack ? "Hide Known-Plaintext Attack" : "Known-Plaintext Attack"}
          </button>
        )}
      </div>

      {/* Animated Matrix Multiplication Stage */}
      {current && (
        <div className="bg-white rounded-2xl border-2 border-[#E5E5E5] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase text-[#777777]">
              Block #{current.blockIndex + 1}: &ldquo;{current.plainChars.join("")}&rdquo;
            </span>
            <span className="text-xs font-mono font-bold text-[#1CB0F6]">
              C = K × P (mod 26)
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 font-mono">
            {/* Key Matrix */}
            <div className="bg-[#FFF4E0] border-2 border-[#FFE0A3] rounded-2xl p-3">
              <div className="text-[10px] font-black text-[#E68600] text-center mb-1">
                K
              </div>
              <div className="space-y-1">
                {keyMatrix.map((row, r) => (
                  <div key={r} className="flex gap-2 justify-center">
                    {row.map((val, c) => (
                      <span
                        key={c}
                        className="w-7 text-center font-black text-sm text-[#3C3C3C]"
                      >
                        {val.toString().padStart(2, "0")}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <span className="text-xl font-black text-[#777777]">×</span>

            {/* Plain Vector */}
            <div className="bg-[#E8F7FF] border-2 border-[#BCE8FF] rounded-2xl p-3">
              <div className="text-[10px] font-black text-[#1899D6] text-center mb-1">
                P ({current.plainChars.join("")})
              </div>
              <div className="space-y-1">
                {current.plainVec.map((v, i) => (
                  <div key={i} className="text-center font-black text-sm text-[#1899D6]">
                    {v.toString().padStart(2, "0")}{" "}
                    <span className="text-[10px] opacity-70">({current.plainChars[i]})</span>
                  </div>
                ))}
              </div>
            </div>

            <span className="text-xl font-black text-[#777777]">=</span>

            {/* Cipher Vector */}
            <div className="bg-[#EAFFDB] border-2 border-[#BCEF9E] rounded-2xl p-3">
              <div className="text-[10px] font-black text-[#46A302] text-center mb-1">
                C ({current.cipherChars.join("")})
              </div>
              <div className="space-y-1">
                {current.modProducts.map((v, i) => (
                  <div key={i} className="text-center font-black text-sm text-[#46A302]">
                    {v.toString().padStart(2, "0")}{" "}
                    <span className="px-1.5 py-0.5 rounded bg-[#58CC02] text-white text-xs">
                      {current.cipherChars[i]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Row-by-Row Dot Product Equations */}
          <div className="bg-[#F7F8FA] rounded-xl p-3 space-y-1.5 font-mono text-xs">
            {current.equations.map((eq, idx) => (
              <div key={idx} className="font-bold text-[#4B4B4B]">
                Row {idx + 1}: {eq}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* All Blocks Progress */}
      <div className="bg-white rounded-2xl border-2 border-[#E5E5E5] p-4 space-y-2">
        <p className="text-xs font-black uppercase text-[#777777]">
          All Blocks (Click any block to inspect)
        </p>
        <div className="flex flex-wrap gap-2 font-mono">
          {steps.map((s, idx) => {
            const isCurr = idx === activeBlock;
            const revealed = idx <= activeBlock;
            return (
              <button
                key={idx}
                onClick={() => {
                  setIsPlaying(false);
                  setActiveBlock(idx);
                }}
                className={`cursor-pointer px-3 py-2 rounded-xl border-2 text-xs transition-all ${
                  isCurr
                    ? "border-[#1CB0F6] bg-[#E8F7FF] scale-105"
                    : revealed
                    ? "border-[#58CC02] bg-[#FAFFF5]"
                    : "border-[#E5E5E5] bg-[#F7F8FA] opacity-60"
                }`}
              >
                <div className="font-bold text-[#555555]">{s.plainChars.join("")}</div>
                <div className="font-black text-[#46A302]">
                  {revealed ? s.cipherChars.join("") : "??"}
                </div>
              </button>
            );
          })}
        </div>
        <div className="pt-2 border-t border-[#EEEEEE] flex items-center justify-between">
          <span className="text-xs font-extrabold text-[#777777]">Final Ciphertext:</span>
          <span className="font-mono font-black text-sm text-[#46A302] bg-[#EAFFDB] px-3 py-1 rounded-xl">
            {ciphertext}
          </span>
        </div>
      </div>

      {/* Known Plaintext Attack Panel */}
      {showAttack && (
        <div className="bg-[#FFF5F5] border-2 border-[#FFCECE] rounded-2xl p-4 space-y-2 animate-pop-in">
          <h4 className="text-sm font-black text-[#D93838]">
            Why Hill Cipher Falls to Known-Plaintext Attack (KPA)
          </h4>
          <p className="text-xs font-bold text-[#555555] leading-relaxed">
            Because Hill Cipher is completely linear (<code className="font-mono">C = K · P mod 26</code>), an attacker who knows just{" "}
            <strong>m</strong> linearly independent plaintext-ciphertext blocks (e.g., 3 pairs of 3-letter blocks for a 3×3 key) can stack them into matrices{" "}
            <code className="font-mono">P</code> and <code className="font-mono">C</code> and directly solve:
          </p>
          <div className="font-mono font-black text-sm text-[#D93838] bg-white px-3 py-2 rounded-xl border border-[#FFCECE] inline-block">
            K = C · P⁻¹ (mod 26)
          </div>
        </div>
      )}
    </div>
  );
}
