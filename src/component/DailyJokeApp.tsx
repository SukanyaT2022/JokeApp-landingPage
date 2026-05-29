"use client";

import { useState } from "react";

import AccountView from "@/src/component/AccountView";
import FavouritesView from "@/src/component/FavouritesView";
import HomeJokesView from "@/src/component/HomeJokesView";
import JokeSwipeComp from "@/src/component/JokeSwipeComp";

type TabId = "home" | "swipe" | "favourites" | "account";

const tabs: { id: TabId; label: string; icon: string }[] = [
  { id: "home", label: "Home", icon: "🏠" },
  { id: "swipe", label: "Swipe", icon: "📋" },
  { id: "favourites", label: "Favourites", icon: "♥" },
  { id: "account", label: "Account", icon: "👤" },
];

export default function DailyJokeApp() {
  const [activeTab, setActiveTab] = useState<TabId>("home");

  return (
    <div className="flex min-h-screen flex-col bg-[#cfe4d5]">
      <main className="flex-1 pb-20">
        {activeTab === "home" && <HomeJokesView />}
        {activeTab === "swipe" && <JokeSwipeComp />}
        {activeTab === "favourites" && <FavouritesView />}
        {activeTab === "account" && <AccountView />}
      </main>

      <nav className="fixed inset-x-0 bottom-0 border-t border-black/10 bg-white/95 backdrop-blur">
        <div className="mx-auto grid max-w-lg grid-cols-4">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center gap-1 px-2 py-3 text-xs font-medium ${
                  isActive ? "text-blue-600" : "text-gray-500"
                }`}
              >
                <span className="text-lg">{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
