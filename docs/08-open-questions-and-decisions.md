<!-- RECONCILED 18 Dec 2026: adapted from the owner-supplied handoff package. Source text preserved; OpenCode added only provenance and portfolio-status notes. See docs/00-project-discovery.md. -->

> Handoff decision register preserved verbatim; Phase 1 portfolio blockers appended by OpenCode.

# AMAGIFTY Visuals & Events — Decisions and Open Questions Register

**Version:** 1.0  
**Purpose:** Keep confirmed business facts separate from proposals and questions.  
**Rule:** OpenCode must update this register when the owner confirms a decision. It must not silently infer answers.

## 1. Confirmed decisions

| ID | Area | Confirmed decision |
|---|---|---|
| C-01 | Brand | Correct name is **AMAGIFTY Visuals & Events**. |
| C-02 | Brand | Core colours are blue, black and white. Exact brand-blue value is not yet supplied. |
| C-03 | Visual direction | Combine luxury/elegance with bold cinematic 3D. |
| C-04 | Main service | Event Coverage & Content Creation is one combined service. |
| C-05 | Other service | Social Media Management is a separate service for individuals and businesses. |
| C-06 | Event types | Weddings, birthdays, bridal showers, baby showers, proposals, anniversaries, corporate events and other celebrations were discussed. |
| C-07 | Social platforms | Instagram, TikTok, Facebook and X. Clients may select individual platforms or multiple platforms. |
| C-08 | Social management pricing | Custom quotation after needs assessment; no fixed public pricing. |
| C-09 | Social management commercial models | Monthly retainers and one-time projects. |
| C-10 | Content workflow | Content can be created by AMAGIFTY, supplied by the client, or collaborative, depending on the client. |
| C-11 | Publishing workflow | Direct publishing, approval-first, or hybrid, depending on the client. |
| C-12 | Wedding prices | Catalogue labels: Basics / Highlights 80K; Hotel Glam Up 120K; Full Package 200K. |
| C-13 | Wedding pricing caveat | Price may vary by location and number of event days. |
| C-14 | Event add-ons | Clients can request additional coverage hours/days, extra edited videos/reels, express delivery, additional locations and raw footage. Prices are not supplied. |
| C-15 | Event enquiry | Event enquiry form should open WhatsApp with a structured, pre-filled message; visitor reviews and sends it. |
| C-16 | Event deposit | 80% deposit one month before the event. |
| C-17 | Late booking deposit | If booked less than one month before the event, 80% is due immediately after quotation acceptance. |
| C-18 | Event balance | Remaining 20% is due 48 hours before the event. |
| C-19 | Cancellation statement | Owner stated a 90% refund if cancelled, with the timing described as “after a week”; precise meaning unresolved. |
| C-20 | Postponement | If new date is available, AMAGIFTY will cover it. If unavailable, it may outsource to a trusted brand or refund 90% after a week; details unresolved. |
| C-21 | WhatsApp/local phone | Number supplied: `08143031363`; international format needs confirmation. |
| C-22 | Social profiles | Instagram, TikTok, Facebook and X URLs supplied and recorded in Discovery Notes. |
| C-23 | Persistent CTA | A floating **Chat with us** button must appear on every public page. |
| C-24 | Technology | React, Next.js, Supabase and Vercel. |
| C-25 | 3D/motion inspiration | Owner supplied 12 specific techniques, recorded in the Design System document. |

## 2. Proposed design decisions (approval required)

