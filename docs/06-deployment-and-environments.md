<!-- RECONCILED 18 Dec 2026: adapted from the owner-supplied handoff package. Source text preserved; OpenCode added only provenance and portfolio-status notes. See docs/00-project-discovery.md. -->

> Environments and variables from the handoff SRS §11. No Vercel project, domain or production environment has been created or authorized.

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

