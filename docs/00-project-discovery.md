# AMAGIFTY Visuals & Events — Project Discovery

**Status:** Discovery record — planning source of truth; implementation is in progress after owner build-gate approval
**Last updated:** 18 December 2026
**Workspace:** `C:\Users\HP\Desktop\Projects\AMAGIFTY web`
**Repository state:** Branch `main`. The initial commit (`e9959f2 first commit`) contained only `README.md` and an empty `main/` directory. The Next.js application, canonical `docs/`, staging reports and local preview media have since been added and are currently uncommitted. Nothing has been pushed or deployed.

## 1. Source documents read

| Document | Role |
|---|---|
| `AMAGIFTY_OpenCode_Master_Prompt.md` (from `AMAGIFTY_Project_Documents.zip`) | Governing execution plan: phases, approval gates, deliverables |
| `AMAGIFTY_PRD.md` (same archive) | Initial PRD draft to refine, not restart |
| `amagifty_discovery_notes.md` (same archive) | Record of business decisions; source of truth for confirmed facts |
| Five Google Drive folder URLs supplied in the request | Portfolio source media |

The source documents were extracted to a temporary working folder, not into the repository. The original ZIPs were not modified.

## 1a. Updated handoff package (18 December 2026)

A second package, `AMAGIFTY_OpenCode_Handoff_Package.zip`, was supplied and read. It adds authoritative drafts for Steps 2–7 (`AMAGIFTY_Information_Architecture_and_User_Flows.md`, `AMAGIFTY_Design_System_and_Wireframes.md`, `AMAGIFTY_PRD.md`, `AMAGIFTY_SRS_and_Technical_Architecture.md`, `AMAGIFTY_Implementation_and_Deployment_Plan.md`, `AMAGIFTY_Decisions_and_Open_Questions.md`) and an updated master prompt/discovery notes/PRD.

The handoff instructions say these drafts must be **reconciled, not regenerated**. They have been adapted into the canonical `docs/` layout: `02-*`, `03-*`, `04-*`, `05-prd.md`, `06-*`, `07-*` and `08-*`. Source text was preserved; only provenance banners and verified portfolio-status notes were added. The handoff decision register recorded **no new owner decisions** — all business questions remain OPEN. It also establishes the handoff IA route names (`/event-coverage`, `/book-event`, `/social-media-management`, `/request-social-media-quote`, `/privacy`) as canonical over the master prompt's first-pass `/services/...` map.

A later cross-check of the same ZIP against the implemented site found two content gaps, both now closed: the confirmed event payment schedule (C-16–C-18) was published on `/event-coverage` without inventing cancellation wording, and the confirmed social engagement choice (C-09) was added to the quote form. The SRS enquiry-field lists were also checked: event days/coverage hours and social profile links/content source/publishing workflow are now included as optional fields in the WhatsApp handoff.

## 2. What the project is

**CONFIRMED** — A premium, mobile-first marketing and lead-generation website for **AMAGIFTY Visuals & Events**, a business with two distinct service pillars:

1. **Event Coverage & Content Creation** (one combined service): on-location coverage plus social-ready photos/videos, reels, stories, highlights, transitions, and other agreed deliverables. Event categories: weddings, birthdays, bridal showers, baby showers, proposals, anniversaries, corporate events, other celebrations.
2. **Social Media Management** (separate service): for individuals and businesses; Instagram, TikTok, Facebook, X; client may select one or several platforms; monthly retainer or one-time project; custom quotation only.

**CONFIRMED** — Core conversion journeys:
- Event enquiry → structured form → pre-filled WhatsApp message → visitor presses Send → AMAGIFTY confirms availability, scope, price, and booking.
- Social media enquiry → platform/engagement/workflow selection → custom quote request (submission channel still open).
- Global floating **"Chat with us"** WhatsApp button on **every** public page, with a normal contact route also available.

**CONFIRMED** — Brand: blue, black, white; personality = luxury elegance + bold cinematic 3D; real event photos/videos must remain the attraction, with 3D/motion framing rather than overpowering them.

## 3. Business rules and content constraints

