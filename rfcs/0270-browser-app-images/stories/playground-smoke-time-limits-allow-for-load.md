---
title: "Playground smoke's fixed time limits do not fail on machine load"
status: draft
updated: 2026-12-28
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Found while checking trails#11992 on a loaded 24-thread machine (load average 70 to 110). The full playground smoke failed repeatedly on fixed time limits, in steps that PR does not touch. The same code passed in CI in all three browsers.

- `packages/website/playground/scripts/smoke.mjs:465`: `await see("h1", "Edited posts")` straight after the first edit to `index.html.tse`. `see` allows 30 s. In Firefox that edit and restart took 26 s on the old code and 25 s on the new, and it timed out in three full runs.
- `packages/website/playground/scripts/smoke.mjs`, the "Forked posts" edit: the same bare `see` after an edit timed out once in Firefox.
- `packages/website/playground/scripts/smoke-devise.mjs:71`: a sign-up must answer in under `SIGN_UP_MS` (1000 ms) on a built bundle. It took 1135 ms in WebKit, 1187 ms in Chromium and 1601 ms in Firefox.

trails#11992 added `rebootedFrom` and `restartWithEdits` to `smoke.mjs`, which wait up to 120 s for the restart that carries an edit.

## Acceptance criteria

- The first edited restart and the "Forked posts" edit wait for the restart that carries the edit before they look for the page.
- The sign-up limit still catches a slow sign-up without failing on machine load alone, for example by comparing with another request timed in the same run.
- The full smoke passes in Chromium, Firefox and WebKit.
