<!-- RECONCILED 18 Dec 2026: adapted from the owner-supplied handoff package. Source text preserved; OpenCode added only provenance and portfolio-status notes. See docs/00-project-discovery.md. -->

> Extracted from the handoff SRS §1, §6–§10 and §12. Technical architecture, data model, security, media pipeline and deployment have their own canonical files in this folder.

# AMAGIFTY Visuals & Events — Software Requirements Specification (SRS) & Technical Architecture

**Document:** Software Requirements Specification and Solution Architecture  
**Version:** 1.0  
**Status:** Proposed technical baseline for owner review; unresolved choices are explicitly marked.  
**Related documents:**
- `AMAGIFTY_Information_Architecture_and_User_Flows.md`
- `AMAGIFTY_Design_System_and_Wireframes.md`
- `AMAGIFTY_PRD.md`
- `AMAGIFTY_Implementation_and_Deployment_Plan.md`
- `amagifty_discovery_notes.md`

---
## 1. Purpose and scope

This document defines the proposed software architecture, major application modules, data structures, integration boundaries, security controls, operational environments, and technical acceptance criteria for the AMAGIFTY public website.

The solution is a public-facing, responsive marketing and enquiry website. It is **not** an automated booking engine, payment processor, social account management platform, or CRM in the initial release.

### 1.1 Confirmed technology direction

| Layer | Direction | Status |
|---|---|---|
| UI framework | React | Confirmed by owner |
| Web framework | Next.js | Confirmed by owner |
| Hosting/deployment | Vercel | Confirmed by owner |
| Database/platform | Supabase | Confirmed by owner |
| Language | TypeScript | Recommended; owner approval not separately requested |
| 3D | Three.js with React Three Fiber | Proposed implementation approach |
| Styling | CSS design tokens; Tailwind CSS or CSS Modules to be selected after repository inspection | Open implementation choice |

Use the Next.js App Router unless repository constraints or a verified compatibility issue justify another option. Next.js documentation describes the App Router as using React Server Components, Suspense, and Server Functions; pages and layouts should remain server-rendered by default, with client components reserved for interactions and browser-only APIs. See the official references in Section 13.

### 1.2 Release boundary

**Initial public release includes:** public pages, approved portfolio media, wedding package information, event enquiry form, social media management enquiry, WhatsApp handoff, global floating WhatsApp action, responsive behavior, accessibility, SEO, and Vercel deployment.

**Not included unless approved:** admin dashboard, owner authentication, enquiry inbox/CRM, database persistence of personal enquiry data, online payment, calendar availability, automatic booking confirmation, automated social publishing, customer accounts, or a client portal.

---
## 6. WhatsApp integration and form requirements

### 6.1 Global WhatsApp action

A floating **Chat with us** control appears on every public route. It opens the AMAGIFTY WhatsApp chat with a short default message. The component must be keyboard accessible, screen-reader labelled, mobile safe-area aware, and never obscure essential content.

### 6.2 Number handling

The supplied local number is `08143031363`. The country code and complete international digits-only form have not been confirmed. Do not generate a production `wa.me` link from a guessed number.

Use one centralized config variable after confirmation, for example:

```text
NEXT_PUBLIC_WHATSAPP_NUMBER=confirmed_international_digits_only
```

No spaces, `+`, brackets, hyphens or leading trunk prefix in the configured value. This is a format example, not the final number.

### 6.3 WhatsApp link generation

After the number is confirmed, build the URL with an encoded message:

```ts
const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
```

Message format should be readable in WhatsApp and include only fields the visitor chose to provide. Validate the number and URL before release. Do not automatically send messages; the visitor must review and press Send in WhatsApp.

### 6.4 Event enquiry fields

Required/conditional candidate fields (final validation rules are in the PRD):
- full name;
- contact number;
- event category;
- event date or date range;
- city/area/location;
- package only when relevant (wedding package options are available; other events are custom quote);
- add-ons (optional);
- number of event days (conditional);
- venue and coverage hours (optional initially);
- additional notes (optional).

Do not make all suggested fields required by default. Use conditional validation and a review step.

### 6.5 Social media management enquiry

Fields should cover:
- client type: individual or business;
- engagement: monthly retainer or one-time project;
- one or multiple platforms: Instagram, TikTok, Facebook, X;
- current profile links (optional);
- desired outcomes and support needed;
- content source: AMAGIFTY-created, client-supplied, collaborative;
- publishing workflow: direct, approval-first, hybrid;
- name and contact.

The final handoff channel for this form remains open. WhatsApp is a recommended consistent option, but do not implement that final route without owner approval. The global WhatsApp button remains required regardless.

---

## 7. Security, privacy, and trust requirements

### 7.1 Secrets and configuration

- Keep secrets in environment variables and Vercel project settings.
- Commit `.env.example` with variable names and descriptions only; never real values.
- Never commit `.env.local`, Supabase service-role keys, Drive tokens, or private credentials.
- Public Supabase publishable/anon key may be used only with strict RLS and least-privilege policy.
- Validate all environment variables at startup/build where practical.

### 7.2 Visitor privacy

- Provide a privacy page describing what happens when users click WhatsApp and what the website stores (or does not store).
- Do not add analytics pixels, cookies, or session replay without an approved need and appropriate notice/consent.
- If forms are not persisted, explain that visitors are redirected to WhatsApp and must send the message themselves.
- Do not collect sensitive personal data. Avoid asking for exact residential address unless required for the quotation.
- Avoid storing guest data, private event images, phone numbers or event locations without an approved business reason.

### 7.3 Media rights and consent

- Use only media the business has the right and permission to display.
- Flag images/videos showing identifiable people for owner review.
- Do not expose source Drive links in public page markup unless intended.
- Strip private metadata from public derivatives.
- Keep media approval records in a CSV/JSON audit file or database field.

