"use client";

import { useState } from "react";

import type { Joke } from "@/src/models/Joke";
import { jokeId } from "@/src/models/Joke";

type JokeCardCompProps = {
  joke: Joke;
  swipeOffset?: { x: number; y: number };
  swipeLabel?: "FUNNY" | "SKIP" | "HILARIOUS" | null;
  onFlipChange?: (flipped: boolean) => void;
};

export default function JokeCardComp({
  joke,
  swipeOffset = { x: 0, y: 0 },
  swipeLabel = null,
  onFlipChange,
}: JokeCardCompProps) {
  const [flipped, setFlipped] = useState(false);

  function toggleFlip() {
    setFlipped((current) => {
      const next = !current;
      onFlipChange?.(next);
      return next;
    });
  }

  return (
    <div
      className="relative w-[min(100vw-2.5rem,22rem)] cursor-pointer select-none"
      style={{
        transform: `translate(${swipeOffset.x}px, ${swipeOffset.y}px) scale(${1 - Math.min(Math.abs(swipeOffset.x) / 1800, 0.03)})`,
      }}
      onClick={toggleFlip}
    >
      <div
        className={`perspective relative h-[22rem] w-full duration-500 preserve-3d ${flipped ? "rotate-y-180" : ""}`}
      >
        <div className="absolute inset-0 backface-hidden rounded-[1.75rem] bg-gradient-to-br from-[#FFD59E] to-[#E75480] p-6 shadow-2xl">
          <span className="inline-block rounded-full bg-black/20 px-2.5 py-1 text-xs font-black text-white/85">
            Q
          </span>
          <p className="mt-3 text-2xl font-black leading-tight text-white">
            {joke.question}
          </p>
          <div className="mt-auto flex h-full flex-col justify-end gap-3 pt-8">
            <p className="text-sm font-semibold text-white/70">Tap to flip</p>
            <div className="flex h-16 items-center justify-center rounded-2xl bg-black/15 text-2xl font-bold tracking-widest text-white/35">
              ••••••••••
            </div>
          </div>
        </div>

        <div className="absolute inset-0 rotate-y-180 backface-hidden rounded-[1.75rem] bg-gradient-to-br from-[#FFD59E] to-[#E75480] p-6 shadow-2xl">
          <span className="inline-block rounded-full bg-black/20 px-2.5 py-1 text-xs font-black text-white/85">
            A
          </span>
          <p className="mt-3 text-xl font-black leading-tight text-white">
            {joke.answer}
          </p>
          <div className="mt-auto flex h-full flex-col justify-end gap-3 pt-8">
            <p className="text-sm font-semibold text-white/70">Tap to flip back</p>
            <div className="flex h-16 items-center justify-center rounded-2xl bg-black/15 text-base font-bold text-white/60">
              Keep swiping
            </div>
          </div>
        </div>
      </div>

      {swipeLabel === "FUNNY" && (
        <div className="pointer-events-none absolute left-4 top-4 -rotate-[14deg] rounded-lg border-[3px] border-green-500 px-3 py-2 text-2xl font-black text-green-500">
          FUNNY
        </div>
      )}
      {swipeLabel === "SKIP" && (
        <div className="pointer-events-none absolute right-4 top-4 rotate-[14deg] rounded-lg border-[3px] border-red-500 px-3 py-2 text-2xl font-black text-red-500">
          SKIP
        </div>
      )}
      {swipeLabel === "HILARIOUS" && (
        <div className="pointer-events-none absolute left-4 top-4 -rotate-[6deg] rounded-lg border-[3px] border-blue-500 px-3 py-2 text-xl font-black text-blue-500">
          HILARIOUS
        </div>
      )}

      <span className="sr-only">{jokeId(joke)}</span>
    </div>
  );
}
