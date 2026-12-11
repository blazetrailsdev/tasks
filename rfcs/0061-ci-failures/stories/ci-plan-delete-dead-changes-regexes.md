---
title: "ci-plan-delete-dead-changes-regexes"
status: in-progress
updated: 2026-12-11
rfc: "0061-ci-failures"
cluster: null
packages: []
deps:
  - ci-plan-actionpack-actionview-lanes
  - ci-plan-trailties-lanes
  - ci-plan-actioncable-lanes
  - ci-plan-rack-lanes
  - ci-plan-lint-shards
  - ci-plan-remaining-lanes
deps-rfc: []
est-loc: null
priority: 1
pr: trails#11345
claim: "2026-12-11T01:01:00Z"
assignee: "ci-plan-delete-dead-changes-regexes"
blocked-by: null
closed-reason: null
---

## Context

Builds on trails#11334, which added `scripts/ci/plan.mjs` and a `plan` job. `plan()` turns the `changes` outputs and the event into `lanes`, keyed by ci.yml job id. A planned job gates on `fromJSON(needs.plan.outputs.lanes)['<job>'].run`, takes `strategy.matrix` from `.matrix`, and the `CI` aggregator accepts its skip exactly when the plan says `run == false` (one generic `jq` check before the `case`). `scripts/ci-suite-coverage.test.ts` reads a planned `if:` through `LANES[job].gate` / `.disabled`. Line refs are ci.yml on main at 249ab5d80c (before #11334).

Once every lane reads the plan, the `changes` filter script (ci.yml:124-366, close to the 21,000-character Actions expression limit that `ci-suite-coverage.test.ts` pins at 20,500) still defines `AP_PKGS_RE`, `AV_PKGS_RE`, `TRAILTIES_PKGS_RE`, `TRAILS_TSC_PKGS_RE`, `TSE_COMPILER_PKGS_RE`, `RACK_PKGS_RE`, `ACTIONCABLE_PKGS_RE`, `UNIT_TESTS_PKGS_RE`, `WEBSITE_PKGS_RE` and `COMPARISON_RE` (ci.yml:138-178), their `set_gate` calls (:319-330) and `force_all_affected` (:186-199). The `ci` aggregator also still has env vars for each gate (ci.yml:3435-3465).

## Acceptance criteria

- Every regex and `set_gate` that no job, aggregator arm or test reads any more is deleted. The plan computes the same lanes from changed files plus the dependency graph. The force-all triggers (lockfile, tsconfig, vitest config, ci.yml, vendor/) and `DB_ADAPTER_RE` move into plan.mjs with tests.
- `gateRunner` in `ci-suite-coverage.test.ts` drives `plan.mjs` instead of slicing the bash out of ci.yml.
- Adding a package needs no ci.yml registration for lane gating.
- Deps: every other `ci-plan-*` story.
