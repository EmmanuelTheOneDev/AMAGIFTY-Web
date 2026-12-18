<!-- RECONCILED 18 Dec 2026: adapted from the owner-supplied handoff package. Source text preserved; OpenCode added only provenance and portfolio-status notes. See docs/00-project-discovery.md. -->

# AMAGIFTY Visuals & Events — Information Architecture & User Flows

**Document:** Information Architecture (IA) and UX Flow Specification  
**Version:** 1.0  
**Status:** Handoff draft; confirmed business facts are distinguished from proposed UX decisions.  
**Product:** AMAGIFTY Visuals & Events public website

---

## 1. Purpose

Define how the website is organized, how visitors move through it, what each page must communicate, and how the two main enquiry journeys work. This document is the source of truth for the sitemap, navigation, page hierarchy, and high-level user flows.

The website has two distinct service pillars:

1. **Event Coverage & Content Creation** — one combined service, with published wedding packages and custom event enquiries for other event types.
2. **Social Media Management** — a separate service for individuals and businesses, quoted according to the client's needs and selected platforms.

The main conversion channel is WhatsApp. A persistent floating **Chat with us** action must be visible on every public page.

## 2. Audiences and top tasks

| Audience | Main questions | Desired task |
|---|---|---|
| Wedding client | What is included? What does it cost? Can the package fit my event? | Compare wedding packages and send event details through WhatsApp |
| Private-event client | Can AMAGIFTY cover my birthday, shower, proposal, anniversary or celebration? | View relevant examples and request a tailored quotation |
| Corporate/organization client | Can AMAGIFTY cover our event and produce usable content? | Review event work and enquire |
| Individual/creator | Can AMAGIFTY manage my social accounts? Which platforms? | Select platform(s), explain needs and request a quotation |
| Business owner/brand | Can AMAGIFTY manage one or more business social channels? | Describe goals, content needs and preferred workflow |
| Returning visitor | How do I contact AMAGIFTY quickly? | Use the floating WhatsApp action or contact page |

## 3. Proposed sitemap and routes

```text
/
├── /event-coverage
│   ├── /event-coverage#weddings
│   ├── /event-coverage#other-events
│   ├── /event-coverage#add-ons
│   └── /book-event
├── /social-media-management
│   └── /request-social-media-quote
├── /portfolio
│   └── /portfolio/[project-slug]
├── /about
├── /contact
├── /privacy
└── /not-found
```

### Route rationale

| Route | Page name | Purpose | Primary CTA |
|---|---|---|---|
| `/` | Home | Establish brand, show strongest portfolio pieces, explain both services | Book an Event / Explore Services |
| `/event-coverage` | Event Coverage & Content Creation | Explain event service, event categories, wedding packages and add-ons | Book Your Event |
| `/book-event` | Event Enquiry | Collect structured event information, then open WhatsApp with a prefilled message | Continue to WhatsApp |
| `/social-media-management` | Social Media Management | Explain management service and flexible working arrangements | Request a Quote |
| `/request-social-media-quote` | Social Media Enquiry | Collect selected platform(s), project type and client's requirements | Send Enquiry on WhatsApp* |
| `/portfolio` | Our Work | Show approved work, filters and featured projects | Discuss Your Event |
| `/portfolio/[project-slug]` | Project Detail | Show a curated project, its context and media | Book Similar Coverage |
| `/about` | About AMAGIFTY | Explain the brand, approach and values without inventing a biography | Work With AMAGIFTY |
| `/contact` | Contact | Present contact details, social profiles, and ways to enquire | Chat with us |
| `/privacy` | Privacy Notice | Explain form and analytics data handling | N/A |

\*The social-media quote form is proposed to use the same WhatsApp handoff pattern for consistency. Confirm this with the owner before implementation. If not approved, use a simple enquiry form and display the preferred contact method.

### Navigation model

**Desktop header**
- AMAGIFTY wordmark/logo on the left.
- Primary navigation: Home, Event Coverage, Social Media Management, Portfolio, About, Contact.
- Primary CTA: **Book an Event**.
- Sticky behavior after a small scroll threshold; compact but still legible.

**Mobile header**
- Wordmark/logo.
- Menu button with accessible expanded/collapsed state.
- Book an Event CTA may appear in the menu or as a compact header action.
- Floating Chat with us action must not cover form fields, bottom navigation, or cookie/consent controls.

**Footer**
- Brand name and concise service statement.
- Navigation links.
- WhatsApp/phone contact.
- Instagram, TikTok, Facebook and X links.
- Privacy link.
- Copyright line; do not invent a founding year.

## 4. Global elements

### 4.1 Persistent WhatsApp action

