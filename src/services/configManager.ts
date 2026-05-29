import { doc, getDoc } from "firebase/firestore";

import { getFirebaseFirestore } from "@/src/lib/firebase";

const CONFIG_COLLECTION = "configKey";
const CONFIG_DOCUMENT = "configKeyID";
const GEMINI_KEY_FIELD = "GeminiKey";

export async function fetchGeminiKey(): Promise<string | null> {
  const snapshot = await getDoc(
    doc(getFirebaseFirestore(), CONFIG_COLLECTION, CONFIG_DOCUMENT),
  );

  if (!snapshot.exists()) {
    return null;
  }

  const key = snapshot.data()[GEMINI_KEY_FIELD];
  return typeof key === "string" ? key : null;
}
