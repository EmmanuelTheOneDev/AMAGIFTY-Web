<!-- RECONCILED 18 Dec 2026: adapted from the owner-supplied handoff package. Source text preserved; OpenCode added only provenance and portfolio-status notes. See docs/00-project-discovery.md. -->

> Extracted from the handoff IA document §3 and §9. Full IA: docs/02-information-architecture.md. Route names here are the IA authority; the master prompt's first-pass /services/... map is superseded by this handoff route map.

# AMAGIFTY Visuals & Events — Information Architecture & User Flows

**Document:** Information Architecture (IA) and UX Flow Specification  
**Version:** 1.0  
**Status:** Handoff draft; confirmed business facts are distinguished from proposed UX decisions.  
**Product:** AMAGIFTY Visuals & Events public website

---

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
