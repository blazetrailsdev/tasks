---
title: "Playground: smoke on Chromium, Firefox and WebKit in CI, and a stated cold-boot time"
status: draft
updated: 2026-12-03
rfc: "0000-public-launch"
cluster: surfaces
packages: ["website"]
deps: [playground-app-list-and-fork, sqlite-wasm-opfs-firefox-smoke]
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/website/playground/README.md`: `pnpm playground:smoke` already takes `BROWSER=firefox|webkit`. RFC 0270 owns fork and export (`playground-app-list-and-fork`) and the Firefox OPFS smoke (`sqlite-wasm-opfs-firefox-smoke`).

## Acceptance criteria

- [ ] CI runs the built-bundle smoke (`DIST=... BASE=/playground/`) on all three engines.
- [ ] Cold boot to the first rendered Bookshelf page is measured on a throttled profile, and the figure is stated on the playground page.
- [ ] A shared playground URL opens the shared app.
