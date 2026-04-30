"use client";

import { useState, useCallback } from "react";
import { HOUSEMATES, HousemateId, Housemate } from "@/lib/types";
import confetti from "canvas-confetti";

interface Props {
  onClose: () => void;
  onSuccess: () => void;
  onSnitchFly: () => void;
}

const QUICK_AMOUNTS = [5, 10, 25, 50];

const elementBtnColors: Record<Housemate["element"], string> = {
  earth: "bg-[#3b6d11] hover:bg-[#4a8a15] border-[#3b6d11] text-white",
  water: "bg-[#185fa5] hover:bg-[#1e74c8] border-[#185fa5] text-white",
  "water-jen": "bg-[#0f6e56] hover:bg-[#14896c] border-[#0f6e56] text-white",
  air: "bg-[#7ab3e0] hover:bg-[#5a9fd0] border-[#7ab3e0] text-[#0a2a4a]",
  fire: "bg-[#d85a30] hover:bg-[#f06c3c] border-[#d85a30] text-white",
};

const elementSelectedColors: Record<Housemate["element"], string> = {
  earth: "ring-4 ring-[#a8d970] ring-offset-2 ring-offset-gray-900 scale-105",
  water: "ring-4 ring-[#7ec8f5] ring-offset-2 ring-offset-gray-900 scale-105",
  "water-jen": "ring-4 ring-[#6ddfc3] ring-offset-2 ring-offset-gray-900 scale-105",
  air: "ring-4 ring-[#185fa5] ring-offset-2 ring-offset-gray-900 scale-105",
  fire: "ring-4 ring-[#ffb07c] ring-offset-2 ring-offset-gray-900 scale-105",
};

