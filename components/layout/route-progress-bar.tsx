"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { usePathname } from "next/navigation";

type Phase = "idle" | "loading" | "finishing";

const BAR_STYLES: Record<Phase, CSSProperties> = {
  idle: { transform: "scaleX(0)", opacity: 0, transition: "none" },
  loading: {
    transform: "scaleX(0.85)",
    opacity: 1,
    transition:
      "transform 8000ms cubic-bezier(0.1, 0.7, 0.2, 1), opacity 150ms ease-out",
  },
  finishing: {
    transform: "scaleX(1)",
    opacity: 0,
    transition: "transform 180ms ease-out, opacity 200ms ease-out 120ms",
  },
};

/**
 * Slim top loading bar for page-to-page dashboard navigations.
 * Same-page query changes (filters/pagination) keep their inline loading UI.
 */
export function RouteProgressBar() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("idle");
  const phaseRef = useRef<Phase>("idle");
  const showTimer = useRef<number | null>(null);
  const resetTimer = useRef<number | null>(null);
  const isFirstPathname = useRef(true);

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }

      const anchor = target.closest("a");
      if (!anchor || !anchor.getAttribute("href")) {
        return;
      }

      if (anchor.target && anchor.target !== "_self") {
        return;
      }

      if (anchor.hasAttribute("download")) {
        return;
      }

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) {
        return;
      }

      // Only full page changes; same-pathname links (filters/pagination) use inline UI.
      if (url.pathname === window.location.pathname) {
        return;
      }

      if (resetTimer.current !== null) {
        window.clearTimeout(resetTimer.current);
        resetTimer.current = null;
      }

      if (showTimer.current !== null) {
        window.clearTimeout(showTimer.current);
      }

      showTimer.current = window.setTimeout(() => {
        showTimer.current = null;
        phaseRef.current = "loading";
        setPhase("loading");
      }, 120);
    }

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  useEffect(() => {
    if (isFirstPathname.current) {
      isFirstPathname.current = false;
      return;
    }

    if (showTimer.current !== null) {
      window.clearTimeout(showTimer.current);
      showTimer.current = null;
    }

    if (phaseRef.current !== "loading") {
      return;
    }

    phaseRef.current = "finishing";
    setPhase("finishing");
    resetTimer.current = window.setTimeout(() => {
      phaseRef.current = "idle";
      setPhase("idle");
      resetTimer.current = null;
    }, 400);
  }, [pathname]);

  useEffect(() => {
    return () => {
      if (showTimer.current !== null) {
        window.clearTimeout(showTimer.current);
      }

      if (resetTimer.current !== null) {
        window.clearTimeout(resetTimer.current);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-brick"
      style={BAR_STYLES[phase]}
    />
  );
}
