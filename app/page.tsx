"use client";

import { useState, useEffect, useCallback } from "react";
import { HOUSEMATES, Housemate } from "@/lib/types";
import HousemateCard from "@/components/HousemateCard";
import GivePointsModal from "@/components/GivePointsModal";
import SnitchSVG from "@/components/SnitchSVG";
import BroomSVG from "@/components/BroomSVG";

interface ScoreEntry {
  id: string;
  name: string;
  totalPoints: number;
  rank: number;
}

export default function Home() {
  const [scores, setScores] = useState<ScoreEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [snitchActive, setSnitchActive] = useState(false);

  const fetchScores = useCallback(async () => {
    try {
      const res = await fetch("/api/scores");
      const data = await res.json();
      setScores(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchScores();
  }, [fetchScores]);

  const handleSuccess = useCallback(() => {
    fetchScores();
  }, [fetchScores]);

  const handleSnitchFly = useCallback(() => {
    setSnitchActive(true);
  }, []);

  const handleSnitchDone = useCallback(() => {
    setSnitchActive(false);
  }, []);

  const getHousemateWithScore = (score: ScoreEntry) => {
    return HOUSEMATES.find((h) => h.id === score.id) as Housemate;
  };

  return (
    <main className="min-h-screen bg-gray-950 text-white">
      {/* Snitch animation */}
      <SnitchSVG active={snitchActive} onDone={handleSnitchDone} />

      {/* Header */}
      <header className="relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-gray-900 to-gray-950">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,215,0,0.08)_0%,_transparent_70%)]" />
        <div className="relative z-10 max-w-5xl mx-auto px-4 py-8">
          <div className="flex items-center justify-center gap-4 mb-2">
            <BroomSVG className="w-20 h-10 opacity-70 -scale-x-100" />
            <div className="flex flex-col items-center">
              <img
                src="/logo.png"
                alt="House of JAJAJ"
                className="h-16 w-auto object-contain mb-1"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
              <h1 className="font-display text-4xl md:text-5xl font-bold text-[#ffd700] drop-shadow-[0_0_20px_rgba(255,215,0,0.4)] text-center tracking-wider">
                House of JAJAJ
              </h1>
              <p className="text-white/50 text-sm tracking-widest uppercase mt-1">Points Scoreboard</p>
            </div>
            <BroomSVG className="w-20 h-10 opacity-70" />
          </div>
        </div>
      </header>

      {/* Scoreboard */}
      <section className="max-w-5xl mx-auto px-4 py-10">
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-12 h-12 rounded-full border-4 border-[#ffd700] border-t-transparent animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {scores.map((score) => {
              const hm = getHousemateWithScore(score);
              if (!hm) return null;
              return (
                <HousemateCard
                  key={score.id}
                  housemate={hm}
                  totalPoints={score.totalPoints}
                  rank={score.rank}
                />
              );
            })}
          </div>
        )}

        {/* Give Points button */}
        <div className="flex justify-center mt-12">
          <button
            onClick={() => setShowModal(true)}
            className="px-10 py-4 rounded-2xl bg-[#ffd700] text-black font-bold text-lg font-display
              hover:bg-[#ffdc2a] active:scale-95 transition-all duration-150
              shadow-[0_0_30px_rgba(255,215,0,0.35)] hover:shadow-[0_0_45px_rgba(255,215,0,0.5)]
              flex items-center gap-3"
          >
            <span>✨</span>
            <span>Give Points</span>
            <span>✨</span>
          </button>
        </div>
      </section>

      {/* Modal */}
      {showModal && (
        <GivePointsModal
          onClose={() => setShowModal(false)}
          onSuccess={handleSuccess}
          onSnitchFly={handleSnitchFly}
        />
      )}
    </main>
  );
}
