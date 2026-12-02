"use client";

import { useSyncExternalStore } from "react";

/** used for the prerendered HTML; the browser swaps in the real year on hydration */
const PRERENDER_YEAR = 2026;
const noSubscribe = () => () => {};

/** The current year, for copyright lines — without reading the clock while prerendering. */
export function useYear() {
  return useSyncExternalStore(
    noSubscribe,
    () => new Date().getFullYear(),
    () => PRERENDER_YEAR,
  );
}
