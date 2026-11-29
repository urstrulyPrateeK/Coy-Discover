"use client";

import { useState, useEffect, useCallback } from "react";
import SwipeCard from "./SwipeCard";
import MatchModal from "./MatchModal";
import EmptyState from "./EmptyState";
import { HiSparkles } from "react-icons/hi2";

export default function DiscoverTab() {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [matchData, setMatchData] = useState(null);
  const [swiping, setSwiping] = useState(false);

  const fetchProfiles = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/feed");
    const data = await res.json();
    setProfiles(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchProfiles();
  }, [fetchProfiles]);

  const handleSwipe = async (profileId, action) => {
    if (swiping) return;
    setSwiping(true);

    const res = await fetch("/api/swipe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ profileId, action }),
    });

    const result = await res.json();

    setProfiles((prev) => prev.filter((p) => p.id !== profileId));

    if (result.matched && result.matchedProfile) {
      setMatchData(result.matchedProfile);
    }

    setSwiping(false);

    if (profiles.length <= 2) {
      const res = await fetch("/api/feed");
      const more = await res.json();
      setProfiles((prev) => {
        const ids = new Set(prev.map((p) => p.id));
        const fresh = more.filter((p) => !ids.has(p.id));
        return [...prev, ...fresh];
      });
    }
  };

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-2 border-coy-pink border-t-transparent animate-spin" />
          <p className="text-white/40 text-sm">Finding people near you...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <header className="flex items-center justify-between px-5 pt-[env(safe-area-inset-top)] py-4">
        <h1 className="text-xl font-bold gradient-text flex items-center gap-2">
          <HiSparkles className="text-coy-pink" />
          Discover
        </h1>
        <div className="text-xs text-white/30 font-medium">
          {profiles.length} left
        </div>
      </header>

      <div className="flex-1 relative flex items-center justify-center px-4">
        {profiles.length === 0 ? (
          <EmptyState onRefresh={fetchProfiles} />
        ) : (
          <div className="relative w-full max-w-[360px] aspect-[3/4.5]">
            {profiles
              .slice(0, 3)
              .reverse()
              .map((profile, i, arr) => (
                <SwipeCard
                  key={profile.id}
                  profile={profile}
                  isTop={i === arr.length - 1}
                  stackIndex={arr.length - 1 - i}
                  onSwipe={handleSwipe}
                />
              ))}
          </div>
        )}
      </div>

      {matchData && (
        <MatchModal
          profile={matchData}
          onClose={() => setMatchData(null)}
        />
      )}
    </div>
  );
}
