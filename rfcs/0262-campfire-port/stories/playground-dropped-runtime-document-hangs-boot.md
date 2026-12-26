---
title: "playground-dropped-runtime-document-hangs-boot"
status: in-progress
updated: 2026-12-26
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11877
claim: "2026-12-26T03:14:33Z"
assignee: "playground-dropped-runtime-document-hangs-boot"
blocked-by: null
closed-reason: null
---

## Context

A playground boot stops at "Starting…" for good when the request for the runtime iframe's own
document, `runtime.html`, is dropped. Measured in Chromium on trails#11828, which starts a boot
again when a module request is dropped: a Vite middleware destroyed the socket of every request
for `runtime.html` for 3 seconds after Run was pressed, and 20 seconds later the status was still
"Starting…".

The iframe then shows the browser's error page, so neither the inline script in
`packages/website/playground/runtime.html` nor `packages/browser-runtime/lib/main.ts` runs, and the
host (`boot()` in `packages/website/playground/src/host/main.ts`) hears nothing. In
`packages/browser-runtime/public/sw.js`, `serve` answers `runtime.html` with `fetch`, or with
`offline()`, which rethrows when the cache has no copy.

The iframe's `load` event fires for an error page too. Do not test `contentDocument`: `sw.js` sends
the runtime `document-isolation-policy`, which may hide it from the host on a good boot as well.

No Rails counterpart: this is the playground's boot.

## Acceptance criteria

- [ ] A boot whose `runtime.html` request is dropped starts again by itself, within the same
      `BOOT_ATTEMPTS` budget as a dropped module.
- [ ] A slow boot is not started again.
