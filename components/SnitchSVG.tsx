"use client";

import { useEffect, useState } from "react";

interface Props {
  active: boolean;
  onDone: () => void;
}

export default function SnitchSVG({ active, onDone }: Props) {
  const [pos, setPos] = useState({ x: -100, y: 50 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!active) return;

    setVisible(true);
    setPos({ x: -80, y: 40 + Math.random() * 20 });

    const timeout = setTimeout(() => {
      setPos({ x: 110, y: 30 + Math.random() * 40 });
    }, 100);

    const endTimeout = setTimeout(() => {
      setVisible(false);
      onDone();
    }, 3500);

    return () => {
      clearTimeout(timeout);
      clearTimeout(endTimeout);
    };
  }, [active, onDone]);

  if (!visible) return null;

  return (
    <div
      className="fixed pointer-events-none z-50"
      style={{
        left: `${pos.x}vw`,
        top: `${pos.y}vh`,
        transition: "left 3s cubic-bezier(0.25, 0.46, 0.45, 0.94), top 3s ease-in-out",
      }}
    >
      <svg
        width="48"
        height="32"
        viewBox="0 0 48 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-[0_0_8px_rgba(255,215,0,0.8)]"
      >
        {/* Wings left */}
        <ellipse cx="10" cy="16" rx="10" ry="5" fill="#ffd700" opacity="0.7" />
        {/* Wings right */}
        <ellipse cx="38" cy="16" rx="10" ry="5" fill="#ffd700" opacity="0.7" />
        {/* Body */}
        <circle cx="24" cy="16" r="8" fill="#ffd700" />
        <circle cx="24" cy="16" r="8" stroke="#e6ac00" strokeWidth="1.5" />
        {/* Shine */}
        <circle cx="21" cy="13" r="2.5" fill="white" opacity="0.5" />
        {/* Wing detail lines */}
        <line x1="4" y1="14" x2="14" y2="16" stroke="#e6ac00" strokeWidth="0.8" />
        <line x1="4" y1="18" x2="14" y2="16" stroke="#e6ac00" strokeWidth="0.8" />
        <line x1="44" y1="14" x2="34" y2="16" stroke="#e6ac00" strokeWidth="0.8" />
        <line x1="44" y1="18" x2="34" y2="16" stroke="#e6ac00" strokeWidth="0.8" />
      </svg>
    </div>
  );
}
