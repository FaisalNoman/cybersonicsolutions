# Content Enrichment Design
**Date:** 2026-05-12
**Scope:** Enrich `content.json` with more dummy data and add blog cover images

---

## Problem

Three issues identified in the current site:

1. **`blog.html` appears empty** — The grid is JS-rendered via `fetch('assets/data/content.json')`. When opened via `file://` protocol, the fetch is blocked by browser CORS policy. The page renders correctly when served via an HTTP server (Live Server, `npx serve`, etc.).
2. **Blog posts are sparse** — Only 3 posts with minimal content and no cover images, making the blog grid look bare.
3. **Case studies and testimonials are thin** — 4 case studies and 3 testimonials are not enough to make the pages feel content-rich.

`blog-detail.html` IS correctly wired to `blog.html` — links use `?id=<n>` and the detail renderer reads that parameter.

---

## Solution: Approach B — Enrich content.json + blog cover images

### Data volume changes

| Section | Current | Target | Delta |
|---|---|---|---|
| `blogPosts` | 3 | 6 | +3 |
| `caseStudies` | 4 | 6 | +2 |
| `testimonials` | 3 | 4 | +1 |

### Field additions

**`blogPosts`** — Add `image` field (Unsplash URL) to all 6 posts. The blog card renderer will optionally show a 180px-tall cover image above the category badge when `post.image` is present.

**`caseStudies`** — No field changes. Just 2 new entries covering Cloud & DevOps and Digital Marketing categories (completing coverage for all 6 service areas).

**`testimonials`** — No field changes. Just 1 new entry.

### JS change (single file, single location)

`cybersonicsolutions/assets/js/main.js` — `renderBlogPage()` function (line ~362).

Add one conditional image tag at the top of the blog card template:

```js
${post.image ? `<img src="${post.image}" alt="${post.title}" style="width:100%;height:180px;object-fit:cover;border-radius:8px 8px 0 0;margin-bottom:16px;">` : ''}
```

No CSS changes needed — inline styles handle the image display.

### Blog post categories covered

| # | Category | Topic |
|---|---|---|
| 1 | Technology | AI in software development (existing) |
| 2 | ERP | Why Odoo for SMEs (existing) |
| 3 | Design | UI/UX for conversion (existing) |
| 4 | Mobile | React Native vs Flutter |
| 5 | Cloud | Kubernetes for startups |
| 6 | Marketing | SEO strategy for SaaS |

### Case study industries covered

| # | Category | Project |
|---|---|---|
| 1 | Web Development | Global Retail E-commerce (existing) |
| 2 | Mobile App | SecurePay FinTech (existing) |
| 3 | Odoo ERP | LogiStream ERP (existing) |
| 4 | Custom Software | HealthTrack AI (existing) |
| 5 | Cloud & DevOps | DevFlow CI/CD Platform (new) |
| 6 | Digital Marketing | GrowthLab Marketing (new) |

---

## Files changed

| File | Change type |
|---|---|
| `cybersonicsolutions/assets/data/content.json` | Add entries + `image` fields |
| `cybersonicsolutions/assets/js/main.js` | 1-line addition in `renderBlogPage()` |

---

## Out of scope

- Hardcoded pages (`about.html`, `solutions.html`, `technologies.html`, service detail pages) — no data-driven changes
- Filter/search UI on blog or portfolio pages
- Blog detail "Key Takeaways" remaining hardcoded (acceptable for now)
- Real images hosted externally — all images use Unsplash URLs consistent with existing data
