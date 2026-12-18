# AMAGIFTY Visuals & Events — Product Requirements Document (PRD)

**Document status:** Draft for owner review; to be reconciled with portfolio findings  
**Version:** 1.0  
**Date:** 18 December 2026  
**Product:** AMAGIFTY Visuals & Events website  
**Related documents:** `AMAGIFTY_OpenCode_Master_Prompt.md` and `amagifty_discovery_notes.md`

> **Decision discipline:** This PRD separates confirmed business facts from proposed product behavior and unresolved decisions. Open questions must not be silently converted into business rules. OpenCode should update this document when the owner confirms a decision.

> **Portfolio status at this revision (OpenCode, 18 Dec 2026):** Two of five Drive folders were listed (18 videos, approximately 2.34 GB displayed total); three folders returned HTTP 401 / Google sign-in and remain unread. Eighteen small thumbnails exist for owner review. No original was downloaded, no visual grading was performed, and no asset is approved for publication. All portfolio-dependent requirements remain provisional. See `docs/01-portfolio-audit.md`.
> **Reconciliation:** This is the owner-supplied handoff PRD, preserved verbatim. Route names follow `docs/02-information-architecture.md`; the master prompt's first-pass `/services/...` route map is a starting proposal, not the final route authority. Open decisions are tracked in `docs/08-open-questions-and-decisions.md`.

---

## 1. Product summary

AMAGIFTY Visuals & Events needs a premium, mobile-first website that presents its event coverage and content creation services, social media management services, real portfolio work, and enquiry routes.

The website should feel luxurious and cinematic, using a carefully controlled 3D and motion design language. The real event photographs and videos must remain the primary proof of quality. 3D effects, gradients, and animations should make the work more engaging without making the site difficult to navigate or slow to load.

The main conversion paths are:

1. **Event coverage:** A visitor chooses an event type, reviews relevant packages or custom-quote information, completes a structured event form, and is taken to WhatsApp with a pre-filled message they can review and send.
2. **Social media management:** A visitor chooses one or more platforms, describes their needs, and requests a custom quotation.
3. **Direct contact:** A floating **Chat with us** WhatsApp action is available on every public page.

The requested technology direction is **React + Next.js, Supabase, and Vercel**.

## 2. Product goals

### 2.1 Primary goals

- Communicate AMAGIFTY's two distinct service pillars clearly.
- Build trust through selected, authentic portfolio work.
- Make event package information and booking requirements easy to understand.
- Convert event interest into structured WhatsApp enquiries.
- Convert social media management interest into clear custom-quote enquiries.
- Keep the global WhatsApp contact action easy to find on every public page.
- Deliver a memorable luxury/cinematic visual experience with meaningful 3D interactions.
- Work reliably on phones, tablets, laptops, and desktop screens.

### 2.2 Success measures

Track and report these measures if analytics are approved and configured:

- Event enquiry form completions and WhatsApp handoffs.
- Social media management quote enquiries.
- Floating **Chat with us** button clicks.
- Portfolio item views and category/filter use.
- Booking/quote CTA clicks by page.
- Mobile page performance, accessibility, and error rates.

Do not invent conversion-rate targets. Establish baselines after launch and agree targets with the owner.

## 3. Users and needs

| User type | Main need | Expected website outcome |
|---|---|---|
| Wedding client | Understand wedding coverage options and see relevant examples | Compare the published wedding packages and send an event enquiry |
| Private-event client | Find someone to cover birthdays, showers, proposals, anniversaries, and celebrations | Review event work and request a tailored quote |
| Corporate/organization client | Find event coverage and content support | Understand the service and discuss event requirements |
| Individual social media client | Get help managing a personal or creator account | Select platforms and request a custom quote |
| Business social media client | Find social media support for a business | Describe business goals, platforms, and required services |
| Returning visitor | Contact AMAGIFTY quickly | Open WhatsApp from the persistent contact button |

## 4. Scope

### 4.1 MVP scope

The first release should include:

