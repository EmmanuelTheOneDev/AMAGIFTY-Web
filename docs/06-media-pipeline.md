<!-- RECONCILED 18 Dec 2026: adapted from the owner-supplied handoff package. Source text preserved; OpenCode added only provenance and portfolio-status notes. See docs/00-project-discovery.md. -->

> Processing requirements from the handoff SRS §5; current status added by OpenCode from the actual Phase 1 audit.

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
## 5. Media and portfolio pipeline

### 5.1 Media states

Every media item must move through these states:

`DISCOVERED → PREVIEW_GENERATED → REVIEWED → APPROVED_FOR_WEB → OPTIMIZED → PUBLISHED`

An item can also be marked `REJECTED`, `DUPLICATE`, `NEEDS_PERMISSION`, or `TECHNICAL_FAILURE`.

### 5.2 Processing requirements

- Keep Google Drive originals unchanged.
- Preserve source folder and original filename in the audit inventory.
- Generate preview derivatives separately; proposed initial targets: photos around 1600px maximum dimension and compressed review JPEG/WebP; videos H.264 MP4 around 720p for review. Actual export settings are subject to source quality and file size.
- Generate production derivatives separately after selection; use responsive image variants, modern image formats where supported, and poster frames for video.
- Preserve aspect ratio and focal position; record crop adjustments when needed.
- Strip GPS/EXIF metadata from public derivatives unless there is explicit approval to expose it.
- Do not publish media containing identifiable clients/guests unless the owner confirms permission to use it publicly.
- Include an approval record and alt text/caption before publication.
- Build media contact sheets and a project/category inventory to support review.

### 5.3 Public media delivery

- Use Supabase Storage or a separately approved media CDN for optimized public derivatives.
- Use poster images for video, click/tap-to-play, and no sound-on autoplay.
- Lazy-load media outside the initial viewport.
- Use responsive source sizes and dimensions to avoid layout shift.
- Use a dedicated video streaming solution if real-world traffic or video weight later makes Supabase Storage unsuitable; do not add a paid provider before owner approval.


## Current state and Phase 1 gates (OpenCode, 18 Dec 2026)

- Two of five folders were listed; three are blocked by Google sign-in (HTTP 401). No original was downloaded.
- 18 Drive-generated thumbnails (`sz=w900`, roughly 4 MB total) are at `portfolio-work/previews/thumbs/`; the review sheet is `portfolio-work/review/contact-sheet.html` (also linked from `portfolio-work/previews/contact-sheets/README.md`).
- Manifests: `portfolio-work/inventory/asset-manifest.csv` and `.json`; near-duplicate candidates: `portfolio-work/inventory/duplicate-report.csv`.
- FFmpeg/FFprobe are installed locally; no software was installed. Approximately 18.9 GB free disk space was available at the time of audit.
- No checksums, durations, dimensions, 720p review copies, keyframe sheets, consent records or public derivatives exist yet.

Processing originals requires, in order: read access to folders 3–5; owner approval for the estimated bulk download; owner visual review and Keep/Reject decisions; and written public-use consent per approved asset.

**Owner suggestion (18 Dec 2026):** Cloudinary may be used to help with media storage, transformation and delivery. This is recorded as a proposed option, not an approved dependency. If adopted, it must hold only approved derivatives; originals remain untouched outside Git. See `docs/08-open-questions-and-decisions.md` P-10.

**Local files supplied by owner (18 Dec 2026):** eight videos were placed directly in `portfolio-work/` (approximately 766 MB, including an exact-duplicate candidate). These are available for local metadata/preview processing; final Keep/Reject and public-use consent remain with the owner. Social-media sources may be inspected only where publicly accessible and lawfully usable; no bypass of sign-in or private access is permitted.

