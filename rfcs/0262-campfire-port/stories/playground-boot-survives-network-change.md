---
title: "playground-boot-survives-network-change"
status: in-progress
updated: 2026-12-24
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11828
claim: "2026-12-24T23:15:02Z"
assignee: "playground-boot-survives-network-change"
blocked-by: null
closed-reason: null
---

## Context

A playground boot fails for good when the browser drops a module request. In Chromium a network
address change on the machine fails every request in flight with `net::ERR_NETWORK_CHANGED`. The
failed `import()` ends the boot with "Failed to fetch dynamically imported module", and nothing
tries again. `packages/website/playground/scripts/smoke.mjs` then waits for `Running` until it
times out.

Measured on the operator's Linux machine while working on trails#11813, booting chat in a loop on
the dev server in Chromium 161: 8 boots ran, and 1 failed with 26 `ERR_NETWORK_CHANGED` module
requests at 14:53:37, 4 seconds after `ip monitor addr` showed the DHCP lease of `br0` renewed.
One full `playground:smoke` failed on `config/environment.ts` with the same message, without its
network error recorded. Three full smokes on 59e0fdb734 failed that way on `sqlite3-adapter.js`
and `host.ts`.

`load()` in `packages/browser-runtime/lib/main.ts` turns the failed import into "Boot failed".
trails#11813 retries only the starter image (`fetchImage` in `lib/app-image.ts`). A browser may
keep a failed module import in its module map, so asking again for the same URL may not be enough.

No Rails counterpart: this is the playground's boot.

## Acceptance criteria

- [ ] A boot whose module requests fail with `ERR_NETWORK_CHANGED` starts again by itself, a
      bounded number of times, or the smoke does so and logs that it did.
- [ ] The smoke stops as soon as the app shows "Boot failed" where it waits for `Running`, and
      prints the network error of the failed requests.
