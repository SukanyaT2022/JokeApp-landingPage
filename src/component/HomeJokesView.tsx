"use client";

import { useState } from "react";

import JokeCardComp from "@/src/component/JokeCardComp";
import { sampleJokes } from "@/src/data/sampleJokes";
import type { Joke } from "@/src/models/Joke";
import { fetchGeminiKey } from "@/src/services/configManager";
import { useFirebase } from "@/src/providers/FirebaseProvider";

export default function HomeJokesView() {
  const { ready } = useFirebase();
  const [jokes, setJokes] = useState<Joke[]>([]);
  const [prompt, setPrompt] = useState("");

  async function loadJokes() {
    setJokes([...sampleJokes]);
  }

  async function handleTellMeAJoke() {
    if (ready) {
      try {
        await fetchGeminiKey();
      } catch (error) {
        console.error("Failed to fetch Gemini key:", error);
      }
    }

    await loadJokes();
  }

  return (
    <div className="min-h-[32rem] bg-[#cfe4d5] px-5 py-8">
      <div className="mb-6 flex items-center gap-3 rounded-2xl bg-green-500 px-4 py-3 text-white">
        <span className="text-4xl">😊</span>
        <h2 className="text-2xl font-bold">Yoon&apos;s daily joke!</h2>
      </div>

      <div className="relative mx-auto flex h-[28rem] max-w-md items-center justify-center">
        {jokes.length === 0 ? (
          <p className="text-center text-gray-600">
            No jokes yet.
            <br />
            Tap below for more 😄
          </p>
        ) : (
          jokes.map((joke, index) => (
            <div
              key={`${joke.question}-${index}`}
              className="absolute transition-transform"
              style={{
                transform: `scale(${index === jokes.length - 1 ? 1 : 0.95}) translateY(${index === jokes.length - 1 ? 0 : 10}px)`,
                zIndex: index,
              }}
            >
              <JokeCardComp joke={joke} />
            </div>
          ))
        )}
      </div>

      <div className="mx-auto mt-8 max-w-md space-y-3">
        <input
          type="text"
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          placeholder="What kind of joke do you want today?"
          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none ring-blue-500 focus:ring-2"
        />
        <button
          type="button"
          onClick={() => void handleTellMeAJoke()}
          className="w-full rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white"
        >
          Tell me a joke
        </button>
      </div>
    </div>
  );
}
