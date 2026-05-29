"use client";

import { useEffect, useState } from "react";
import type { User } from "firebase/auth";

import { subscribeToAuthState } from "@/src/services/authService";
import { useFirebase } from "@/src/providers/FirebaseProvider";

export function useAuth() {
  const { ready, error: firebaseError } = useFirebase();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!ready) {
      return;
    }

    const unsubscribe = subscribeToAuthState((nextUser) => {
      setUser(nextUser);
      setLoading(false);
    });

    return unsubscribe;
  }, [ready]);

  return {
    user,
    loading: !ready || loading,
    firebaseError,
    isLoggedIn: Boolean(user),
  };
}
