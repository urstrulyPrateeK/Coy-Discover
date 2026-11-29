import { getMatches } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const matches = getMatches();
  return NextResponse.json(matches);
}
