import {
  arrayUnion,
  doc,
  getDoc,
  setDoc,
  type DocumentReference,
} from "firebase/firestore";

import { getFirebaseFirestore } from "@/src/lib/firebase";
import { jokeFromFirestoreEntry, type Joke } from "@/src/models/Joke";

const COLLECTION_NAME = "favouriteJokes";
const DOCUMENT_ID = "StoreFavJoke";
const ARRAY_FIELD = "favJokeData";

function getDocRef(): DocumentReference {
  return doc(getFirebaseFirestore(), COLLECTION_NAME, DOCUMENT_ID);
}

export async function appendLikedJoke(joke: Joke): Promise<void> {
  const entry = {
    id: `${joke.question}|${joke.answer}`,
    question: joke.question,
    answer: joke.answer,
  };

  await setDoc(
    getDocRef(),
    { [ARRAY_FIELD]: arrayUnion(entry) },
    { merge: true },
  );
}

export async function getFavouriteJokes(): Promise<Joke[]> {
  const snapshot = await getDoc(getDocRef());

  if (!snapshot.exists()) {
    return [];
  }

  const rawArray = snapshot.data()[ARRAY_FIELD];

  if (!Array.isArray(rawArray)) {
    return [];
  }

  return rawArray
    .map((entry) =>
      typeof entry === "object" && entry !== null
        ? jokeFromFirestoreEntry(entry as Record<string, unknown>)
        : null,
    )
    .filter((joke): joke is Joke => joke !== null);
}

export async function deleteFavouriteJoke(joke: Joke): Promise<void> {
  const snapshot = await getDoc(getDocRef());

  if (!snapshot.exists()) {
    return;
  }

  const rawArray = snapshot.data()[ARRAY_FIELD];

  if (!Array.isArray(rawArray)) {
    return;
  }

  const updatedArray = rawArray.filter((entry) => {
    if (typeof entry !== "object" || entry === null) {
      return true;
    }

    const record = entry as Record<string, unknown>;
    return record.question !== joke.question || record.answer !== joke.answer;
  });

  await setDoc(getDocRef(), { [ARRAY_FIELD]: updatedArray });
}
