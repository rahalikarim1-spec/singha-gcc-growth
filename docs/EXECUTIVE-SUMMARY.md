# Executive Summary & Next Steps — implementation notes

Status: implemented locally, awaiting review. Not committed, pushed or deployed.

## Purpose
A third floating control that opens a seven-chapter "Executive Summary" drawer: the strategic conclusion of the preliminary proposal, the proposed data requirements, the collaboration roadmap and a final call to action. It introduces no figures, prices, forecasts or citations.

## Files
- `src/components/ExecutiveSummary.tsx` — trigger, route gating, reveal logic, shared-panel integration.
- `src/components/ExecutiveSummaryBody.tsx` — panel (lazy-loaded with `next/dynamic`, client only).
- `src/data/executive.ts` — all copy and route list.
- `src/app/globals.css` — `.fexec` (trigger) and `.xs-*` (panel) styles.
- `src/app/(site)/layout.tsx` — renders `<ExecutiveSummary />` (the Arabic layout does not).

## Route visibility
Visible only on `/en`, `/en/research`, `/en/strategy`, `/en/role`, `/en/partnership`. It is not rendered on `/ar/investor-experience*` (Investor or Management view) because those use a different layout and the route list excludes them.

## Reveal conditions
Hidden on first load. Revealed by whichever comes first:
1. 15 s of active browsing on an eligible page (single `setTimeout`; paused while the tab is hidden; accumulated time stored in `sessionStorage` key `exec-summary-ms`, so it carries across executive routes and is not restarted per page).
2. The visitor scrolls past the hero (`IntersectionObserver` on `.hero, .phead`).

Once revealed (`sessionStorage` key `exec-summary-seen`), it stays for the session: no scroll/idle hiding, no opacity change. 300 ms fade-in, disabled under `prefers-reduced-motion`. State is restored after hydration (rAF) so there is no hydration mismatch; storage access is try/catch-guarded. Timer, observer and listeners are cleaned up on unmount/route change.

## Position
- 1440–1899 px: fixed, right, vertically centred, icon plus a vertical "Executive Summary" label (side margins are too narrow for a horizontal label without covering content).
- ≥1900 px: same position, icon plus horizontal label.
- Below 1440 px: icon only with hover/focus tooltip. `aria-label` is always "Executive Summary & Next Steps".
- Below 1440 px and mobile: fixed above the Sections button (safe-area aware). Work With Me and Sections are unchanged.
- The trigger is hidden while its panel is open and focus returns to it on close.

## Panel behaviour
`role="dialog"`, `aria-modal`, labelled by the title; right drawer (≤580 px) on desktop, full screen ≤720 px; sticky header with close button and chapter chips; independent internal scroll; Escape and (desktop) outside click close; Tab is trapped; body scroll locked with scrollbar compensation and scroll position preserved; focus returns to the trigger. Expandables use native `<details>`.

## Shared floating-panel state
Uses the existing `float-open` CustomEvent (`detail: 'summary'`). Opening it closes Sections / Work With Me and vice versa; no second modal system. Changing route closes it.

## Content
Chapters 01–07; nine data groups A–I (expandable, each with a Purpose line); six roadmap stages; ten optional discussion topics (not form fields); "Data Access & Confidentiality" block. No upload form, credential request, PII field, endpoint or tracking. Final CTA links to `/en/partnership#discuss`, https://wadhah.digital/ and https://arabicmarket.asia/. The existing headshot is reused; no new images.

## Editorial note
Chapter 04 opens with "A Starting Point for Collaboration": the assessment is stated to be preliminary, based on external and public data, with internal knowledge and data still to be incorporated; recommendations may evolve after discovery. The deeper audit remains subject to agreed scope and commercial terms.

## Validation (local, production build, Playwright)
- `tsc --noEmit`, `npm run lint`, `npm run build`: clean.
- Existing suites (functional, interaction, link/panel, floating-control): 0 failures.
- New focused suite: 63 checks, 0 failures — initial hidden, 15 s reveal, hidden-tab pause, scroll reveal, persistence across routes, Arabic routes/Management View excluded, dialog semantics, 7 chapters / 9 groups / 6 stages, mutual exclusion with both panels, Escape, outside click, focus restoration, scroll lock and preservation, links, no console errors, and 10 widths (296–2560) for overlap, touch target (≥44 px) and horizontal overflow, with all expandables open.
- Not tested: real devices, screen readers, live deployment.
