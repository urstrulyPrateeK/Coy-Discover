import { getProfiles, getSwipes } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const profiles = getProfiles();
  const swipes = getSwipes();

  const unswiped = profiles
    .filter((p) => !swipes[String(p.id)])
    .map(({ likedCurrentUser, ...rest }) => rest);

  return NextResponse.json(unswiped);
}
