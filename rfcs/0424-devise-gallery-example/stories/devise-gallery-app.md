---
title: "devise-gallery: a new app with the index page, plugin page layout and letter_opener"
status: in-progress
updated: 2026-12-25
rfc: "0424-devise-gallery-example"
cluster: gallery
packages: ["letter-opener"]
deps: ["letter-opener-delivery-method-and-trailtie"]
deps-rfc: []
est-loc: 600
priority: null
pr: trails#11852
claim: "2026-12-25T15:32:00Z"
assignee: "devise-gallery-app"
blocked-by: null
closed-reason: null
---

## Context

Part of the smallest useful slice (RFC § Rollout). RFC § Design 1 and 4. Generate the app
with `trails new devise-gallery`. `examples/twitter-clone` is the nearest precedent for a
Devise app, and `examples/chat` for one that runs in the playground. Outside its views,
tests and Devise files, twitter-clone is about 900 lines, of which its own models and
controllers are about a third. That is the basis for the estimate.

No Devise package is installed here. `devise-gallery-loads-every-plugin` does that.

## Acceptance criteria

- [ ] `examples/devise-gallery` boots with `bin/trails server`.
- [ ] The index lists every plugin in RFC § Design 1 with one line on what it adds, and
      says which are still to come.
- [ ] A shared layout gives each plugin page the same parts: what the plugin adds, the flow
      to try, the demo buttons, and the files to read. It is usable at phone width and in
      light and dark.
- [ ] Development uses `letterOpener`. The test environment sets `LAUNCHY_DRY_RUN`, so no
      test opens a browser.
- [ ] A test helper reads the last message letter_opener wrote and returns its links. The
      plugin stories use it.
- [ ] A README covers running the app and what is where.
- [ ] A test loads the index. The new example is run by a CI job, and `pnpm guards` passes.
