---
title: "Playground: offer the Devise gallery, and smoke-test sign-up through the email"
status: in-progress
updated: 2026-12-26
rfc: "0424-devise-gallery-example"
cluster: gallery-playground
packages: ["website", "browser-runtime"]
deps: ["playground-opens-launched-urls", "devise-gallery-core-modules", "playground-boots-devise"]
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11898
claim: "2026-12-26T18:38:20Z"
assignee: "devise-gallery-in-the-playground"
blocked-by: null
closed-reason: null
---

## Context

Part of the smallest useful slice (RFC § Rollout). RFC § Design 5 and 6.
`playground-boots-devise` made the gallery open at `#app=devise`, with its environment
file, package list and image. This story makes it public and checks the mail flow in every
browser.

## Acceptance criteria

- [ ] "Devise gallery" is in the New app dialog. It is fetched only when opened.
- [ ] Sign-up in the tab takes under a second on the CI runner.
- [ ] The entry sets `newest`, so seeded accounts are not expired in an old image.
- [ ] The smoke test signs up, gets the message in a new tab, follows its link and is
      signed in, in Chromium, Firefox and WebKit. It repeats this with `window.open`
      replaced by one that returns `null`.
- [ ] The PR body records whether each of the three browsers opens the tab by itself after
      that sign-up, which hashes a password (RFC Open question 3).
- [ ] The smoke test has a transfer limit for this starter, and checks that opening the
      blog requests none of its chunks.
- [ ] The playground README describes the example, with a screenshot of the index and of
      an opened message.