- Responsive public website and global navigation.
- Home page with brand introduction, core services, selected portfolio content, and clear CTAs.
- Event Coverage & Content Creation service page.
- Wedding packages section using the supplied package names, prices, and inclusions.
- Enquiry route for non-wedding events without invented public prices.
- Portfolio page or section with approved media, category browsing, and accessible media viewing.
- Social Media Management page with platform selection and custom-quote enquiry flow.
- About/contact information and supplied social profile links.
- Structured event enquiry form that builds a pre-filled WhatsApp message.
- Site-wide floating **Chat with us** WhatsApp button.
- FAQ/policy content only where the wording has been confirmed by the owner.
- Search metadata, Open Graph data, sitemap, robots configuration, and accessible page structure.
- Media optimization, responsive image handling, and basic error/fallback states.

### 4.2 Out of scope unless separately approved

- Online payment gateway or automatic deposit collection.
- Automated availability checking or confirmed calendar booking.
- Customer accounts, customer dashboards, or client portals.
- Automated social-media account connection or posting.
- Social media analytics/reporting portal.
- An owner/admin dashboard or CMS (decision pending).
- Automated quote calculation for unpriced packages or add-ons.
- A complex booking management/CRM system.
- Publishing cancellation/refund language before the owner confirms the exact terms.

## 5. Brand and visual requirements

### 5.1 Confirmed brand direction

- Brand name: **AMAGIFTY Visuals & Events**.
- Core brand colours: **blue, black, and white**.
- Desired personality: **luxury elegance + bold, cinematic 3D**.
- Real event media should remain the visual focus.

The exact blue HEX value has not yet been supplied. OpenCode should sample it from approved logo/brand artwork or ask the owner to confirm it. Do not invent the official brand blue.

### 5.2 CTA accent colour and gradient system — proposed recommendation

To complement the cool blue/black/white palette and make actions stand out, use a restrained **warm champagne-to-amber accent** for primary calls to action. This is a proposed design recommendation, not an existing confirmed brand colour.

Initial token proposal:

| Token | Proposed value | Intended use |
|---|---|---|
| `--brand-blue` | Sample from approved brand artwork | Primary brand colour, links, selected states, visual identity |
| `--brand-black` | `#080A10` | Main dark background and deep surfaces |
| `--brand-white` | `#F7F8FC` | Main light text and high-contrast surfaces |
| `--cta-champagne` | `#F7D28B` | Warm highlight in primary CTA gradient |
| `--cta-amber` | `#E7A23B` | CTA gradient endpoint and fallback solid CTA |
| `--cta-text` | `#111318` | Text/icons on the bright CTA fill |
| `--cta-hover-start` | `#F9DFA8` | Hover gradient start |
| `--cta-hover-end` | `#D98B2D` | Hover gradient end |

Primary CTA gradient proposal:

```css
linear-gradient(135deg, #F7D28B 0%, #E7A23B 100%)
```

Hover gradient proposal:

```css
linear-gradient(135deg, #F9DFA8 0%, #D98B2D 100%)
```

Gradient design rules:

- Use the warm champagne/amber gradient for the most important actions, such as **Book an Event**, **Request a Quote**, and the floating **Chat with us** action.
- Use blue-to-deep-blue gradients for brand surfaces, selected accents, 3D lighting, and subtle section atmospheres. Derive both endpoints from the sampled brand blue rather than selecting an unrelated blue.
- Use low-opacity blue/white radial gradients for depth, glass-like surfaces, image overlays, and section transitions.
- Do not put a strong gradient on every component. Establish a consistent gradient family and use it with hierarchy; avoid noisy rainbow effects.
- Keep CTA labels and icons readable. Use the dark CTA text token on the bright amber gradient and verify contrast in implementation.
- Provide a solid amber fallback for browsers or contexts where gradients are unavailable.
- Validate all foreground/background combinations against WCAG 2.2 AA contrast guidance.
- Confirm the proposed accent with the owner before treating it as a permanent brand token.

### 5.3 Motion and 3D direction

The user supplied the following techniques as inspiration. Use them where they serve the content; do not force all of them onto every page:

1. Exploded 3D views.
2. Image accordions.
3. Intersection Observer with root margins to trigger when sections approach/cross the middle of the viewport.
4. Side-to-side melting/wipe page transitions.
5. Images moving at different scroll speeds (parallax).
6. Slow motion with controlled blur.
7. Drag-to-orbit image wheel using angle, sine/cosine positioning, and composed transforms; use efficient animation updates.
8. Shuffle grid with stable item IDs and animated reordering.
9. Magnetic buttons, cursor spotlights, tilt cards, scroll reveals, sticky navigation, hover feedback, custom cursor, and smooth back-to-top behavior.
10. Stretched `TorusGeometry`.
11. `CatmullRomCurve3` paths connecting points across sections.
12. Scroll-linked offsets that move selected visual elements through page sections.

