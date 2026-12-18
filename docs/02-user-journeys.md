<!-- RECONCILED 18 Dec 2026: adapted from the owner-supplied handoff package. Source text preserved; OpenCode added only provenance and portfolio-status notes. See docs/00-project-discovery.md. -->

> Extracted from the handoff IA document §5 and §9. Full IA: docs/02-information-architecture.md. Media-dependent steps are provisional until the portfolio shortlist is approved.

# AMAGIFTY Visuals & Events — Information Architecture & User Flows

**Document:** Information Architecture (IA) and UX Flow Specification  
**Version:** 1.0  
**Status:** Handoff draft; confirmed business facts are distinguished from proposed UX decisions.  
**Product:** AMAGIFTY Visuals & Events public website

---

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
