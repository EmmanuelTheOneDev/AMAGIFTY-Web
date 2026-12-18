# AMAGIFTY Visuals & Events — Implementation, Testing & Deployment Plan

**Document:** Delivery plan for OpenCode  
**Version:** 1.0  
**Status:** Proposed; planning is prepared, but implementation requires owner approval.  
**Related:** `AMAGIFTY_OpenCode_Master_Prompt.md`, `AMAGIFTY_Information_Architecture_and_User_Flows.md`, `AMAGIFTY_Design_System_and_Wireframes.md`, `AMAGIFTY_PRD.md`, `AMAGIFTY_SRS_and_Technical_Architecture.md`

> **OpenCode reconciliation (18 Dec 2026):** Phases 2–7 were supplied as handoff drafts and have been adapted into the canonical `docs/` files rather than regenerated. Portfolio preparation remains partial (2 of 5 folders readable); implementation is blocked until the build gate in §9 is satisfied. Open decisions are tracked in `docs/08-open-questions-and-decisions.md`.

---

## 1. Delivery strategy

The project is divided into two major workstreams:

1. **OpenCode portfolio preparation (Phase 1):** inspect the supplied Google Drive folders or a user-authorized local sync, create a safe media inventory, prepare previews, and produce a candidate portfolio shortlist. Original media must remain untouched.
2. **Website planning and delivery (Phases 2–7):** the Information Architecture, Design System/Wireframes, PRD, SRS/Technical Architecture, and this implementation plan have been prepared as handoff documents. OpenCode should validate them against the approved portfolio findings and record only necessary adjustments.

The website must not enter production implementation until the owner has reviewed the portfolio shortlist and approved the planning/build gate.

### 1.1 Required OpenCode behavior

- Inspect the current repository and local environment before making changes.
- Read every handoff document before taking action.
- Do not regenerate Phase 2–7 documents from scratch. Reconcile, annotate, or improve them only where portfolio review or technical inspection reveals a material need.
- Ask one concise question at a time for blocking owner decisions.
- Do not claim Drive files were inspected unless access and file listing were actually successful.
- Do not start implementation before explicit approval.

---

## 2. Phase 1 dependency — portfolio preparation

This is the immediate first task for OpenCode. The supplied Drive folders are:

1. https://drive.google.com/drive/folders/19gWyn2PwLzQAM4g_ub7JejK70kmDfCzB
2. https://drive.google.com/drive/folders/1oAyYhlQRZfMMLmNxZHbeH6u4OGu0UzKW
3. https://drive.google.com/drive/folders/1U_Os3W7fjnIlrTAQOusZsi925dOuhjdG
4. https://drive.google.com/drive/folders/163-IBvysq33mLeipbupR2hLna0Sm8em4
5. https://drive.google.com/drive/folders/14g5Yn6KDrTxWJhuo1AUoFwvMkQD0zeiV

The second URL was provided twice; treat it as one folder.

### 2.1 Access prerequisites

- Prefer an existing Google Drive for Desktop sync or an explicitly authorized Drive connector/API available to OpenCode.
- If neither is available, stop and ask the owner to provide a local synced-folder path or authorize an approved access method. Do not try to bypass Google Drive permissions or scrape private folders.
- Confirm the five folders can be read before attempting recursive download or processing.
- Large files may exceed 50MB; do not require the owner to manually upload every original to the chat.

### 2.2 Safe workspace

Create a working structure outside the web application's public source folder:

```text
workspace/
└── amagifty-media/
    ├── source-manifest/
    ├── originals-readonly/
    ├── previews/
    │   ├── images/
    │   ├── videos/
    │   └── contact-sheets/
    ├── approved-shortlist/
    ├── production-derivatives/
    ├── reports/
    └── logs/
```

Do not copy media into Git unless it is approved, optimized, and the repository has an intentional asset strategy. Prefer object storage for production derivatives.

### 2.3 Phase 1 deliverables

