# Singha Estate — GCC Growth Initiative

Private executive proposal (Next.js App Router, TypeScript). Prepared by Wadhah Belhassen / Arabic Market Asia. Not an official Singha Estate website.

## Routes
`/en` · `/en/research` · `/en/strategy` · `/en/partnership` · `/ar/investor-experience` (+ `?view=management`) · `/ar/investor-experience/{ownership,buying-process,residency}`

## Run
```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run lint && npm run typecheck
```

## Research data
All supplied research lives in `src/data/*.ts` (typed, separate from components). Add further research (e.g. Semrush) there; no presentation rebuild needed.
`src/data/company.ts` holds preliminary financial figures **internally only** — they are intentionally not rendered until reconciled with official statements. `src/data/legal.ts` holds LTR thresholds the same way (pending BOI verification).

## Imagery
All artwork is original, procedurally generated SVG (`src/components/art`) and labelled illustrative. Replace with licensed/approved photography when available.

## Confidentiality
Every page sends `noindex, nofollow, noarchive` (meta + `X-Robots-Tag` + `robots.txt`). That is not access control: enable **Vercel Deployment Protection** (Password / Vercel Authentication) on the project before sharing. No tracking is installed; the consultation form transmits nothing.
