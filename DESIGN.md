# Design

FitCore's public site. Product truth lives in `PRODUCT.md`; public-site strategy
lives in `.impeccable/surfaces/app-public.md`. This file records the durable
visual decisions.

## Direction

A training bill, not a gym brochure. One decisive poster frame per page, hard
rules, print grain, and oversized condensed capitals. The work is the decoration;
nothing is illustrated, rounded, or softened.

## Palette — three colours, no more

| Token   | Value     | Job |
| ------- | --------- | --- |
| `ink`   | `#12100e` | Type, rules, dark bands, ink duotone |
| `paper` | `#f2ead8` | Ground, reversed type, cards |
| `brick` | `#b23a2a` | The single accent |

Tints derived from the two neutrals: `muted` `#6d6355` (secondary text on paper),
`line` `#cfc3ad` (hairlines and hairlines inside forms).

**Brick is spent, not sprinkled.** It is allowed on:

- the free-trial offer: the trial hero and `TrialCTA` bands
- the one photograph per page that needs emphasis (brick duotone)
- eyebrow labels, active nav, focus rings, form errors
- hover fills on solid and outline buttons

It is not allowed as a third section colour, a second label colour, or an
alternating pattern. There is no mustard, no teal, no gradient accent.

### Duotone photography

`DuotoneImage` accepts `ink`, `brick`, or `none`.

- `ink` — grayscale, `mix-blend-luminosity` over `ink`. The default for every
  photograph.
- `brick` — grayscale, `mix-blend-multiply` over `brick`, `brightness-125`. Deep
  red shadows, brick highlights. One or two per page at most.
- `none` — plain grayscale on `line`.

## Type

- Display: **Barlow Condensed 800**, uppercase, `line-height: 0.82`,
  `letter-spacing: -0.035em`. Used at poster scale only.
- Text: **Barlow 400/500/600**.
- Labels: Barlow Condensed 600, `0.72rem`, `0.16em` tracking, uppercase.
- Self-hosted woff2 in `public/fonts` through `next/font/local`.

## Layout and surface

- Max width `1440px`, gutters `20 / 32 / 48px`.
- Grid: 12 columns on desktop, 3 on tablet, single column on mobile.
- Edges are square. No rounded corners, no shadows, no glass.
- Separation comes from 1px `ink` rules and full-width colour fields, never from
  floating cards.
- The header carries a 6px rule split `ink` 60% / `brick` 40%.

### Spacing

Spacing is padding, not margin. Every section owns its own vertical padding and
sits flush against the next 1px rule, so adjacent colour fields meet at a single
line and never open a paper gap between bands.

- **Two band sizes.** Primary content sections use `64px` mobile / `96px`
  desktop (`py-16 lg:py-24`). Supporting bands — the three-step list, facility
  facts, the closing trial CTA, the footer — use `64 / 80px`
  (`py-16 lg:py-20`). Nothing else gets a third size.
- **Inside a band, stay on the 4px scale.** Label to display heading `16px`,
  display heading to body copy `20–24px`, body copy to action `28–32px`, list
  rows `64 / 96px` apart, grid gaps `32–40px`.
- **Display type gets the larger end of the gap.** At `line-height: 0.8` a
  poster heading sits visually close to the paragraph under it, so it takes
  `mt-5` or `mt-6` rather than the `mt-3` that suits small text.
- **Never add section margins to create air.** If a band needs more room, raise
  its own padding; a margin would collapse or expose the background between
  fields.

## Motion

Motion is split by what has to be true at first paint.

**CSS owns the entrance and the reading rule.** `app/globals.css` animates
`[data-hero-line]`, `[data-hero-fade]` and `[data-stamp]` as ordinary keyframes,
starting on the first frame. Nothing is hidden in the markup waiting for
JavaScript, so the hero paints at FCP and LCP never waits on hydration. The
header's progress rule uses `animation-timeline: scroll(root block)`, which also
needs no bundle.

**GSAP owns scroll choreography.** `components/motion/motion-layer.tsx` is a
client component using `useGSAP`, mounted once per route by
`MotionEnhancements`. It is code-split with `next/dynamic` and only mounted
after the first scroll, wheel or key press; it never wraps a page and every
effect is attached to an element a server component already painted. A reader
who never scrolls never downloads it.

| Attribute        | Move |
| ---------------- | ---- |
| `data-hero-line` | each poster line rises and fades in on `expo.out` |
| `data-hero-fade` | supporting copy and actions fade up after the headline |
| `data-stamp`     | the trial stamp is pressed in from `-14°` to `-6°` |
| `data-wipe`      | a photograph is laid behind a travelling edge, settling from 1.16× |
| `data-reveal`    | body content enters once in batches below the fold |
| `data-rule`      | 1px rules draw themselves left to right |
| `data-parallax`  | one photograph plate drifts against the scroll |
| `data-words`     | a statement fills in word by word, scrubbed to scroll |
| `data-count`     | prices count to their printed value once |
| `data-ticker`    | the marquee skews with scroll velocity and settles when you stop |

Rules that keep it honest:

- The entrance animates only `opacity` and `transform`, so it is composited and
  never repaints the outlined type on the main thread.
- Content already on screen is never pre-hidden. `MotionLayer` checks each
  element's position before setting a start state, so the first scroll cannot
  flash a frame shut under the reader's eyes.
- Scroll effects that GSAP applies are invisible without it: the page is
  complete, readable HTML before the chunk arrives. FAQ answers open from CSS
  (`details[open]`), so the control keeps working with no script at all.
- With `prefers-reduced-motion: reduce` no match media context is created, the
  CSS entrance is disabled in one block, the ticker stops, the progress rule is
  hidden, and every price is already final in the HTML. The stamp keeps its
  angle: a rotation is a mark, not a movement.
- `PageMotion` and the preroll inline styles are gone. Wrapping a page in a
  client component made its first paint depend on a 46 KB library; the page is
  now server HTML all the way down.
- The scroll root is not `scroll-behavior: smooth`; ScrollTrigger restores the
  scroll position after refresh, and a smooth root turns that into a dropped
  animation that snaps the reader to the top.

## Deliberate exceptions

Two detector findings are direction, not drift:

- **Cream ground.** `paper` is the sheet the bill is printed on. It is not a
  default warm off-white reached for by reflex; it is the second half of the
  ink/paper pair, and the whole identity collapses without it.
- **The ticker.** One `aria-hidden` marquee separates the hero from the body.
  It is decorative, pauses for `prefers-reduced-motion`, and is the only
  looping motion on the site.

## Requirements carried by the design

- Every page answers "what is this, what does it cost, how do I start" without
  scrolling past a wall of decoration.
- Prices are never hidden behind a CTA.
- Forms show inline errors tied to their input via `aria-describedby`, and a
  `role="status"` success state.
- Visible focus ring: 2px `brick`, 3px offset, on every interactive element.
