---
slug: "biteflow"
translationKey: "biteflow"
title: "Biteflow marketing site"
description: "The bilingual marketing site for Biteflow, a case and file management platform for dental clinics and dental labs."
weight: 10
status: "live"
project_type: "client"
role: "Design and development of the marketing site"
year: ""
stack: ["Astro", "React islands", "Tailwind CSS 4", "Motion", "TypeScript"]
cover: ""
links:
  live: "https://bite-flow.com"
  repo: ""
  demo: ""
source: "closed"
---

Biteflow is a case and file management platform for dental clinics and dental labs. The product is currently marked "Coming soon". I built its bilingual (Turkish and English) marketing site.

## Technical choices

- **Astro with React islands:** Pages are mostly static, and only the parts that need interactivity ship as React islands.
- **Tailwind CSS 4, Motion and TypeScript:** For styling, animation and type safety.
- **Translation keys enforced at compile time:** A compile-time guard keeps the TR and EN copy on the same keys, so a key missing in one language fails the build.
- **Sitemap check:** A CI step verifies that the `lastmod` dates in the sitemap are current.

## Note

The site adapts the MIT-licensed Kite Astro theme. On top of it I added my own components, content structure and the bilingual setup. Since this is client work, the source code is closed.
