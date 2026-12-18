<!-- RECONCILED 18 Dec 2026: adapted from the owner-supplied handoff package. Source text preserved; OpenCode added only provenance and portfolio-status notes. See docs/00-project-discovery.md. -->

> Extracted from the handoff SRS §4. Tables are proposals; no schema has been created and no enquiry persistence is approved.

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
## 4. Supabase data architecture

### 4.1 Supabase role in the initial release

Supabase is the planned source of structured public content and approved portfolio derivatives. The first release does **not** require visitor accounts or an admin dashboard unless the owner adds that scope.

Recommended initial responsibilities:
- PostgreSQL: published portfolio categories, projects, assets, and package content.
- Storage: approved, web-optimized public derivatives only.
- No enquiry persistence by default.
- No Supabase Auth by default because there is no confirmed authenticated user workflow.

If the owner later asks for an admin dashboard or saved enquiries, update this SRS before implementation. Add authentication, authorization, auditability, retention and stronger security requirements as a separate scope increment.

### 4.2 Proposed relational model

The following is a minimal logical model, not a requirement to create every table if a simpler approach is justified.

```mermaid
erDiagram
  PORTFOLIO_CATEGORIES ||--o{ PORTFOLIO_PROJECTS : contains
  PORTFOLIO_PROJECTS ||--o{ PORTFOLIO_ASSETS : has
  EVENT_PACKAGES ||--o{ PACKAGE_INCLUSIONS : contains
  EVENT_PACKAGES ||--o{ PACKAGE_ADDONS : offers

  PORTFOLIO_CATEGORIES {
    uuid id PK
    text name
    text slug UK
    text description
    int sort_order
    boolean is_published
  }
  PORTFOLIO_PROJECTS {
    uuid id PK
    uuid category_id FK
    text title
    text slug UK
    text summary
    boolean is_featured
    boolean is_published
    int sort_order
  }
  PORTFOLIO_ASSETS {
    uuid id PK
    uuid project_id FK
    text asset_type
    text storage_path UK
    text poster_path
    text alt_text
    text caption
    int width
    int height
    int duration_seconds
    int sort_order
    boolean approved_for_publication
  }
  EVENT_PACKAGES {
    uuid id PK
    text name
    text slug UK
    text display_price_label
    text currency_code
    text description
    boolean is_published
    int sort_order
  }
  PACKAGE_INCLUSIONS {
    uuid id PK
    uuid package_id FK
    text label
    int sort_order
  }
  PACKAGE_ADDONS {
    uuid id PK
    uuid package_id FK
    text label
    text pricing_mode
    text price_label
    int sort_order
  }
```

### 4.3 Field and data rules

- Primary IDs: UUIDs.
- Slugs: unique, lowercase, URL-safe.
- `is_published` gates public visibility.
- Public queries must return only published categories/projects/packages and assets explicitly approved for public use.
- Preserve the displayed wedding price labels exactly as the catalogue supplied: `80K`, `120K`, and `200K` until currency is confirmed.
- `currency_code` must remain `NULL`/unset until the owner confirms the currency. Do not infer currency from phone number or location.
- Add-ons should default to `pricing_mode = 'quote_required'`; no prices are known.
- Avoid public display of client names, exact private addresses, event dates, faces of people without publication permission, or metadata that could identify private attendees.
- Use database constraints for required fields and uniqueness. Add indexes for published/filter/sort access patterns.
- Use an explicit ordering column for categories, projects and assets; do not rely on arbitrary database order.

### 4.4 Enquiry data storage decision

**Default MVP behavior:** event and social management forms build a WhatsApp message and open WhatsApp. The site does not save personal enquiry data in Supabase.

**Optional later behavior (requires explicit owner approval):** persist enquiries via a server-side route or server action. If enabled, define:
- precise data fields and lawful purpose;
- explicit privacy notice and consent where required;
- retention and deletion rules;
- access limited to authorized staff;
- RLS policies and server-side validation;
- anti-spam/rate controls;
- breach and backup handling.

Do not create an `inquiries` table just because Supabase is available.

### 4.5 Row Level Security and roles

- Enable RLS for all tables exposed through the Supabase Data API.
- Public/anonymous access may `SELECT` only rows that are published and whose media is approved for publication.
- Anonymous users must not `INSERT`, `UPDATE`, or `DELETE` public content.
- No public write permissions for packages, service content, portfolio categories or portfolio projects.
- If the dashboard is later approved, introduce a clear admin role and explicit policies. Do not treat any authenticated user as an administrator.
- Never ship a Supabase service-role/secret key to the browser.

### 4.6 Storage policy

Proposed bucket strategy:

| Bucket | Visibility | Contents |
|---|---|---|
| `amagifty-public-portfolio` | Public read | Only approved optimized photos, video files, and posters intended for the live website |
| Private/raw source | Private or external Drive | Original camera/phone exports, unapproved work, preview work files, and sensitive media |

If no admin upload interface is built, asset ingestion can be done by an authorized developer/owner through the Supabase dashboard or a controlled local upload script. Document the process. Never put private/raw originals in a public bucket.

