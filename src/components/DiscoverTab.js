"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import SwipeCard from "./SwipeCard";
import MatchModal from "./MatchModal";
import EmptyState from "./EmptyState";
import { HiSparkles, HiHeart, HiXMark } from "react-icons/hi2";

export default function DiscoverTab() {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [matchData, setMatchData] = useState(null);
  const lockRef = useRef(false);
  const topCardRef = useRef(null);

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
    if (lockRef.current) return;
    lockRef.current = true;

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

    lockRef.current = false;
  };

  const handleLikeButton = () => {
    if (!lockRef.current && topCardRef.current) {
      topCardRef.current.triggerSwipe("right");
    }
  };

  const handlePassButton = () => {
    if (!lockRef.current && topCardRef.current) {
      topCardRef.current.triggerSwipe("left");
    }
  };

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-2 border-[#FF6B8A] border-t-transparent animate-spin" />
          <p className="text-white/40 text-sm">Finding people near you...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <header className="flex items-center justify-between px-5 pt-3 pb-2">
        <h1 className="text-xl font-bold gradient-text flex items-center gap-2">
          <HiSparkles className="text-[#FF6B8A]" />
          Discover
        </h1>
        {profiles.length > 0 && (
          <div className="text-xs text-white/25 font-medium">
            {profiles.length} left
          </div>
        )}
      </header>

      <div className="flex-1 relative flex items-center justify-center px-4 pb-2 min-h-0">
        {profiles.length === 0 ? (
          <EmptyState onRefresh={fetchProfiles} />
        ) : (
          <div className="relative w-full max-w-[340px] h-full max-h-[480px]">
            {profiles.slice(0, 3).map((profile, i) => (
              <SwipeCard
                key={profile.id}
                ref={i === 0 ? topCardRef : null}
                profile={profile}
                isTop={i === 0}
                stackIndex={i}
                onSwipe={handleSwipe}
              />
            ))}
          </div>
        )}
      </div>

      {profiles.length > 0 && (
        <div className="flex justify-center items-center gap-8 pb-3 pt-1">
          <button
            onClick={handlePassButton}
            className="w-16 h-16 rounded-full bg-white/[0.04] border border-red-400/30 flex items-center justify-center hover:border-red-400/60 hover:bg-red-400/10 transition-all duration-200 active:scale-90"
          >
            <HiXMark className="text-3xl text-red-400" />
          </button>
          <button
            onClick={handleLikeButton}
            className="w-16 h-16 rounded-full bg-white/[0.04] border border-green-400/30 flex items-center justify-center hover:border-green-400/60 hover:bg-green-400/10 transition-all duration-200 active:scale-90"
          >
            <HiHeart className="text-3xl text-green-400" />
          </button>
        </div>
      )}

      {matchData && (
        <MatchModal profile={matchData} onClose={() => setMatchData(null)} />
      )}
    </div>
  );
}
