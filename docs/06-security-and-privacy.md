<!-- RECONCILED 18 Dec 2026: adapted from the owner-supplied handoff package. Source text preserved; OpenCode added only provenance and portfolio-status notes. See docs/00-project-discovery.md. -->

> Extracted from the handoff SRS §7. No secrets or unapproved media may be committed or published.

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
## 7. Security, privacy, and trust requirements

### 7.1 Secrets and configuration

- Keep secrets in environment variables and Vercel project settings.
- Commit `.env.example` with variable names and descriptions only; never real values.
- Never commit `.env.local`, Supabase service-role keys, Drive tokens, or private credentials.
- Public Supabase publishable/anon key may be used only with strict RLS and least-privilege policy.
- Validate all environment variables at startup/build where practical.

### 7.2 Visitor privacy

- Provide a privacy page describing what happens when users click WhatsApp and what the website stores (or does not store).
- Do not add analytics pixels, cookies, or session replay without an approved need and appropriate notice/consent.
- If forms are not persisted, explain that visitors are redirected to WhatsApp and must send the message themselves.
- Do not collect sensitive personal data. Avoid asking for exact residential address unless required for the quotation.
- Avoid storing guest data, private event images, phone numbers or event locations without an approved business reason.

### 7.3 Media rights and consent

- Use only media the business has the right and permission to display.
- Flag images/videos showing identifiable people for owner review.
- Do not expose source Drive links in public page markup unless intended.
- Strip private metadata from public derivatives.
- Keep media approval records in a CSV/JSON audit file or database field.

### 7.4 Form robustness

- Use accessible inline validation and clear error messages.
- Normalize and length-limit inputs.
- Sanitize content before any future persistence or display.
- If server-side persistence is added, implement spam prevention, rate limits and server-side validation.
- Prevent accidental duplicate submissions by disabling/locking the submit action during URL generation/handoff.

