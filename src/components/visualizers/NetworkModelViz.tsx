"use client";

import React, { useState, useEffect } from "react";
import { Play, ShieldCheck, ShieldAlert, KeyRound, Lock, Unlock } from "lucide-react";

interface NetworkModelVizProps {
  variant: "network" | "symmetric";
}

export function NetworkModelViz({ variant }: NetworkModelVizProps) {
  const [step, setStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [selectedNode, setSelectedNode] = useState<string>("sender");

  const networkSteps = [
    { id: "sender", title: "1. Sender", desc: "Creates original plaintext message M to send securely." },
    { id: "transform", title: "2. Security Transformation", desc: "Applies encryption / auth using Secret Info (Key K)." },
    { id: "channel", title: "3. Information Channel", desc: "Message travels across untrusted network. Opponent can only see scrambled data!" },
    { id: "ttp", title: "4. Trusted Third Party (TTP)", desc: "Distributes secret keys securely & arbitrates disputes." },
    { id: "receiver", title: "5. Receiver", desc: "Uses Secret Info to invert transformation and recover M." },
  ];

  const symmetricSteps = [
    { id: "plaintext", title: "1. Plaintext (X)", desc: "Original readable message fed into the encryption algorithm." },
    { id: "encrypt", title: "2. Encryption Algorithm (E)", desc: "Performs substitutions & permutations controlled by key K." },
    { id: "key", title: "3. Secret Key (K)", desc: "Shared secretly by sender & receiver; independent of plaintext." },
    { id: "ciphertext", title: "4. Ciphertext (Y = E(K,X))", desc: "Scrambled output transmitted over the insecure channel." },
    { id: "decrypt", title: "5. Decryption Algorithm (D)", desc: "Reverses E using the same key K to recover X = D(K,Y)." },
  ];

  const items = variant === "network" ? networkSteps : symmetricSteps;

  useEffect(() => {
    if (!isAnimating) return;
    const timer = setInterval(() => {
      setStep((prev) => {
        if (prev >= items.length - 1) {
          setIsAnimating(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1100);
    return () => clearInterval(timer);
  }, [isAnimating, items.length]);

  useEffect(() => {
    setSelectedNode(items[step]?.id || items[0].id);
  }, [step, items]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          onClick={() => {
            setStep(0);
            setIsAnimating(true);
          }}
          className="btn-duo-green px-4 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 cursor-pointer"
        >
          <Play className="w-4 h-4" /> Animate Message Flow
        </button>
        <span className="text-xs font-extrabold text-[#777777]">
          Click any node in the diagram to inspect its exam role!
        </span>
      </div>

      {/* Interactive Diagram */}
      <div className="bg-white rounded-3xl border-2 border-[#E5E5E5] p-5 space-y-6">
        {/* Top Row: Main Flow */}
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 items-center">
          {/* Node 1 */}
          <button
            onClick={() => setSelectedNode(items[0].id)}
            className={`cursor-pointer p-3 rounded-2xl border-2 border-b-4 text-center transition-all ${
              selectedNode === items[0].id
                ? "bg-[#E8F7FF] border-[#1CB0F6] scale-105"
                : "bg-[#F7F8FA] border-[#DCDCDC]"
            }`}
          >
            <div className="text-2xl mb-1">🧑‍💻</div>
            <div className="text-xs font-black text-[#3C3C3C]">
              {variant === "network" ? "Sender" : "Plaintext (X)"}
            </div>
          </button>

          {/* Node 2 */}
          <button
            onClick={() => setSelectedNode(items[1].id)}
            className={`cursor-pointer p-3 rounded-2xl border-2 border-b-4 text-center transition-all ${
              selectedNode === items[1].id
                ? "bg-[#EAFFDB] border-[#58CC02] scale-105"
                : "bg-[#F7F8FA] border-[#DCDCDC]"
            }`}
          >
            <Lock className="w-6 h-6 mx-auto mb-1 text-[#58CC02]" />
            <div className="text-xs font-black text-[#3C3C3C]">
              {variant === "network" ? "Security Transform" : "Encrypt E(K, X)"}
            </div>
          </button>

          {/* Node 3 (Channel / Ciphertext) */}
          <button
            onClick={() => setSelectedNode(variant === "network" ? "channel" : "ciphertext")}
            className={`cursor-pointer p-3 rounded-2xl border-2 border-b-4 text-center transition-all ${
              selectedNode === (variant === "network" ? "channel" : "ciphertext")
                ? "bg-[#FFF4E0] border-[#FFC800] scale-105"
                : "bg-[#F7F8FA] border-[#DCDCDC]"
            }`}
          >
            <div className="text-2xl mb-1">📡</div>
            <div className="text-xs font-black text-[#3C3C3C]">
              {variant === "network" ? "Info Channel" : "Ciphertext (Y)"}
            </div>
            <div className="text-[10px] font-mono font-bold text-[#E68600] mt-0.5">
              #x9$kP!
            </div>
          </button>

          {/* Node 4 */}
          <button
            onClick={() => setSelectedNode(variant === "network" ? "receiver" : "decrypt")}
            className={`cursor-pointer p-3 rounded-2xl border-2 border-b-4 text-center transition-all ${
              selectedNode === (variant === "network" ? "receiver" : "decrypt")
                ? "bg-[#EAFFDB] border-[#58CC02] scale-105"
                : "bg-[#F7F8FA] border-[#DCDCDC]"
            }`}
          >
            <Unlock className="w-6 h-6 mx-auto mb-1 text-[#58CC02]" />
            <div className="text-xs font-black text-[#3C3C3C]">
              {variant === "network" ? "Inverse & Receiver" : "Decrypt D(K, Y)"}
            </div>
          </button>

          {/* Node 5 */}
          <div className="p-3 rounded-2xl border-2 border-[#E5E5E5] bg-[#FAFFF5] text-center">
            <div className="text-2xl mb-1">📩</div>
            <div className="text-xs font-black text-[#46A302]">
              {variant === "network" ? "Original Message" : "Recovered X"}
            </div>
          </div>
        </div>

        {/* Bottom Row: TTP / Key & Opponent */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t-2 border-dashed border-[#E5E5E5]">
          <button
            onClick={() => setSelectedNode(variant === "network" ? "ttp" : "key")}
            className={`cursor-pointer p-3.5 rounded-2xl border-2 flex items-center gap-3 text-left transition-all ${
              selectedNode === (variant === "network" ? "ttp" : "key")
                ? "bg-[#F7EBFF] border-[#CE82FF] scale-[1.02]"
                : "bg-[#F7F8FA] border-[#E5E5E5]"
            }`}
          >
            <div className="w-10 h-10 rounded-xl bg-[#CE82FF] text-white flex items-center justify-center shrink-0">
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-black text-[#3C3C3C]">
                {variant === "network"
                  ? "Trusted Third Party (TTP) & Secret Info"
                  : "Secret Key (K)"}
              </div>
              <div className="text-[11px] font-bold text-[#777777]">
                {variant === "network"
                  ? "Distributes keys & arbitrates disputes"
                  : "Shared securely between Sender & Receiver"}
              </div>
            </div>
          </button>

          <div className="p-3.5 rounded-2xl border-2 border-[#FFCECE] bg-[#FFF5F5] flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FF4B4B] text-white flex items-center justify-center shrink-0">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-black text-[#D93838]">
                Opponent / Cryptanalyst
              </div>
              <div className="text-[11px] font-bold text-[#777777]">
                Monitors channel; sees only scrambled ciphertext Y without key K!
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Selected Node Detail Card */}
      <div className="bg-[#E8F7FF] border-2 border-[#BCE8FF] rounded-2xl p-4 flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-[#1CB0F6] shrink-0 mt-0.5" />
        <div>
          <h4 className="text-sm font-black text-[#1899D6]">
            {items.find((i) => i.id === selectedNode)?.title || items[0].title}
          </h4>
          <p className="text-xs font-bold text-[#4B4B4B] mt-0.5">
            {items.find((i) => i.id === selectedNode)?.desc || items[0].desc}
          </p>
        </div>
      </div>
    </div>
  );
}
