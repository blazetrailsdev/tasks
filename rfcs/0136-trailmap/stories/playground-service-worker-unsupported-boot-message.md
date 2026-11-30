---
title: "Playground: name the browser's missing service worker support in the boot error"
status: in-progress
updated: 2026-11-30
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#10927
claim: "2026-11-30T00:04:32Z"
assignee: "activestorage-root-import-before-engine-memoizes-unprefixed-blob-table"
blocked-by: null
closed-reason: null
---

## Context

`packages/website/playground/src/host/main.ts:817-830` (`start`) throws
"this browser has no service workers here (a private window, perhaps), and the
playground needs one to serve the app" when `"serviceWorker" in navigator` is
false. The "private window" guess is wrong for a browser that has no service
workers at all.

Ladybird alpha 2026.48.1 (Linux x86_64 AppImage, driven headless through its
WebDriver, 2026-11-29) hits both arms:

- Default flags: `navigator.serviceWorker` is absent, so the message above shows
  and the status reads "Could not start".
- With `--expose-experimental-interfaces`: the container exists but
  `register()` rejects with
  `InternalError: TODO(Run Service Worker is not implemented in LibJS)`, which
  surfaces raw.

## Acceptance criteria

- The no-`serviceWorker` arm says the browser does not support service workers
  (mentioning a private window only as one possible cause, not the only one).
- A rejected `navigator.serviceWorker.register()` is reported as "this browser
  could not start the playground's service worker", followed by the browser's
  own error text.
- Covered by a playground test or by `scripts/smoke.mjs` with a stubbed
  `navigator.serviceWorker`.
