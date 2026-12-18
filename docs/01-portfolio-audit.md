# 01 — Portfolio audit (partial)

**Status:** Partial — 2 of 5 Drive folders inspected; remaining folders deferred by owner. Local working copies processed; owner visual review and publication consent still required.
**Date:** 18 December 2026
**Related:** `docs/00-project-discovery.md`, `portfolio-work/inventory/asset-manifest.csv`, `portfolio-work/inventory/local-asset-manifest.csv`, `portfolio-work/inventory/duplicate-report.csv`, `portfolio-work/inventory/local-duplicate-report.csv`, `portfolio-work/review/contact-sheet.html`

The planning documents `docs/02-*` through `docs/08-*` are reconciled handoff drafts. They were not regenerated from scratch; portfolio-dependent choices in them remain provisional until this audit and the shortlist are approved.

## 1. What was actually done

- Listed the contents of the two publicly accessible Google Drive folders through the browser and the Drive embedded-folder view. Recorded each file's stable Drive file ID, original filename, displayed size and displayed modification date.
- Downloaded **18 small Drive-generated thumbnails** (`sz=w900`, about 4 MB total) to `portfolio-work/previews/thumbs/`. Original videos were **not** downloaded from Drive.
- Recorded a separate duplicate Drive URL once (link 6 equals link 2).
- Staged **nine local working video copies** already present in `portfolio-work/` (≈926.9 MB total as reported by PowerShell). These are review/development assets only; no public-use consent has been confirmed.
- Processed all nine local files with FFprobe and SHA-256; generated 720p silent previews, poster frames and six-frame keyframe sheets into `portfolio-work/previews/`. Originals were not modified.
- Confirmed one exact duplicate pair (`OFM Tradefare BTS.mov` / `OFM Tradefare BTS (1).mov`) by identical SHA-256. Neither original was deleted.

## 2. Access status

| Folder | ID | Result |
|---|---|---|
| Proposal | `19gWyn2PwLzQAM4g_ub7JejK70kmDfCzB` | Readable; 3 videos listed |
| Lolu'cusine Event | `1oAyYhlQRZfMMLmNxZHbeH6u4OGu0UzKW` | Readable; 15 videos listed |
| Unnamed folder 3 | `1U_Os3W7fjnIlrTAQOusZsi925dOuhjdG` | HTTP 401 / Google sign-in — deferred by owner |
| Unnamed folder 4 | `163-IBvysq33mLeipbupR2hLna0Sm8em4` | HTTP 401 / Google sign-in — deferred by owner |
| Unnamed folder 5 | `14g5Yn6KDrTxWJhuo1AUoFwvMkQD0zeiV` | HTTP 401 / Google sign-in — deferred by owner |

No credentials, cookies, OAuth tokens or sign-in bypasses were used. No bulk Drive download was performed.

## 3. Drive inventory totals

- 18 videos across the two accessible folders; approximately **2,393.1 MB** displayed total.
- No still images were found in those folders.
- Full source detail: `portfolio-work/inventory/asset-manifest.csv` and `.json`.
- Drive-based duplicate candidates: `portfolio-work/inventory/duplicate-report.csv`.
- `L09 — May Burial @ World lilies` is excluded from the development shortlist pending explicit owner consent.

## 4. Local working copies — verified metadata

Exact checksums, byte sizes, durations, dimensions, frame rates, codec, audio presence and preview paths are in `portfolio-work/inventory/local-asset-manifest.csv` and `.json`.

| ID | File | Size | Duration | Resolution | Category from filename |
|---|---|---:|---:|---|---|
| L01 | 70th birthday @ ICC ui.mov | 90.93 MB | 30.18 s | 1080×1920 | Birthday |
| P01 | copy_5C66C3A5…mov | 105.44 MB | 45.36 s | 2160×3840 | Needs owner review |
| P02 | copy_A3457608…mov | 106.59 MB | 42.00 s | 2160×3840 | Needs owner review |
| P03 | Decor details.mov | 47.54 MB | 20.32 s | 2160×3840 | Wedding/detail (provisional) |
| L07 | Highlights of OFM Tradefare.mov | 160.17 MB | 65.18 s | 1440×2560 | Corporate/trade fair |
| L10 | Mother's Day highlights .mov | 143.96 MB | 53.21 s | 1440×2560 | Celebration |
| L12 | Nana Traditional wedding.mp4 | 129.41 MB | 65.00 s | 888×1544 | Wedding |
| L13 | OFM Tradefare BTS.mov | 71.43 MB | 40.48 s | 1080×1920 | Corporate/behind-the-scenes |
| L13B | OFM Tradefare BTS (1).mov | 71.43 MB | 40.48 s | 1080×1920 | Exact duplicate of L13 |

All nine files are HEVC (or the MP4 equivalent by extension), have audio, and are unverified/unapproved for publication. Each has a 720p `.mp4` preview, a poster `.jpg` and a six-frame keyframe sheet in `portfolio-work/previews/`.

## 5. Notes and limitations

- The agent has not visually graded the media. Categories above come only from filenames.
- Preview generation is a derivative process; originals were not altered. `original_modified = false` in the local manifest.
- `L13` and `L13B` share SHA-256 `1E0ED595B6B39C2ED7F90CE074FCA6F5A9463C7C885BEDEC5170EF3495E2A064`. Keep both originals; mark one duplicate in the shortlist after review.
- The site currently uses eight local previews; L13B is not separately published.
- Exact checksums and metadata for the 18 Drive-only files remain unavailable until an approved export is provided.
- Publication consent for identifiable people, venues and sensitive material is not confirmed.

## 6. Next actions

1. Owner reviews `portfolio-work/review/contact-sheet.html` plus the per-asset keyframe sheets and marks Keep / Reject / Needs review, category and consent.
2. Owner decides whether to keep or reject each local preview from public publication.
3. Folders 3–5 remain deferred; they can be added later through a local synced path or approved export.
4. Any wider Drive download requires explicit owner approval before it starts.
5. After owner approval, finalize the shortlist, production derivatives and public consent register.