Required safeguards:

- Respect `prefers-reduced-motion` with a genuine reduced-motion experience.
- Provide touch and keyboard alternatives for drag/orbit interactions.
- Never make content depend on hover or a custom cursor.
- Preserve normal browser scrolling and keyboard navigation; do not trap the visitor in a scroll animation.
- Lazy-load heavy 3D scenes and videos, use poster images, and pause off-screen animations.
- Provide a mobile/lower-powered fallback, including a static or 2D version if WebGL is unavailable.
- Keep forms and package information calm, clear, and readable.

## 6. Proposed information architecture

Final page structure is subject to portfolio review and owner approval.

| Route/page | Purpose | Main actions |
|---|---|---|
| Home (`/`) | Introduce AMAGIFTY and show its strongest work | Book an Event; Explore Portfolio; Request a Quote |
| Event Coverage (`/event-coverage`) | Explain the combined event coverage/content creation service | View Wedding Packages; Enquire About Your Event |
| Wedding Packages (`/event-coverage#weddings`) | Present the three confirmed wedding packages within the Event Coverage page | Select Package; Book an Event |
| Event Enquiry (`/book-event`) | Collect event details and create a pre-filled WhatsApp message | Review Enquiry; Continue to WhatsApp |
| Social Quote Enquiry (`/request-social-media-quote`) | Collect social management requirements for a custom quote | Submit enquiry through owner-approved route |
| Portfolio (`/portfolio`) | Show approved work by event category | Filter/Explore; Enquire |
| Project Detail (`/portfolio/[project-slug]`) | Share a curated event/content project | Book Similar Coverage |
| Privacy (`/privacy`) | Explain website form/contact data handling | N/A |
| Social Media Management (`/social-media-management`) | Explain social media services and custom quotation | Request a Quote |
| About (`/about`) | Introduce the brand and its approach | Contact AMAGIFTY |
| Contact (`/contact`) | Provide contact and social channels | WhatsApp; Social profile links |
| FAQ/Policies | Answer approved common questions and show approved policy wording | Contact/Booking |

The floating WhatsApp action is global and is not a separate page.

## 7. Core user journeys

### 7.1 Event coverage enquiry

1. Visitor enters the site and discovers event coverage.
2. Visitor explores relevant event categories and portfolio examples.
3. Visitor reviews wedding packages if the event is a wedding; for other categories, visitor requests a custom quote.
4. Visitor chooses an applicable package and optional add-ons, if known.
5. Visitor completes the event enquiry form.
6. Site validates required fields and presents a clear review/continue action.
7. Site constructs a readable, URL-encoded WhatsApp message and opens AMAGIFTY's WhatsApp chat.
8. Visitor reviews and sends the message in WhatsApp.
9. AMAGIFTY confirms availability, scope, and final price directly with the visitor.

Opening WhatsApp does not itself confirm the booking.

### 7.2 Social media management enquiry

1. Visitor reads the service information.
2. Visitor selects monthly retainer or one-time project.
3. Visitor chooses one or more platforms: Instagram, TikTok, Facebook, and/or X.
4. Visitor describes whether they are an individual or business, their goals, needs, and content workflow.
5. Visitor submits an enquiry through the channel approved by the owner.
6. AMAGIFTY assesses the request and provides a custom quotation.

The exact social-management form submission route remains to be approved; WhatsApp is a candidate, not a confirmed final decision.

### 7.3 Direct WhatsApp contact

The floating **Chat with us** control is visible on every public route and opens the business WhatsApp conversation. The international number format must be confirmed before production.

## 8. Functional requirements

Priority definitions: **Must** = required for MVP; **Should** = expected where practical; **Could** = optional enhancement.

