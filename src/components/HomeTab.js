"use client";

import { HiSparkles } from "react-icons/hi2";

export default function HomeTab() {
  return (
    <div className="h-full flex flex-col items-center justify-center px-8 text-center">
      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-coy-pink/20 to-coy-violet/20 flex items-center justify-center mb-6">
        <HiSparkles className="text-3xl text-coy-pink" />
      </div>
      <h1 className="text-2xl font-bold mb-3">
        Welcome to <span className="gradient-text">Coy</span>
      </h1>
      <p className="text-white/40 text-sm leading-relaxed max-w-[280px]">
        Your crushes stay secret until they like you back. Head over to Discover to start swiping.
      </p>
    </div>
  );
}
