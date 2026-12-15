"use client";

import React, { useState, useEffect } from "react";
import { ALPHABET, runVigenere } from "@/lib/crypto";
import { Play, Pause, RotateCcw, SkipForward } from "lucide-react";

export function VigenereViz() {
  const [plaintext, setPlaintext] = useState("WEAREDISCOVEREDSAVEYOURSELF");
  const [keyword, setKeyword] = useState("DECEPTIVE");
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const { steps, output } = runVigenere(plaintext, keyword, "encrypt");

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => {
        if (prev >= steps.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 450);
    return () => clearInterval(timer);
  }, [isPlaying, steps.length]);

  const current = steps[Math.min(activeIdx, Math.max(steps.length - 1, 0))];

  return (
    <div className="space-y-5">
      {/* Inputs */}
      <div className="bg-[#F7F8FA] rounded-2xl p-4 border-2 border-[#E5E5E5] grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-black uppercase text-[#777777] mb-1">
            Plaintext
          </label>
          <input
            type="text"
            value={plaintext}
            onChange={(e) => {
              setPlaintext(e.target.value.toUpperCase());
              setActiveIdx(0);
              setIsPlaying(false);
            }}
            className="w-full px-3 py-2 rounded-xl border-2 border-[#DCDCDC] bg-white font-mono font-bold text-sm focus:border-[#1CB0F6] outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-black uppercase text-[#777777] mb-1">
            Keyword (repeats automatically)
          </label>
          <input
            type="text"
            value={keyword}
            onChange={(e) => {
              setKeyword(e.target.value.toUpperCase());
              setActiveIdx(0);
              setIsPlaying(false);
            }}
            className="w-full px-3 py-2 rounded-xl border-2 border-[#DCDCDC] bg-white font-mono font-bold text-sm focus:border-[#58CC02] outline-none"
          />
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => {
            if (activeIdx >= steps.length - 1) setActiveIdx(0);
            setIsPlaying(!isPlaying);
          }}
          className="btn-duo-green px-4 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 cursor-pointer"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          {isPlaying ? "Pause" : "Animate"}
        </button>
        <button
          onClick={() => {
            setIsPlaying(false);
            setActiveIdx((p) => Math.min(p + 1, steps.length - 1));
          }}
          className="btn-duo-white px-3 py-2 rounded-xl text-xs font-black flex items-center gap-1 cursor-pointer"
        >
          <SkipForward className="w-4 h-4" /> Step
        </button>
        <button
          onClick={() => {
            setIsPlaying(false);
            setActiveIdx(0);
          }}
          className="btn-duo-white px-3 py-2 rounded-xl text-xs font-black flex items-center gap-1 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" /> Reset
        </button>
      </div>

      {/* Current Step Formula */}
      {current && (
        <div className="bg-[#E8F7FF] border-2 border-[#BCE8FF] rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="text-sm font-extrabold text-[#1899D6]">
            Pos {current.index + 1}: Plain{" "}
            <span className="font-mono bg-white px-2 py-0.5 rounded-lg text-[#3C3C3C]">
              {current.plainChar} ({current.plainNum})
            </span>{" "}
            + Key{" "}
            <span className="font-mono bg-[#FFF4E0] px-2 py-0.5 rounded-lg text-[#E68600]">
              {current.keyChar} ({current.keyNum})
            </span>{" "}
            = {current.sum} ≡ <span className="text-[#46A302]">{current.cipherNum}</span> (mod 26) →{" "}
            <span className="font-mono bg-[#58CC02] text-white px-2.5 py-0.5 rounded-lg">
              {current.cipherChar}
            </span>
          </div>
          <div className="text-xs font-mono font-bold text-[#555555]">
            Cᵢ = (Pᵢ + Kᵢ) mod 26
          </div>
        </div>
      )}

      {/* Keystream Alignment Table */}
      <div className="bg-white rounded-2xl border-2 border-[#E5E5E5] p-4 space-y-2">
        <p className="text-xs font-black uppercase text-[#777777]">
          Keystream Alignment (Click any column to inspect)
        </p>
        <div className="flex flex-wrap gap-1.5 font-mono">
          {steps.map((s, idx) => {
            const revealed = idx <= activeIdx;
            const isCurr = idx === activeIdx;
            return (
              <div
                key={idx}
                onClick={() => {
                  setIsPlaying(false);
                  setActiveIdx(idx);
                }}
                className={`cursor-pointer px-2 py-1.5 rounded-xl border-2 text-center min-w-[32px] transition-all ${
                  isCurr
                    ? "border-[#1CB0F6] bg-[#E8F7FF] scale-105 shadow-sm"
                    : revealed
                    ? "border-[#58CC02] bg-[#FAFFF5]"
                    : "border-[#E5E5E5] bg-[#F7F8FA] opacity-60"
                }`}
              >
                <div className="text-[11px] font-bold text-[#3C3C3C]">{s.plainChar}</div>
                <div className="text-[11px] font-bold text-[#E68600]">{s.keyChar}</div>
                <div className="text-xs font-black text-[#46A302] border-t border-[#E5E5E5] mt-0.5 pt-0.5">
                  {revealed ? s.cipherChar : "?"}
                </div>
              </div>
            );
          })}
        </div>
        <div className="pt-2 border-t border-[#EEEEEE] flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-extrabold text-[#777777]">Ciphertext:</span>
          <span className="font-mono font-black text-sm text-[#46A302] bg-[#EAFFDB] px-3 py-1 rounded-xl break-all">
            {output}
          </span>
        </div>
      </div>

      {/* Mini Vigenere Tableau Highlight */}
      {current && (
        <div className="bg-white rounded-2xl border-2 border-[#E5E5E5] p-4 overflow-x-auto">
          <p className="text-xs font-black uppercase text-[#777777] mb-2">
            Vigenère Tableau Row &ldquo;{current.keyChar}&rdquo; (Key = {current.keyNum})
          </p>
          <div className="min-w-[650px] grid grid-cols-26 gap-1 font-mono text-[11px]">
            {ALPHABET.split("").map((pCh, colIdx) => {
              const shifted = ALPHABET[(colIdx + current.keyNum) % 26];
              const isHit = colIdx === current.plainNum;
              return (
                <div
                  key={pCh}
                  className={`rounded-lg p-1 text-center transition-all ${
                    isHit
                      ? "bg-[#58CC02] text-white font-black scale-110 shadow"
                      : "bg-[#F7F8FA] text-[#555555]"
                  }`}
                >
                  <div className="text-[9px] opacity-70">{pCh}</div>
                  <div>{shifted}</div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
