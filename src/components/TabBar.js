"use client";

import { HiHome, HiSparkles, HiHeart } from "react-icons/hi2";

const tabs = [
  { id: "home", label: "Home", icon: HiHome },
  { id: "discover", label: "Discover", icon: HiSparkles },
  { id: "matches", label: "Matches", icon: HiHeart },
];

export default function TabBar({ active, onChange }) {
  return (
    <nav className="glass border-t border-white/5 px-2 pb-[env(safe-area-inset-bottom)]">
      <div className="flex justify-around items-center h-16">
        {tabs.map((tab) => {
          const isActive = active === tab.id;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => onChange(tab.id)}
              className={`flex flex-col items-center gap-0.5 px-5 py-2 rounded-xl transition-all duration-300 ${
                isActive
                  ? "text-[#FF6B8A] scale-105"
                  : "text-white/40 hover:text-white/60"
              }`}
            >
              <Icon
                className={`text-[22px] transition-all duration-300 ${
                  isActive ? "drop-shadow-[0_0_8px_rgba(255,107,138,0.6)]" : ""
                }`}
              />
              <span className="text-[10px] font-semibold tracking-wide uppercase">
                {tab.label}
              </span>
              {isActive && (
                <div className="w-1 h-1 rounded-full bg-[#FF6B8A] mt-0.5" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
