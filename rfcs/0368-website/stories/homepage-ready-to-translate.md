---
title: "Make the homepage ready to translate"
status: draft
updated: 2026-12-28
rfc: "0368-website"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

A browser review of trails#11983 checked how ready the English-only homepage is to translate. Files: `packages/website/src/routes/+page.svelte`, `+page.server.ts` beside it, `src/lib/{Install,SiteNav,SiteFooter}.svelte`, and the code panes in `src/routes/is-js-native/+page.svelte`.

- With `dir="rtl"`, the dashed trail (`li::before`, physical `left`) runs through the code panes, code is reordered, and the wordmark reads "trailsblaze".
- Nothing has `translate="no"`, so browser translation can rewrite code, the install command and brand names.
- With words about 40% longer, the 320px hero overflows and is clipped.
- Copy is spread across the page, its server load and shared components, and some sentences are assembled around links and numbers. `"en-US"` and a literal `%` are hard-coded.

## Acceptance criteria

- Layout uses logical properties; code, file names, the install command and the wordmark are `dir="ltr"` and `translate="no"`; the signposts and trail are mirrored or pinned to `ltr`. The page reads correctly with `dir="rtl"`.
- The hero does not clip at 320px with text 40% longer.
- The homepage's copy is in one message module, in whole sentences with placeholders.
- One locale constant sets `lang` and every `Intl.NumberFormat`, percentages included, and the percentage still rounds down.
