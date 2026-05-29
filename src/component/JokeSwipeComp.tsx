"use client";

import { useEffect, useRef, useState } from "react";

import JokeCardComp from "@/src/component/JokeCardComp";
import { sampleJokes } from "@/src/data/sampleJokes";
import type { Joke } from "@/src/models/Joke";
import { jokeId } from "@/src/models/Joke";
import { appendLikedJoke } from "@/src/services/favouriteJokeFirestoreService";
import { useFirebase } from "@/src/providers/FirebaseProvider";

type SwipeDirection = "left" | "right" | "up" | "none";

export default function JokeSwipeComp({
  initialJokes = sampleJokes,
}: {
  initialJokes?: Joke[];
}) {
  const { ready, error: firebaseError } = useFirebase();
  const [jokes, setJokes] = useState(initialJokes);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [swipeLabel, setSwipeLabel] = useState<SwipeDirection>("none");
  const [lastAction, setLastAction] = useState("");
  const [isFlipped, setIsFlipped] = useState(false);
  const dragStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (!lastAction) {
      return;
    }

    const timer = window.setTimeout(() => setLastAction(""), 1500);
    return () => window.clearTimeout(timer);
  }, [lastAction]);

  function updateSwipeLabel(x: number, y: number) {
    if (x > 40) {
      setSwipeLabel("right");
    } else if (x < -40) {
      setSwipeLabel("left");
    } else if (y < -40) {
      setSwipeLabel("up");
    } else {
      setSwipeLabel("none");
    }
  }

  function resetDrag() {
    dragStart.current = null;
    setOffset({ x: 0, y: 0 });
    setSwipeLabel("none");
  }

  async function removeTopCard(direction: SwipeDirection) {
    const topJoke = jokes[0];
    if (!topJoke) {
      return;
    }

    setJokes((current) => current.filter((joke) => jokeId(joke) !== jokeId(topJoke)));
    resetDrag();
    setIsFlipped(false);

    if (direction === "right") {
      setLastAction("😂 Funny!");
      if (ready) {
        try {
          await appendLikedJoke(topJoke);
        } catch (error) {
          console.error("Failed to save favourite joke:", error);
        }
      }
    } else if (direction === "left") {
      setLastAction("😐 Skipped");
    } else if (direction === "up") {
      setLastAction("🤣 Hilarious!");
    }
  }

  function finishSwipe(x: number, y: number) {
    const threshold = 100;

    if (x > threshold) {
      void removeTopCard("right");
      return;
    }

    if (x < -threshold) {
      void removeTopCard("left");
      return;
    }

    if (y < -threshold) {
      void removeTopCard("up");
      return;
    }

    resetDrag();
  }

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (isFlipped) {
      return;
    }

    dragStart.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!dragStart.current || isFlipped) {
      return;
    }

    const x = event.clientX - dragStart.current.x;
    const y = event.clientY - dragStart.current.y;
    setOffset({ x, y });
    updateSwipeLabel(x, y);
  }

  function onPointerUp(event: React.PointerEvent<HTMLDivElement>) {
    if (!dragStart.current || isFlipped) {
      return;
    }

    const x = event.clientX - dragStart.current.x;
    const y = event.clientY - dragStart.current.y;
    finishSwipe(x, y);
    dragStart.current = null;
    event.currentTarget.releasePointerCapture(event.pointerId);
  }

  const labelMap = {
    right: "FUNNY" as const,
    left: "SKIP" as const,
    up: "HILARIOUS" as const,
    none: null,
  };

  return (
    <div className="flex min-h-[32rem] flex-col items-center bg-[#1A1A2E] px-5 py-8 text-white">
      <div className="mb-8 w-full max-w-md">
        <h2 className="text-3xl font-black">JokeSwipe</h2>
        <p className="text-sm text-white/50">Swipe right if funny 😂</p>
        {firebaseError && (
          <p className="mt-2 text-sm text-red-300">{firebaseError}</p>
        )}
      </div>

      <div className="relative flex h-[24rem] w-full max-w-md items-center justify-center">
        {jokes.length === 0 ? (
          <div className="text-center">
            <p className="text-6xl">🎭</p>
            <p className="mt-4 text-2xl font-bold">You&apos;ve seen all jokes!</p>
          </div>
        ) : (
          <>
            {jokes.slice(1, 3).map((joke, index) => (
              <div
                key={jokeId(joke)}
                className="absolute rounded-[1.75rem] border border-white/10 bg-white/5"
                style={{
                  width: `calc(min(100vw - 2.5rem, 22rem) - ${(index + 1) * 16}px)`,
                  height: `${22 - (index + 1) * 1}rem`,
                  transform: `translateY(${(index + 1) * 10}px)`,
                  opacity: 0.6,
                }}
              />
            ))}

            <div
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={resetDrag}
            >
              <JokeCardComp
                joke={jokes[0]}
                swipeOffset={offset}
                swipeLabel={labelMap[swipeLabel]}
                onFlipChange={setIsFlipped}
              />
            </div>
          </>
        )}
      </div>

      {lastAction && (
        <p className="mt-6 text-sm font-semibold text-white/70">{lastAction}</p>
      )}
    </div>
  );
}