export default function GivePointsModal({ onClose, onSuccess, onSnitchFly }: Props) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [giverId, setGiverId] = useState<HousemateId | null>(null);
  const [recipientId, setRecipientId] = useState<HousemateId | null>(null);
  const [amount, setAmount] = useState<number>(10);
  const [customAmount, setCustomAmount] = useState("");
  const [useCustom, setUseCustom] = useState(false);
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fireConfetti = useCallback(() => {
    const colors = ["#ffd700", "#ff6b35", "#4ecdc4", "#45b7d1", "#96ceb4"];
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 },
      colors,
    });
    setTimeout(() => {
      confetti({
        particleCount: 60,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.6 },
        colors,
      });
      confetti({
        particleCount: 60,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.6 },
        colors,
      });
    }, 250);
  }, []);

  const handleSubmit = async () => {
    if (!giverId || !recipientId) return;
    const finalAmount = useCustom ? parseInt(customAmount) : amount;
    if (!finalAmount || finalAmount <= 0) {
      setError("Please enter a valid amount.");
      return;
    }
    if (!description.trim()) {
      setError("Please add a description.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/points", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          recipientId,
          giverId,
          amount: finalAmount,
          description: description.trim(),
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Something went wrong.");
        setLoading(false);
        return;
      }

      fireConfetti();
      onSnitchFly();
      onSuccess();
      onClose();
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative z-10 bg-gray-900 border border-white/10 rounded-3xl p-8 max-w-md w-full shadow-2xl">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-display text-2xl text-[#ffd700]">Give Points ✨</h2>
          <button
            onClick={onClose}
            className="text-white/50 hover:text-white text-2xl leading-none"
          >
            ×
          </button>
        </div>

        {/* Step 1: Who is giving? */}
        {step === 1 && (
          <div>
            <p className="text-white/70 mb-4 text-sm uppercase tracking-wider">I am...</p>
            <div className="grid grid-cols-3 gap-3 mb-6">
              {HOUSEMATES.map((hm) => (
                <button
                  key={hm.id}
                  onClick={() => {
                    setGiverId(hm.id);
                    setStep(2);
                  }}
                  className={`
                    py-3 px-2 rounded-xl font-semibold text-sm transition-all duration-200 border
                    ${elementBtnColors[hm.element]}
                    ${giverId === hm.id ? elementSelectedColors[hm.element] : ""}
                  `}
                >
                  {hm.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Who is receiving? */}
        {step === 2 && (
          <div>
            <p className="text-white/70 mb-1 text-sm uppercase tracking-wider">
              {HOUSEMATES.find((h) => h.id === giverId)?.name} is giving points to...
            </p>
            <div className="grid grid-cols-3 gap-3 mb-6">
              {HOUSEMATES.map((hm) => (
                <button
                  key={hm.id}
                  disabled={hm.id === giverId}
                  onClick={() => {
                    setRecipientId(hm.id);
                    setStep(3);
                  }}
                  className={`
                    py-3 px-2 rounded-xl font-semibold text-sm transition-all duration-200 border
                    ${hm.id === giverId
                      ? "opacity-30 cursor-not-allowed bg-gray-700 border-gray-600 text-gray-400"
                      : elementBtnColors[hm.element]
                    }
                    ${recipientId === hm.id ? elementSelectedColors[hm.element] : ""}
                  `}
                >
                  {hm.name}
                </button>
              ))}
            </div>
            <button
              onClick={() => setStep(1)}
              className="text-white/40 hover:text-white/70 text-sm underline"
            >
              ← Back
            </button>
          </div>
        )}

        {/* Step 3: Amount + description */}
        {step === 3 && (
          <div>
            <p className="text-white/70 mb-4 text-sm">
              <span className="text-[#ffd700] font-bold">{HOUSEMATES.find((h) => h.id === giverId)?.name}</span>
              {" → "}
              <span className="text-[#ffd700] font-bold">{HOUSEMATES.find((h) => h.id === recipientId)?.name}</span>
            </p>

            {/* Amount quick picks */}
            <p className="text-white/70 mb-2 text-sm uppercase tracking-wider">Amount</p>
            <div className="grid grid-cols-4 gap-2 mb-3">
              {QUICK_AMOUNTS.map((a) => (
                <button
                  key={a}
                  onClick={() => {
                    setAmount(a);
                    setUseCustom(false);
                  }}
                  className={`py-2 rounded-xl font-bold text-sm transition-all duration-150
                    ${!useCustom && amount === a
                      ? "bg-[#ffd700] text-black shadow-[0_0_12px_rgba(255,215,0,0.4)]"
                      : "bg-white/10 hover:bg-white/20 text-white"
                    }
                  `}
                >
                  +{a}
                </button>
              ))}
            </div>

            {/* Custom amount */}
            <input
              type="number"
              min="1"
              max="1000"
              placeholder="Custom amount..."
              value={customAmount}
              onFocus={() => setUseCustom(true)}
              onChange={(e) => {
                setCustomAmount(e.target.value);
                setUseCustom(true);
              }}
              className={`w-full bg-white/10 border rounded-xl px-4 py-2 text-white placeholder-white/30 mb-4 outline-none transition-colors
                ${useCustom ? "border-[#ffd700]" : "border-white/10 hover:border-white/20"}
              `}
            />

            {/* Description */}
            <p className="text-white/70 mb-2 text-sm uppercase tracking-wider">What did they do?</p>
            <textarea
              placeholder="e.g. sublettor search, dinner cooking, being awesome..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full bg-white/10 border border-white/10 hover:border-white/20 focus:border-[#ffd700] rounded-xl px-4 py-2 text-white placeholder-white/30 mb-4 outline-none resize-none transition-colors"
            />

            {error && (
              <p className="text-red-400 text-sm mb-3">{error}</p>
            )}

            <div className="flex gap-3">
              <button
                onClick={() => setStep(2)}
                className="flex-1 py-3 rounded-xl border border-white/20 text-white/70 hover:text-white hover:border-white/40 transition-colors"
              >
                ← Back
              </button>
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="flex-2 flex-grow py-3 rounded-xl bg-[#ffd700] text-black font-bold hover:bg-[#ffdc2a] disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-[0_0_20px_rgba(255,215,0,0.3)]"
              >
                {loading ? "Sending..." : "✨ Give Points!"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
