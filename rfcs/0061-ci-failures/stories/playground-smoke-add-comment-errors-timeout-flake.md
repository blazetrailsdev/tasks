---
title: "playground-smoke-add-comment-errors-timeout-flake"
status: blocked
updated: 2026-12-13
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11398
claim: "2026-12-13T15:56:06Z"
assignee: "playground-smoke-add-comment-errors-timeout-flake"
blocked-by: "Waiting on the next CI occurrence of the hang. trails#11398 makes a hung chromium smoke print its main-thread stack ('its main thread was running') and keep the trace; cause still unknown. Not reproduced in 905 CI loops of the failing window, 60 full CI passes (30 of each mode) or ~490 local boots: do not repeat the soak, start from that stack. Numbers are in the trails#11398 body."
closed-reason: null
---

## Context

Intermittent red in CI System Tests (chromium) on trails#11281 (commit fc64a750a5, run 48201093623, job 147953721310). The same commit passed this job in the run before it, and the PR touches only `.github/workflows/ci.yml`, `scripts/ci/pr-scope.sh` and two guard tests, no playground or framework code.

The step is the second playground smoke pass, `REGEXP_MODIFIERS=off pnpm --filter @blazetrails/website run playground:smoke` (ci.yml step "Boot the browser playground without regex modifier groups"; before trails#11281 it was the second command of the single smoke step, with the same command line). The first pass in the same job, without `REGEXP_MODIFIERS=off`, succeeded.

`packages/website/playground/scripts/smoke.mjs:208-209`:

```js
await frame.locator("input[value='Add comment']").click();
await see(".errors", "Author can't be blank");
```

`see` (`smoke.mjs:150-151`) waits 30s for the locator inside `#preview`. It timed out: `locator.waitFor: Timeout 30000ms exceeded … waiting for locator('#preview').contentFrame().locator('.errors').filter({ hasText: 'Author can\'t be blank' }).first() to be visible`. Every earlier check in the pass succeeded in under two seconds (boot, seeds, tab title, the blank-title validation re-render at `:197`, post create at `:205-206`), the post was created at 01:11:20.09, and the script's `--- console ---` dump was empty, so the page logged no error. What the preview frame showed after the click was not captured: `smoke.mjs:68-69,1032-1039` writes a Playwright trace and console log only when `FAILURE_DIR` is set, and the System Tests job in `ci.yml` neither sets it nor uploads the directory (`playground.yml` does, from trails#11198).

Unverified hypotheses: the click on "Add comment" landed before the post page's form was interactive (the `see("h1", …)` at `:206` resolves on the redirect's render, and the click follows immediately), or the comment POST's response never rendered in the frame. Prior art: `playground-smoke-bounds-hung-page-calls-and-uploads-trace` (done, trails#11198) added the trace for `playground.yml`; `playground-generate-dialog-smoke-race` and `playground-smoke-webkit-service-worker-install-flake` are different steps of the script. None covers this wait.

## Acceptance criteria

- Reproduce the timeout (loop `REGEXP_MODIFIERS=off pnpm --filter @blazetrails/website run playground:smoke` locally, or in CI on a branch) and name the cause: what the preview frame held when the wait expired.
- Make a failed smoke pass in `ci.yml`'s System Tests job leave evidence: set `FAILURE_DIR` on both smoke steps and upload it on failure, as `playground.yml` does.
- Fix the root cause without a retry and without lengthening the 30s wait. If the click races the form, wait on the state the click needs; if the framework dropped the response, fix that in the framework.
- State whether the failure is specific to `REGEXP_MODIFIERS=off` or can hit the first pass too.
- 30 consecutive green runs of both smoke passes.
