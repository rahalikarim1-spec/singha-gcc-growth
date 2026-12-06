# Visual production checklist

Working document for the image production phase of the Singha Estate GCC Growth Initiative proposal.
Status: intermediate visual review. Not the final approved business proposal.

## Rules

- Every image is local (`public/images/`), WebP, and loaded with Next.js `Image` (`priority` only for the hero, `lazy` elsewhere).
- Never present AI-generated or conceptual imagery as an authentic photograph of a Singha Estate property, project or person.
- Classify each image and label it accordingly:
  - **Original project photography** — developer-approved, no label beyond a credit if required.
  - **Official architectural rendering** — developer-approved, label "Architectural rendering".
  - **AI-enhanced reference visual** — label "Visual inspired by the project" (Arabic: "تصور بصري مستوحى من المشروع").
  - **Generic conceptual imagery** — label "Illustrative visual".
- No unverified property features, prices, availability or investment claims in captions or alt text.
- Keep decorative placeholders separate from functional charts and diagrams. Do not replace data visualisations with photography.
- Do not insert the consultant's portrait into the Arabic investor-facing pages.

## Completed

| Route | Section | Asset |
|---|---|---|
| `/en` | Hero | `bangkok-executive-hero.webp` (conceptual) |
| `/en` | Why explore the GCC market | `gcc-investor-opportunity.webp` (conceptual) |
| `/en` | The strategy, experienced as a buyer would | `demo-arabic-hero-screenshot.webp` (screenshot of the current Arabic landing page; refresh whenever that hero changes) |
| `/en`, `/en/role`, `/en/partnership`, Work With Me panel | Consultant portrait and headshot | `wadhah-belhassen-portrait.webp`, `wadhah-belhassen-headshot.webp` (genuine photograph) |
| `/en/research` | Hero | `market-intelligence-hero.webp` (conceptual) |
| `/en/strategy` | Hero | `growth-strategy-hero.webp` (conceptual) |
| `/en/role` | Hero | `my-role-hero.webp` (conceptual) |
| `/ar/investor-experience` | Hero | `the-extro-investor-hero.webp` (AI-enhanced reference visual) |
| `/ar/investor-experience` | `#project` "عنوان يعكس تطلعاتك" | `the-extro-exterior.webp` (project photograph supplied as from the Singha Estate official residential website; **usage approval pending**, see below) |

## Still to produce

Priority order. Sizes are source dimensions; the site serves responsive variants.

1. **MEDIUM — `/ar/investor-experience`, section `#bangkok`, headline "بانكوك... حيث يلتقي أسلوب الحياة العصري بفرص جديدة"**
   - Current: abstract dimmed background.
   - Needed: Bangkok lifestyle or location visual. Licensed photography preferred; a conceptual visual is acceptable with an "Illustrative" caption.
   - 16:9, 2560×1440. Suggested file: `bangkok-lifestyle-bg.webp`.
   - Desktop: visual interest on the left, calm space on the right for RTL text. Mobile: subject near the left-centre.

2. **MEDIUM — `/ar/investor-experience/ownership`, `/buying-process`, `/residency` (page headers)**
   - Current: abstract dimmed artwork.
   - Needed: one consistent conceptual Bangkok header. Avoid legal-document imagery that could imply advice.
   - 16:9, 2560×1440, cropped to about 3:1 on desktop. Suggested file: `ar-subpage-header.webp`.

3. **MEDIUM — `/en/partnership`, hero "Let's build your next international growth channel."**
   - Current: abstract SVG. The only English hero without a photograph.
   - Needed: professional workspace or meeting concept matching the My Role hero. Conceptual AI acceptable with an "Illustrative" caption.
   - 16:9, 2560×1440. Suggested file: `partnership-hero.webp`. Subject on the right, dark calm area on the left for text.

4. **LOW — `/ar/investor-experience`, section `#consult`, headline "خطوتك التالية تبدأ باستشارة خاصة"**
   - Current: abstract dimmed background.
   - Needed: calm consultation or lounge scene. No identifiable advisor. Conceptual acceptable.
   - 16:9, 2560×1440. Suggested file: `consult-bg.webp`.

5. **LOW — `/en`, final call to action "Let's build your next international growth channel."**
   - Current: abstract artwork background. Reusing an approved hero is acceptable; no new image strictly required.

6. **LOW — Branded 404 page.** Not an image: the default Next.js 404 is unbranded.

## Image sources and approvals

| Asset | Source | Status |
|---|---|---|
| `the-extro-exterior.webp` | Supplied by the project owner as an image from the Singha Estate official residential website. The exact page URL was not provided and has not been verified or recorded. 1090×715 source, stored unmodified in composition (re-encoded to WebP, quality 90, no upscaling); the page displays it in a 4:5 crop (4:3 on narrow screens). | **Usage approval to be confirmed by Singha Estate.** Caption on the page: "صورة المشروع – المصدر: Singha Estate"; Management View carries the same note in English. |
| `the-extro-investor-hero.webp` | AI-enhanced visual inspired by a reference image of THE EXTRO Phayathai–Rangnam. | Labelled "تصور بصري مستوحى من المشروع". Not an official photograph. |

**To do for `the-extro-exterior.webp`:** (1) record the exact source page URL; (2) obtain Singha Estate's written approval to use the image in this proposal; (3) request the highest-resolution original (the current 1090 px width is sharp at 1× but will look soft on high-density screens, and the file must not be artificially upscaled); (4) if approval is refused, restore a labelled placeholder or replace with approved material.

## Not currently on the site (new sections would be needed)

Interiors, rooftop pool (partly visible in the exterior photograph), facilities, lobby, floor plans and a location map have no slot on the Arabic page. Adding them is a content decision. Each requires authentic, developer-approved material (official photography, renderings, floor plans, a location map). Do not generate or insert fictional property photographs.

## Kept as-is (functional or illustrative by design)

- Gulf map and strategy, funnel and journey diagrams (functional SVG).
- Research "Three Arabic creative concepts" cards (illustrative concept advertisements).
