"use client";

import React, { useState } from "react";
import { ExamQuestion, UNITS } from "@/data/questions";
import { Check, Sparkles, Calculator, BookText, Play } from "lucide-react";

interface QuestMapProps {
  questions: ExamQuestion[];
  completedIds: number[];
  onSelectQuestion: (q: ExamQuestion) => void;
}

type FilterMode = "all" | "numerical" | "theory" | "todo";

export function QuestMap({
  questions,
  completedIds,
  onSelectQuestion,
}: QuestMapProps) {
  const [filter, setFilter] = useState<FilterMode>("all");

  const filterQuestion = (q: ExamQuestion) => {
    if (filter === "numerical") return q.isNumerical;
    if (filter === "theory") return !q.isNumerical;
    if (filter === "todo") return !completedIds.includes(q.id);
    return true;
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 pb-20">
      {/* Hero Banner */}
      <div className="bg-white rounded-3xl border-2 border-[#E5E5E5] p-5 sm:p-6 mb-6 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAFFDB] text-[#46A302] text-xs font-black uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Exam Ready Mode • 13 Quests
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#3C3C3C]">
            Master Cryptography Step-by-Step
          </h2>
          <p className="text-sm font-semibold text-[#777777] mt-1">
            Click any quest below to watch live animations, play with custom inputs, and earn XP!
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-1.5 shrink-0">
          {(
            [
              { id: "all", label: "All (13)" },
              { id: "numerical", label: "Numericals" },
              { id: "theory", label: "Diagrams & Theory" },
              { id: "todo", label: "Unfinished" },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                filter === f.id
                  ? "bg-[#1CB0F6] text-white border-b-3 border-[#1899D6]"
                  : "bg-[#F0F2F5] text-[#666666] hover:bg-[#E5E7EB]"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Units & Winding Quest Path */}
      <div className="space-y-8">
        {UNITS.map((unit) => {
          const unitQuestions = questions
            .filter((q) => q.unit === unit.id)
            .filter(filterQuestion);

          if (unitQuestions.length === 0) return null;

          return (
            <section key={unit.id} className="space-y-4">
              {/* Unit Header Banner */}
              <div
                className="rounded-3xl p-4 sm:p-5 text-white shadow-sm border-b-4"
                style={{
                  backgroundColor: unit.color,
                  borderBottomColor: unit.darkColor,
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-lg sm:text-xl font-black tracking-tight">
                      {unit.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-bold text-white/90 mt-0.5">
                      {unit.subtitle}
                    </p>
                  </div>
                  <div className="bg-white/20 backdrop-blur px-3 py-1.5 rounded-2xl text-xs font-black whitespace-nowrap">
                    {
                      unitQuestions.filter((q) => completedIds.includes(q.id))
                        .length
                    }
                    /{unitQuestions.length} Done
                  </div>
                </div>
              </div>

              {/* Quest Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {unitQuestions.map((q) => {
                  const isDone = completedIds.includes(q.id);
                  return (
                    <button
                      key={q.id}
                      onClick={() => onSelectQuestion(q)}
                      className={`group text-left bg-white rounded-3xl p-4 sm:p-5 border-2 transition-all cursor-pointer flex items-start gap-4 hover:-translate-y-0.5 ${
                        isDone
                          ? "border-[#58CC02] bg-[#FAFFF5] shadow-[0_4px_0_#58CC02]"
                          : "border-[#E5E5E5] shadow-[0_4px_0_#E5E5E5] hover:border-[#1CB0F6] hover:shadow-[0_4px_0_#1CB0F6]"
                      }`}
                    >
                      {/* Circular Node Icon */}
                      <div className="relative shrink-0">
                        <div
                          className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl border-b-4 transition-transform group-hover:scale-105 ${
                            isDone
                              ? "bg-[#58CC02] border-[#46A302] text-white"
                              : "bg-[#F7F8FA] border-[#DCDCDC]"
                          }`}
                        >
                          {q.emoji}
                        </div>
                        <span className="absolute -top-2 -left-2 px-1.5 py-0.5 rounded-lg bg-[#3C3C3C] text-white text-[10px] font-black">
                          #{q.id}
                        </span>
                        {isDone && (
                          <span className="absolute -bottom-1.5 -right-1.5 w-6 h-6 rounded-full bg-[#FFC800] border-2 border-white flex items-center justify-center text-white shadow">
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                          </span>
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5 mb-1">
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-black uppercase ${
                              q.isNumerical
                                ? "bg-[#FFF4E0] text-[#E68600]"
                                : "bg-[#E8F7FF] text-[#1899D6]"
                            }`}
                          >
                            {q.isNumerical ? (
                              <Calculator className="w-3 h-3" />
                            ) : (
                              <BookText className="w-3 h-3" />
                            )}
                            {q.isNumerical ? "Numerical" : "Concept"}
                          </span>
                          <span className="text-[10px] font-extrabold text-[#888888] truncate">
                            {q.tag}
                          </span>
                        </div>

                        <h4 className="text-base font-black text-[#3C3C3C] group-hover:text-[#1CB0F6] transition-colors">
                          {q.shortTitle}
                        </h4>
                        <p className="text-xs font-semibold text-[#777777] line-clamp-2 mt-1">
                          {q.fullPrompt}
                        </p>

                        <div className="mt-3 flex items-center justify-between">
                          <span className="text-xs font-black text-[#FFC800]">
                            +{q.xp} XP
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 text-xs font-black px-2.5 py-1 rounded-xl ${
                              isDone
                                ? "bg-[#EAFFDB] text-[#46A302]"
                                : "bg-[#E8F7FF] text-[#1CB0F6]"
                            }`}
                          >
                            <Play className="w-3 h-3 fill-current" />
                            {isDone ? "Review" : "Visualize"}
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
