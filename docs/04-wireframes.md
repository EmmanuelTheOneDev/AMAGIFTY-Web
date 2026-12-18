<!-- RECONCILED 18 Dec 2026: adapted from the owner-supplied handoff package. Source text preserved; OpenCode added only provenance and portfolio-status notes. See docs/00-project-discovery.md. -->

> Extracted from the handoff design document §9. Final compositions depend on the approved portfolio shortlist.

# AMAGIFTY Visuals & Events — Design System & Wireframe Specification

**Document:** Visual Design System, Motion Specification & Low-Fidelity Wireframes  
**Version:** 1.0  
**Status:** Proposed design direction for owner review  
**Related:** Information Architecture, PRD, SRS/Technical Architecture

---
## 9. Low-fidelity wireframes

These wireframes define information order and interaction intent, not final pixel-perfect layouts. Final compositions must be refined after the Drive portfolio assets have been inspected and shortlisted.

### 9.1 Home (`/`)

```text
┌────────────────────────────────────────────────────────────────────┐
│ LOGO     Event Coverage  Social Management  Portfolio  About  [CTA] │
├────────────────────────────────────────────────────────────────────┤
│                                                                    │
│  [Cinematic 3D object + approved hero event visual]                 │
│  AMAGIFTY VISUALS & EVENTS                                          │
│  Moments worth remembering. Content worth sharing.                 │
│  [BOOK AN EVENT]   [EXPLORE OUR WORK]                               │
│                                                                    │
├────────────────────────────────────────────────────────────────────┤
│ FEATURED WORK                                                       │
│ [large image]     [portrait image]     [video preview]               │
│ [View portfolio]                                                  │
├────────────────────────────────────────────────────────────────────┤
│ TWO SERVICE PILLARS                                                 │
│ [Event Coverage & Content Creation] [Social Media Management]       │
├────────────────────────────────────────────────────────────────────┤
│ EVENT CATEGORIES                                                    │
│ Weddings | Birthdays | Showers | Proposals | Anniversaries | Other  │
├────────────────────────────────────────────────────────────────────┤
│ WEDDING PACKAGES TEASER                                             │
│ Basics/Highlights | Hotel Glam Up | Full Package                    │
│ [See packages]                                                      │
├────────────────────────────────────────────────────────────────────┤
│ HOW IT WORKS: Enquire → Discuss → Confirm → Event Coverage          │
├────────────────────────────────────────────────────────────────────┤
│ APPROVED TESTIMONIALS (only if supplied)                            │
├────────────────────────────────────────────────────────────────────┤
│ FINAL CTA: Let's plan your coverage [BOOK] [CHAT WITH US]            │
├────────────────────────────────────────────────────────────────────┤
│ FOOTER: links, phone/WhatsApp, Instagram, TikTok, Facebook, X       │
└────────────────────────────────────────────────────────────────────┘
```

**Behavior:** hero scene lazy-loads; primary CTA works even if WebGL is unavailable; portfolio preview links to real project pages; persistent floating WhatsApp button stays available.

### 9.2 Event Coverage & Content Creation (`/event-coverage`)

```text
┌──────────────────────────────────────────────────────────────┐
│ Breadcrumb / Page title                                       │
│ EVENT COVERAGE & CONTENT CREATION                             │
│ Real moments captured and shaped into social-ready content.   │
│ [BOOK YOUR EVENT]                                              │
├──────────────────────────────────────────────────────────────┤
│ EVENT TYPE SELECTOR / IMAGE ACCORDION                          │
│ Weddings | Birthdays | Bridal Shower | Baby Shower | Other     │
├──────────────────────────────────────────────────────────────┤
│ SELECTED CATEGORY: featured photo/video + concise description │
├──────────────────────────────────────────────────────────────┤
│ WEDDING PACKAGES (only fixed packages currently supplied)     │
│ Basics 80K | Hotel Glam Up 120K | Full Package 200K            │
│ Inclusions and location/day-count pricing note                 │
├──────────────────────────────────────────────────────────────┤
│ OPTIONAL ADD-ONS                                               │
│ Extra hours / days / reels / express delivery / locations / raw│
│ Price discussed after requirements review                      │
├──────────────────────────────────────────────────────────────┤
│ BOOKING PROCESS + APPROVED PAYMENT POLICY                      │
├──────────────────────────────────────────────────────────────┤
│ FAQs (only verified answers)                                   │
│ [BOOK YOUR EVENT]                                               │
└──────────────────────────────────────────────────────────────┘
```

### 9.3 Event Enquiry (`/book-event`)

