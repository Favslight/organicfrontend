"use client";

import { useEffect, useState } from "react";
import { useAuthStore } from "@/lib/stores/authStore";

const getHasHydrated = () => {
  const persist = (useAuthStore as typeof useAuthStore & { persist?: any }).persist;
  if (persist?.hasHydrated) {
    return persist.hasHydrated();
  }
  return true;
};

export default function useAuthReady() {
  const [ready, setReady] = useState(getHasHydrated);

  useEffect(() => {
    const persist = (useAuthStore as typeof useAuthStore & { persist?: any }).persist;
    if (!persist?.onFinishHydration) {
      setReady(true);
      return;
    }

    const unsubscribe = persist.onFinishHydration(() => setReady(true));
    if (persist.hasHydrated()) {
      setReady(true);
    }
    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, []);

  return ready;
}