- `docs/01-portfolio-audit.md`: source folders, filenames, file types, dimensions, durations, sizes, duplicate candidates, unreadable files, and processing status.
- `docs/01-portfolio-shortlist.md`: proposed lead/hero images, category examples, featured projects, video choices, and the reason for each selection.
- `docs/01-portfolio-open-issues.md`: items needing permissions, owner classification, better source quality, or clarification.
- Preview contact sheets grouped by probable event category.
- A media approval register with states: discovered, previewed, reviewed, approved, rejected, duplicate, permission-needed.
- No public publication until the owner approves the shortlist and has the right to use the material.

### 2.4 Portfolio review exit criteria

- All accessible source folders inventoried.
- Duplicate folder URL deduplicated.
- Original files preserved byte-for-byte; report checksums for files that were processed where feasible.
- Previews are readable and categorized; uncertain categories marked `UNCLASSIFIED` rather than guessed.
- Owner has reviewed a shortlist, not merely an automated ranking.
- Permission/publication status recorded for each selected image/video.

---

## 3. Phase 2 — Information architecture and user journeys

**Prepared document:** `AMAGIFTY_Information_Architecture_and_User_Flows.md`

OpenCode must validate the proposed sitemap and routes against portfolio structure and the final enquiry decisions.

### Tasks
- Inspect sitemap, page purpose, navigation, footer and global WhatsApp action.
- Validate event coverage, wedding package, social quote, portfolio, project detail, about and contact journeys.
- Confirm whether social management quote submissions use WhatsApp, a site form, or both.
- Ensure the primary visitor journeys are understandable on mobile.

### Deliverables
- Updated sitemap, navigation and route map if needed.
- Journey diagrams for event enquiry, social management quote, portfolio browsing and direct chat.
- Page content hierarchy and open decision log.

### Exit criteria
- Every required route has a clear purpose and primary CTA.
- Both enquiry journeys have defined fields, validation, review, and handoff behavior.
- Floating WhatsApp action is consistently specified on every public page.
- No unsupported service claims or private information are introduced.

---

## 4. Phase 3 — Design system and 3D interaction design

**Prepared document:** `AMAGIFTY_Design_System_and_Wireframes.md` (design-system sections).

### Tasks
- Sample the exact brand blue from approved brand artwork or request owner confirmation.
- Retain black and white as the core neutral palette.
- Treat Champagne Amber CTA accent as proposed pending owner approval:
  - Base gradient: `linear-gradient(135deg, #F7D28B 0%, #E7A23B 100%)`
  - Hover: `linear-gradient(135deg, #F9DFA8 0%, #D98B2D 100%)`
  - CTA text: `#111318`
- Define type styles, spacing, surfaces, radii, image treatment, and breakpoints.
- Map each supplied 3D technique to a page/component and define desktop/mobile/reduced-motion behavior.
- Design a no-WebGL fallback and a low-power mobile mode.
- Ensure gradient/text contrast and visible focus states.

### The twelve requested inspiration techniques

1. Exploded view.
2. Image accordions.
3. Intersection Observer with a centered root-margin activation band.
4. Side-to-side melting/wipe page transition.
5. Independent image scroll speeds/parallax.
6. Slow motion with controlled filter blur.
7. Drag-to-orbit wheel, using angle-to-sine/cosine placement and a composed transform updated efficiently.
8. Shuffle grid with stable item identities.
9. Magnetic buttons, cursor spotlights, tilt cards, scroll reveals, sticky navigation, hover feedback, custom cursor and smooth back-to-top.
10. Stretched `TorusGeometry`.
11. `CatmullRomCurve3` path connecting selected section points.
12. Scroll-linked visual offsets between sections without hijacking native scrolling.

### Tasks and exit criteria
- Each technique has a defined purpose and location; no technique exists only because it is technically possible.
- One primary 3D hero treatment is selected after portfolio review.
- Content and CTAs remain usable without WebGL, hover, or pointer effects.
- Reduced-motion, touch, keyboard, and mobile fallbacks are documented.
- No more than one animation library is introduced without a justified need.

---

