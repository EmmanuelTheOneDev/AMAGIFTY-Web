<!-- RECONCILED 18 Dec 2026: adapted from the owner-supplied handoff package. Source text preserved; OpenCode added only provenance and portfolio-status notes. See docs/00-project-discovery.md. -->

> Extracted from the handoff SRS §2–§3, §11 and §13–§15. Verify current stable library versions before any implementation.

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
## 2. Architecture overview

### 2.1 Logical architecture

```mermaid
flowchart TD
  V[Visitor: mobile / tablet / desktop] --> A[Next.js App Router website]
  A --> P[Public pages and server-rendered content]
  A --> C[Client interaction islands]
  C --> G[Portfolio gallery / accordion / orbit / 3D scenes]
  C --> F[Event and social enquiry forms]
  F --> W[WhatsApp click-to-chat handoff]
  P --> S[Supabase Postgres: published content metadata]
  P --> M[Supabase Storage: approved public derivatives]
  A --> H[Vercel hosting, preview and production deployments]
  O[OpenCode local media preparation] --> D[Approved derivative media and metadata]
  D --> M
```

This is a proposed topology. The portfolio media workflow must first be validated against the user's Drive access method and rights/consent approvals.

### 2.2 Architectural principles

1. **Server-first rendering:** use Server Components for static content and server-side data reads; use Client Components only where browser interaction is required.
2. **Progressive enhancement:** core content, navigation, packages and forms remain usable without WebGL, custom cursor effects, or advanced animation.
3. **Media-led design:** portfolio media is the evidence; 3D is the presentation layer.
4. **Minimal data collection:** do not persist event/social enquiries in Supabase unless the owner explicitly approves storage and its privacy/retention behavior.
5. **No accidental booking confirmation:** opening WhatsApp is an enquiry handoff. AMAGIFTY confirms dates, quote, deposit and booking manually.
6. **Single source of truth:** contact details, WhatsApp number, social URLs, packages and CTA tokens must not be duplicated across components.
7. **Secrets stay server-side:** never expose service-role keys, OAuth credentials, or Drive access tokens in browser code or Git.
8. **Original media is immutable:** use separate preview and publication derivatives; never overwrite the Drive originals.

### 2.3 Proposed application layers

| Layer | Responsibility | Preferred location |
|---|---|---|
| Routes/pages | Page composition, metadata, route-level loading and error states | `src/app/` |
| Shared UI | Header, footer, buttons, floating WhatsApp action, form controls | `src/components/ui/` |
| Feature modules | Portfolio, event coverage, wedding packages, social management, forms | `src/features/` |
| 3D and motion | Lazy-loaded scenes and client-only visual interactions | `src/features/visuals/` |
| Content/data | Typed records, Supabase queries, formatters | `src/lib/`, `src/data/` |
| Validation | Shared form schemas and sanitization | `src/lib/validation/` |
| Supabase clients | Browser/server client setup, only where needed | `src/lib/supabase/` |
| Static media | Small approved local assets only; large video/media should use object storage/CDN | `public/` |
| Tests | Unit, component, integration and E2E | `tests/`, colocated test files |

This directory structure is a recommendation. OpenCode must inspect the actual repository first and fit its established conventions rather than replacing a working project without reason.

---

## 3. Frontend architecture

### 3.1 Next.js application model

- Use Next.js App Router and TypeScript.
- Use Server Components by default for page shell, headings, package data, service copy, and portfolio metadata.
- Use Client Components for form state, filters, image accordion state, drag gestures, cursor effects, scroll-linked animation, and WebGL scenes.
- Isolate browser-only libraries and Three.js-dependent components behind client-only/dynamic loading boundaries.
- Avoid turning the entire application into a Client Component just to support the hero scene.
- Use route-level `loading`, `error`, and `not-found` behavior where meaningful.
- Provide route metadata, canonical URLs, Open Graph metadata, sitemap, and robots configuration.
- Keep form state local unless persistence is explicitly approved.

### 3.2 Proposed route map

The IA document is the authority for route names. Initial routes:

```text
/
/event-coverage
/book-event
/social-media-management
/request-social-media-quote
/portfolio
/portfolio/[project-slug]
/about
/contact
/privacy
```

Do not create every route as a separate page if later portfolio review and usability testing show a simpler, clearer arrangement. Any route changes must be updated consistently in IA, PRD, wireframes, and tests.

### 3.3 Component boundaries

**Global layout components**
- `SiteHeader`
- `MobileNavigation`
- `SiteFooter`
- `FloatingWhatsAppButton`
- `PageTransitionShell` (decorative and skippable)

**Conversion components**
- `EventEnquiryForm`
- `SocialManagementQuoteForm`
- `EnquiryReviewSummary`
- `WhatsAppHandoffButton`

**Portfolio components**
- `PortfolioFilters`
- `PortfolioGrid`
- `PortfolioCard`
- `ImageAccordion`
- `OrbitGallery` (optional enhancement)
- `ProjectMediaGallery`
- `VideoPreview`

