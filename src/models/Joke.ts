export type Joke = {
  question: string;
  answer: string;
};

export function jokeId(joke: Pick<Joke, "question" | "answer">): string {
  return `${joke.question}|${joke.answer}`;
}

export function jokeFromFirestoreEntry(
  entry: Record<string, unknown>,
): Joke | null {
  const question = entry.question;
  const answer = entry.answer;

  if (typeof question !== "string" || typeof answer !== "string") {
    return null;
  }

  return { question, answer };
}
