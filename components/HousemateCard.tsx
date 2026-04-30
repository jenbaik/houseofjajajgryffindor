"use client";

import Link from "next/link";
import { Housemate } from "@/lib/types";
import ElementPattern from "./ElementPattern";

interface Props {
  housemate: Housemate;
  totalPoints: number;
  rank: number;
}

const elementGradients: Record<Housemate["element"], string> = {
  earth: "from-[#1a3a06] to-[#2d5510]",
  water: "from-[#0b2a4a] to-[#133e6b]",
  "water-jen": "from-[#07302a] to-[#0d4f3f]",
  air: "from-[#d0e8f8] to-[#e8f4ff]",
  fire: "from-[#4a1a08] to-[#6b2a10]",
};

const elementTextColors: Record<Housemate["element"], string> = {
  earth: "text-[#a8d970]",
  water: "text-[#7ec8f5]",
  "water-jen": "text-[#6ddfc3]",
  air: "text-[#185fa5]",
  fire: "text-[#ffb07c]",
};

const elementBadgeColors: Record<Housemate["element"], string> = {
  earth: "bg-[#3b6d11] text-white",
  water: "bg-[#185fa5] text-white",
  "water-jen": "bg-[#0f6e56] text-white",
  air: "bg-[#7ab3e0] text-[#0a2a4a]",
  fire: "bg-[#d85a30] text-white",
};

export default function HousemateCard({ housemate, totalPoints, rank }: Props) {
  const isFirst = rank === 1;

  return (
    <Link href={`/person/${housemate.id}`} className="block group">
      <div
        className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${elementGradients[housemate.element]}
          border-2 transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer
          ${isFirst
            ? "border-[#ffd700] shadow-[0_0_20px_rgba(255,215,0,0.4)] animate-pulse-gold"
            : "border-white/10 hover:border-white/20"
          }
        `}
        style={isFirst ? {} : { borderColor: `${housemate.color}40` }}
      >
        <ElementPattern element={housemate.element} />

        {/* Rank badge */}
        <div
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold z-10
            ${isFirst ? "bg-[#ffd700] text-black shadow-[0_0_12px_rgba(255,215,0,0.6)]" : elementBadgeColors[housemate.element]}
          `}
        >
          #{rank}
        </div>

        {/* Trophy for #1 */}
        {isFirst && (
          <div className="absolute top-3 left-3 text-2xl z-10 animate-bounce-slow">🏆</div>
        )}

        <div className="relative z-10 p-6 flex flex-col items-center gap-3">
          {/* Avatar circle */}
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg border-2 border-white/20"
            style={{ backgroundColor: housemate.color }}
          >
            {housemate.initial}
          </div>

          {/* Name */}
          <h3
            className={`font-display text-xl font-bold tracking-wide ${housemate.element === "air" ? "text-[#185fa5]" : "text-white"}`}
          >
            {housemate.name}
          </h3>

          {/* Element label */}
          <span className={`text-xs uppercase tracking-widest font-medium opacity-70 ${elementTextColors[housemate.element]}`}>
            {housemate.element === "water-jen" ? "water" : housemate.element}bender
          </span>

          {/* Points */}
          <div className="text-center">
            <span
              className={`text-4xl font-bold font-display ${elementTextColors[housemate.element]}`}
            >
              {totalPoints}
            </span>
            <p className={`text-xs mt-1 opacity-60 ${housemate.element === "air" ? "text-[#185fa5]" : "text-white"}`}>
              points
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}
