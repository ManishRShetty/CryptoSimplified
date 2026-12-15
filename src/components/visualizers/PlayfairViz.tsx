"use client";

import React, { useState, useEffect } from "react";
import { runPlayfair } from "@/lib/crypto";
import { Play, Pause, RotateCcw, SkipForward } from "lucide-react";

interface PlayfairVizProps {
  defaultKeyword: string;
  defaultPlaintext: string;
}

export function PlayfairViz({
  defaultKeyword,
  defaultPlaintext,
}: PlayfairVizProps) {
  const [keyword, setKeyword] = useState(defaultKeyword);
  const [plaintext, setPlaintext] = useState(defaultPlaintext);
  const [activePair, setActivePair] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const { grid, steps, ciphertext } = runPlayfair(keyword, plaintext);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setActivePair((prev) => {
        if (prev >= steps.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1100);
    return () => clearInterval(timer);
  }, [isPlaying, steps.length]);

  const current = steps[Math.min(activePair, Math.max(steps.length - 1, 0))];

  const ruleBadge = (rule: string) => {
    if (rule === "SAME_ROW")
      return {
        label: "Same Row → Shift Right (+1 col)",
        bg: "bg-[#E8F7FF] text-[#1899D6] border-[#BCE8FF]",
      };
    if (rule === "SAME_COL")
      return {
        label: "Same Column → Shift Down (+1 row)",
        bg: "bg-[#F7EBFF] text-[#A555D9] border-[#E4C2FF]",
      };
    return {
      label: "Rectangle → Swap Columns",
      bg: "bg-[#FFF4E0] text-[#E68600] border-[#FFE0A3]",
    };
  };

  return (
    <div className="space-y-5">
      {/* Inputs */}
      <div className="bg-[#F7F8FA] rounded-2xl p-4 border-2 border-[#E5E5E5] grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-black uppercase text-[#777777] mb-1">
            Keyword
          </label>
          <input
            type="text"
            value={keyword}
            onChange={(e) => {
              setKeyword(e.target.value.toUpperCase());
              setActivePair(0);
              setIsPlaying(false);
            }}
            className="w-full px-3 py-2 rounded-xl border-2 border-[#DCDCDC] bg-white font-mono font-bold text-sm focus:border-[#1CB0F6] outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-black uppercase text-[#777777] mb-1">
            Plaintext
          </label>
          <input
            type="text"
            value={plaintext}
            onChange={(e) => {
              setPlaintext(e.target.value.toUpperCase());
              setActivePair(0);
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
            if (activePair >= steps.length - 1) setActivePair(0);
            setIsPlaying(!isPlaying);
          }}
          className="btn-duo-green px-4 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 cursor-pointer"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          {isPlaying ? "Pause" : "Animate Pairs"}
        </button>
        <button
          onClick={() => {
            setIsPlaying(false);
            setActivePair((p) => Math.min(p + 1, steps.length - 1));
          }}
          className="btn-duo-white px-3 py-2 rounded-xl text-xs font-black flex items-center gap-1 cursor-pointer"
        >
          <SkipForward className="w-4 h-4" /> Next Pair
        </button>
        <button
          onClick={() => {
            setIsPlaying(false);
            setActivePair(0);
          }}
          className="btn-duo-white px-3 py-2 rounded-xl text-xs font-black flex items-center gap-1 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" /> Reset
        </button>
      </div>

      {/* Main Grid + Step Explanation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* 5x5 Matrix */}
        <div className="lg:col-span-6 bg-white rounded-2xl border-2 border-[#E5E5E5] p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-black uppercase text-[#777777]">
              5×5 Playfair Key Matrix
            </span>
            <div className="flex items-center gap-2 text-[10px] font-black">
              <span className="px-2 py-0.5 rounded bg-[#1CB0F6] text-white">Input</span>
              <span className="px-2 py-0.5 rounded bg-[#58CC02] text-white">Output</span>
            </div>
          </div>

          <div className="grid grid-cols-5 gap-2 max-w-[320px] mx-auto">
            {grid.map((row, r) =>
              row.map((cell, c) => {
                const isInA = current && current.posA[0] === r && current.posA[1] === c;
                const isInB = current && current.posB[0] === r && current.posB[1] === c;
                const isOutA = current && current.outPosA[0] === r && current.outPosA[1] === c;
                const isOutB = current && current.outPosB[0] === r && current.outPosB[1] === c;

                const isIn = isInA || isInB;
                const isOut = isOutA || isOutB;

                let cellStyle =
                  "bg-[#F7F8FA] border-[#E5E5E5] text-[#3C3C3C]";
                if (isIn && isOut) {
                  cellStyle =
                    "bg-[#FFC800] border-[#E6B400] text-white scale-105 shadow-md";
                } else if (isIn) {
                  cellStyle =
                    "bg-[#1CB0F6] border-[#1899D6] text-white scale-105 shadow-md";
                } else if (isOut) {
                  cellStyle =
                    "bg-[#58CC02] border-[#46A302] text-white scale-105 shadow-md";
                }

                return (
                  <div
                    key={`${r}-${c}`}
                    className={`aspect-square rounded-xl border-2 border-b-4 flex flex-col items-center justify-center font-mono font-black text-base transition-all duration-300 ${cellStyle}`}
                  >
                    <span>{cell === "I" ? "I/J" : cell}</span>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Digraph Steps List */}
        <div className="lg:col-span-6 space-y-3">
          {current && (
            <div
              className={`rounded-2xl border-2 p-4 ${ruleBadge(current.rule).bg}`}
            >
              <div className="text-xs font-black uppercase tracking-wide mb-1">
                Active Pair #{current.pairIndex + 1}
              </div>
              <div className="text-lg font-black flex items-center gap-2">
                <span className="font-mono bg-[#1CB0F6] text-white px-2.5 py-0.5 rounded-lg">
                  {current.a}
                  {current.b}
                </span>
                <span>→</span>
                <span className="font-mono bg-[#58CC02] text-white px-2.5 py-0.5 rounded-lg">
                  {current.outA}
                  {current.outB}
                </span>
              </div>
              <p className="text-xs font-extrabold mt-2">
                {ruleBadge(current.rule).label}
              </p>
              <p className="text-[11px] font-bold opacity-80 mt-1">
                {current.a}({current.posA[0]},{current.posA[1]}) → {current.outA}({current.outPosA[0]},{current.outPosA[1]}) &nbsp;|&nbsp;{" "}
                {current.b}({current.posB[0]},{current.posB[1]}) → {current.outB}({current.outPosB[0]},{current.outPosB[1]})
              </p>
            </div>
          )}

          <div className="bg-white rounded-2xl border-2 border-[#E5E5E5] p-4 space-y-2">
            <p className="text-xs font-black uppercase text-[#777777]">
              All Digraph Pairs
            </p>
            <div className="flex flex-wrap gap-2">
              {steps.map((s, idx) => {
                const isCurr = idx === activePair;
                const revealed = idx <= activePair;
                return (
                  <button
                    key={idx}
                    onClick={() => {
                      setIsPlaying(false);
                      setActivePair(idx);
                    }}
                    className={`cursor-pointer px-3 py-2 rounded-xl border-2 font-mono text-xs transition-all ${
                      isCurr
                        ? "border-[#1CB0F6] bg-[#E8F7FF] scale-105"
                        : revealed
                        ? "border-[#58CC02] bg-[#FAFFF5]"
                        : "border-[#E5E5E5] bg-[#F7F8FA] opacity-60"
                    }`}
                  >
                    <div className="font-bold text-[#555555]">
                      {s.a}
                      {s.b}
                    </div>
                    <div className="font-black text-[#46A302]">
                      {revealed ? `${s.outA}${s.outB}` : "??"}
                    </div>
                  </button>
                );
              })}
            </div>
            <div className="pt-2 border-t border-[#EEEEEE] flex items-center justify-between">
              <span className="text-xs font-extrabold text-[#777777]">
                Final Ciphertext:
              </span>
              <span className="font-mono font-black text-sm text-[#46A302] bg-[#EAFFDB] px-3 py-1 rounded-xl">
                {ciphertext}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
