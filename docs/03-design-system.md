<!-- RECONCILED 18 Dec 2026: adapted from the owner-supplied handoff package. Source text preserved; OpenCode added only provenance and portfolio-status notes. See docs/00-project-discovery.md. -->

> Extracted from the handoff design document §1–§5, §8 and §11. Exact brand blue, CTA accent and font choices remain OPEN.

# AMAGIFTY Visuals & Events — Design System & Wireframe Specification

**Document:** Visual Design System, Motion Specification & Low-Fidelity Wireframes  
**Version:** 1.0  
**Status:** Proposed design direction for owner review  
**Related:** Information Architecture, PRD, SRS/Technical Architecture

---
## 1. Design intent

Create a premium, cinematic, elegant and bold website that feels like an immersive creative studio rather than a generic event vendor template. The 3D environment should increase the emotional impact of the work, while real AMAGIFTY photographs and videos remain the principal proof of quality.

**Brand:** AMAGIFTY Visuals & Events  
**Core colours:** Blue, black and white.  
**Personality:** Luxury elegance + bold cinematic motion.  
**Primary conversion actions:** Book an Event, Request a Quote, Chat with us.

The exact official blue is not yet supplied. Do not invent the final brand-blue token. Sample the official brand artwork once it is available and record the sampled value in the design tokens.

## 2. Colour system

### 2.1 Core brand tokens

| Token | Value | Status | Use |
|---|---|---|---|
| `--brand-blue` | `TBD_FROM_APPROVED_BRAND_ARTWORK` | Pending | Brand identity, links, active states, accents |
| `--brand-blue-deep` | Derived after blue approval | Pending | Dark blue gradients, 3D lights, panels |
| `--brand-black` | `#080A10` | Proposed neutral | Main dark backgrounds |
| `--brand-black-soft` | `#11141C` | Proposed neutral | Cards and secondary dark surfaces |
| `--brand-white` | `#F7F8FC` | Proposed neutral | Main light text |
| `--text-muted-dark` | `#B7BECC` | Proposed neutral | Secondary text on dark surfaces |
| `--surface-light` | `#F4F5F8` | Proposed neutral | Optional light editorial sections |
| `--border-dark` | `rgba(255,255,255,.14)` | Proposed | Subtle separators |

### 2.2 Complementary CTA accent — Champagne Amber

The user requested a CTA colour that complements the blue/black/white brand palette. **Champagne Amber** is the recommended complementary accent. It is a proposal for approval, not an existing official brand colour.

| Token | Value | Use |
|---|---|---|
| `--cta-champagne` | `#F7D28B` | Gradient start |
| `--cta-amber` | `#E7A23B` | Gradient end / solid fallback |
| `--cta-hover-start` | `#F9DFA8` | Hover gradient start |
| `--cta-hover-end` | `#D98B2D` | Hover gradient end |
| `--cta-text` | `#111318` | Dark CTA label/icon |

```css
:root {
  --brand-blue: /* sample from approved logo/brand asset */;
  --brand-black: #080A10;
  --brand-black-soft: #11141C;
  --brand-white: #F7F8FC;
  --text-muted-dark: #B7BECC;
  --cta-champagne: #F7D28B;
  --cta-amber: #E7A23B;
  --cta-hover-start: #F9DFA8;
  --cta-hover-end: #D98B2D;
  --cta-text: #111318;
  --gradient-cta: linear-gradient(135deg, var(--cta-champagne) 0%, var(--cta-amber) 100%);
  --gradient-cta-hover: linear-gradient(135deg, var(--cta-hover-start) 0%, var(--cta-hover-end) 100%);
  --gradient-brand: linear-gradient(135deg, var(--brand-blue) 0%, var(--brand-blue-deep) 100%);
}
```

### Gradient rules

- Champagne-to-amber is reserved for primary CTAs: Book an Event, Request a Quote, and the floating Chat with us button.
- The blue gradient family is used for brand atmosphere, active navigation, section lighting, selected chips, and 3D scenes.
- Black-to-deep-blue radial gradients create depth behind hero scenes and media.
- White/blue translucent gradients may be used for subtle glass surfaces, but never reduce text legibility.
- Avoid placing strong gradients on every button, card and heading. Gradient must express hierarchy, not visual noise.
- Always provide a solid background fallback and check contrast for every text/background pair.
- CTA accent and exact official blue must be approved before production visual sign-off.