**Visual components**
- `Hero3DScene`
- `ExplodedVisualObject`
- `TorusFrame`
- `SectionSplinePath`
- `ParallaxMediaLayer`
- `SectionReveal`

Build components only when there is a real reuse or isolation benefit. Keep form controls semantic and independent of 3D scenes.
## 11. Environment and deployment architecture

### 11.1 Environments

| Environment | Purpose | Data policy |
|---|---|---|
| Local | Development on owner's machine | Local `.env.local`; do not commit secrets |
| Vercel Preview | Review changes per branch/PR | Use preview Supabase project or safe test data where possible |
| Vercel Production | Public website | Only approved public content and production credentials |

Separate Supabase projects are recommended for production and non-production if the owner accepts the added project management. If only one Supabase project is used initially, keep test data clearly separated and do not run destructive migrations against production.

### 11.2 Environment variables

Names are a proposed inventory, not populated values:

```dotenv
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
NEXT_PUBLIC_WHATSAPP_NUMBER=
```

Optional server-only variables if a future approved feature needs them:

```dotenv
SUPABASE_SERVICE_ROLE_KEY=
```

Do not add a service role variable unless there is an actual server-side use case. Never prefix secrets with `NEXT_PUBLIC_`.

### 11.3 Vercel workflow

- Connect the approved Git repository to Vercel.
- Use Preview deployments for pull requests/branches.
- Run lint, typecheck, tests and production build in CI before merge.
- Configure environment variables separately per environment.
- Use production deployment only after owner review and explicit release approval.
- Document the domain/DNS process after the owner confirms the domain.
- Provide a rollback path to the previous successful deployment.

## 13. Current official technical references

OpenCode must check current stable releases and compatibility before adding packages or implementing APIs. Do not use alpha/beta documentation as a stable implementation target without explicit technical justification.

- Next.js App Router: https://nextjs.org/docs/app
- Next.js Server and Client Components: https://nextjs.org/docs/app/getting-started/server-and-client-components
- Next.js Route Handlers: https://nextjs.org/docs/app/getting-started/route-handlers
- Supabase Next.js quickstart: https://supabase.com/docs/guides/getting-started/quickstarts/nextjs
- Supabase SSR client creation: https://supabase.com/docs/guides/auth/server-side/creating-a-client?framework=nextjs
- Supabase Storage: https://supabase.com/docs/guides/storage
- Supabase Row Level Security: https://supabase.com/docs/guides/database/postgres/row-level-security
- Vercel Next.js deployment: https://vercel.com/docs/frameworks/full-stack/nextjs
- React Three Fiber: https://r3f.docs.pmnd.rs/getting-started/introduction
- React Three Fiber installation/React compatibility: https://r3f.docs.pmnd.rs/getting-started/installation
- WCAG 2.2: https://www.w3.org/TR/WCAG22/

At the time this document was prepared, the official React Three Fiber documentation describes a React-major pairing requirement and identifies v9 as the stable line for React 19 while v10 documentation is pre-release/alpha/beta. Verify the stable status at implementation time and do not blindly install a prerelease.

---

## 14. Technical decisions required before implementation

| ID | Decision | Current recommendation | Must be resolved by |
|---|---|---|---|
| TD-01 | Styling system | CSS variables + Tailwind CSS if repository is new; otherwise preserve existing styling approach | Before UI foundation |
| TD-02 | Supabase usage | Public content + approved media metadata/storage only for MVP | Before schema migration |
| TD-03 | Enquiry persistence | Do not persist; WhatsApp handoff only | Before any lead table/API |
| TD-04 | Admin dashboard | Exclude from MVP unless owner asks for it | Before Auth/schema work |
| TD-05 | Media hosting | Supabase Storage for approved derivatives; evaluate CDN only if file size/traffic warrants | Before production media upload |
| TD-06 | Social enquiry destination | WhatsApp is proposed; owner confirmation needed | Before social quote form build |
| TD-07 | WhatsApp number | Confirm full international digits-only value | Before WhatsApp production links |
| TD-08 | Currency | Confirm currency for 80K/120K/200K | Before public price publication |
| TD-09 | Animation library | Prefer CSS for simple motion; add one animation library only for complex sequences | Before animation implementation |
| TD-10 | 3D stack | Three.js + React Three Fiber stable release compatible with chosen React | Before package install |
| TD-11 | Analytics | No nonessential analytics until approved | Before analytics integration |
| TD-12 | Domain | Owner supplies/approves domain | Before production release |

---

## 15. Approval criteria

The owner may approve the technical design when:
- the initial release boundary is accepted;
- the data model and Supabase responsibilities are understood;
- no unapproved enquiry persistence or admin feature is included;
- media handling and publication permissions are accepted;
- security, accessibility and performance requirements are accepted;
- all blocking business decisions are resolved or explicitly deferred;
- the implementation plan has clear milestones and approval gates.

