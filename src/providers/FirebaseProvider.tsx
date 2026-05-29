"use client";

import { createContext, useContext, useEffect, useState } from "react";

import { getFirebaseApp } from "@/src/lib/firebase";

type FirebaseContextValue = {
  ready: boolean;
  error: string | null;
};

const FirebaseContext = createContext<FirebaseContextValue>({
  ready: false,
  error: null,
});

export function FirebaseProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      getFirebaseApp();
      setReady(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Firebase init failed.");
    }
  }, []);

  return (
    <FirebaseContext.Provider value={{ ready, error }}>
      {children}
    </FirebaseContext.Provider>
  );
}

export function useFirebase() {
  return useContext(FirebaseContext);
}
