---
title: "Playground smoke (firefox) times out on a preview heading that is on screen"
status: draft
updated: 2026-12-23
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

"Playground smoke (firefox)" failed once on trails#11766 (commit f328c65d44, run 51421674215, job 158891763154, 2026-12-23). Chromium and WebKit passed in the same run. The PR's diff is not the cause: its loader change takes effect only through a Node or Bun resolve hook, and its playground change only sets a lock timeout while starter images are built.

`packages/website/playground/scripts/smoke.mjs:603`, the second `see("h1", "Edited posts")` of the type-error step, timed out:

```text
locator.waitFor: Timeout 30000ms exceeded.
  - waiting for locator('#preview').contentFrame().locator('h1').filter({ hasText: 'Edited posts' }).first() to be visible
```

The heading was on screen. The trace's last screenshot, about 0.1s before the timeout, shows "Edited posts" in the preview, the reverted view in the editor and the status "Running". The console shows run 7 answering `GET /posts` with 200. The same lookup had passed 18s earlier in the step (`smoke.mjs:589`), before the restart.

In the trace, `#status` reached "Running" and the wait on the preview frame began about 20ms later. A likely cause, not confirmed: the preview iframe was navigating to the restarted app when the lookup entered it, and the lookup stayed on the old document.

The trace and console are in the run's artifact `playground-smoke-failure-firefox` (ID 17700452562, expires 2027-03-23T19:41:33Z).

Not a duplicate of `playground-webkit-smoke-reboot-flake`, `playground-webkit-smoke-typing-hangs-during-restart` or `playground-smoke-firefox-module-reload`: in those the app did not boot or the page hung; here the app restarted and rendered, and only the lookup failed.

## Acceptance criteria

- [ ] The trace, or a reproduction, names why the lookup did not see a heading that was on screen.
- [ ] The cause is fixed without a retry or a longer timeout. If the lookup races the preview's navigation, the script waits for the state it needs.
- [ ] The Firefox smoke passes this step repeatedly.
