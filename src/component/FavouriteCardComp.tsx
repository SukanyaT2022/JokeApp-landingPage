"use client";

import type { Joke } from "@/src/models/Joke";
import { deleteFavouriteJoke } from "@/src/services/favouriteJokeFirestoreService";

type FavouriteCardCompProps = {
  joke: Joke;
  onDeleted: (joke: Joke) => void;
};

export default function FavouriteCardComp({
  joke,
  onDeleted,
}: FavouriteCardCompProps) {
  async function handleDelete() {
    try {
      await deleteFavouriteJoke(joke);
      onDeleted(joke);
    } catch (error) {
      console.error("Failed to delete favourite joke:", error);
    }
  }

  const shareText = `${joke.question}\n${joke.answer}`;

  return (
    <article className="relative rounded-xl border-2 border-white bg-white p-5 shadow-lg">
      <button
        type="button"
        aria-label="Remove favourite"
        onClick={() => void handleDelete()}
        className="absolute -right-2 -top-2 rounded-full bg-white px-2 py-1 text-lg text-gray-500 shadow"
      >
        ×
      </button>

      <div className="flex items-start gap-3">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-orange-100 text-3xl">
          😺
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-semibold text-gray-900">{joke.question}</h3>
          <p className="mt-1 text-sm text-gray-600">{joke.answer}</p>
        </div>
      </div>

      <div className="mt-4 flex gap-2">
        <button
          type="button"
          onClick={() => {
            if (navigator.share) {
              void navigator.share({ title: joke.question, text: shareText });
            } else {
              void navigator.clipboard.writeText(shareText);
            }
          }}
          className="rounded-lg bg-gray-100 px-3 py-2 text-sm font-medium text-gray-800"
        >
          Share
        </button>
        <button
          type="button"
          className="rounded-lg bg-pink-100 px-3 py-2 text-sm font-medium text-pink-700"
        >
          ♥ Liked
        </button>
      </div>
    </article>
  );
}
