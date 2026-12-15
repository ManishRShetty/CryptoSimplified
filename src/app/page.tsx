"use client";

import React, { useState, useEffect } from "react";
import { QUESTIONS, ExamQuestion } from "@/data/questions";
import { TopHud } from "@/components/TopHud";
import { QuestMap } from "@/components/QuestMap";
import { LessonModal } from "@/components/LessonModal";
import { CramSheetModal } from "@/components/CramSheetModal";
import { playTone } from "@/lib/sound";

const STORAGE_KEY = "cryptoquest_m1_progress_v1";

export default function HomePage() {
  const [completedIds, setCompletedIds] = useState<number[]>([]);
  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(1);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [activeQuestion, setActiveQuestion] = useState<ExamQuestion | null>(null);
  const [showCramSheet, setShowCramSheet] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.completedIds)) setCompletedIds(parsed.completedIds);
        if (typeof parsed.xp === "number") setXp(parsed.xp);
        if (typeof parsed.streak === "number") setStreak(parsed.streak);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const persist = (nextCompleted: number[], nextXp: number, nextStreak: number) => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          completedIds: nextCompleted,
          xp: nextXp,
          streak: nextStreak,
        })
      );
    } catch {
      // Ignore storage errors
    }
  };

  const handleCompleteQuestion = (questionId: number, xpEarned: number) => {
    const alreadyDone = completedIds.includes(questionId);
    const nextCompleted = alreadyDone ? completedIds : [...completedIds, questionId];
    const nextXp = xp + xpEarned;
    const nextStreak = alreadyDone ? streak : streak + 1;

    setCompletedIds(nextCompleted);
    setXp(nextXp);
    setStreak(nextStreak);
    persist(nextCompleted, nextXp, nextStreak);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA]">
      <TopHud
        completedCount={completedIds.length}
        totalCount={QUESTIONS.length}
        xp={xp}
        streak={streak}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled(!soundEnabled)}
        onOpenCramSheet={() => {
          playTone("click", soundEnabled);
          setShowCramSheet(true);
        }}
      />

      <main className="flex-1">
        <QuestMap
          questions={QUESTIONS}
          completedIds={completedIds}
          onSelectQuestion={(q) => {
            playTone("click", soundEnabled);
            setActiveQuestion(q);
          }}
        />
      </main>

      {activeQuestion && (
        <LessonModal
          question={activeQuestion}
          isCompleted={completedIds.includes(activeQuestion.id)}
          soundEnabled={soundEnabled}
          onClose={() => setActiveQuestion(null)}
          onComplete={handleCompleteQuestion}
        />
      )}

      {showCramSheet && (
        <CramSheetModal onClose={() => setShowCramSheet(false)} />
      )}
    </div>
  );
}