**CONFIRMED (source catalogue), currency OPEN:**

| Package | Displayed label | Catalogue inclusions |
|---|---|---|
| Basics / Highlights | `80K` | Pre-wedding shoot; bridal shower; marriage proposal |
| Hotel Glam Up | `120K` | Hotel-only video content; outfit detailing video; transition videos; family/friends content at hotel |
| Full Package | `200K` | Outfit detailing videos; transition videos; bride/groom/family/friends content; guest content; full-event highlights; fun moments and raw videos on request |

Prices may vary by event location and number of days. Do not invent a currency symbol; do not invent fixed prices, packages, or deliverables for non-wedding events or social media management. Add-ons (extra hours/days, extra reels, express delivery, extra locations, raw footage) are requestable, with no confirmed prices and no automated quote calculation.

**CONFIRMED:** Payment schedule — 80% deposit one month before the event (immediately after quotation acceptance for bookings made inside one month); remaining 20% due 48 hours before the event. No online payments or payment gateway may be built.

**OPEN / must not publish yet:** Exact refund wording for cancellation and postponement ("90% refund after a week"); calculation basis; whether outsourced coverage needs client approval.

**OPEN:** Full international WhatsApp number (supplied local-format number `08143031363` only). Keep it in one centralized config placeholder and never guess the country code.

**CONFIRMED (verify before launch):** Social profiles — Instagram `amagiftyy_visuals_n_events`, TikTok `@amagiftyvisualsnevents`, Facebook share link `152iNSFniNU`, X `@amagiftyevents`.

## 4. Proposed design and technology direction

**PROPOSED, pending owner approval:**
- Exact brand blue HEX (sample from approved artwork) and the warm champagne-to-amber CTA gradient `linear-gradient(135deg, #F7D28B 0%, #E7A23B 100%)` with hover `linear-gradient(135deg, #F9DFA8 0%, #D98B2D 100%)` and dark CTA text `#111318`. The champagne/amber accent is a recommendation, **not** an existing brand colour.
- Palette tokens `#080A10` black and `#F7F8FC` white are draft values.
- Information architecture: Home, Services (Event Coverage; Social Media Management), Weddings, Portfolio, About, FAQ, Contact, `/book/event`, `/request-quote/social-media`. Final structure depends on real portfolio content; avoid thin pages.
- Interaction ideas to place intentionally (not force everywhere): exploded 3D views, image accordions, Intersection Observer triggers, melting/wipe page transitions, parallax, controlled blur, drag-to-orbit wheel, shuffle grid, magnetic buttons, cursor spotlights, tilt cards, scroll reveals, sticky nav, custom cursor, back-to-top, stretched `TorusGeometry`, `CatmullRomCurve3` connectors, scroll-linked offsets.
- Stack: React + Next.js (App Router preferred), TypeScript, Vercel, Supabase PostgreSQL; Three.js / React Three Fiber only where true 3D is justified; Tailwind/CSS modules + design tokens to be decided.

**CONFIRMED constraints on the above:** respect `prefers-reduced-motion`, keyboard and touch alternatives, visible focus, no hover/colour-only information, native scrolling preserved, lazy-loaded 3D/video with poster images, 2D/WebGL fallbacks, lower-effects mobile path, no autoplay audio.

**OPEN technical decisions:** admin dashboard or manual content management; whether enquiries are stored in Supabase or only handed to WhatsApp; Supabase Storage vs CDN for approved derivatives; domain; final social-enquiry submission channel.

## 5. Execution plan and approval gates (from the master prompt)

The work is explicitly **gated** — do not jump to code:

