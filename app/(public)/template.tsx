import type { ReactNode } from "react";
import { MotionEnhancements } from "@/components/motion/motion-enhancements";

/**
 * The motion layer lives inside the route template so it hydrates with the
 * page it enhances. In the shared layout it could hydrate and mutate
 * server-painted elements (on scroll restoration or early interaction) before
 * the page segment had finished hydrating, which React reports as a mismatch.
 * Templates also remount per navigation, which resets the layer per route.
 */
export default function PublicTemplate({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <MotionEnhancements />
    </>
  );
}