| ID | Proposal | Current value | Status |
|---|---|---|---|
| P-01 | CTA complementary accent | Champagne Amber `#F7D28B` → `#E7A23B` | Proposed, not approved |
| P-02 | CTA hover gradient | `#F9DFA8` → `#D98B2D` | Proposed, not approved |
| P-03 | CTA text | `#111318` | Proposed; contrast must be tested |
| P-04 | Dark neutral | `#080A10` | Proposed |
| P-05 | Display/body type | Editorial serif + clean sans-serif | Proposed; exact fonts pending |
| P-06 | 3D implementation | Three.js + React Three Fiber | Proposed, verify stable compatibility |
| P-07 | Styling | CSS design tokens with Tailwind or CSS Modules | Open technical choice |
| P-08 | Supabase role | Public portfolio/content metadata and approved derivatives | Proposed for MVP |
| P-09 | Social quote handoff | WhatsApp for consistency | Proposed; owner confirmation needed |
| P-10 | Cloudinary for media storage, transformation and delivery | Use Cloudinary for approved derivatives only; originals remain outside Git and untouched | Proposed by owner (18 Dec 2026); not yet an approved dependency. Requires account/project ownership, upload unsigned/signed policy decision, folder structure, transformation presets, public-delivery consent and fallback/export plan before adoption |

## 3. Open owner questions

| ID | Question | Why it matters | Blocking point |
|---|---|---|---|
| O-01 | What is the exact official brand blue, or which logo/brand asset should be sampled? | Prevents inaccurate colours | Final visual sign-off |
| O-02 | Is Champagne Amber approved as the primary CTA accent? | Completes CTA colour system | Final visual sign-off |
| O-03 | Are the 80K, 120K and 200K wedding package prices in Nigerian naira (₦)? | Correct display and pricing | Publish prices |
| O-04 | What is the complete international WhatsApp number? | Valid `wa.me` URL | Production WhatsApp action |
| O-05 | Should social media management enquiries also be sent to WhatsApp? | Defines final enquiry flow | Build quote form |
| O-06 | Should event/social enquiries be stored in Supabase as leads, or only handed to WhatsApp? | Determines privacy and data model | Build persistence/API |
| O-07 | Is an owner/admin dashboard required in V1? | Determines authentication, admin UI and CMS scope | Scope lock |
| O-08 | Does “90% refund after a week” mean refund within seven days, or after seven days have elapsed? | Public policy and expectations | Publish refund terms |
| O-09 | Is the 90% refund calculated on the amount paid or the full quoted value? | Refund calculation | Publish refund terms |
| O-10 | If outsourcing is needed for a postponed event, must the client approve the partner brand before proceeding? | Rescheduling policy | Publish postponement terms |
| O-11 | What domain should be used for the production website? | Launch and DNS | Production deployment |
| O-12 | Has AMAGIFTY obtained permission to display identifiable clients/guests in the supplied portfolio media? | Privacy and publication rights | Public media upload |
| O-13 | What is the owner's preferred approach for updating portfolio items and package wording after launch: Supabase Studio/manual update or a custom admin dashboard? | Content operations | Before final content architecture |

## 4. Portfolio questions for Phase 1 review

These are to be resolved after the real Drive media is inventoried:

- Which event categories actually have usable examples?
- Which photos/videos are strong enough for hero and featured-project placement?
- Which projects form coherent portfolio stories rather than unrelated image collections?
- Which clips are suitable as silent loops and which should be tap-to-play?
- Which assets need better crop, poster frame, or re-export?
- Which assets are duplicates or near-duplicates?
- Which assets include people or private event details requiring explicit owner review?
- What categories or service descriptions should be added/removed based on the actual work?

## 5. Decision update format

When a decision is confirmed, OpenCode should append:

```text
Decision ID:
Date:
Question/decision:
Owner answer:
Impact on documents:
Files updated:
```

Never delete a previous decision silently. If a confirmed rule changes, mark the old entry as superseded and record the replacement.
---

## 6. Phase 1 portfolio blockers and audit decisions (OpenCode, 18 Dec 2026)

These items extend the handoff register with facts verified during portfolio preparation. The handoff register above remains authoritative for confirmed business decisions.

