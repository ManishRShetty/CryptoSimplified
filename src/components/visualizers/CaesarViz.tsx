"use client";

import React, { useState, useEffect } from "react";
import { ALPHABET, runCaesar } from "@/lib/crypto";
import { Play, Pause, RotateCcw, SkipForward, ShieldAlert } from "lucide-react";

export function CaesarViz() {
  const [plaintext, setPlaintext] = useState("MEET ME AFTER THE TOGA PARTY");
  const [shift, setShift] = useState(3);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showBruteForce, setShowBruteForce] = useState(false);

  const { steps, ciphertext } = runCaesar(plaintext, shift);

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
    }, 550);
    return () => clearInterval(timer);
  }, [isPlaying, steps.length]);

  const currentStep = steps[Math.min(activeIdx, Math.max(steps.length - 1, 0))];

  return (
    <div className="space-y-5">
      {/* Controls */}
      <div className="bg-[#F7F8FA] rounded-2xl p-4 border-2 border-[#E5E5E5] grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2">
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
            Shift Key (k = {shift})
          </label>
          <input
            type="range"
            min={1}
            max={25}
            value={shift}
            onChange={(e) => {
              setShift(Number(e.target.value));
              setActiveIdx(0);
            }}
            className="w-full accent-[#58CC02] cursor-pointer mt-2"
          />
        </div>
      </div>

      {/* Animation Playback Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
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

        <button
          onClick={() => setShowBruteForce(!showBruteForce)}
          className={`px-4 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 cursor-pointer border-b-4 transition ${
            showBruteForce
              ? "bg-[#FF4B4B] border-[#D93838] text-white"
              : "bg-[#FFF0F0] border-[#FFCECE] text-[#FF4B4B]"
          }`}
        >
          <ShieldAlert className="w-4 h-4" />
          {showBruteForce ? "Hide Brute-Force Attack" : "Run Brute-Force Attack (25 Keys)"}
        </button>
      </div>

      {/* Sliding Alphabet Strip */}
      <div className="bg-white rounded-2xl border-2 border-[#E5E5E5] p-4 overflow-x-auto">
        <p className="text-xs font-black uppercase text-[#777777] mb-2">
          Sliding Alphabet Strip (Shift +{shift} mod 26)
        </p>
        <div className="min-w-[680px] space-y-1.5 font-mono text-xs">
          <div className="grid grid-cols-26 gap-1">
            {ALPHABET.split("").map((ch, i) => {
              const isSelected = currentStep && !currentStep.isSpace && currentStep.plainNum === i;
              return (
                <div
                  key={`p-${ch}`}
                  className={`h-8 rounded-lg flex flex-col items-center justify-center font-bold transition-all ${
                    isSelected
                      ? "bg-[#1CB0F6] text-white scale-110 shadow"
                      : "bg-[#F0F2F5] text-[#4B4B4B]"
                  }`}
                >
                  <span>{ch}</span>
                </div>
              );
            })}
          </div>
          <div className="grid grid-cols-26 gap-1 text-center text-[10px] font-bold text-[#999]">
            {ALPHABET.split("").map((_, i) => (
              <div key={`n-${i}`}>{i}</div>
            ))}
          </div>
          <div className="grid grid-cols-26 gap-1">
            {ALPHABET.split("").map((_, i) => {
              const shiftedChar = ALPHABET[(i + shift) % 26];
              const isSelected = currentStep && !currentStep.isSpace && currentStep.plainNum === i;
              return (
                <div
                  key={`c-${i}`}
                  className={`h-8 rounded-lg flex items-center justify-center font-black transition-all ${
                    isSelected
                      ? "bg-[#58CC02] text-white scale-110 shadow"
                      : "bg-[#EAFFDB] text-[#46A302]"
                  }`}
                >
                  {shiftedChar}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Step-by-Step Math Callout */}
      {currentStep && (
        <div className="bg-[#E8F7FF] border-2 border-[#BCE8FF] rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-sm font-extrabold text-[#1899D6]">
            {currentStep.isSpace ? (
              <span>Space / symbol &ldquo;{currentStep.plainChar}&rdquo; stays unchanged</span>
            ) : (
              <span>
                Step {activeIdx + 1}: &ldquo;{currentStep.plainChar}&rdquo; ({currentStep.plainNum}) +{" "}
                {shift} = {currentStep.plainNum! + shift} ≡{" "}
                <span className="text-[#46A302]">{currentStep.shiftedNum} (mod 26)</span> →{" "}
                <span className="px-2 py-0.5 rounded-lg bg-[#58CC02] text-white font-mono">
                  {currentStep.cipherChar}
                </span>
              </span>
            )}
          </div>
          <div className="text-xs font-mono font-bold text-[#4B4B4B]">
            E(k, p) = (p + {shift}) mod 26
          </div>
        </div>
      )}

      {/* Live Character Stream */}
      <div className="bg-white rounded-2xl border-2 border-[#E5E5E5] p-4 space-y-2">
        <p className="text-xs font-black uppercase text-[#777777]">
          Live Encryption Stream
        </p>
        <div className="flex flex-wrap gap-1.5 font-mono">
          {steps.map((s, idx) => {
            const revealed = idx <= activeIdx;
            const isCurrent = idx === activeIdx;
            return (
              <div
                key={idx}
                onClick={() => {
                  setIsPlaying(false);
                  setActiveIdx(idx);
                }}
                className={`cursor-pointer px-2 py-1.5 rounded-xl border-2 text-center min-w-[30px] transition-all ${
                  isCurrent
                    ? "border-[#1CB0F6] bg-[#E8F7FF] scale-105"
                    : revealed
                    ? "border-[#58CC02] bg-[#FAFFF5]"
                    : "border-[#E5E5E5] bg-[#F7F8FA] opacity-60"
                }`}
              >
                <div className="text-[11px] font-bold text-[#777777]">
                  {s.isSpace ? "␣" : s.plainChar}
                </div>
                <div className="text-xs font-black text-[#46A302]">
                  {revealed ? (s.isSpace ? "␣" : s.cipherChar) : "?"}
                </div>
              </div>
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

      {/* Brute Force Cascade */}
      {showBruteForce && (
        <div className="bg-[#FFF5F5] border-2 border-[#FFCECE] rounded-2xl p-4 space-y-2 animate-pop-in">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-black text-[#D93838]">
              Brute-Force Attack: Testing All 25 Shifts on &ldquo;{ciphertext}&rdquo;
            </h4>
            <span className="text-xs font-bold text-[#D93838]">Only 25 keys!</span>
          </div>
          <div className="max-h-56 overflow-y-auto space-y-1 pr-1 font-mono text-xs">
            {Array.from({ length: 25 }, (_, i) => i + 1).map((k) => {
              const attempt = runCaesar(ciphertext, 26 - k).ciphertext;
              const isMatch = k === shift;
              return (
                <div
                  key={k}
                  className={`flex items-center justify-between px-3 py-1.5 rounded-xl ${
                    isMatch
                      ? "bg-[#58CC02] text-white font-black"
                      : "bg-white text-[#555555] border border-[#FFE0E0]"
                  }`}
                >
                  <span>k = {k.toString().padStart(2, "0")}</span>
                  <span className="truncate ml-3">
                    {attempt} {isMatch ? "← CRACKED! ✓" : ""}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
