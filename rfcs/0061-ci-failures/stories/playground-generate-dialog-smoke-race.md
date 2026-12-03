---
title: "playground-generate-dialog-smoke-race"
status: done
updated: 2026-12-03
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11063
claim: "2026-12-03T19:26:39Z"
assignee: "playground-generate-dialog-smoke-race"
blocked-by: null
closed-reason: null
---

## Context

`Build site` (Pages) flaked on main at 51d8ed40 (run 47175344515, attempt 1): `packages/website/playground/scripts/smoke.mjs` timed out waiting for the Generate dialog's `#generator-command` to read `$ bin/trails generate model Tag name:string`. The rerun passed, and three local runs passed. trails#11061 made that step log the preview text, the pressed generator button and every form input (plus a `generate-failed` screenshot under `SCREENSHOTS`) when it times out. The dialog code is `packages/website/playground/src/host/generate.ts` (`installGenerate`, `choose`, `update`, the search-Enter path at `:137-142`).

## Acceptance criteria

- On the next occurrence, read the logged dialog state and identify the race.
- Fix it in `generate.ts` or the smoke step so the step cannot time out that way.
- No raised timeouts, skips or retries.
