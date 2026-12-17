---
title: "/releases list badge follows ringo's re-pin steps, as the run page does"
status: draft
updated: 2026-12-17
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trailmap#278 made the run page's badge follow ringo's re-pin steps (`runBadge` in `app/models/release.ts`): a failed `rc-publish`/`bump` before merge reads "failed at …", and after Publish the `consumer` step reads "published; trailmap running" / "published; needs attention: trailmap failed". The `/releases` list (`ReleasesController#index`, `app/controllers/releases-controller.ts:57-70`) calls `runSteps("")` with no log, so it shows "running" / "published" in those cases. The PR accepted the disagreement because reading every run's log per list load is costly.

## Acceptance criteria

- The list badge agrees with the run page for the newest run of each version, without one ringo log read per run per load (e.g. ringo's `/api/releases` row carries the last step marker, or only the newest running/just-ended run's log is read).
- A controller test covers a failed re-pin and a running `consumer` on the list.
