"use client";

/* ============================================================================
   JellyLink.tsx — <a>-compatible navigation link that runs the jelly
   transition and swaps the route underneath the jelly cover.
   Works with the Next.js App Router (useRouter + router.push).
   Middle-click / cmd-click / ctrl-click still opens normally.
   ========================================================================== */

import { useRouter } from "next/navigation";
import {
  markJellyNavigation,
  playJellyTransition,
} from "./JellyTransition";
import type { JellyOptions } from "./jelly-engine";
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";

export interface JellyLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string;
  /** per-transition overrides (palette, angle, speed...) */
  transition?: Partial<JellyOptions>;
  /** extra callback fired alongside the route swap, still covered */
  onCovered?: () => void;
  children?: ReactNode;
}

export function JellyLink({
  href,
  transition,
  onCovered,
  children,
  onClick,
  ...rest
}: JellyLinkProps) {
  const router = useRouter();

  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    onClick?.(e);
    if (e.defaultPrevented) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    markJellyNavigation();
    playJellyTransition({
      ...transition,
      onCovered: () => {
        onCovered?.();
        router.push(href);
      },
    });
  }

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
