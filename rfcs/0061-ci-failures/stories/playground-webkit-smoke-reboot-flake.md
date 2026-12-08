---
title: "playground-webkit-smoke-reboot-flake"
status: in-progress
updated: 2026-12-08
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11271
claim: "2026-12-08T16:59:38Z"
assignee: "playground-smoke-boot-current-fiber-not-owner"
blocked-by: null
closed-reason: null
---

## Context

trails#11145 took webkit out of the playground smoke matrix (`.github/workflows/playground.yml`, `browsers` job's `pick` step, now `["chromium"]` only). The webkit lane flaked on a reboot that never reaches "Running":

- run 47507546865 (job 145635225114): `smoke.mjs:475`, `#status` "Running" timed out (60s) after `bin/trails generate model Tag`. The steps before it had passed. The same lane passed on run 47506385298 one commit earlier.
- The Action Cable restart step is already skipped on webkit for the same symptom (story `playground-webkit-hangs-restarting-action-cable-app`: the runtime iframe is same-origin, so a spinning runtime boot hangs the host page in WebKit).
- Locally, webkit also times out intermittently at `smoke.mjs:223` (the "Error in Posts#index" page) and at the type-checker warning wait (`:345`).

## Acceptance criteria

- [ ] Name the cause of webkit reboots stalling (trace or runtime-iframe console capture uploaded from CI) and fix it in the runtime, not by lengthening timeouts
- [ ] Restore the `pick` step's matrix to `["chromium","webkit"]` for website/workflow changes (the `git diff` condition trails#11145 removed)
- [ ] The webkit smoke lane passes on 10 consecutive CI runs
