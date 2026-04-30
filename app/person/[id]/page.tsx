"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { HOUSEMATES, HousemateId, getHousemate, Housemate } from "@/lib/types";
import ElementPattern from "@/components/ElementPattern";

interface PointEntry {
  id: string;
  recipientId: HousemateId;
  giverId: HousemateId;
  amount: number;
  description: string;
  timestamp: string;
}

const elementBannerGradients: Record<Housemate["element"], string> = {
  earth: "from-[#1a3a06] via-[#2d5510] to-[#3b6d11]",
  water: "from-[#0b2a4a] via-[#133e6b] to-[#185fa5]",
  "water-jen": "from-[#07302a] via-[#0d4f3f] to-[#0f6e56]",
  air: "from-[#c8e6f8] via-[#d8eefc] to-[#e8f4ff]",
  fire: "from-[#4a1a08] via-[#6b2a10] to-[#8a3515]",
};

const elementTextColor: Record<Housemate["element"], string> = {
  earth: "text-[#a8d970]",
  water: "text-[#7ec8f5]",
  "water-jen": "text-[#6ddfc3]",
  air: "text-[#185fa5]",
  fire: "text-[#ffb07c]",
};

const elementAccentBg: Record<Housemate["element"], string> = {
  earth: "bg-[#3b6d11]",
  water: "bg-[#185fa5]",
  "water-jen": "bg-[#0f6e56]",
  air: "bg-[#7ab3e0]",
  fire: "bg-[#d85a30]",
};

const ELEMENT_LABELS: Record<Housemate["element"], string> = {
  earth: "Earthbender",
  water: "Waterbender",
  "water-jen": "Waterbender",
  air: "Airbender",
  fire: "Firebender",
};

const ELEMENT_EMOJIS: Record<Housemate["element"], string> = {
  earth: "🪨",
  water: "💧",
  "water-jen": "🌊",
  air: "💨",
  fire: "🔥",
};

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function HistoryEntry({ entry }: { entry: PointEntry }) {
  const [expanded, setExpanded] = useState(false);
  const giver = HOUSEMATES.find((h) => h.id === entry.giverId);

  return (
    <div
      className="bg-white/5 hover:bg-white/8 border border-white/10 rounded-xl p-4 cursor-pointer transition-all duration-200 select-none"
      onClick={() => setExpanded(!expanded)}
      onDoubleClick={() => setExpanded(!expanded)}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-white font-medium truncate">{entry.description}</p>
          {expanded && (
            <div className="mt-2 text-sm text-white/60 space-y-1 animate-fade-in">
              <p>
                <span className="text-white/40">From</span>{" "}
                <span
                  className="font-semibold"
                  style={{ color: giver?.color ?? "#fff" }}
                >
                  {giver?.name ?? entry.giverId}
                </span>
              </p>
              <p>
                <span className="text-white/40">When</span>{" "}
                {formatDate(entry.timestamp)}
              </p>
            </div>
          )}
          {!expanded && (
            <p className="text-white/40 text-xs mt-1">
              from {giver?.name ?? entry.giverId} · {formatDate(entry.timestamp)}
            </p>
          )}
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="text-[#ffd700] font-bold text-lg whitespace-nowrap">
            +{entry.amount} pts
          </span>
          <span className="text-white/30 text-xs">{expanded ? "▲ collapse" : "▼ expand"}</span>
        </div>
      </div>
    </div>
  );
}

export default function PersonPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as HousemateId;

  const [history, setHistory] = useState<PointEntry[]>([]);
  const [loading, setLoading] = useState(true);

  const validIds = HOUSEMATES.map((h) => h.id) as HousemateId[];
  const housemate = validIds.includes(id) ? getHousemate(id) : null;

  const fetchHistory = useCallback(async () => {
    if (!housemate) return;
    try {
      const res = await fetch(`/api/history/${id}`);
      const data = await res.json();
      setHistory(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [id, housemate]);

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  if (!housemate) {
    return (
      <main className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <p className="text-white/50 mb-4">Housemate not found</p>
          <button
            onClick={() => router.push("/")}
            className="text-[#ffd700] underline"
          >
            Go home
          </button>
        </div>
      </main>
    );
  }

  const totalPoints = history.reduce((sum, e) => sum + e.amount, 0);

  return (
    <main className="min-h-screen bg-gray-950 text-white">
      {/* Element banner */}
      <div
        className={`relative overflow-hidden bg-gradient-to-br ${elementBannerGradients[housemate.element]} py-16`}
      >
        <ElementPattern element={housemate.element} className="opacity-60" />

        {/* Back button */}
        <div className="relative z-10 max-w-3xl mx-auto px-4">
          <button
            onClick={() => router.push("/")}
            className={`mb-6 flex items-center gap-2 text-sm font-medium opacity-70 hover:opacity-100 transition-opacity
              ${housemate.element === "air" ? "text-[#185fa5]" : "text-white"}
            `}
          >
            ← Back to Scoreboard
          </button>

          <div className="flex items-center gap-6">
            {/* Avatar */}
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-2xl border-4 border-white/20 flex-shrink-0"
              style={{ backgroundColor: housemate.color }}
            >
              {housemate.initial}
            </div>

            <div>
              <h1
                className={`font-display text-4xl font-bold ${housemate.element === "air" ? "text-[#0a2a4a]" : "text-white"}`}
              >
                {housemate.name}
              </h1>
              <p
                className={`text-sm mt-1 opacity-70 font-medium ${housemate.element === "air" ? "text-[#185fa5]" : "text-white"}`}
              >
                {ELEMENT_EMOJIS[housemate.element]} {ELEMENT_LABELS[housemate.element]}
              </p>
            </div>
          </div>

          {/* Total points */}
          <div className="mt-8 text-center">
            <span className={`font-display text-7xl font-bold ${elementTextColor[housemate.element]}`}>
              {totalPoints}
            </span>
            <p className={`text-sm mt-2 uppercase tracking-widest opacity-60 ${housemate.element === "air" ? "text-[#185fa5]" : "text-white"}`}>
              total points
            </p>
          </div>
        </div>
      </div>

      {/* History */}
      <section className="max-w-3xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-xl text-white/80">Point History</h2>
          <span
            className={`text-xs uppercase tracking-wider px-3 py-1 rounded-full text-white ${elementAccentBg[housemate.element]}`}
          >
            {history.length} entries
          </span>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="w-10 h-10 rounded-full border-4 border-[#ffd700] border-t-transparent animate-spin" />
          </div>
        ) : history.length === 0 ? (
          <div className="text-center py-16 text-white/30">
            <p className="text-4xl mb-3">✨</p>
            <p>No points yet — be the first to give some!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {history.map((entry) => (
              <HistoryEntry key={entry.id} entry={entry} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
