/* ============================================================================
   jelly — reusable wiggly-jelly page transition kit
   ----------------------------------------------------------------------------
   import { useJellyTransition, JellyLink, JELLY_PALETTES } from "@/components/jelly";
   ========================================================================== */

export {
  JellyEngine,
  DEFAULT_JELLY_OPTIONS,
  JELLY_PALETTES,
  type JellyOptions,
  type JellyPlayOptions,
} from "./jelly-engine";

export {
  playJellyTransition,
  cancelJellyTransition,
  markJellyNavigation,
  consumeJellyNavigation,
  useJellyTransition,
  type UseJellyTransitionResult,
} from "./JellyTransition";

export { JellyLink, type JellyLinkProps } from "./JellyLink";
