"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/**
 * The GSAP layer, loaded as its own chunk after the reader shows intent.
 *
 * It renders nothing and never wraps the page: every effect is attached to an
 * element that a server component already painted, addressed by `data-*`:
 *
 *   data-wipe       a photograph laid down behind a travelling edge
 *   data-parallax   a photograph drifting against the page
 *   data-words      a statement that fills in word by word on scroll
 *   data-count      a price that counts to its printed value
 *   data-reveal     body content entering once, in batches
 *   data-rule       a hairline that draws itself
 *   data-ticker     a marquee that leans into fast scrolling
 *
 * The hero's entrance is CSS (`app/globals.css`) and runs at first paint, so
 * this file never re-hides anything above the fold. It is mounted once per
 * route by `MotionEnhancements`; `useGSAP` reverts every tween and trigger on
 * unmount.
 */
export default function MotionLayer() {
  useGSAP(
    () => {
      ScrollTrigger.config({ ignoreMobileResize: true });

      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const viewport = window.innerHeight;
        const inView = (el: Element) =>
          el.getBoundingClientRect().top < viewport * 0.92;
        const toArray = <T extends Element>(selector: string) =>
          gsap.utils.toArray<T>(selector);
        const cleanups: Array<() => void> = [];

        /* Photographs. A print-sheet edge travels across the frame and the
           image settles out of an overscale. Frames already on screen are
           left alone: the reader is looking at them, and a wipe or a zoom
           starting under their eyes reads as a glitch, not as motion. */
        toArray<HTMLElement>("[data-wipe]").forEach((frame) => {
          if (inView(frame)) return;

          const image = frame.querySelector("img");
          const timeline = gsap.timeline({
            scrollTrigger: { trigger: frame, start: "top 95%", once: true },
          });

          timeline.fromTo(
            frame,
            { clipPath: "inset(0 0 0 100%)" },
            {
              clipPath: "inset(0 0 0 0%)",
              duration: 1.05,
              ease: "power4.inOut",
              clearProps: "clipPath",
            },
          );

          if (image) {
            timeline.fromTo(
              image,
              { scale: 1.16 },
              {
                scale: 1,
                duration: 1.55,
                ease: "power3.out",
              },
              0,
            );
          }
        });

        /* Body content enters once, in batches, so a row moves together. Only
           content still below the fold is pre-hidden. */
        const reveals = toArray<HTMLElement>("[data-reveal]").filter(
          (el) => !inView(el),
        );

        if (reveals.length) {
          gsap.set(reveals, { opacity: 0, y: 24 });
          ScrollTrigger.batch(reveals, {
            start: "top 92%",
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, {
                opacity: 1,
                y: 0,
                duration: 0.9,
                ease: "power3.out",
                stagger: 0.075,
                overwrite: true,
              }),
          });
        }

        /* Hairlines that draw themselves, left to right. */
        toArray<HTMLElement>("[data-rule]").forEach((rule) => {
          const trigger = rule.parentElement ?? rule;
          if (inView(trigger)) return;

          gsap.from(rule, {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 1.15,
            ease: "expo.out",
            scrollTrigger: {
              trigger,
              start: "top 90%",
              once: true,
            },
          });
        });

        /* One plate drifts against the scroll. */
        toArray<HTMLElement>("[data-parallax]").forEach((frame) => {
          const image = frame.querySelector("img");
          if (!image) return;

          gsap.fromTo(
            image,
            { yPercent: -7, scale: 1.16 },
            {
              yPercent: 7,
              scale: 1.16,
              ease: "none",
              scrollTrigger: {
                trigger: frame,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        });

        /* A statement that fills in word by word, scrubbed to the scroll. */
        toArray<HTMLElement>("[data-words]").forEach((block) => {
          const words = block.querySelectorAll<HTMLElement>("[data-word]");
          if (!words.length) return;

          gsap.fromTo(
            words,
            { opacity: 0.32 },
            {
              opacity: 1,
              ease: "none",
              stagger: 0.35,
              scrollTrigger: {
                trigger: block,
                start: "top 85%",
                end: "bottom 60%",
                scrub: 0.4,
              },
            },
          );
        });

        /* Prices count to the figure the server already printed. */
        const number = new Intl.NumberFormat("en-US");

        toArray<HTMLElement>("[data-count]").forEach((el) => {
          const target = Number(el.dataset.count);
          if (!Number.isFinite(target)) return;

          const state = { value: 0 };

          gsap.to(state, {
            value: target,
            duration: 1.15,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 96%", once: true },
            onStart: () => {
              el.textContent = number.format(0);
            },
            onUpdate: () => {
              el.textContent = number.format(Math.round(state.value));
            },
            onComplete: () => {
              el.textContent = number.format(target);
            },
          });
        });

        /* The ticker leans into fast scrolling and settles when it stops. */
        toArray<HTMLElement>("[data-ticker]").forEach((ticker) => {
          const inner = ticker.querySelector<HTMLElement>("[data-ticker-skew]");
          if (!inner) return;

          const skew = gsap.quickTo(inner, "skewX", {
            duration: 0.55,
            ease: "power3",
          });

          ScrollTrigger.create({
            trigger: ticker,
            start: "top bottom",
            end: "bottom top",
            onUpdate: (self) =>
              skew(gsap.utils.clamp(-16, 16, self.getVelocity() / -240)),
          });

          const settle = () => skew(0);
          ScrollTrigger.addEventListener("scrollEnd", settle);
          cleanups.push(() =>
            ScrollTrigger.removeEventListener("scrollEnd", settle),
          );
        });

        /* FAQ answers animate from CSS (`app/globals.css`): a native details
           element is the accessible control, and it needs no JavaScript. */

        return () => cleanups.forEach((fn) => fn());
      });

      /* Re-measure once the webfonts land, and again when every image has
         settled, so no trigger is calibrated against a shorter page. */
      let frame = 0;
      const refresh = () => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => ScrollTrigger.refresh());
      };

      document.fonts?.ready.then(refresh).catch(() => {});
      window.addEventListener("load", refresh);

      return () => {
        cancelAnimationFrame(frame);
        window.removeEventListener("load", refresh);
        mm.revert();
      };
    },
    { revertOnUpdate: true },
  );

  return null;
}