| ID | Priority | Requirement |
|---|---|---|
| FR-01 | Must | Provide consistent responsive navigation across all public pages. |
| FR-02 | Must | Explain the two distinct service pillars: Event Coverage & Content Creation, and Social Media Management. |
| FR-03 | Must | Display the three supplied wedding packages and their stated inclusions without changing their meaning. |
| FR-04 | Must | Clearly state that wedding prices may vary by location and number of event days. |
| FR-05 | Must | Do not publish unconfirmed prices or unapproved package inclusions for non-wedding events or social media management. |
| FR-06 | Must | Allow an event visitor to enter event details and generate a structured, pre-filled WhatsApp message. |
| FR-07 | Must | Keep the visitor in control of sending the WhatsApp message; do not represent opening WhatsApp as a completed booking. |
| FR-08 | Must | Include a global floating **Chat with us** WhatsApp action on every public page. |
| FR-09 | Must | Provide a social media management enquiry journey supporting monthly retainers and one-time projects. |
| FR-10 | Must | Allow selection of one or more platforms: Instagram, TikTok, Facebook, and X. |
| FR-11 | Must | Explain that social media management is custom-quoted after needs assessment. |
| FR-12 | Must | Provide links to the supplied Instagram, TikTok, Facebook, and X profiles. |
| FR-13 | Must | Display only portfolio assets approved for public website use. |
| FR-14 | Must | Optimize portfolio images/videos for responsive delivery and avoid loading all heavy media on initial page load. |
| FR-15 | Should | Support portfolio category filters and accessible media viewing. |
| FR-16 | Should | Provide selected 3D/scroll/gallery interactions from the design system when performance and accessibility budgets allow. |
| FR-17 | Should | Provide contact and FAQ information using only owner-approved content. |
| FR-18 | Should | Provide accurate page metadata, Open Graph tags, sitemap, and robots directives. |
| FR-19 | Could | Provide shuffle-grid behavior or a draggable orbit gallery if the approved prototype demonstrates clear value. |
| FR-20 | Could | Add an owner/admin content dashboard after scope and access requirements are approved. |

## 9. Business rules and content constraints

### 9.1 Wedding packages

| Package | Displayed price label | Included items from the supplied catalogue |
|---|---:|---|
| Basics / Highlights | 80K | Pre-wedding shoot; bridal shower; marriage proposal |
| Hotel Glam Up | 120K | Video contents at the hotel only; outfit detailing video; transition videos; contents with family/friends at the hotel |
| Full Package | 200K | Outfit detailing videos; transition videos; contents with bride, groom, family and friends; guest content; full-event highlights; fun moments and raw videos based on request |

The catalogue does not display a currency symbol. Keep the display labels as `80K`, `120K`, and `200K` until the owner confirms the currency. The catalogue says location and number of event days can affect price.

### 9.2 Other event coverage

Birthdays, bridal showers, baby showers, anniversaries, proposals, corporate events, and other celebrations are supported service categories. Package names, prices, and exact deliverables for these events are not confirmed. Present an enquiry/custom-quote route instead of inventing package terms.

### 9.3 Add-ons

Potential configurable add-ons discussed:

- Additional coverage hours.
- Additional event days.
- Extra edited videos/reels.
- Express content delivery.
- Additional locations.
- Raw footage delivery.

No add-on prices are confirmed. The site must not calculate a final quote from invented amounts.

### 9.4 Event payment schedule

Owner-stated schedule:

- 80% deposit due one month before the event.
- If booked less than one month before the event, the 80% deposit is due immediately after the quotation is accepted.
- Remaining 20% is due 48 hours before the event.

This information can be prepared for an FAQ/policy section but should be published only after the owner confirms final customer-facing wording.

### 9.5 Cancellation and postponement

The owner described a 90% refund after a week for cancellation and a similar option if a postponed date is unavailable and outsourcing to a trusted brand is not used. The exact timing, refund calculation basis, and approval process for outsourced coverage remain unresolved. Do not publish legal/policy copy until confirmed.

## 10. Content and contact requirements

### 10.1 Contact details

- Phone/WhatsApp supplied: `08143031363`.
- Confirm the country code and full international WhatsApp format before configuring the production `wa.me` destination.

### 10.2 Social profiles

- Instagram: https://www.instagram.com/amagiftyy_visuals_n_events/
- TikTok: https://www.tiktok.com/@amagiftyvisualsnevents
- Facebook: https://www.facebook.com/share/152iNSFniNU/
- X: https://x.com/amagiftyevents

Verify each destination resolves to the intended account before launch.

### 10.3 Portfolio media