- Label: **Chat with us**.
- Destination: configured AMAGIFTY WhatsApp number.
- Desktop: fixed lower-right floating pill or compact button.
- Mobile: fixed lower-right or lower-edge placement with safe-area padding.
- It must remain visible throughout public pages, but never obscure key controls or content.
- Include accessible name, focus indicator, high contrast, and an option to reach the same contact route from the footer/contact page.
- Use a direct click-to-chat URL with a friendly default message; do not imply that this is an automated live chat widget.

### 4.2 WhatsApp destination

Supplied local phone number: `08143031363`. Do not infer the country code or international format. Confirm the complete international number with the owner before production. Store the normalized digits in one environment variable or central site configuration; never duplicate the number in many components.

### 4.3 Social links

- Instagram: `https://www.instagram.com/amagiftyy_visuals_n_events/`
- TikTok: `https://www.tiktok.com/@amagiftyvisualsnevents`
- Facebook: `https://www.facebook.com/share/152iNSFniNU/`
- X: `https://x.com/amagiftyevents`

Use these as outbound links. Confirm the Facebook share URL resolves to the intended business page before release. Open external links safely in a new tab with appropriate `rel` attributes.

## 5. Primary user journeys

### 5.1 Event coverage discovery → WhatsApp enquiry

```mermaid
flowchart TD
  A[Visitor lands on Home] --> B[Explore Event Coverage]
  B --> C[Choose event category]
  C --> D{Wedding?}
  D -- Yes --> E[Review wedding packages]
  D -- No --> F[Review event examples and custom quote note]
  E --> G[Select package or custom request]
  F --> G
  G --> H[Add optional extras]
  H --> I[Complete event enquiry form]
  I --> J[Validate required fields]
  J --> K[Generate structured WhatsApp message]
  K --> L[Open WhatsApp chat]
  L --> M[Client reviews and presses Send]
  M --> N[AMAGIFTY checks date, scope and price]
  N --> O[Quote and booking confirmation agreed manually]
```

**Important distinction:** opening WhatsApp is an enquiry handoff, not a confirmed booking. A booking becomes confirmed only after AMAGIFTY has checked availability, agreed the quote and received the required deposit according to the agreed process.

### 5.2 Event enquiry form fields

| Field | Requirement | Notes |
|---|---|---|
| Full name | Required | Client's name |
| WhatsApp/contact number | Required | A number AMAGIFTY can use to respond |
| Event category | Required | Wedding, birthday, bridal shower, baby shower, proposal, anniversary, corporate, other |
| Event date | Required | Support date selection; if multi-day, capture start and end dates |
| Event location/city | Required | Helps determine travel and quotation |
| Venue/address | Optional initially | Exact venue may not be known at enquiry time |
| Package | Conditional | Wedding packages: Basics / Highlights, Hotel Glam Up, Full Package; other events: Custom quotation unless packages are later approved |
| Add-ons | Optional | Additional hours, additional days, extra edited videos/reels, express delivery, additional locations, raw footage |
| Approximate coverage hours | Optional | Helps assess scope |
| Number of event days | Optional/conditional | Required when multi-day event is selected |
| Additional notes | Optional | Free text with sensible length limit |
| Consent | Required if any form data is stored; recommended acknowledgement for handoff | Explain that WhatsApp opens and visitor must send the message |

Avoid asking for information that is unnecessary to prepare an initial quote. Provide inline validation and preserve entered data if the visitor returns from WhatsApp.

### 5.3 Wedding package selection

**Basics / Highlights — 80K**
- Pre-wedding shoot
- Bridal shower
- Marriage proposal

**Hotel Glam Up — 120K**
- Video contents at the hotel only
- Outfit detailing video
- Transition videos
- Contents with families/friends at the hotel

**Full Package — 200K**
- Outfit detailing videos
- Transition videos
- Contents with bride, groom, family and friends
- Contents for guests
- Highlights of the full event
- Fun moments and raw videos (based on request)

Price labels are as supplied. Do not add a currency symbol until the owner confirms the currency. The supplied catalogue says prices may vary by event location and number of event days.

### 5.4 Event add-on selection

Use a clear checkbox list or selectable chips. Prices are not confirmed. Display **“Price confirmed after reviewing your requirements”** or equivalent; do not calculate a total using guessed amounts.

### 5.5 Social media management discovery → quote enquiry

```mermaid
flowchart TD
  A[Visitor opens Social Media Management] --> B[Choose monthly retainer or one-time project]
  B --> C[Select one or more platforms]
  C --> D[Choose target: individual or business]
  D --> E[Describe goals and current account]
  E --> F[Choose content production arrangement]
  F --> G[Choose publishing/approval workflow]
  G --> H[Provide contact details]
  H --> I[Review enquiry]
  I --> J[Send enquiry through approved contact route]
  J --> K[AMAGIFTY assesses needs and prepares custom quote]
```

**Platform choices:** Instagram, TikTok, Facebook, X. The client may select one or several.

**Engagement types:** Monthly retainer or one-time project.

**Customer type:** Individual/personal brand/creator or business/organization.

