---
title: "Remove the playground smoke's Playwright 1.65 browser workarounds"
status: done
updated: 2026-12-24
rfc: "0284-npm-dependency-upgrades"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#11794
claim: "2026-12-24T12:14:45Z"
assignee: "lockfile-guard-against-a-second-vite-or-vitest"
blocked-by: null
closed-reason: null
---

## Context

trails#11775 moved Playwright to 1.65.2 and added workarounds for faults in its browser builds to `packages/website/playground/scripts/smoke.mjs`. Each hides coverage while it stays.

- `smoke.mjs:72-75`, `removePlaywright165WebKitPushManager`: WebKit 27.2 (r2388) exposes `pushManager`, but the network process has its message endpoint disabled. `getSubscription()` is then logged as `Received an invalid message WebSWServerConnection_GetPushSubscription` and the page process is terminated (`reason=RequestedByNetworkProcess`). A bare page that registers a service worker and calls `getSubscription()` reproduces it, in an ephemeral and a persistent context. WebKit 26.4 had no `pushManager`. Chat calls it on load at `examples/chat/app/javascript/controllers/notifications_controller.js:50` and `push_subscription_sync_controller.js:15`, so the smoke cannot see this page kill.
- `smoke.mjs:108-113`, `playwright165SnapshotsCrashThePage`: Chromium 159 (r1255) crashes the page at chat's sign-in when tracing runs with `snapshots: true`. It crashed in both CI jobs and in two of two local runs with `FAILURE_DIR` set, and not with `screenshots: true` alone. A Chromium failure trace therefore has no DOM snapshots.
- `smoke.mjs:61-67`, `isPlaywright160FirefoxWorkerConsoleRace`: named for 1.60; whether 1.65 still needs it was not checked.

## Acceptance criteria

- On a Playwright release after 1.65.2, each of the three workarounds is removed and the smoke run without it on that engine, with `FAILURE_DIR` set for Chromium.
- A workaround whose fault is gone is deleted. One whose fault remains is kept, renamed to the version it was last seen on, and reported upstream with a minimal reproduction, linked in the PR.
- All three `Playground smoke` jobs and `System Tests (chromium)` are green.