## 5. Phase 4 — Wireframes and component behavior

**Prepared document:** `AMAGIFTY_Design_System_and_Wireframes.md` (wireframe and component sections).

### Tasks
- Produce low-fidelity desktop and mobile wireframes for all routes.
- Confirm how the hero, portfolio, service cards, wedding package content, add-ons, forms, footer and floating WhatsApp action fit together.
- Specify form field states: default, focused, invalid, submitted/handoff, loading, disabled.
- Specify portfolio filter, image accordion, orbit control, shuffle behavior, project detail and video controls.
- Define page transition behavior and browser back/forward behavior.

### Required route wireframes
- Home
- Event Coverage & Content Creation
- Event Enquiry
- Portfolio
- Portfolio Project Detail
- Social Media Management
- Social Media Quote Enquiry
- About
- Contact
- Privacy

### Exit criteria
- Desktop and mobile layouts exist for every primary conversion route.
- Forms are understandable, not overly long, and preserve user inputs on validation errors.
- Price inclusions and caveats remain readable and accessible.
- The floating WhatsApp button has a defined location that does not cover controls.

---

## 6. Phase 5 — Product Requirements Document

**Prepared document:** `AMAGIFTY_PRD.md`

### Tasks
- Validate goals, users, MVP boundaries, functional requirements and acceptance criteria.
- Keep event bookings separate from social media management enquiries.
- Keep the booking flow as WhatsApp handoff, not an automatic reservation.
- Keep non-wedding event pricing and social management pricing quote-based until approved.
- Do not assume cancellation/refund copy can be published until ambiguous terms are clarified.
- Confirm if analytics or lead persistence will be enabled.

### Exit criteria
- Every must-have requirement maps to a journey, design, and test.
- Out-of-scope features are explicit.
- Business rules are labeled confirmed/proposed/open.
- Owner accepts the MVP scope.

---

## 7. Phase 6 — SRS and technical architecture

**Prepared document:** `AMAGIFTY_SRS_and_Technical_Architecture.md`

### Tasks
- Inspect repository state before choosing versions, folder layout or package manager.
- Verify current official documentation for Next.js App Router, Supabase SSR, Vercel and React Three Fiber.
- Use server components by default; isolate forms, galleries and 3D scenes as client components.
- Define Supabase tables only for published content and approved media metadata unless the owner approves additional data collection.
- Keep enquiry forms as WhatsApp handoff only unless persistence is approved.
- Define storage buckets, RLS policies, media approval states, data retention and deployment configuration.
- Define accessibility, performance, error/fallback, security and test requirements.

### Exit criteria
- Data model, permissions and media pipeline are understood.
- No service-role key or private Drive credential is exposed in browser code.
- Admin/auth, enquiry persistence, online payment and social integrations remain excluded unless approved.
- Implementation compatibility and dependency versions are verified against official documentation.

---

## 8. Phase 7 — Implementation and release plan

**Prepared document:** this file.

### Milestone sequence

| Milestone | Main work | Deliverable | Exit gate |
|---|---|---|---|
| M0 | Repo/environment audit and media Phase 1 | Repo report; media inventory, previews and shortlist | Drive access and media review complete or blockers documented |
| M1 | Project foundation | Next.js/React/TypeScript setup, lint, typecheck, tests, environment template | Clean local build |
| M2 | Design foundation | Tokens, fonts, layout shell, nav, footer, CTA and floating WhatsApp button | Responsive shell reviewed |
| M3 | Content/data foundation | Supabase schema/migrations, RLS, storage plan, content queries and typed models | Public queries are read-only and published-only |
| M4 | Core service pages | Home, event coverage, packages, social management, about/contact/privacy | IA/PRD acceptance tests pass |
| M5 | Portfolio experience | Approved assets, filters, project details, image accordion and video behavior | Owner-approved assets only; mobile and keyboard paths work |
| M6 | Enquiry flows | Event form, social quote form (approved destination), message formatter and WhatsApp handoff | Correct content/number tested on desktop and mobile |
| M7 | 3D and motion | Hero scene, selected path/torus/orbit/parallax/transitions and micro-interactions | Fallback, reduced-motion and performance criteria pass |
| M8 | Quality hardening | Unit/component/E2E, accessibility, SEO, responsive, security, performance | Release checklist complete |
| M9 | Preview and production release | Vercel Preview, owner review, production release | Explicit production approval |

