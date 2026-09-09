# Design Specification – The Gong World

## Tokens

| Token   | Value          | Usage |
|--------|----------------|-------|
| `--bg`    | `#F7F4EF`      | Page background (warm off‑white). |
| `--ink`   | `#171412`      | Primary text, logo, borders on dark elements. |
| `--muted` | `#8A8279`      | Secondary text – captions, category labels. |
| `--line`  | `rgba(23,20,18,0.12)` | Hairline borders/dividers only. |
| `--accent`| `#B5432E`      | Terracotta – **only** for the torn‑paper graphic. |
| `--font-display` | `"Canela", serif` | Logo, hero captions (wide‑tracked serif). |
| `--font-body`    | `"Inter", sans-serif` | Nav, product labels, prices. |

## Layout Rules (Top → Bottom)

1. **Header** – three‑zone flex: left nav links (`Shop`, `New in`, `About`), centered logo (`THE GONG WORLD`) in wide‑tracked serif, right icon trio (search, wishlist, bag). Thin hairline border (`var(--line)`) under header, generous vertical padding. No buttons, no background colour.
2. **Hero Grid** – two‑column asymmetric grid (`grid-template-columns: 1fr 2fr; gap:2px`). Each column contains a tall portrait photo. Directly below each photo a caption block on a plain off‑white background: bold category name in serif + muted description line. No overlay on images.
3. **Torn‑paper Accent** – a small jagged terracotta line‑art graphic (`var(--accent)`) breaking the grid between hero and product row. Sole use of the accent colour.
4. **Product Grid** – 4‑column layout, 28 px gutter. Card: plain background product shot, optional black “NEW” tag top‑left, category label (small caps, muted), product name (bold), price right‑aligned on the same row.
5. **Full‑bleed Lifestyle Photo** – wide (~21:9) editorial shot, no text, no overlay, sits between product grid and footer.
6. **Responsive** – collapse to single column on mobile: stack hero panels, keep captions directly under each image, product grid reduces columns while preserving the asymmetric feel.

## Visual Constraints
- **No rounded corners**, **no drop shadows**, **no gradients** anywhere.
- **No fill‑colour buttons** – the UI is editorial‑photo‑led; interaction is via clicking product cards.
- **Terracotta accent** only for the torn‑paper element.
- Typography does the luxury work: wide‑letter‑spacing on logo/nav, restrained serif for headings, quiet sans‑serif elsewhere.

---

**Implementation Notes**
- All components should use the CSS custom properties defined above.
- Use semantic HTML (`<nav>`, `<section>`, `<article>`, `<header>`, `<footer>`).
- Ensure a single `<h1>` on the homepage.
- Images will be served from Cloudinary; configure `next.config.ts` accordingly.
- Keep the design‑spec file in the repo root for reference and future updates.
