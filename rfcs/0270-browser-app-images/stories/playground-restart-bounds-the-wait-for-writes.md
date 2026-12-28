---
title: "Playground restarts even when a hung request never answers a write"
status: draft
updated: 2026-12-28
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Found by reading while working on trails#11992; not reproduced in a browser.

`restart()` in `packages/website/playground/src/host/main.ts:1397` gives the running boot at most 60 s, then waits for `writes.settled()` with no limit. The runtime answers a `host:write` only after the turn in progress ends: `turnsBefore` is `Promise.allSettled([serialize])` (`packages/browser-runtime/lib/main.ts:383-392`).

If an app request or a console line never settles (`await new Promise(() => {})` in a controller), the edit that fixes it is never answered, so the restart that would apply it never starts. Pressing Restart does nothing either, since `bootQueued` is already set. The wait on `writes` had no limit before trails#11992 too.

## Acceptance criteria

- The cause is confirmed with an action that never settles.
- Editing the file, or pressing Restart, starts the app again within a bounded time, and the boot runs the newest text.
- A write that is only slow is still waited for, so the case fixed in trails#11992 does not come back.
- A test covers it and fails before the change.