### 8.1 M1 — project foundation

- Inspect current repo and preserve any useful existing code.
- Confirm Node.js runtime and package manager from official current requirements.
- Scaffold Next.js App Router + TypeScript only if repository is not already initialized.
- Configure linting, formatting, typecheck, test runner and path aliases.
- Create `.env.example`; never create or commit actual production secrets.
- Add a short project README with local commands.

### 8.2 M2 — design foundation

- Implement approved design tokens as CSS custom properties.
- Sample official blue from approved brand asset before finalizing.
- Use the amber CTA gradient only after owner approval.
- Add font loading with layout-shift prevention.
- Implement header, mobile nav, footer, buttons and global floating Chat with us action.
- Test the floating action across all routes and device sizes.

### 8.3 M3 — data and media foundation

- Build minimum content schema and migrations.
- Enable RLS before any public data queries are connected.
- Create approved public derivative storage bucket only after owner approves media publishing.
- Add data validation/seeds for wedding package content exactly as supplied.
- Keep currency empty/unset until owner confirmation.
- Do not create lead/inquiry persistence or admin auth unless owner approves.

### 8.4 M4–M6 — product functionality

- Implement pages in route priority order: Home, Event Coverage, Portfolio, Social Management, Event Enquiry, Social Quote, About, Contact, Privacy.
- Implement form schemas with conditional validation.
- Event enquiry message should include all selected event details and a clear request for availability/quotation.
- Social quote handoff destination remains a decision for the owner; WhatsApp is proposed, not final.
- The site must explain that opening WhatsApp does not itself reserve the date.

### 8.5 M7 — visual interaction implementation

Use the following implementation priority:
1. Scroll reveals and section transitions.
2. Image accordion and portfolio shuffle.
3. Parallax and controlled blur on selected imagery.
4. One memorable WebGL hero scene with a stretched TorusGeometry or layered exploded composition.
5. Decorative CatmullRomCurve3 path across selected sections.
6. Optional drag-to-orbit portfolio wheel if usability testing shows it improves discovery.
7. Micro-interactions: magnetic CTA, cursor spotlight, tilt cards, hover feedback and back-to-top.

Do not implement all techniques in one pass. Add each effect behind a feature flag or component boundary where practical. Measure performance on real phones. Keep the native cursor on touch and preserve visible focus on keyboard.

### 8.6 M8 — quality hardening

**Automated checks**
- formatting/lint;
- TypeScript typecheck;
- unit/component tests;
- Playwright or equivalent end-to-end tests;
- production build;
- dependency/security checks.

**Manual checks**
- mobile nav and floating chat placement;
- form field usability and WhatsApp handoff;
- actual media crops, captions and video playback;
- reduced motion and keyboard-only journey;
- WebGL unsupported and low-power fallback;
- responsive behavior at 360, 390, 768, 1024, 1366 and 1440 pixels;
- external links and social profile URLs;
- color contrast and focus visibility.

### 8.7 M9 — Vercel deployment

- Connect repository to Vercel only after repository and account selection are approved.
- Configure Preview and Production environment variables separately.
- Use Preview deployments for review.
- Verify Supabase production URL/keys and storage paths.
- Confirm WhatsApp international number and all live URLs.
- Confirm prices/currency and policies before public release.
- Confirm domain and DNS ownership before adding a custom domain.
- Deploy to production only after explicit owner approval.
- Record deployment URL, commit, environment, test results and rollback target.

---

## 9. Definition of Done

A milestone is complete only when:
- deliverables listed for that milestone exist;
- acceptance criteria are checked and evidence is recorded;
- no blocking defect is hidden or described as complete;
- documentation reflects current implementation;
- all changed files are summarized;
- the owner has reviewed any business-facing change that affects public wording, price, terms, or media;
- the next milestone is not started if an approval gate is unmet.

