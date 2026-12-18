<!-- RECONCILED 18 Dec 2026: adapted from the owner-supplied handoff package. Source text preserved; OpenCode added only provenance and portfolio-status notes. See docs/00-project-discovery.md. -->

> Scene placement from the handoff design document §6.1–§6.3; performance constraints from the SRS §8.2. No scene is approved for implementation yet.

# AMAGIFTY Visuals & Events — Design System & Wireframe Specification

**Document:** Visual Design System, Motion Specification & Low-Fidelity Wireframes  
**Version:** 1.0  
**Status:** Proposed design direction for owner review  
**Related:** Information Architecture, PRD, SRS/Technical Architecture

---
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

## 3D performance and failure handling (from SRS/Technical Architecture §8.2)

### 8.2 3D performance

- Lazy-load Three.js/React Three Fiber scene code.
- Use one purposeful hero scene, not continuous expensive full-page rendering.
- Use `frameloop="demand"` or equivalent pause/on-demand strategies where possible.
- Pause rendering when scene is off-screen or tab is hidden.
- Set conservative device pixel ratio and cap large canvas dimensions.
- Prefer compressed geometry and texture assets; avoid unnecessary real-time shadows/post-processing.
- Dispose geometries, materials, textures, listeners and animation frames on teardown.
- Detect WebGL failure and render a static or CSS fallback.
- Use simpler mobile scenes and disable decorative cursor/tilt/orbit behaviors where needed.
