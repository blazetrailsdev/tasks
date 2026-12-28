---
title: "Homepage accessibility, share tags and visual polish"
status: draft
updated: 2026-12-28
rfc: "0368-website"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Remaining findings from the reviews of trails#11983, in `packages/website/src` unless noted.

- `routes/+page.svelte`: code in `pre` misses the site font, because `src/app.css:21` names "JetBrains Mono" and the loaded font is "JetBrains Mono Variable". `routes/is-js-native/+page.svelte` already fixes it with `pre code { font: inherit }`.
- The footer's slanted top shows a white sliver in light mode.
- At 390px the install command (`lib/Install.svelte`) is cut off with no cue, and its scroller is not a tab stop in Chromium.
- There is no `<main>`; a signpost scrolls to the walkthrough but leaves focus in the hero; `aria-label="Explain it"` is unclear; "Copied" is not announced.
- There are no canonical, Open Graph or Twitter tags, so shared links have no preview image.
- `routes/is-js-native/+page.svelte` has its own nav and footer markup beside `lib/SiteNav.svelte` and `lib/SiteFooter.svelte`, with a second copy of the trademark notice.
- `examples/homepage/scripts/check-hero.mjs` passes when a compile reports errors beyond the expected ones, while `examples/homepage/README.md` says "exactly".

## Acceptance criteria

- Homepage code panes use JetBrains Mono, and no sliver shows above the footer in either theme.
- The whole install command is readable at 390px and reachable by keyboard.
- The page has a `<main>`, a signpost moves focus to the walkthrough, the toggle has a clear label, and copying is announced.
- The three pages have canonical, Open Graph and Twitter tags with an image.
- The JS native page uses the shared nav and footer, or the reason it cannot is recorded in this story.
- `check:hero` compares each compile's full error list with the expected set.
