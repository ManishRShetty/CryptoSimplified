"use client";

import React, { useState, useEffect } from "react";
import confetti from "canvas-confetti";
import { ExamQuestion } from "@/data/questions";
import { playTone } from "@/lib/sound";
import { buildVoiceoverScript, speakVoiceover, stopVoiceover } from "@/lib/voiceover";
import { X, Sparkles, BookOpen, Trophy, CheckCircle2, ArrowRight, Volume2, Square } from "lucide-react";

import { CaesarViz } from "./visualizers/CaesarViz";
import { VigenereViz } from "./visualizers/VigenereViz";
import { PlayfairViz } from "./visualizers/PlayfairViz";
import { HillCipherViz } from "./visualizers/HillCipherViz";
import { MonoalphabeticViz } from "./visualizers/MonoalphabeticViz";
import { NetworkModelViz } from "./visualizers/NetworkModelViz";
import { StegoViz } from "./visualizers/StegoViz";
import { OtpXorViz } from "./visualizers/OtpXorViz";
import { FeistelViz } from "./visualizers/FeistelViz";
import { DesViz } from "./visualizers/DesViz";

interface LessonModalProps {
  question: ExamQuestion;
  isCompleted: boolean;
  soundEnabled: boolean;
  onClose: () => void;
  onComplete: (questionId: number, xpEarned: number) => void;
}

type LessonTab = "visualizer" | "notes" | "quiz";

