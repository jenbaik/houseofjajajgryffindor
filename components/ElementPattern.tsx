"use client";

import { Housemate } from "@/lib/types";

interface Props {
  element: Housemate["element"];
  className?: string;
}

export default function ElementPattern({ element, className = "" }: Props) {
  const patterns: Record<Housemate["element"], string> = {
    earth: `
      radial-gradient(circle at 25% 25%, #3b6d1122 2px, transparent 2px),
      radial-gradient(circle at 75% 75%, #3b6d1115 2px, transparent 2px),
      repeating-linear-gradient(
        60deg,
        transparent,
        transparent 10px,
        #3b6d1108 10px,
        #3b6d1108 20px
      )
    `,
    water: `
      repeating-linear-gradient(
        -45deg,
        transparent,
        transparent 8px,
        #185fa508 8px,
        #185fa508 16px
      ),
      radial-gradient(ellipse at 50% 0%, #185fa515 0%, transparent 70%)
    `,
    "water-jen": `
      repeating-linear-gradient(
        45deg,
        transparent,
        transparent 8px,
        #0f6e5608 8px,
        #0f6e5608 16px
      ),
      radial-gradient(ellipse at 50% 100%, #0f6e5615 0%, transparent 70%)
    `,
    air: `
      radial-gradient(circle at 20% 30%, #b4d4f020 15px, transparent 15px),
      radial-gradient(circle at 80% 70%, #b4d4f015 20px, transparent 20px),
      radial-gradient(circle at 60% 20%, #b4d4f018 10px, transparent 10px),
      radial-gradient(circle at 30% 80%, #b4d4f012 12px, transparent 12px)
    `,
    fire: `
      repeating-linear-gradient(
        90deg,
        transparent,
        transparent 6px,
        #d85a3008 6px,
        #d85a3008 12px
      ),
      linear-gradient(
        to top,
        #d85a3015,
        transparent 60%
      )
    `,
  };

  return (
    <div
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{ background: patterns[element] }}
    />
  );
}