The owner supplied five unique Google Drive folder URLs; one was duplicated in the conversation. The folder contents have not yet been visually inspected. The media preparation phase must:

- verify authorized access;
- inventory files and sizes;
- preserve originals unchanged;
- generate review previews/contact sheets;
- categorize media using evidence from the assets;
- shortlist images/videos with owner approval;
- confirm permission/approval to display identifiable people and client events publicly;
- produce optimized production derivatives only after selection.

Do not assume Drive content is accessible merely because a link was supplied. Never bypass authentication or sharing permissions.

## 11. Technology and architecture requirements

### 11.1 Requested stack

- **Frontend:** React with Next.js.
- **Framework routing:** Next.js App Router is the recommended baseline.
- **Language:** TypeScript recommended.
- **Deployment:** Vercel.
- **Backend/database:** Supabase PostgreSQL.
- **3D:** Three.js / React Three Fiber are candidate tools; verify current compatibility and use only where needed.
- **Styling:** Tailwind CSS and/or CSS modules/design tokens; final choice during technical design.

### 11.2 Supabase usage — pending scope decision

Possible uses include portfolio metadata, selected media storage, and enquiry persistence. Confirm which data needs to persist before creating tables or collecting personal information. Do not assume a client-facing admin panel is required. If forms only hand off to WhatsApp, a database may not be needed for those submissions.

### 11.3 Vercel deployment

Provide preview deployments for review. Production deployment requires owner approval. Store credentials in environment variables/Vercel project settings. Never commit secrets.

### 11.4 Security and privacy

- Validate and sanitize all form inputs.
- Use server-side logic for any privileged operation.
- Never expose Supabase service-role keys in browser code.
- If Supabase tables are exposed to client-side access, apply and test Row Level Security policies.
- Collect only personal data needed to respond to enquiries.
- Do not persist enquiries without owner approval and a documented retention/deletion approach.
- Protect forms from spam and abuse without adding unnecessary friction.

## 12. Non-functional requirements

### 12.1 Responsive experience

- Design mobile-first and support common phone, tablet, laptop, and desktop viewport sizes.
- All navigation, forms, gallery controls, and CTAs must work with touch and keyboard.
- The floating WhatsApp control must not cover key content or form actions.

### 12.2 Accessibility

Target WCAG 2.2 AA where practical:

- semantic headings and landmarks;
- keyboard-accessible controls and visible focus;
- sufficient text and control contrast;
- meaningful alternative text for content images;
- captions or text alternatives for meaningful video content where appropriate;
- reduced-motion behavior;
- no information communicated by colour or hover alone.

### 12.3 Performance

- Optimize images using responsive modern formats and appropriate dimensions.
- Use video poster images and lazy-load below-the-fold media.
- Lazy-load expensive 3D scenes and stop or reduce off-screen animation.
- Provide 2D/static fallbacks for WebGL failure or low-powered devices.
- Avoid large layout shifts and unnecessary client-side JavaScript.
- Set performance budgets during the technical design phase and verify them on real mobile profiles.

### 12.4 Reliability and maintainability

- Handle unavailable media, database, and WhatsApp handoff states gracefully.
- Keep business contact details, package content, and design tokens centralized.
- Use stable IDs for portfolio items and accessible component patterns.
- Document setup, environment variables, tests, build, and deployment.

### 12.5 SEO and shareability

- Use unique page titles and descriptions.
- Provide Open Graph/social preview metadata.
- Provide sitemap and robots configuration.
- Use descriptive URLs and structured content.
- Do not add misleading review counts, ratings, testimonials, or business claims.

## 13. Analytics and measurement

Analytics is optional and requires owner approval. If implemented, define the privacy approach and track only useful events, such as:

- `event_enquiry_started`
- `event_enquiry_whatsapp_opened`
- `social_quote_enquiry_started`
- `social_quote_whatsapp_opened` (only if WhatsApp is approved for that flow)
- `floating_whatsapp_clicked`
- `portfolio_item_opened`
- `portfolio_category_selected`
- `primary_cta_clicked`

Do not send personal form contents to analytics tools.

## 14. Acceptance criteria for MVP

The MVP is acceptable when:

