"use client";

import { useSyncExternalStore } from "react";

const changed = "paramchange";
const subscribe = (notify: () => void) => {
  window.addEventListener("popstate", notify);
  window.addEventListener(changed, notify);
  return () => {
    window.removeEventListener("popstate", notify);
    window.removeEventListener(changed, notify);
  };
};

// A choice kept in the address bar, so a link or reload opens the same view. Unknown values fall back.
export function useParam<T extends string>(name: string, allowed: readonly T[], fallback: T) {
  const value = useSyncExternalStore(subscribe, () => new URLSearchParams(window.location.search).get(name), () => null);
  const set = (to: T) => {
    const url = new URL(window.location.href);
    if (to === fallback) url.searchParams.delete(name);
    else url.searchParams.set(name, to);
    window.history.replaceState(null, "", url);
    window.dispatchEvent(new Event(changed));
  };
  return [allowed.find((a) => a === value) ?? fallback, set] as const;
}
