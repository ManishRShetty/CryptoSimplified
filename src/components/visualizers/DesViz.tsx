"use client";

import React, { useState } from "react";
import { ShieldAlert, Layers, KeyRound, Cpu } from "lucide-react";

type DesTab = "pipeline" | "round" | "keygen" | "strength";

export function DesViz() {
  const [tab, setTab] = useState<DesTab>("pipeline");
  const [activeRound, setActiveRound] = useState(1);

  const shiftAmount = [1, 2, 9, 16].includes(activeRound) ? 1 : 2;

  return (
    <div className="space-y-5">
      {/* Sub-tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: "pipeline", label: "1. Overall Pipeline", icon: Layers },
            { id: "round", label: "2. Round Function F", icon: Cpu },
            { id: "keygen", label: "3. Key Generation", icon: KeyRound },
            { id: "strength", label: "4. Strength of DES", icon: ShieldAlert },
          ] as const
        ).map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`cursor-pointer px-3.5 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 border-b-3 transition ${
                tab === t.id
                  ? "bg-[#CE82FF] border-[#A555D9] text-white"
                  : "bg-[#F0F2F5] border-[#DCDCDC] text-[#555555]"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Tab 1: Overall Pipeline */}
      {tab === "pipeline" && (
        <div className="bg-white rounded-3xl border-2 border-[#E5E5E5] p-5 space-y-4 animate-pop-in">
          <h4 className="text-xs font-black uppercase text-[#777777]">
            DES Encryption Flow (64-Bit Block, 56-Bit Effective Key, 16 Rounds)
          </h4>
          <div className="flex flex-col items-center gap-2 font-mono text-xs">
            <div className="px-5 py-2.5 rounded-2xl bg-[#E8F7FF] border-2 border-[#1CB0F6] font-black text-[#1899D6]">
              64-bit Plaintext
            </div>
            <span className="font-black text-[#999]">↓</span>
            <div className="px-5 py-2.5 rounded-2xl bg-[#F0F2F5] border-2 border-[#DCDCDC] font-black">
              Initial Permutation (IP)
            </div>
            <span className="font-black text-[#999]">↓</span>
            <div className="w-full max-w-md p-4 rounded-2xl bg-[#F7EBFF] border-2 border-[#CE82FF] text-center space-y-2">
              <div className="font-black text-[#A555D9]">
                16 Feistel Rounds (Round {activeRound} / 16)
              </div>
              <input
                type="range"
                min={1}
                max={16}
                value={activeRound}
                onChange={(e) => setActiveRound(Number(e.target.value))}
                className="w-full accent-[#A555D9] cursor-pointer"
              />
              <div className="text-[11px] font-bold text-[#4B4B4B]">
                L_{activeRound} = R_{activeRound - 1} &nbsp;|&nbsp; R_{activeRound} = L_{activeRound - 1} ⊕ F(R_{activeRound - 1}, K_{activeRound})
              </div>
            </div>
            <span className="font-black text-[#999]">↓</span>
            <div className="px-5 py-2.5 rounded-2xl bg-[#FFF4E0] border-2 border-[#FFC800] font-black text-[#E68600]">
              32-bit Swap (L₁₆ ↔ R₁₆)
            </div>
            <span className="font-black text-[#999]">↓</span>
            <div className="px-5 py-2.5 rounded-2xl bg-[#F0F2F5] border-2 border-[#DCDCDC] font-black">
              Inverse Initial Permutation (IP⁻¹)
            </div>
            <span className="font-black text-[#999]">↓</span>
            <div className="px-5 py-2.5 rounded-2xl bg-[#EAFFDB] border-2 border-[#58CC02] font-black text-[#46A302]">
              64-bit Ciphertext
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Round Function F */}
      {tab === "round" && (
        <div className="bg-white rounded-3xl border-2 border-[#E5E5E5] p-5 space-y-4 animate-pop-in">
          <h4 className="text-xs font-black uppercase text-[#777777]">
            Inside DES Mangler / Round Function F(Rᵢ₋₁, Kᵢ)
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-center">
            <div className="p-3.5 rounded-2xl bg-[#E8F7FF] border-2 border-[#BCE8FF]">
              <div className="text-xs font-black text-[#1899D6]">1. Expansion (E)</div>
              <div className="font-mono font-black text-sm mt-1">32 → 48 bits</div>
              <p className="text-[11px] font-bold text-[#555] mt-1">
                Duplicates edge bits to match 48-bit subkey Kᵢ
              </p>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#FFF4E0] border-2 border-[#FFE0A3]">
              <div className="text-xs font-black text-[#E68600]">2. Key Mixing</div>
              <div className="font-mono font-black text-sm mt-1">48 ⊕ 48 bits</div>
              <p className="text-[11px] font-bold text-[#555] mt-1">
                XORs expanded R with 48-bit round subkey Kᵢ
              </p>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#F7EBFF] border-2 border-[#E4C2FF]">
              <div className="text-xs font-black text-[#A555D9]">3. 8 S-Boxes</div>
              <div className="font-mono font-black text-sm mt-1">48 → 32 bits</div>
              <p className="text-[11px] font-bold text-[#555] mt-1">
                Each S-box takes 6 bits (outer 2=row, inner 4=col) → 4 bits
              </p>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#EAFFDB] border-2 border-[#BCEF9E]">
              <div className="text-xs font-black text-[#46A302]">4. P-Box</div>
              <div className="font-mono font-black text-sm mt-1">32 → 32 bits</div>
              <p className="text-[11px] font-bold text-[#555] mt-1">
                Permutes bits for Diffusion across next round
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Key Generation */}
      {tab === "keygen" && (
        <div className="bg-white rounded-3xl border-2 border-[#E5E5E5] p-5 space-y-4 animate-pop-in">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-black uppercase text-[#777777]">
              DES Key Schedule (64-bit Key → 16 × 48-bit Subkeys)
            </h4>
            <span className="text-xs font-black text-[#A555D9]">
              Round {activeRound}: Left Shift = {shiftAmount} bit{shiftAmount > 1 ? "s" : ""}
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={16}
            value={activeRound}
            onChange={(e) => setActiveRound(Number(e.target.value))}
            className="w-full accent-[#CE82FF] cursor-pointer"
          />
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-center text-xs">
            <div className="p-3 rounded-2xl bg-[#F7F8FA] border-2 border-[#E5E5E5]">
              <div className="font-black">64-bit Input Key</div>
              <div className="text-[11px] font-bold text-[#777] mt-1">56 key + 8 parity bits</div>
            </div>
            <div className="p-3 rounded-2xl bg-[#E8F7FF] border-2 border-[#BCE8FF]">
              <div className="font-black text-[#1899D6]">PC-1 (64 → 56)</div>
              <div className="text-[11px] font-bold text-[#555] mt-1">Drops parity, splits C₀ & D₀ (28 bits each)</div>
            </div>
            <div className="p-3 rounded-2xl bg-[#FFF4E0] border-2 border-[#FFE0A3]">
              <div className="font-black text-[#E68600]">Left Circular Shift</div>
              <div className="text-[11px] font-bold text-[#555] mt-1">1 bit in rounds 1,2,9,16; 2 bits in others</div>
            </div>
            <div className="p-3 rounded-2xl bg-[#EAFFDB] border-2 border-[#BCEF9E]">
              <div className="font-black text-[#46A302]">PC-2 (56 → 48)</div>
              <div className="text-[11px] font-bold text-[#555] mt-1">Selects 48-bit subkey K_{activeRound}</div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Strength of DES */}
      {tab === "strength" && (
        <div className="bg-[#FFF5F5] rounded-3xl border-2 border-[#FFCECE] p-5 space-y-3 animate-pop-in">
          <h4 className="text-sm font-black text-[#D93838]">
            Strength & Limitations of DES (Exam Points)
          </h4>
          <ul className="space-y-2 text-xs font-bold text-[#4B4B4B] list-disc pl-5">
            <li>
              <strong>56-bit Key Size:</strong> Total keyspace is 2⁵⁶ ≈ 7.2 × 10¹⁶ keys — too small against modern parallel hardware.
            </li>
            <li>
              <strong>Brute-Force Broken:</strong> In 1998, EFF&apos;s &ldquo;Deep Crack&rdquo; broke DES in under 24 hours.
            </li>
            <li>
              <strong>Timing & Differential Cryptanalysis:</strong> DES S-boxes were actually designed to resist differential cryptanalysis, but key length remained the fatal flaw.
            </li>
            <li>
              <strong>Successor:</strong> Replaced by <strong>Triple DES (3DES)</strong> (112/168-bit effective key) and later <strong>AES</strong> (128/192/256-bit).
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
