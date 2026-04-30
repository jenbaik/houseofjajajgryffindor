export type HousemateId = "jack" | "jackson" | "alex" | "austin" | "jen";

export interface PointEntry {
  id: string;
  recipientId: HousemateId;
  giverId: HousemateId;
  amount: number;
  description: string;
  timestamp: string;
}

export interface HousemateScore {
  id: HousemateId;
  name: string;
  totalPoints: number;
  rank: number;
}

export interface Housemate {
  id: HousemateId;
  name: string;
  element: "earth" | "water" | "water-jen" | "air" | "fire";
  color: string;
  accentColor: string;
  initial: string;
}

export const HOUSEMATES: Housemate[] = [
  {
    id: "jack",
    name: "Jack",
    element: "earth",
    color: "#3b6d11",
    accentColor: "#5a9e1a",
    initial: "J",
  },
  {
    id: "jackson",
    name: "Jackson",
    element: "water",
    color: "#185fa5",
    accentColor: "#2a7fc7",
    initial: "Jk",
  },
  {
    id: "alex",
    name: "Alex",
    element: "air",
    color: "#b4d4f0",
    accentColor: "#7ab3e0",
    initial: "A",
  },
  {
    id: "austin",
    name: "Austin",
    element: "fire",
    color: "#d85a30",
    accentColor: "#f07040",
    initial: "Au",
  },
  {
    id: "jen",
    name: "Jen",
    element: "water-jen",
    color: "#0f6e56",
    accentColor: "#19a07d",
    initial: "Jn",
  },
];

export function getHousemate(id: HousemateId): Housemate {
  return HOUSEMATES.find((h) => h.id === id)!;
}
