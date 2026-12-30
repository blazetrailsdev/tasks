---
title: "Profile the compare phase and run the small scoped gates on one manifest load"
status: in-progress
updated: 2026-12-30
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#12047
claim: "2026-12-30T00:15:39Z"
assignee: "dead-port-gate-caches-its-parse-per-file"
blocked-by: null
closed-reason: null
---

## Context

With the TS cache on, most of the time of `parity api --calls` comes after extraction. On 2026-12-28 a run of 449s spent about 58s checking the cache and extracting. The next output was written about 6.5 minutes after the run began. The machine was loaded (load average 70 to 110 on 24 cores), so the split needs measuring on a quiet one.

In the scoped stack about 12 small gates (`body-pins`, `call-mismatches`, `ruby-compat`, `arms-report`, `arm-throws`, `raise-messages`, `params`, `blocks`, `arity`, `predicates`, `parents`, `visibility`) each have a median of 6 to 13s, together about a fifth of all gate time in 20 local logs. `commandsOf` (`packages/parity/lib/comparison.ts`) starts a process for each. The likely cause, not profiled, is that each starts `tsx` and parses the manifests again: a scoped `ts-api.json` can be 80 MB and `rails-api.json` 68 MB. `post-compare-gates.ts` already runs several gates in one process with one load.

## Acceptance criteria

- A CPU profile, on a quiet machine, names what the compare phase of `parity api --calls` and one small gate spend their time on. The PR gives the numbers.
- The largest cause in the compare phase is fixed, or filed as its own story with the profile.
- If start-up and manifest parsing dominate the small gates, they run in one process on one manifest load, as `post-compare-gates.ts` does, each still reported and rerunnable by its own `--only=<gate>`.
- Every gate's verdict and rows are unchanged.
