"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/**
 * GSAP is a separate, conditionally-mounted chunk. Nothing renders until the
 * reader scrolls or presses a key, so the first paint never waits for the
 * animation library, and the page is complete HTML without it.
 *
 * The layer is keyed by pathname: on client navigation the old ScrollTriggers
 * unmount and a fresh layer is mounted for the new route.
 */
const MotionLayer = dynamic(() => import("./motion-layer"), { ssr: false });

export function MotionEnhancements() {
  const pathname = usePathname();
  const started = useRef(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if (started.current || window.scrollY > 0) {
      started.current = true;
      setActive(true);
      return;
    }

    const events = ["wheel", "touchmove", "keydown", "scroll"] as const;

    const start = () => {
      started.current = true;
      setActive(true);
      events.forEach((event) => window.removeEventListener(event, start));
    };

    events.forEach((event) =>
      window.addEventListener(event, start, { passive: true }),
    );

    return () =>
      events.forEach((event) => window.removeEventListener(event, start));
  }, [pathname]);

  return active ? <MotionLayer key={pathname} /> : null;
}