**Content arrangement:** AMAGIFTY creates content; client supplies content; hybrid.

**Publishing approach:** Direct publishing; prepare content and obtain client approval; hybrid/varies by content.

No fixed public prices are confirmed for this service. The quote is custom.

### 5.6 Portfolio journey

- Visitor opens Portfolio.
- Visitor filters by event category or selects a featured project.
- Visitor opens a project page/lightbox and explores its approved photos/videos.
- Visitor uses Book an Event or Chat with us.
- On touch devices, use tap-to-expand interactions; do not rely on hover.

Portfolio categorization must be based on the actual Drive assets. If an asset's event type is uncertain, leave it in an uncategorized review state rather than guessing.

### 5.7 About/contact journey

- Visitor learns what AMAGIFTY does and sees selected proof of work.
- Visitor follows social profiles, calls/WhatsApps, or starts a relevant enquiry.

## 6. Page content hierarchy

### Home
1. Cinematic brand hero with a concise positioning statement.
2. Primary actions: Book an Event and Explore Portfolio.
3. Featured work (strongest approved real assets).
4. Two service pillar cards/sections.
5. Selected event categories.
6. Wedding package teaser (prices as supplied, currency unresolved).
7. How it works / booking process.
8. Social proof/testimonials only if real, approved testimonials are supplied.
9. Final CTA.

### Event Coverage & Content Creation
1. Service introduction.
2. Event category selector/list.
3. Portfolio examples by category.
4. Wedding packages and inclusions.
5. Pricing variability note.
6. Add-ons.
7. Booking/payment process (publish only confirmed wording).
8. FAQs, only using approved answers.
9. Book Your Event CTA.

### Social Media Management
1. Service introduction.
2. Platforms: Instagram, TikTok, Facebook, X.
3. Who it serves: individuals and businesses.
4. Monthly retainer vs one-time engagement.
5. Flexible content-production modes.
6. Flexible publishing/approval workflow.
7. Custom quotation process.
8. Quote enquiry CTA.

### Portfolio
1. Portfolio introduction.
2. Category filters.
3. Featured project/gallery grid.
4. Image accordion or selected interactive gallery.
5. Shuffle button (optional enhancement; keep deterministic and keyboard accessible).
6. Project details/lightbox.
7. CTA.

### About
1. Brand story/intro — owner-approved facts only.
2. How AMAGIFTY works.
3. Service values/approach — confirm wording with owner.
4. Selected portfolio proof.
5. CTA.

### Contact
1. WhatsApp/phone contact.
2. Social channel links.
3. Event booking route.
4. Social media quote route.
5. Business location/hours only when supplied and approved.

## 7. Content and editorial rules

- Use the exact brand spelling **AMAGIFTY**.
- Do not invent awards, client names, testimonials, event counts, years in business, locations, or performance statistics.
- Do not claim professional photography if the actual service is phone-based event content coverage; describe the work accurately after reviewing assets.
- Do not promise delivery timeframes until the owner confirms them.
- Do not publish unconfirmed social media deliverables as guaranteed package inclusions.
- Do not publish unpriced non-wedding packages or add-ons as though they have fixed prices.
- Keep the supplied wedding package wording faithful; light copy editing is allowed without changing meaning.
- Confirm permission/consent before using identifiable client or guest media publicly. The presence of a file in Drive is not proof of publication permission.

## 8. Open decisions

1. Confirm business country, primary service area, and currency. The price catalogue shows `80K`, `120K`, `200K` but no currency symbol.
2. Confirm WhatsApp number in international format before using a `wa.me` link.
3. Confirm whether the social media quote form should open WhatsApp or submit to another contact route.
4. Confirm whether a website admin dashboard is wanted in V1.
5. Confirm whether event and social enquiries should be stored in Supabase before WhatsApp opens, or only handed off through the prefilled WhatsApp message.
6. Confirm cancellation wording: is 90% refunded within seven days, or after seven days? Is it 90% of the amount actually paid?
7. Confirm whether clients must approve an outsourced trusted brand for a postponed event.
8. Confirm exact brand blue and provide logo/brand files.
9. Confirm final public categories after reviewing Drive portfolio assets.
10. Confirm Facebook URL resolves to the official business page.
11. Confirm testimonials, biography/about copy, service area, and operating hours if they should appear.

## 9. Acceptance criteria

- Every route in the approved sitemap exists and has working navigation.
- The site has one global WhatsApp contact component across every public page.
- Event and social media enquiry flows are distinct and collect only relevant information.
- Wedding pricing is shown exactly as provided, with no invented currency or hidden total.
- Other event prices and social media prices are not invented.
- Forms validate required values and generate legible, structured WhatsApp messages.
- Portfolio pages use only reviewed and approved assets.
- The website remains navigable via keyboard and touch, with reduced-motion and low-power fallbacks.
- Mobile visitors can reach primary CTAs and complete enquiries without UI overlap.
