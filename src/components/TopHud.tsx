"use client";

import React from "react";
import { Flame, Zap, Volume2, VolumeX, BookOpen, Trophy } from "lucide-react";

interface TopHudProps {
  completedCount: number;
  totalCount: number;
  xp: number;
  streak: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenCramSheet: () => void;
}

export function TopHud({
  completedCount,
  totalCount,
  xp,
  streak,
  soundEnabled,
  onToggleSound,
  onOpenCramSheet,
}: TopHudProps) {
  const pct = Math.round((completedCount / totalCount) * 100);

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b-2 border-[#E5E5E5]">
      <div className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        {/* Brand */}
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-[#58CC02] border-b-4 border-[#46A302] flex items-center justify-center text-white text-xl shadow-sm animate-float-slow">
            🦉
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-black tracking-tight text-[#3C3C3C] leading-none">
              Crypto<span className="text-[#58CC02]">Quest</span>
            </h1>
            <p className="text-xs font-bold text-[#777777]">
              Module 1 Exam Visualizer
            </p>
          </div>
        </div>

        {/* Center Progress Bar */}
        <div className="hidden md:flex items-center gap-3 flex-1 max-w-xs mx-4">
          <Trophy className="w-5 h-5 text-[#FFC800] shrink-0" />
          <div className="flex-1 h-4 bg-[#E5E5E5] rounded-full overflow-hidden p-0.5">
            <div
              className="h-full bg-[#58CC02] rounded-full transition-all duration-500 ease-out"
              style={{ width: `${Math.max(pct, 4)}%` }}
            />
          </div>
          <span className="text-xs font-extrabold text-[#4B4B4B] whitespace-nowrap">
            {completedCount}/{totalCount} ({pct}%)
          </span>
        </div>

        {/* Right Stats & Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FFF4E0] border-2 border-[#FFE0A3] text-[#FF9600] font-extrabold text-sm"
            title="Study Streak"
          >
            <Flame className="w-4 h-4 fill-[#FF9600]" />
            <span>{streak}</span>
          </div>

          <div
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#E8F7FF] border-2 border-[#BCE8FF] text-[#1CB0F6] font-extrabold text-sm"
            title="Total XP Earned"
          >
            <Zap className="w-4 h-4 fill-[#1CB0F6]" />
            <span>{xp} XP</span>
          </div>

          <button
            onClick={onOpenCramSheet}
            className="btn-duo-white px-3 py-1.5 rounded-xl text-xs sm:text-sm font-extrabold flex items-center gap-1.5 cursor-pointer"
            title="Open Formula Cheat Sheet"
          >
            <BookOpen className="w-4 h-4 text-[#CE82FF]" />
            <span className="hidden sm:inline">Formulas</span>
          </button>

          <button
            onClick={onToggleSound}
            className="btn-duo-white p-2 rounded-xl cursor-pointer"
            title={soundEnabled ? "Mute Sound FX" : "Enable Sound FX"}
            aria-label="Toggle sound"
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 text-[#58CC02]" />
            ) : (
              <VolumeX className="w-4 h-4 text-[#AFAFAF]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Progress Bar */}
      <div className="md:hidden px-4 pb-2.5 flex items-center gap-2">
        <div className="flex-1 h-3 bg-[#E5E5E5] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#58CC02] rounded-full transition-all duration-500"
            style={{ width: `${Math.max(pct, 4)}%` }}
          />
        </div>
        <span className="text-xs font-extrabold text-[#777777]">
          {completedCount}/{totalCount}
        </span>
      </div>
    </header>
  );
}
