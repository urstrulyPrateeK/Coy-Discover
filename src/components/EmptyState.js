"use client";

import { HiMagnifyingGlass } from "react-icons/hi2";

export default function EmptyState({ onRefresh }) {
  return (
    <div className="flex flex-col items-center justify-center text-center px-8">
      <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6">
        <HiMagnifyingGlass className="text-3xl text-white/20" />
      </div>
      <h3 className="text-lg font-semibold text-white/60 mb-2">
        No more profiles
      </h3>
      <p className="text-white/30 text-sm mb-6 max-w-[250px] leading-relaxed">
        You've seen everyone for now. Check back later for new people.
      </p>
      <button
        onClick={onRefresh}
        className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#FF6B8A] to-[#8B5CF6] text-white text-sm font-medium hover:shadow-lg hover:shadow-[#FF6B8A]/20 transition-all active:scale-95"
      >
        Refresh
      </button>
    </div>
  );
}