### 7.4 Form robustness

- Use accessible inline validation and clear error messages.
- Normalize and length-limit inputs.
- Sanitize content before any future persistence or display.
- If server-side persistence is added, implement spam prevention, rate limits and server-side validation.
- Prevent accidental duplicate submissions by disabling/locking the submit action during URL generation/handoff.

## 8. Performance, accessibility, SEO and reliability

### 8.1 Performance goals

Targets (not guaranteed outcomes; measure on representative production pages):
- LCP: at or below 2.5 seconds where feasible.
- INP: at or below 200 milliseconds where feasible.
- CLS: at or below 0.1.
- Initial JS bundle should not include the full 3D stack on routes that do not need it.
- Hero image/video must have a poster/fallback and must not block access to primary text/CTA.
- Do not preload every gallery media item.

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

### 8.3 Accessibility

Target WCAG 2.2 AA as the design and test baseline.
- Semantic heading structure, landmarks and labels.
- Keyboard access for navigation, filters, accordions, dialogs, forms and galleries.
- Visible focus states.
- Sufficient color contrast for body text, CTA text, form controls and overlays.
- Meaningful alt text for published portfolio images; empty alt only for decorative media.
- Captions/transcripts or text context for important video information when required.
- Respect `prefers-reduced-motion`.
- No motion/hover-only information; no focus trap outside a modal.
- Provide controls/alternatives for every drag-only interaction.

### 8.4 SEO and shareability

- Unique title/description metadata for each public route.
- Open Graph/Twitter card metadata with approved representative image.
- Sitemap and robots file.
- Canonical URLs on public pages.
- Descriptive URL slugs, headings and internal links.
- No indexation of unpublished/private portfolio items or internal preview pages.
- Add structured data only where facts are known; do not fabricate local business address, opening hours, ratings or review counts.

### 8.5 Reliability

- All nonessential animation must fail gracefully.
- The site must remain useful if Supabase media/data fetch fails; show a recoverable error/fallback instead of a broken layout.
- Forms must not erase user input after a validation error.
- External links must be valid and have safe target behavior.
- Page transitions must never block route navigation or browser back/forward.

---

## 9. Error and fallback behavior

| Scenario | Required behavior |
|---|---|
| WebGL unavailable | Show still image/CSS fallback and preserve all content/CTAs |
| `prefers-reduced-motion: reduce` | Turn off scroll-linked 3D/parallax/blur and shorten or remove page transitions |
| Supabase query error | Show safe fallback content or an informative retry state; do not expose stack traces |
| Portfolio item missing | Skip broken asset and preserve grid layout with fallback poster if available |
| Video cannot play | Show poster and a clear message or open approved alternate format |
| WhatsApp number not configured | Hide or disable WhatsApp handoff in non-production preview and show a development warning; production build must fail release checklist |
| WhatsApp unavailable | Show the number/contact details and copyable enquiry message or alternative contact method after approval |
| Invalid form | Explain each field error and preserve other input values |
| Small viewport/touch device | Use tap/keyboard-friendly gallery, no custom cursor, reduced 3D complexity |

---

## 10. Testing requirements

### 10.1 Unit tests
- WhatsApp message formatter and URL encoder.
- Form schema validation and conditional fields.
- Price labels and package inclusion rendering.
- Portfolio filtering and stable shuffle behavior.
- Motion preference and feature-detection helpers.

### 10.2 Component tests
- Floating WhatsApp action renders on every route.
- Header/mobile navigation keyboard behavior.
- Event package selection and add-on selection.
- Image accordion keyboard/touch behavior.
- Social platform multi-select.
- Form review screen and error handling.

### 10.3 Integration tests
- Supabase public queries only return published content.
- Unpublished portfolio assets cannot be fetched through public listing queries.
- Storage paths for approved media resolve correctly.
- RLS rejects anonymous mutation.
- WhatsApp form generates correct text and correct confirmed number.

### 10.4 End-to-end tests
- Home → event coverage → wedding package → event enquiry → WhatsApp handoff.
- Home → social management → request quote → selected platform(s) and workflow included.
- Portfolio filter → project detail → enquiry CTA.
- Floating chat action from every route.
- Mobile nav, form completion and WhatsApp handoff on a mobile viewport.
- Reduced-motion, WebGL fallback, keyboard navigation and major responsive sizes.

### 10.5 Release checks
- Typecheck, lint, unit tests, component tests, E2E tests, production build.
- Manual test on current Chrome, Safari and Firefox where available; mobile Safari/Chrome.
- Lighthouse/PageSpeed and accessibility checks on Home, Portfolio, Event Coverage, and both enquiry routes.
- No public link to Drive source folders or non-approved media.
- No secrets in Git history or client bundle.

## 12. Proposed non-functional acceptance criteria

1. All public routes are responsive at 360px, 390px, 768px, 1024px, 1366px and 1440px widths.
2. Primary navigation and every form are keyboard operable.
3. Floating Chat with us action appears on every public page and does not cover key controls.
4. All important content remains available with JavaScript/3D enhancement disabled as far as the architecture allows.
5. Reduced-motion preference prevents nonessential scroll-linked and continuous motion.
6. No large hero/media asset blocks primary heading or CTA rendering.
7. Public media is approved, optimized and stripped of private metadata.
8. No production secrets are exposed in browser bundles or Git.
9. Supabase public access is read-only and restricted to published content.
10. Website does not claim a booking is confirmed after opening WhatsApp.
11. All prices remain exactly as supplied and currency is not inferred.
12. `npm run build` (or the selected package manager's equivalent) succeeds before a release.

