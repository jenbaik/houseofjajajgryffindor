import { NextResponse } from "next/server";
import { getScores } from "@/lib/kv";

export const runtime = "edge";

export async function GET() {
  try {
    const scores = await getScores();
    return NextResponse.json(scores);
  } catch (error) {
    console.error("Error fetching scores:", error);
    return NextResponse.json({ error: "Failed to fetch scores" }, { status: 500 });
  }
}
