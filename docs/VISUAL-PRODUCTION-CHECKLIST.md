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

## Still to produce

Priority order. Sizes are source dimensions; the site serves responsive variants.

1. **HIGH — `/ar/investor-experience`, section `#project`, headline "عنوان يعكس تطلعاتك"**
   - Current: generic facade artwork labelled "صورة توضيحية" (not THE EXTRO).
   - Needed: THE EXTRO exterior. **Official project photography or an official rendering is required; AI is not acceptable.**
   - 4:5, at least 1600×2000. Suggested file: `the-extro-exterior.webp`.
   - Desktop: left column of the two-column layout. Mobile: full width above the text.

2. **MEDIUM — `/ar/investor-experience`, section `#bangkok`, headline "بانكوك... حيث يلتقي أسلوب الحياة العصري بفرص جديدة"**
   - Current: abstract dimmed background.
   - Needed: Bangkok lifestyle or location visual. Licensed photography preferred; a conceptual visual is acceptable with an "Illustrative" caption.
   - 16:9, 2560×1440. Suggested file: `bangkok-lifestyle-bg.webp`.
   - Desktop: visual interest on the left, calm space on the right for RTL text. Mobile: subject near the left-centre.

3. **MEDIUM — `/ar/investor-experience/ownership`, `/buying-process`, `/residency` (page headers)**
   - Current: abstract dimmed artwork.
   - Needed: one consistent conceptual Bangkok header. Avoid legal-document imagery that could imply advice.
   - 16:9, 2560×1440, cropped to about 3:1 on desktop. Suggested file: `ar-subpage-header.webp`.

4. **MEDIUM — `/en/partnership`, hero "Let's build your next international growth channel."**
   - Current: abstract SVG. The only English hero without a photograph.
   - Needed: professional workspace or meeting concept matching the My Role hero. Conceptual AI acceptable with an "Illustrative" caption.
   - 16:9, 2560×1440. Suggested file: `partnership-hero.webp`. Subject on the right, dark calm area on the left for text.

5. **LOW — `/ar/investor-experience`, section `#consult`, headline "خطوتك التالية تبدأ باستشارة خاصة"**
   - Current: abstract dimmed background.
   - Needed: calm consultation or lounge scene. No identifiable advisor. Conceptual acceptable.
   - 16:9, 2560×1440. Suggested file: `consult-bg.webp`.

6. **LOW — `/en`, final call to action "Let's build your next international growth channel."**
   - Current: abstract artwork background. Reusing an approved hero is acceptable; no new image strictly required.

7. **LOW — Branded 404 page.** Not an image: the default Next.js 404 is unbranded.

## Not currently on the site (new sections would be needed)

Interiors, rooftop pool, facilities, lobby, floor plans and a location map have no slot on the Arabic page. Adding them is a content decision. Each requires authentic, developer-approved material (official photography, renderings, floor plans, a location map). Do not generate or insert fictional property photographs.

## Kept as-is (functional or illustrative by design)

- Gulf map and strategy, funnel and journey diagrams (functional SVG).
- Research "Three Arabic creative concepts" cards (illustrative concept advertisements).