```text
┌──────────────────────────────────────────────────────────────┐
│ BOOK YOUR EVENT                                                │
│ Tell us about your event. We will review the details and reply.│
├──────────────────────────────────────────────────────────────┤
│ Name*                 [____________________________]           │
│ Contact number*       [____________________________]           │
│ Event type*           [Select______________________]           │
│ Event date(s)*        [Date / date range___________]           │
│ City/location*        [____________________________]           │
│ Venue                 [____________________________]           │
│ Package               [Wedding package / Custom quote]         │
│ Add-ons               [ ] Extra hours  [ ] Extra day            │
│                       [ ] Extra edits  [ ] Express delivery     │
│                       [ ] Other location [ ] Raw footage       │
│ Coverage hours        [____________________________]           │
│ Notes                 [____________________________]           │
│                                                              │
│ [REVIEW ENQUIRY]                                               │
├──────────────────────────────────────────────────────────────┤
│ Summary preview / note: WhatsApp opens; you still need to Send.│
│ [CONTINUE TO WHATSAPP]                                         │
└──────────────────────────────────────────────────────────────┘
```

The final implementation may combine review and continue actions if usability testing supports it, but the user must understand the handoff and be able to correct the details before WhatsApp opens.

### 9.4 Portfolio (`/portfolio`)

```text
┌──────────────────────────────────────────────────────────────┐
│ OUR WORK                                                       │
│ Moments, people and details — captured by AMAGIFTY.            │
├──────────────────────────────────────────────────────────────┤
│ FILTERS: All | Weddings | Birthdays | Showers | Proposals | ... │
│ [SHUFFLE THE WORK] (optional)                                  │
├──────────────────────────────────────────────────────────────┤
│ [Large editorial image] [portrait image accordion] [video]     │
│ [Project tile] [Project tile] [Project tile]                    │
│ [Project tile] [Project tile] [Project tile]                    │
├──────────────────────────────────────────────────────────────┤
│ [Load more / pagination if justified]                           │
├──────────────────────────────────────────────────────────────┤
│ WANT THIS FOR YOUR EVENT? [BOOK YOUR EVENT]                    │
└──────────────────────────────────────────────────────────────┘
```

A project detail can use `/portfolio/[slug]` or an accessible modal. Prefer a route for meaningful projects so they can be shared and indexed.

### 9.5 Project detail (`/portfolio/[project-slug]`)

- Project title and approved event category.
- Optional approved date/location label; omit private details.
- Hero image/video.
- Curated media sequence/grid.
- Short project description based on confirmed information only.
- Related projects.
- CTA to enquire about similar coverage.

### 9.6 Social Media Management (`/social-media-management`)

```text
┌──────────────────────────────────────────────────────────────┐
│ SOCIAL MEDIA MANAGEMENT                                        │
│ Practical management for individuals, creators and businesses.│
│ [REQUEST A QUOTE]                                              │
├──────────────────────────────────────────────────────────────┤
│ PLATFORMS: Instagram | TikTok | Facebook | X                   │
├──────────────────────────────────────────────────────────────┤
│ WHAT CLIENTS CAN CHOOSE                                        │
│ Monthly retainer | One-time project                            │
├──────────────────────────────────────────────────────────────┤
│ CONTENT MODEL                                                  │
│ AMAGIFTY creates | Client supplies | Collaborative            │
├──────────────────────────────────────────────────────────────┤
│ PUBLISHING MODEL                                               │
│ Direct publishing | Client approval | Hybrid                   │
├──────────────────────────────────────────────────────────────┤
│ CUSTOM QUOTATION EXPLANATION                                   │
│ [REQUEST A QUOTE]                                              │
└──────────────────────────────────────────────────────────────┘
```

### 9.7 Social Media Quote Enquiry (`/request-social-media-quote`)

- Client type: Individual / Business.
- Engagement: Monthly retainer / One-time project.
- Platforms: multi-select Instagram / TikTok / Facebook / X.
- Current account/profile link(s) (optional).
- Main goals and audience.
- Content supplied by client / created by AMAGIFTY / hybrid.
- Publishing workflow: direct / approval / hybrid.
- Support required and additional notes.
- Name and preferred contact.
- Submit using the approved contact route. WhatsApp handoff is proposed but pending confirmation.

### 9.8 About (`/about`)

- Hero: AMAGIFTY brand statement.
- Owner-approved brand story.
- How the business works.
- Service pillars.
- Selected portfolio pieces.
- CTA.

Do not invent a founder biography, years of experience, awards, client list or service location.

### 9.9 Contact (`/contact`)

- WhatsApp/phone block.
- Instagram, TikTok, Facebook and X.
- Event booking CTA.
- Social management quote CTA.
- Business location and hours only if confirmed.
- Floating Chat with us component remains present.