## 3. Typography

**Proposed pairing:** an editorial display serif for selected large headlines, paired with a clean contemporary sans-serif for navigation, body copy, forms and controls.

Suggested implementation pair:
- Display: `Cormorant Garamond` or `DM Serif Display` (choose one after logo/portfolio review).
- UI/body: `Manrope` or `Inter` (choose one after readability testing).

Do not use the display face for long paragraphs, forms, price details or small labels. Use `next/font` or another approved self-hosting strategy to avoid layout shifts and unnecessary external font requests.

Type hierarchy (responsive fluid sizes; indicative only):

| Token | Desktop range | Mobile range | Use |
|---|---:|---:|---|
| Display XL | 64–88px | 42–54px | Hero statement |
| H1 | 52–68px | 36–46px | Main page title |
| H2 | 36–48px | 28–36px | Section headings |
| H3 | 24–30px | 21–26px | Cards/subsections |
| Body large | 18–20px | 17–19px | Lead copy |
| Body | 16–18px | 16–17px | Body and descriptions |
| Caption | 12–14px | 12–14px | Metadata and notes |

## 4. Layout and spacing

- Mobile-first layout, with generous negative space and strong editorial compositions.
- Main content max width: approximately 1280–1440px depending on section; wider full-bleed visual scenes may extend edge-to-edge.
- Desktop grid: 12 columns; tablet: 8 columns; mobile: 4 columns.
- Page gutters (indicative): 24–40px desktop, 20–24px tablet, 16–20px mobile.
- Section spacing: deliberate and generous; use rhythm rather than uniform giant whitespace.
- Card corners: restrained radius, not overly rounded. Reserve full pills for tags, filters and CTA controls.
- Maintain high legibility in price cards and enquiry forms; avoid 3D transforms on essential text-heavy controls.

Suggested test viewports: 360×800, 390×844, 768×1024, 1024×768, 1366×768, 1440×900, 1920×1080.

## 5. Image and video art direction

- Real, approved AMAGIFTY work takes precedence over stock imagery.
- Use stock/abstract 3D visuals only as supplemental atmosphere when real assets do not cover a section.
- Curate hero assets based on composition, emotional resonance, sharpness, aspect ratio and publication permission.
- Use portrait assets for mobile-first event storytelling and vertical reels; use landscape or wide crops for selected hero/editorial moments.
- Preserve the original file. Generate derivatives for the web; never overwrite originals.
- Use focal-point metadata for crops. Do not crop faces or key event details without review.
- Video previews should have poster frames, descriptive labels and click/tap-to-play behavior. Avoid sound-on autoplay.
- Use `alt` text for meaningful photos; decorative media gets empty alt text. Captions should describe the event/project without exposing private client information.
## 8. Accessibility and resilience

- Respect `prefers-reduced-motion` globally. Reduced motion is a complete design mode, not simply a lower animation duration.
- Keep semantic HTML and logical heading hierarchy.
- All actions must be keyboard reachable with visible focus styles.
- Provide keyboard equivalents for draggable/orbit interactions.
- Do not use hover as the only disclosure mechanism.
- Custom cursor must be disabled on touch/coarse pointer and must never hide the native pointer when it is needed.
- Maintain contrast for text, labels, controls, gradients and overlays.
- Use captions/transcripts when spoken content is essential; videos should not be the only source of important information.
- Ensure the floating WhatsApp button does not overlap the form submit button or system safe-area.
## 11. Design approval checklist

- [ ] Exact brand blue sampled/approved.
- [ ] Champagne Amber CTA accent approved or replaced.
- [ ] Logo/wordmark files supplied and correct clear space defined.
- [ ] Display and body fonts approved.
- [ ] Hero visual selected from reviewed portfolio assets.
- [ ] Portfolio categories confirmed from real assets.
- [ ] Desktop home and mobile home wireframes approved.
- [ ] Event booking form and WhatsApp handoff approved.
- [ ] Social management enquiry form approved.
- [ ] Reduced-motion and touch fallbacks demonstrated.
- [ ] Performance and accessibility checks pass.
