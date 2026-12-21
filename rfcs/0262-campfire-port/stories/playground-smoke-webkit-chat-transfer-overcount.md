---
title: "playground-smoke-webkit-chat-transfer-overcount"
status: in-progress
updated: 2026-12-21
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11666
claim: "2026-12-21T13:13:30Z"
assignee: "chat-playground-memory-avatars-file-not-found"
blocked-by: null
closed-reason: null
---

# Playground smoke: find what WebKit counts toward chat's transfer budget in CI

## Context

`packages/website/playground/scripts/smoke.mjs` sums chat's chunk, asset and image
transfer (`chatBytes`, the `requestfinished` handler) and holds it to `CHAT_BUDGET`
(15 MB). In trails#11639's CI (run 50685896608) Chromium measured 8.8 MB, and so
did WebKit locally. WebKit in CI measured 27.7 MB, both with `request.sizes()` and
with gzipped bodies. trails#11639 holds the budget in Chromium only. If the extra
WebKit bytes are real traffic (for example chunks fetched twice before the service
worker controls the page), the budget now hides them.

## Acceptance criteria

- The requests that make up WebKit's extra bytes in CI are identified (per-URL sizes
  logged once in a WebKit CI run).
- Either the extra traffic is fixed, or the measurement is corrected, and the
  budget is enforced on WebKit again.