export function LessonModal({
  question,
  isCompleted,
  soundEnabled,
  onClose,
  onComplete,
}: LessonModalProps) {
  const [tab, setTab] = useState<LessonTab>("visualizer");
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceRate, setVoiceRate] = useState<number>(1);

  useEffect(() => {
    return () => {
      stopVoiceover();
    };
  }, []);

  const handleToggleVoiceover = () => {
    if (isSpeaking) {
      stopVoiceover();
      setIsSpeaking(false);
    } else {
      const script = buildVoiceoverScript(question);
      speakVoiceover(
        script,
        voiceRate,
        () => setIsSpeaking(true),
        () => setIsSpeaking(false)
      );
    }
  };

  const currentQuiz = question.quiz[quizIdx];

  const renderVisualizer = () => {
    switch (question.visualizer) {
      case "caesar":
        return <CaesarViz />;
      case "vigenere":
        return <VigenereViz />;
      case "playfair-eng":
        return <PlayfairViz defaultKeyword="ENGINEERING" defaultPlaintext="COMPUTER" />;
      case "playfair-monarchy":
        return <PlayfairViz defaultKeyword="MONARCHY" defaultPlaintext="INSTRUMENT" />;
      case "hill-2x2":
        return <HillCipherViz mode="2x2" />;
      case "hill-3x3":
        return <HillCipherViz mode="3x3" />;
      case "monoalphabetic":
        return <MonoalphabeticViz />;
      case "network-model":
        return <NetworkModelViz variant="network" />;
      case "symmetric-model":
        return <NetworkModelViz variant="symmetric" />;
      case "steganography":
        return <StegoViz />;
      case "otp-xor":
        return <OtpXorViz />;
      case "feistel":
        return <FeistelViz />;
      case "des":
        return <DesViz />;
      default:
        return null;
    }
  };

  const handleCheckAnswer = () => {
    if (selectedOpt === null) return;
    setChecked(true);
    if (selectedOpt === currentQuiz.correctIndex) {
      playTone("success", soundEnabled);
    } else {
      playTone("error", soundEnabled);
    }
  };

  const handleNextQuiz = () => {
    if (quizIdx < question.quiz.length - 1) {
      setQuizIdx(quizIdx + 1);
      setSelectedOpt(null);
      setChecked(false);
    } else {
      setQuizFinished(true);
      playTone("complete", soundEnabled);
      confetti({
        particleCount: 70,
        spread: 65,
        origin: { y: 0.7 },
      });
      onComplete(question.id, isCompleted ? 0 : question.xp);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-4xl rounded-3xl border-2 border-[#E5E5E5] shadow-2xl overflow-hidden my-auto max-h-[94vh] flex flex-col animate-pop-in">
        {/* Modal Header */}
        <div className="px-5 py-4 border-b-2 border-[#E5E5E5] flex items-start justify-between gap-3 bg-[#FAFAFA]">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#E8F7FF] border-b-4 border-[#BCE8FF] flex items-center justify-center text-2xl shrink-0">
              {question.emoji}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2 py-0.5 rounded-lg bg-[#3C3C3C] text-white text-[10px] font-black">
                  Q#{question.id}
                </span>
                <span className="text-[11px] font-extrabold text-[#1899D6]">
                  {question.tag}
                </span>
                {isCompleted && (
                  <span className="px-2 py-0.5 rounded-lg bg-[#EAFFDB] text-[#46A302] text-[10px] font-black">
                    ✓ MASTERED
                  </span>
                )}
              </div>
              <h3 className="text-base sm:text-lg font-black text-[#3C3C3C] mt-0.5">
                {question.shortTitle}
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="btn-duo-white p-2 rounded-xl cursor-pointer shrink-0"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Exact Exam Prompt Banner */}
        <div className="px-5 py-2.5 bg-[#FFFBEA] border-b border-[#FFE89E] text-xs font-bold text-[#665000]">
          <span className="font-black uppercase text-[#B38600] mr-1.5">Exam Question:</span>
          {question.fullPrompt}
        </div>

        {/* Voiceover Tutor Bar */}
        <div className="px-5 py-2 bg-[#F0F9FF] border-b border-[#D6EEFF] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              onClick={handleToggleVoiceover}
              className={`cursor-pointer px-3 py-1.5 rounded-xl text-xs font-black flex items-center gap-1.5 border-b-3 transition ${
                isSpeaking
                  ? "bg-[#FF4B4B] border-[#D93838] text-white"
                  : "bg-[#1CB0F6] border-[#1899D6] text-white"
              }`}
            >
              {isSpeaking ? (
                <>
                  <Square className="w-3.5 h-3.5 fill-current" /> Stop Voiceover
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5" /> Listen to Tutor Explanation
                </>
              )}
            </button>
            {isSpeaking && (
              <span className="text-[11px] font-black text-[#1899D6] animate-pulse">
                🦉 Explaining concept...
              </span>
            )}
          </div>

          <div className="flex items-center gap-1">
            <span className="text-[10px] font-black uppercase text-[#777777] mr-1">
              Speed:
            </span>
            {[0.9, 1, 1.25].map((r) => (
              <button
                key={r}
                onClick={() => {
                  setVoiceRate(r);
                  if (isSpeaking) {
                    const script = buildVoiceoverScript(question);
                    speakVoiceover(
                      script,
                      r,
                      () => setIsSpeaking(true),
                      () => setIsSpeaking(false)
                    );
                  }
                }}
                className={`cursor-pointer px-2 py-1 rounded-lg text-[10px] font-black transition ${
                  voiceRate === r
                    ? "bg-[#1CB0F6] text-white"
                    : "bg-white text-[#555555] border border-[#DCDCDC]"
                }`}
              >
                {r}x
              </button>
            ))}
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="px-5 pt-3 pb-2 border-b border-[#EEEEEE] flex flex-wrap items-center justify-between gap-2 bg-white">
          <div className="flex gap-2">
            <button
              onClick={() => {
                playTone("click", soundEnabled);
                setTab("visualizer");
              }}
              className={`cursor-pointer px-3.5 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 transition ${
                tab === "visualizer"
                  ? "bg-[#1CB0F6] text-white border-b-3 border-[#1899D6]"
                  : "bg-[#F0F2F5] text-[#555555]"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" /> Interactive Visualizer
            </button>
            <button
              onClick={() => {
                playTone("click", soundEnabled);
                setTab("notes");
              }}
              className={`cursor-pointer px-3.5 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 transition ${
                tab === "notes"
                  ? "bg-[#CE82FF] text-white border-b-3 border-[#A555D9]"
                  : "bg-[#F0F2F5] text-[#555555]"
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" /> Exam Notes
            </button>
            <button
              onClick={() => {
                playTone("click", soundEnabled);
                setTab("quiz");
              }}
              className={`cursor-pointer px-3.5 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 transition ${
                tab === "quiz"
                  ? "bg-[#58CC02] text-white border-b-3 border-[#46A302]"
                  : "bg-[#F0F2F5] text-[#555555]"
              }`}
            >
              <Trophy className="w-3.5 h-3.5" /> Boss Quiz (+{question.xp} XP)
            </button>
          </div>

          {!isCompleted && (
            <button
              onClick={() => {
                playTone("complete", soundEnabled);
                onComplete(question.id, question.xp);
              }}
              className="text-xs font-black text-[#46A302] hover:underline cursor-pointer"
            >
              Quick Mark Done ✓
            </button>
          )}
        </div>

        {/* Scrollable Body */}
        <div className="p-5 overflow-y-auto flex-1">
          {tab === "visualizer" && renderVisualizer()}

          {tab === "notes" && (
            <div className="space-y-4 animate-pop-in">
              <div className="bg-[#E8F7FF] border-2 border-[#BCE8FF] rounded-2xl p-4">
                <div className="text-xs font-black uppercase text-[#1899D6] mb-1">
                  Core Exam Takeaway
                </div>
                <p className="text-sm font-extrabold text-[#3C3C3C]">
                  {question.examNotes.keyIdea}
                </p>
              </div>

              <div className="bg-white border-2 border-[#E5E5E5] rounded-2xl p-4 space-y-2.5">
                <div className="text-xs font-black uppercase text-[#777777]">
                  Key Points to Write in Exam
                </div>
                <ul className="space-y-2 text-sm font-bold text-[#4B4B4B] list-disc pl-5">
                  {question.examNotes.points.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>

              {question.examNotes.formulas && (
                <div className="bg-[#EAFFDB] border-2 border-[#BCEF9E] rounded-2xl p-4 space-y-1.5">
                  <div className="text-xs font-black uppercase text-[#46A302]">
                    Equations & Quick Checks
                  </div>
                  {question.examNotes.formulas.map((f, i) => (
                    <div
                      key={i}
                      className="font-mono font-black text-xs sm:text-sm text-[#3C3C3C] bg-white px-3 py-2 rounded-xl border border-[#BCEF9E]"
                    >
                      {f}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === "quiz" && (
            <div className="max-w-xl mx-auto py-4 space-y-5 animate-pop-in">
              {quizFinished ? (
                <div className="text-center space-y-4 py-6">
                  <div className="text-6xl">🏆</div>
                  <h4 className="text-2xl font-black text-[#58CC02]">
                    Quest Complete!
                  </h4>
                  <p className="text-sm font-bold text-[#777777]">
                    You mastered <strong>{question.shortTitle}</strong> and earned{" "}
                    <span className="text-[#1CB0F6] font-black">+{question.xp} XP</span>!
                  </p>
                  <button
                    onClick={onClose}
                    className="btn-duo-green px-6 py-3 rounded-2xl text-sm font-black cursor-pointer"
                  >
                    Back to Quest Map
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between text-xs font-black text-[#777777]">
                    <span>
                      Question {quizIdx + 1} of {question.quiz.length}
                    </span>
                    <span className="text-[#FFC800]">+{question.xp} XP Reward</span>
                  </div>

                  <h4 className="text-lg font-black text-[#3C3C3C]">
                    {currentQuiz.prompt}
                  </h4>

                  <div className="space-y-2.5">
                    {currentQuiz.options.map((opt, idx) => {
                      const isSel = selectedOpt === idx;
                      const isCorrect = idx === currentQuiz.correctIndex;
                      let style =
                        "bg-white border-[#E5E5E5] hover:border-[#1CB0F6] text-[#3C3C3C]";
                      if (checked) {
                        if (isCorrect) {
                          style = "bg-[#EAFFDB] border-[#58CC02] text-[#46A302]";
                        } else if (isSel && !isCorrect) {
                          style = "bg-[#FFF0F0] border-[#FF4B4B] text-[#D93838]";
                        }
                      } else if (isSel) {
                        style = "bg-[#E8F7FF] border-[#1CB0F6] text-[#1899D6]";
                      }

                      return (
                        <button
                          key={idx}
                          disabled={checked}
                          onClick={() => {
                            playTone("click", soundEnabled);
                            setSelectedOpt(idx);
                          }}
                          className={`w-full text-left p-4 rounded-2xl border-2 border-b-4 font-bold text-sm transition cursor-pointer flex items-center gap-3 ${style}`}
                        >
                          <span className="w-7 h-7 rounded-lg bg-[#F0F2F5] flex items-center justify-center font-black text-xs shrink-0 text-[#555555]">
                            {String.fromCharCode(65 + idx)}
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {checked && (
                    <div
                      className={`p-4 rounded-2xl border-2 text-xs font-bold ${
                        selectedOpt === currentQuiz.correctIndex
                          ? "bg-[#EAFFDB] border-[#58CC02] text-[#46A302]"
                          : "bg-[#FFF0F0] border-[#FF4B4B] text-[#D93838]"
                      }`}
                    >
                      <div className="font-black text-sm mb-1 flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4" />
                        {selectedOpt === currentQuiz.correctIndex
                          ? "Awesome! Correct!"
                          : "Not quite — here's why:"}
                      </div>
                      {currentQuiz.explanation}
                    </div>
                  )}

                  <div className="flex justify-end">
                    {!checked ? (
                      <button
                        disabled={selectedOpt === null}
                        onClick={handleCheckAnswer}
                        className="btn-duo-green px-6 py-3 rounded-2xl text-sm font-black cursor-pointer disabled:opacity-40"
                      >
                        Check Answer
                      </button>
                    ) : (
                      <button
                        onClick={handleNextQuiz}
                        className="btn-duo-blue px-6 py-3 rounded-2xl text-sm font-black flex items-center gap-1.5 cursor-pointer"
                      >
                        {quizIdx < question.quiz.length - 1 ? "Next Question" : "Claim XP"}
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