1. Every public route renders correctly at agreed mobile and desktop widths.
2. The two service pillars are clearly distinct and accurately described.
3. Wedding package names, displayed prices, and inclusions match the supplied catalogue; currency remains clearly unresolved until confirmed.
4. Non-wedding and social media management services do not show invented public prices.
5. Event enquiry form validation works and a sample submission produces a readable, correctly URL-encoded WhatsApp message.
6. Opening WhatsApp does not claim that a booking has been confirmed.
7. The floating **Chat with us** action is present and functional on every public route.
8. Social platform selections allow any one or multiple supported platforms.
9. Portfolio media shown publicly has been selected/approved and optimized.
10. Gallery and 3D interactions have keyboard/touch alternatives and reduced-motion behavior.
11. The site remains usable if WebGL is unavailable.
12. No secrets are committed, and all approved Supabase access policies are tested.
13. SEO metadata and social preview metadata are present on key routes.
14. Vercel preview deployment passes the agreed tests and is reviewed by the owner before production release.

## 15. Risks and dependencies

| Risk/dependency | Impact | Mitigation |
|---|---|---|
| Drive folders unavailable to OpenCode | Portfolio review and design calibration blocked | Verify access early; use authorized sync/export route if needed |
| Portfolio category/consent unclear | Wrong media or unauthorized imagery could be published | Review actual assets and obtain owner approval for public use |
| Exact blue and logo assets missing | Design system may not match brand | Sample approved artwork or ask owner for HEX/logo files |
| WhatsApp country code unresolved | Production contact actions may fail | Confirm international number before launch |
| Currency unresolved | Pricing could mislead clients | Keep price labels as supplied until confirmed |
| Refund wording unresolved | Legal/customer expectation risk | Confirm timing and calculation before publishing policy |
| Admin/data needs undecided | Risk of building unnecessary backend features | Keep dashboard and lead persistence out of MVP until approved |
| 3D causes performance/accessibility issues | Poor mobile conversion and usability | Selective effects, reduced-motion mode, responsive fallback, performance testing |

## 16. Open questions requiring owner input

OpenCode should present these as concise questions at the relevant planning gate and record answers in this PRD and discovery notes:

1. What is the exact brand blue HEX value, or which approved logo/artwork should be sampled?
2. Does the owner approve the champagne-to-amber primary CTA gradient as the complementary accent?
3. Should wedding prices display in Nigerian naira (₦), or another currency? The supplied artwork only shows `80K`, `120K`, and `200K`.
4. What is the complete international WhatsApp number for the production `wa.me` link?
5. Should social media management enquiries open WhatsApp, be saved through a website form, or support both?
6. Should the website include an owner/admin dashboard for managing portfolio items, packages, and enquiries?
7. Should event/social enquiries be stored in Supabase, or should the website only hand them off to WhatsApp?
8. For cancellation, does “90% refund after a week” mean payment is made after seven days, and is 90% calculated from the amount actually paid?
9. For an unavailable postponed date, must the client approve the trusted partner brand before outsourcing?
10. Are the proposed event package add-ons correct, and are any other extras offered?
11. Can AMAGIFTY publicly display the people, venues, and event content shown in the Drive folders? Are any assets restricted/private?
12. Are there approved fixed package prices and deliverables for non-wedding events, or should all remain custom-quoted?

## 17. Delivery sequence and approval gates

The delivery sequence is:

1. **Portfolio preparation:** Verify Drive access, inventory source files, preserve originals, generate compressed previews/contact sheets, classify and shortlist assets, and obtain owner approval.
2. **Information architecture:** Finalize sitemap, navigation, page purposes, content inventory, and user journeys.
3. **Design system:** Confirm blue and CTA accent, typography, gradients, responsive rules, 3D language, and motion/accessibility rules.
4. **Wireframes:** Produce page-by-page layouts and interaction states before detailed visual implementation.
5. **PRD:** Finalize scope, requirements, acceptance criteria, and business rules with owner decisions recorded.
6. **SRS/technical design:** Define Next.js architecture, component boundaries, data model, Supabase use, media delivery, WhatsApp behavior, privacy, security, testing, and Vercel deployment.
7. **Implementation:** Begin only after the owner approves the planning package.

OpenCode may prepare non-dependent documentation in parallel with portfolio preparation, but must clearly mark portfolio-dependent choices as provisional. It must not begin production website implementation before the owner approves the completed planning package.

---

**End of PRD**
