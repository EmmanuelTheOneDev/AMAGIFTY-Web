<!-- RECONCILED 18 Dec 2026: adapted from the owner-supplied handoff package. Source text preserved; OpenCode added only provenance and portfolio-status notes. See docs/00-project-discovery.md. -->

> Extracted from the handoff design document §6–§8, including the twelve supplied techniques and their fallbacks.

# AMAGIFTY Visuals & Events — Design System & Wireframe Specification

**Document:** Visual Design System, Motion Specification & Low-Fidelity Wireframes  
**Version:** 1.0  
**Status:** Proposed design direction for owner review  
**Related:** Information Architecture, PRD, SRS/Technical Architecture

---
## 6. 3D and motion system

The user supplied twelve motion/3D ideas. Apply them selectively and define a simpler fallback for mobile, keyboard and low-power devices.

| # | Technique | Intended use | Interaction/fallback |
|---:|---|---|---|
| 1 | Exploded view | Hero or service-transition object assembled from layered frames/cards/visual elements | Static layered composition when WebGL/reduced motion |
| 2 | Image accordions | Featured portfolio row; focus one image while adjacent panels compress | Keyboard buttons; tap-to-expand; no hover-only behavior |
| 3 | IntersectionObserver with root margins | Trigger section reveals as the section crosses the visual midpoint | One-shot reveals; no essential content hidden before observation |
| 4 | Side-to-side “melting” page transition | Decorative route/section wipe using a masked gradient or liquid-like overlay | Skip or shorten when reduced motion is enabled; never block navigation |
| 5 | Independent image scroll speeds | Parallax on selected gallery layers | Disable or greatly reduce on touch/reduced-motion |
| 6 | Slow movement + filter blur | Background atmosphere and transition depth, not on important faces/text | Keep blur subtle; reduce on mobile and disable when expensive |
| 7 | Drag-to-orbit wheel, trig positioning and matrix transform | Optional featured-work wheel, with angle mapped to x/y/z using sine/cosine and transforms | Pointer, touch and keyboard alternatives; update via requestAnimationFrame; pause when off-screen |
| 8 | Shuffle grid | “Shuffle the work” control on the portfolio page | Stable item IDs; announce reordered content to screen readers; deterministic order on refresh |
| 9 | Magnetic buttons, cursor spotlight, tilt cards, scroll reveals, sticky nav, hover feedback, custom cursor, smooth back-to-top | Micro-interaction layer | Desktop pointer enhancements only; native cursor preserved for touch and accessibility; no critical control relies on magnetic behavior |
| 10 | Stretched `TorusGeometry` | Abstract 3D frame/ring motif in hero/transition scene | Static CSS/SVG shape on low-power/reduced-motion |
| 11 | `CatmullRomCurve3` path | 3D visual thread linking story sections | Decorative; avoid making the path necessary to understand navigation |
| 12 | Scroll-linked offsets between sections | Move a selected visual object through the page to create continuity | Do not hijack scroll; normal document scroll remains intact |

### 6.1 Scroll activation logic

For “crossing the middle of the screen” effects, use a centered observer band rather than a broad viewport threshold. A typical starting value is `rootMargin: "-45% 0px -45% 0px"` with a low threshold, then adjust based on section height and real devices. Ensure that an element is not permanently hidden if the observer never fires.

### 6.2 Drag-to-orbit concept

- Store a normalized rotation angle from pointer/touch input.
- Map each gallery item's angular position to x/y/z using sine and cosine.
- Compose transforms predictably; do not overwrite unrelated transforms from other effects.
- Animate with `requestAnimationFrame` or the chosen animation system and cancel/pause when not visible.
- Use a stable layout for keyboard users (left/right or previous/next controls); provide visible instructions and a reset state.

### 6.3 3D scene placement

- **Home hero:** one memorable scene, not a collection of unrelated effects. Portfolio imagery should be visually prominent.
- **Portfolio:** image accordion is the primary interaction; orbit wheel and shuffle are optional enhancements, not simultaneous competing controls.
- **Services:** a continuous 3D path or a small exploded visual can connect the two service pillars.
- **Page transitions:** one route transition effect applied consistently, with a reduced-motion alternative.
- **Packages/forms:** keep these grounded, readable, fast and conventional. Avoid heavy WebGL behind forms or pricing tables.

## 7. Motion timing

Indicative motion tokens (tune by testing):
- Micro hover/focus: 140–220ms.
- Button magnetic/tilt response: 180–320ms, subtle.
- Card reveal: 450–700ms with ease-out.
- Section transitions: 600–1000ms, only for selected moments.
- Background drift: very slow and low amplitude.

Avoid constant motion that competes with event footage. Pause off-screen animation. Never animate layout in ways that cause content jump or prevent scrolling.

## 8. Accessibility and resilience

- Respect `prefers-reduced-motion` globally. Reduced motion is a complete design mode, not simply a lower animation duration.
- Keep semantic HTML and logical heading hierarchy.
- All actions must be keyboard reachable with visible focus styles.
- Provide keyboard equivalents for draggable/orbit interactions.
- Do not use hover as the only disclosure mechanism.
- Custom cursor must be disabled on touch/coarse pointer and must never hide the native pointer when it is needed.
- Maintain contrast for text, labels, controls, gradients and overlays.
- Use captions/transcripts when spoken content is essential; videos should not be the only source of important information.
