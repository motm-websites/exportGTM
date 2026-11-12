"use client";

import { useSyncExternalStore } from "react";

function subscribe(callback: () => void) {
  window.addEventListener("load", callback);
  return () => window.removeEventListener("load", callback);
}

/** True once the window `load` event has fired (immediately on client-side navigations); false during SSR/hydration. */
export function usePageLoaded() {
  return useSyncExternalStore(
    subscribe,
    () => document.readyState === "complete",
    () => false
  );
}
