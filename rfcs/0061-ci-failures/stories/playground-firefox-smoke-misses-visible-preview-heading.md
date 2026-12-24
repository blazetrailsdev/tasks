---
title: "Playground smoke (firefox) times out on a preview heading that is on screen"
status: blocked
updated: 2026-12-24
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2026-12-24T13:44:36Z"
assignee: "playground-firefox-smoke-misses-visible-preview-heading"
blocked-by: "Waits for the operator to decide whether to close it on the evidence in trails#11800: 5 misses in 15 Firefox legs on Playwright 1.60.0, none in 13 on 1.66.1 (8 of them without the wait trails#11789 added). The driver mechanism was not demonstrated, which is the first criterion."
closed-reason: null
---

## Context

"Playground smoke (firefox)" fails intermittently on `main`. It failed on trails#11766 (commit f328c65d44, run 51421674215, 2026-12-23) in job 158891763154 and again in its re-run, job 158911599709, at the same step. Chromium and WebKit passed.

It reproduces without that PR. Local Firefox runs up to this step, 2026-12-23, each a fresh start:

| Tree                                                         | Failed |
| ------------------------------------------------------------ | ------ |
| `main` at 0b822204cc (vite 8)                                | 1 of 3 |
| the same commit with trails#11766 merged                     | 1 of 3 |
| trails#11766 alone, before the vite 8 upgrade (trails#11760) | 0 of 3 |

Whether vite 8 matters is unknown: three passes are too few to say, and Firefox passed in CI on trails#11767, which had it. To reproduce: `BROWSER=firefox PORT=<port> FAILURE_DIR=<dir> node scripts/smoke.mjs` in `packages/website/playground`, about 4 minutes to reach the step.

`packages/website/playground/scripts/smoke.mjs:603`, the second `see("h1", "Edited posts")` of the type-error step, timed out:

```text
locator.waitFor: Timeout 30000ms exceeded.
  - waiting for locator('#preview').contentFrame().locator('h1').filter({ hasText: 'Edited posts' }).first() to be visible
```

The heading was on screen. The trace's last screenshot, about 0.1s before the timeout, shows "Edited posts" in the preview, the reverted view in the editor and the status "Running". The console shows run 7 answering `GET /posts` with 200. The same lookup had passed 18s earlier in the step (`smoke.mjs:589`), before the restart.

In both CI traces the wait on the preview frame began within about 0.4s of `#status` reaching "Running", and it logged no resolved element in 30s. The cause is not known. The preview frame is also missing from the trace's snapshots, but that is not evidence by itself: in the first run it was missing from 85s on, and later lookups in it passed.

The trace and console are in the run's artifact `playground-smoke-failure-firefox` (IDs 17700452562 and 17702293407 for the re-run; the first expires 2027-03-23T19:41:33Z).

Not a duplicate of `playground-webkit-smoke-reboot-flake`, `playground-webkit-smoke-typing-hangs-during-restart` or `playground-smoke-firefox-module-reload`: in those the app did not boot or the page hung; here the app restarted and rendered, and only the lookup failed.

## Acceptance criteria

- [ ] The trace, or a reproduction, names why the lookup did not see a heading that was on screen.
- [ ] The cause is fixed without a retry or a longer timeout. If the lookup races the preview's navigation, the script waits for the state it needs.
- [ ] The Firefox smoke passes this step repeatedly.
