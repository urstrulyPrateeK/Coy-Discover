"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiHeart, HiMapPin } from "react-icons/hi2";

export default function MatchesTab() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/matches")
      .then((r) => r.json())
      .then((data) => {
        setMatches(data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="w-10 h-10 rounded-full border-2 border-coy-pink border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <header className="px-5 pt-[env(safe-area-inset-top)] py-4">
        <h1 className="text-xl font-bold gradient-text flex items-center gap-2">
          <HiHeart className="text-coy-pink" />
          Matches
        </h1>
        <p className="text-white/30 text-xs mt-1">
          {matches.length} mutual {matches.length === 1 ? "match" : "matches"}
        </p>
      </header>

      <div className="flex-1 overflow-y-auto px-4 pb-4">
        {matches.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center px-8">
            <div className="w-16 h-16 rounded-full bg-coy-pink/10 flex items-center justify-center mb-4">
              <HiHeart className="text-2xl text-coy-pink/40" />
            </div>
            <p className="text-white/30 text-sm">
              No matches yet. Keep swiping on Discover!
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            <AnimatePresence>
              {matches.map((match, i) => (
                <motion.div
                  key={match.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="glass rounded-2xl p-4 flex items-center gap-4 hover:bg-white/[0.08] transition-colors"
                >
                  <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-coy-pink/40 shrink-0">
                    <img
                      src={match.photo}
                      alt={match.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-semibold text-white truncate">
                        {match.name}
                      </h3>
                      <span className="text-xs text-white/40">{match.age}</span>
                    </div>
                    <div className="flex items-center gap-1 text-white/30 text-xs mt-0.5">
                      <HiMapPin className="text-[10px] text-coy-pink/60 shrink-0" />
                      <span className="truncate">{match.location}</span>
                    </div>
                    <div className="flex gap-1 mt-2">
                      {match.interests.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-full text-[9px] bg-white/5 text-white/40"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="shrink-0">
                    <div className="w-8 h-8 rounded-full bg-coy-pink/10 flex items-center justify-center">
                      <HiHeart className="text-sm text-coy-pink" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
