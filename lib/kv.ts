import { kv } from "@vercel/kv";
import { PointEntry, HousemateId, HOUSEMATES } from "./types";

const ENTRIES_KEY = "point_entries";

export async function getAllEntries(): Promise<PointEntry[]> {
  const entries = await kv.lrange<PointEntry>(ENTRIES_KEY, 0, -1);
  return entries || [];
}

export async function addEntry(entry: PointEntry): Promise<void> {
  await kv.lpush(ENTRIES_KEY, entry);
}

export async function getScores(): Promise<
  { id: HousemateId; name: string; totalPoints: number; rank: number }[]
> {
  const entries = await getAllEntries();

  const totals = new Map<HousemateId, number>();
  for (const hm of HOUSEMATES) {
    totals.set(hm.id, 0);
  }

  for (const entry of entries) {
    const current = totals.get(entry.recipientId) ?? 0;
    totals.set(entry.recipientId, current + entry.amount);
  }

  const scores = HOUSEMATES.map((hm) => ({
    id: hm.id,
    name: hm.name,
    totalPoints: totals.get(hm.id) ?? 0,
    rank: 0,
  }));

  scores.sort((a, b) => b.totalPoints - a.totalPoints);
  scores.forEach((s, i) => {
    s.rank = i + 1;
  });

  return scores;
}

export async function getPersonHistory(id: HousemateId): Promise<PointEntry[]> {
  const entries = await getAllEntries();
  return entries
    .filter((e) => e.recipientId === id)
    .sort(
      (a, b) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
}
