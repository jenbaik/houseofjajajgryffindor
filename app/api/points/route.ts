import { NextResponse } from "next/server";
import { nanoid } from "nanoid";
import { addEntry } from "@/lib/kv";
import { HousemateId, HOUSEMATES, PointEntry } from "@/lib/types";

export const runtime = "edge";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { recipientId, giverId, amount, description } = body;

    const validIds = HOUSEMATES.map((h) => h.id) as HousemateId[];

    if (!validIds.includes(recipientId) || !validIds.includes(giverId)) {
      return NextResponse.json({ error: "Invalid housemate ID" }, { status: 400 });
    }

    if (recipientId === giverId) {
      return NextResponse.json({ error: "Cannot give points to yourself" }, { status: 400 });
    }

    const parsedAmount = Number(amount);
    if (!Number.isInteger(parsedAmount) || parsedAmount <= 0 || parsedAmount > 1000) {
      return NextResponse.json({ error: "Amount must be a positive integer ≤ 1000" }, { status: 400 });
    }

    if (!description || typeof description !== "string" || description.trim().length === 0) {
      return NextResponse.json({ error: "Description is required" }, { status: 400 });
    }

    const entry: PointEntry = {
      id: nanoid(),
      recipientId,
      giverId,
      amount: parsedAmount,
      description: description.trim(),
      timestamp: new Date().toISOString(),
    };

    await addEntry(entry);
    return NextResponse.json(entry, { status: 201 });
  } catch (error) {
    console.error("Error adding points:", error);
    return NextResponse.json({ error: "Failed to add points" }, { status: 500 });
  }
}
