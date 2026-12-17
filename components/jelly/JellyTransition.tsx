"use client";

/* ============================================================================
   JellyTransition.tsx — React layer over the jelly engine
   ----------------------------------------------------------------------------
   - playJellyTransition(opts)  : imperative, works anywhere (even outside React)
   - useJellyTransition(cfg?)   : { play, isPlaying } — the React-idiomatic way
   - <JellyStatus />            : tiny helper if you want to render play-state UI

   The engine keeps ONE singleton canvas on <body>, so transitions survive
   route changes in the Next.js App Router without any provider. There is
   deliberately nothing to render — the overlay mounts itself when needed.
   ========================================================================== */

import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";
import {
  JellyEngine,
  type JellyOptions,
  type JellyPlayOptions,
} from "./jelly-engine";

let singleton: JellyEngine | null = null;
let navInFlightUntil = 0;

export function markJellyNavigation(): void {
  navInFlightUntil = Date.now() + 4000;
}

export function consumeJellyNavigation(): boolean {
  if (Date.now() < navInFlightUntil) {
    navInFlightUntil = 0;
    return true;
  }
  return false;
}

function getEngine(): JellyEngine {
  if (!singleton) singleton = new JellyEngine();
  return singleton;
}

/** Imperative API — safe to call from event handlers, effects, anywhere. */
export function playJellyTransition(
  opts?: JellyPlayOptions & Partial<JellyOptions>,
): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  return getEngine().play(opts);
}

/** Abort a running transition instantly. */
export function cancelJellyTransition(): void {
  singleton?.cancel();
}

export interface UseJellyTransitionResult {
  /** trigger a transition; onCovered fires while the screen is covered */
  play: (opts?: JellyPlayOptions & Partial<JellyOptions>) => Promise<void>;
  /** true while the jelly is animating */
  isPlaying: boolean;
}

/**
 * const { play, isPlaying } = useJellyTransition({ angle: 32, palette: [...] });
 * play({ onCovered: () => router.push("/next-page") });
 */
export function useJellyTransition(
  config?: Partial<JellyOptions>,
): UseJellyTransitionResult {
  const engine = getEngine();
  const configRef = useRef(config);

  /* apply config once on mount (per-call opts override at play() time) */
  useEffect(() => {
    if (configRef.current) engine.setDefaults(configRef.current);
  }, [engine]);

  const subscribe = useCallback(
    (cb: () => void) => engine.subscribe(cb),
    [engine],
  );
  const isPlaying = useSyncExternalStore(
    subscribe,
    () => engine.getIsPlaying(),
    () => false,
  );

  const play = useCallback(
    (opts?: JellyPlayOptions & Partial<JellyOptions>) => {
      if (typeof window === "undefined") return Promise.resolve();
      return engine.play(opts);
    },
    [engine],
  );

  return { play, isPlaying };
}
