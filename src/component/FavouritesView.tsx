"use client";

import { useEffect, useState } from "react";

import FavouriteCardComp from "@/src/component/FavouriteCardComp";
import type { Joke } from "@/src/models/Joke";
import { jokeId } from "@/src/models/Joke";
import { getFavouriteJokes } from "@/src/services/favouriteJokeFirestoreService";
import { useFirebase } from "@/src/providers/FirebaseProvider";

export default function FavouritesView() {
  const { ready, error: firebaseError } = useFirebase();
  const [jokes, setJokes] = useState<Joke[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!ready) {
      return;
    }

    async function loadFavourites() {
      setLoading(true);
      setError(null);

      try {
        const favourites = await getFavouriteJokes();
        setJokes(favourites);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load favourites.",
        );
      } finally {
        setLoading(false);
      }
    }

    void loadFavourites();
  }, [ready]);

  function handleDeleted(joke: Joke) {
    setJokes((current) =>
      current.filter((item) => jokeId(item) !== jokeId(joke)),
    );
  }

  return (
    <div className="min-h-[32rem] bg-[#cfe4d5] px-5 py-8">
      <h2 className="text-3xl font-black text-gray-900">Favourites</h2>
      <p className="mt-1 text-sm text-gray-700">
        Jokes you swiped right on, synced from Firebase.
      </p>

      {firebaseError && (
        <p className="mt-4 rounded-lg bg-red-100 px-3 py-2 text-sm text-red-700">
          {firebaseError}
        </p>
      )}

      {loading && (
        <p className="mt-8 text-center text-gray-600">Loading favourites...</p>
      )}

      {error && (
        <p className="mt-8 rounded-lg bg-red-100 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      )}

      {!loading && !error && jokes.length === 0 && (
        <p className="mt-8 text-center text-gray-600">
          No favourites yet. Swipe right on a joke to save it here.
        </p>
      )}

      <div className="mt-6 space-y-4">
        {jokes.map((joke) => (
          <FavouriteCardComp
            key={jokeId(joke)}
            joke={joke}
            onDeleted={handleDeleted}
          />
        ))}
      </div>
    </div>
  );
}
