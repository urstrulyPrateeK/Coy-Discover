import { getProfiles, getSwipes, getMatches, saveSwipes, saveMatches } from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(request) {
  const { profileId, action } = await request.json();

  if (!profileId || !["like", "pass"].includes(action)) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const swipes = getSwipes();
  const key = String(profileId);

  if (swipes[key]) {
    return NextResponse.json({ error: "Already swiped" }, { status: 409 });
  }

  swipes[key] = { action, timestamp: new Date().toISOString() };
  saveSwipes(swipes);

  let matched = false;
  let matchedProfile = null;

  if (action === "like") {
    const profiles = getProfiles();
    const profile = profiles.find((p) => p.id === profileId);

    if (profile && profile.likedCurrentUser) {
      const matches = getMatches();
      const alreadyMatched = matches.some((m) => m.id === profileId);

      if (!alreadyMatched) {
        const { likedCurrentUser, ...cleanProfile } = profile;
        matches.push({ ...cleanProfile, matchedAt: new Date().toISOString() });
        saveMatches(matches);
      }

      const { likedCurrentUser, ...safeProfile } = profile;
      matched = true;
      matchedProfile = safeProfile;
    }
  }

  return NextResponse.json({ matched, matchedProfile });
}