A production release is done only when:
- the production build passes;
- tests and accessibility checks pass or documented exceptions are approved;
- every displayed media item is approved for public use;
- WhatsApp, currency, public prices, and policies are confirmed;
- privacy notice reflects actual data handling;
- rollback is documented;
- owner has explicitly approved production deployment.

---

## 10. Risks and mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Drive access unavailable | Portfolio work blocked | OpenCode verifies local sync or authorized access; request the smallest required setup from owner |
| Large media files | Slow processing and uploads | Generate previews first; process in batches; preserve originals |
| No publication permission | Privacy/reputation exposure | Require an explicit approval register for every selected asset |
| Exact blue unavailable | Inaccurate branding | Sample from brand artwork and get owner sign-off |
| WhatsApp number not normalized | Broken conversion CTA | Confirm international number and test click-to-chat |
| Currency unknown | Misleading price display | Do not infer currency; keep labels pending owner confirmation |
| Refund wording ambiguous | Customer dispute | Do not publish until calculation and timing are clarified |
| Too many 3D effects | Slow site / poor usability | Progressive enhancement, feature prioritization, performance budgets |
| No admin decision | Content updates difficult | MVP can use controlled Supabase Studio/manual content updates; decide before content needs increase |
| Enquiry persistence unspecified | Privacy/data risks | Default to WhatsApp-only handoff without storing submissions |

---

## 11. Owner decisions needed

These questions should be asked one at a time when they become relevant. Non-blocking items should remain clearly marked open.

| ID | Question | Why it matters | Needed by |
|---|---|---|---|
| Q-01 | What is the exact official brand blue or approved logo file? | Final tokens and identity accuracy | M2 |
| Q-02 | Is Champagne Amber (`#F7D28B` → `#E7A23B`) approved as the primary CTA accent? | Final call-to-action treatment | M2 |
| Q-03 | Are wedding prices 80K/120K/200K in Nigerian naira? | Public pricing accuracy | M4 |
| Q-04 | What is the complete international WhatsApp number? | Valid live CTA/handoff links | M2/M6 |
| Q-05 | Should social management quote form submit through WhatsApp? | Form destination | M6 |
| Q-06 | Should the MVP store enquiries in Supabase, or only open WhatsApp? | Personal-data handling and DB design | M3/M6 |
| Q-07 | Is an owner/admin dashboard required in V1? | Auth, admin UI and content update process | M3 |
| Q-08 | Confirm refund timing: does “after a week” mean within seven days or after seven days? | Accurate public policy | Before public policy copy |
| Q-09 | Does the 90% refund apply to amount actually paid or full quotation? | Correct refund calculation | Before public policy copy |
| Q-10 | If a postponed date is unavailable, must the client approve outsourced coverage? | Outsourcing workflow | Before policy copy |
| Q-11 | What domain will be used? | Production setup | M9 |
| Q-12 | Has owner approval/consent been obtained for selected event media, including identifiable guests? | Legal/privacy permission | M5/M9 |

---

## 12. Handoff to OpenCode

OpenCode should begin by:

1. Reading `AMAGIFTY_OpenCode_Master_Prompt.md` and all documents listed in its handoff index.
2. Checking the current working directory, Git status, repository instructions and existing implementation before modifying anything.
3. Verifying access to the five supplied Drive folders or a local Drive sync. If inaccessible, report the exact blocker and ask for a local path/access; do not claim inspection.
4. Running Phase 1 portfolio inventory and generating previews without modifying originals.
5. Creating the three Phase 1 reports and a candidate media shortlist.
6. Returning the shortlist for owner review.
7. Reconciling the already-prepared Phases 2–7 documents with the actual assets and only changing what needs to change.
8. Stopping at the build approval gate and asking the owner to approve implementation.

**Do not start coding simply because this plan exists.** The owner must approve the build gate after portfolio review and decision review.