| ID | Issue | Needed from owner | State |
|---|---|---|---|
| IMPL-01 | Build gate was explicitly approved (18 Dec 2026); implementation may proceed with available assets. Missing Drive folders 3–5 are deferred, not blocking. | None for the current build; continued access is only needed for a future full audit | CLOSED — approved by owner |
| IMPL-02 | Unsplash supplementary imagery is approved where aligned with a section; it must never be presented as AMAGIFTY work. | Final review of where stock is used | APPROVED IN PRINCIPLE |
| IMPL-03 | Forms in this release hand off to WhatsApp only; no persistence, client accounts or admin dashboard. | Future approval if persistence or accounts are wanted | SCOPE CONFIRMED FOR THIS BUILD |
| PF-01 | Folders `1U_Os3W7fjnIlrTAQOusZsi925dOuhjdG`, `163-IBvysq33mLeipbupR2hLna0Sm8em4` and `14g5Yn6KDrTxWJhuo1AUoFwvMkQD0zeiV` return HTTP 401 / Google sign-in | Local synced path for those exact folders, an approved export into a staging directory, or an owner-controlled signed-in browser session (no credential sharing) | OPEN — deferred by owner, not blocking current build |
| PF-02 | Bulk download of the ~2.34 GB of visible Drive originals is not approved. Eight local working copies (≈898 MB) are staged only as review previews; no Drive originals were bulk-downloaded. | Explicit approval for a wider export, or an alternative approved staging route | OPEN — deferred; not blocking current build |
| PF-03 | The agent cannot visually grade the thumbnails | Owner review of `portfolio-work/review/contact-sheet.html` with Keep/Reject/category notes | OPEN — blocking for shortlist approval |
| PF-04 | Identifiable guests, minors, venues and the sensitive `May Burial @ World lilies` clip lack publication consent | Written permission per approved asset; sensitive asset excluded by default | OPEN — blocking for publication |
| PF-05 | P01/P02 have opaque `copy_<UUID>.mov` names in the Proposal folder | Owner identification after visual review | OPEN |
| PF-06 | No still images were found in the accessible Drive folders. Local working video copies were processed into 720p previews, posters and keyframe sheets; originals were not modified. | Confirm whether photos exist elsewhere | PARTIALLY RESOLVED — local video metadata/checksums now recorded in `portfolio-work/inventory/local-asset-manifest.csv` |

### Decision log recorded so far

| Date | Decision | Source |
|---|---|---|
| 18 Dec 2026 | Master prompt + discovery notes are source of truth; mark CONFIRMED / PROPOSED / OPEN | Master prompt §0 |
| 18 Dec 2026 | Preserve originals; no downloads or modifications before approval | Master prompt §2.1, §2.4 |
| 18 Dec 2026 | Duplicate Drive URL processed once (link 6 equals link 2) | Request + master prompt |
| 18 Dec 2026 | Phases 2–7 drafts reconciled, not regenerated; one canonical file per topic in `docs/` | Handoff README + master prompt §9 |
| 18 Dec 2026 | Route names from handoff IA are canonical; master prompt first-pass `/services/...` map is provisional | Handoff SRS §3.2 |
| 18 Dec 2026 | Portfolio shortlist is provisional; no visual grading claimed by the agent | `docs/01-portfolio-audit.md` |
| 18 Dec 2026 | No production code until the build gate is approved | Master prompt §8.4 |
| 18 Dec 2026 | **Owner approved proceeding with the assets currently available**; missing Drive folders 3–5 are deferred, not blocking. "Work with what we have and keep adding as we go." | Owner message |
| 18 Dec 2026 | **Unsplash images may be sourced as supplementary atmosphere** where approved AMAGIFTY media does not cover a section. Stock must never be presented as AMAGIFTY's own work. | Owner message |
| 18 Dec 2026 | Forms hand off to WhatsApp only; no enquiry persistence, Supabase tables, admin dashboard or payment gateway in this build. | Deferred by build scope; original questions O-07/O-08 remain OPEN |
| 18 Dec 2026 | Confirmed event payment schedule was added to `/event-coverage`; social quote form gained the confirmed monthly-retainer/one-time-project choice (C-09). Optional SRS enquiry fields were added: event days/coverage hours and social profile links/content source/publishing workflow. Refund/postponement wording remains unpublished pending owner clarification. | Handoff package cross-check (`AMAGIFTY_Decisions_and_Open_Questions.md`, `AMAGIFTY_OpenCode_Master_Prompt.md`, `AMAGIFTY_SRS_and_Technical_Architecture.md`) |
