---
title: "A smoke.mjs change never runs the REGEXP_MODIFIERS=off playground pass in its own CI"
status: done
updated: 2026-12-13
rfc: "0061-ci-failures"
cluster: null
packages: ["website"]
deps: []
deps-rfc: []
est-loc: 15
priority: null
pr: trails#11406
claim: "2026-12-13T22:36:05Z"
assignee: "playground-popout-button-says-this-browser-only"
blocked-by: null
closed-reason: null
---

## Context

`packages/website/playground/scripts/smoke.mjs` has two modes: the default pass and `REGEXP_MODIFIERS=off`. A PR that edits only that script runs the default pass and never the other one, so it can break the second mode and stay green. Seen on trails#11398, where the `off` pass had to be run by hand on a throwaway branch.

- `.github/workflows/playground.yml:118` runs `playground:smoke` with no `REGEXP_MODIFIERS`, and skips drafts (`:28`).
- `.github/workflows/ci.yml:1035-1038` ("Boot the browser playground without regex modifier groups") is the only `off` run. It sits in `system-tests`, which needs `actionpack_affected`, `trailties_affected` or AR (`scripts/ci/plan.mjs:423-430`), and its step needs the `compat` satellite lane (`c.sat("compat")`).
- `packages/website/**` selects neither. `run-full-ci` does not help: on trails#11398 `System Tests (chromium)` still reported `skipping`.

Cost measured on CI runners (run 49141422093, 30 passes): the `off` pass takes about 25s after the build, against about 5 to 7 minutes for the default pass.

## Acceptance criteria

- A ready PR touching `packages/website/playground/**` runs the `REGEXP_MODIFIERS=off` pass on chromium. The cheapest place is a second step in `playground.yml`'s smoke job, limited to chromium, with the same `FAILURE_DIR` upload.
- The `system-tests` step in `ci.yml` keeps running where it does today.
- A PR that breaks only the `off` pass (a thrown error behind `process.env.REGEXP_MODIFIERS === "off"` on a scratch branch) goes red.
