"use client";

import { useState } from "react";
import TabBar from "@/components/TabBar";
import HomeTab from "@/components/HomeTab";
import DiscoverTab from "@/components/DiscoverTab";
import MatchesTab from "@/components/MatchesTab";

export default function Page() {
  const [activeTab, setActiveTab] = useState("discover");

  return (
    <div className="h-screen w-full flex flex-col max-w-md mx-auto relative overflow-hidden">
      <div className="flex-1 overflow-hidden">
        {activeTab === "home" && <HomeTab />}
        {activeTab === "discover" && <DiscoverTab />}
        {activeTab === "matches" && <MatchesTab />}
      </div>
      <TabBar active={activeTab} onChange={setActiveTab} />
    </div>
  );
}
