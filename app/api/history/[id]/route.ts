import { NextResponse } from "next/server";
import { getPersonHistory } from "@/lib/kv";
import { HousemateId, HOUSEMATES } from "@/lib/types";

export const runtime = "edge";

export async function GET(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const id = params.id as HousemateId;
  const validIds = HOUSEMATES.map((h) => h.id);

  if (!validIds.includes(id)) {
    return NextResponse.json({ error: "Unknown housemate" }, { status: 404 });
  }

  try {
    const history = await getPersonHistory(id);
    return NextResponse.json(history);
  } catch (error) {
    console.error("Error fetching history:", error);
    return NextResponse.json({ error: "Failed to fetch history" }, { status: 500 });
  }
}