1. **Phase 1 — Portfolio preparation.** Verify access; inventory files; preserve originals; generate previews/contact sheets; classify and shortlist; obtain owner approval. Deliverables: `docs/01-portfolio-audit.md`, `docs/01-portfolio-shortlist.md`, `docs/01-portfolio-open-issues.md`, and `portfolio-work/inventory/*` manifests.
2. **Phase 2 — IA and journeys.** `docs/02-information-architecture.md`, `02-sitemap.md`, `02-user-journeys.md`.
3. **Phase 3 — Design system and 3D plan.** `docs/03-design-system.md`, `03-motion-and-interaction-spec.md`, `03-3d-scene-plan.md`.
4. **Phase 4 — Wireframes.** `docs/04-wireframes.md`, `04-component-and-interaction-map.md`.
5. **Phase 5 — PRD.** Refine the supplied `AMAGIFTY_PRD.md` into `docs/05-prd.md`.
6. **Phase 6 — SRS / technical design.** `docs/06-*.md` (SRS, architecture, data model, security/privacy, media pipeline, deployment).
7. **Phase 7 — Implementation plan and build.** `docs/07-implementation-plan.md`. **Build production code only after Phases 1–6 are documented, material questions are resolved or explicitly deferred, and the owner gives explicit approval.** See `docs/08-open-questions-and-decisions.md`.

Additional required output: update root `README.md` with purpose, setup, env vars, dev/test commands, media handling, and deployment instructions. Keep original media and previews outside Git; never commit secrets or unapproved customer media.

## 6. Portfolio access status — verified, not assumed

Five unique links were supplied; the sixth link is an exact repeat of link 2 and is processed once.

| # | Folder ID | Verified title | Access from this environment | Visible contents |
|---|---|---|---|---|
| 1 | `19gWyn2PwLzQAM4g_ub7JejK70kmDfCzB` | **Proposal** | Publicly viewable (anonymous web + browser) | 3 videos: `copy_5C66C3A5-E847-4DE1-97AA-CC5EE033F5C4.mov` (105.4 MB), `copy_A3457608-CD6A-4E7A-BA92-AD8F195F626E.mov` (106.6 MB), `Decor details` (47.5 MB) — ≈259.5 MB total |
| 2 | `1oAyYhlQRZfMMLmNxZHbeH6u4OGu0UzKW` | **Lolu'cusine Event** | Publicly viewable (anonymous web + browser) | 15 videos, ≈2,133.6 MB (≈2.1 GB). Titles include 70th birthday @ ICC ui, Anniversary, April Vanguard, Chief Birthday food Prt, Chief Event cocktail Prt 2, December 13th Event, Highlights of OFM Tradefare, Jazgs event, May Burial @ World lilies, Mother's Day highlights, Nana Garden Event, Nana Traditional wedding, OFM Tradefare BTS, Oh Mobility Event, Vanguard event |
| 3 | `1U_Os3W7fjnIlrTAQOusZsi925dOuhjdG` | Unknown | **Redirects to Google sign-in** — not accessible anonymously or via the connected browser | Not inspected |
| 4 | `163-IBvysq33mLeipbupR2hLna0Sm8em4` | Unknown | **Redirects to Google sign-in** | Not inspected |
| 5 | `14g5Yn6KDrTxWJhuo1AUoFwvMkQD0zeiV` | Unknown | **Redirects to Google sign-in** | Not inspected |

No Google Drive MCP integration or MCP resources are configured. No local Google Drive synced folder was found in the usual user locations (`~/Google Drive`, `~/Google Drive Sync`, `~/My Drive`) or on the Desktop. The browser is connected but not signed into a Google account. No passwords, cookies, or tokens were requested or used. No bulk download was started, and no files were modified.

**PORTFOLIO STATUS: PARTIAL / BLOCKED.** Only 2 of 5 folders can be listed. The ≈2.39 GB visible across those two folders is already large; an inventory and preview estimate must be presented before any download. Visual review, categorization, duplicate detection, consent confirmation, and shortlisting have **not** happened. File titles above are evidence of likely categories only, not a visual classification.

## 7. Immediate next step and blocker

Next safe step once access is resolved: create a dedicated staging workspace outside the repository, inventory the five folders (ID, original name/path, MIME, size, dimensions/duration, checksum), generate web-friendly previews and contact sheets without touching originals, and present an audit + shortlist for owner approval.

**Single blocking question:** How should I gain read access to folders 3–5 — a local synced path for those exact folders, an approved export to a staging folder, or will you sign the connected browser into the Google account that has access? (No password or token sharing is needed or wanted.)
