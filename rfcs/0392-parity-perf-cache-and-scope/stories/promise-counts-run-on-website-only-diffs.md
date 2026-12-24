---
title: "Run the promise-count gate on website-only diffs"
status: in-progress
updated: 2026-12-24
rfc: "0392-parity-perf-cache-and-scope"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 15
priority: null
pr: trails#11812
claim: "2026-12-24T17:44:44Z"
assignee: "parity-package-publishes-and-matches-the-monorepo"
blocked-by: null
closed-reason: null
---

## Context

`LANES["promise-counts"]` in `scripts/ci/plan.mjs` does not run when `website_only` is true, and `WEBSITE_ONLY_RE` is `^packages/website/`. So a PR or push that changes only `packages/website` starts no promise shard, although the gate measures `website`: its mark is held in the root `parity/promise-count-mark.json`, and `scripts/ci/promise-shards.json` puts it in the `rest-3` shard.

`scripts/ci/pr-scope.sh` `promise_shards` already returns that shard for a `packages/website/` file; the plan discards it. A new finding in `website` therefore first fails on a later push to `main` that changes something else, on a commit that did not cause it. Seen while adding the `main` gate in trails#11795.

Measured in trails#11795: the shard that holds `website` takes 138s with every package linted.

## Acceptance criteria

- [ ] A PR that changes only `packages/website` runs the promise shard that holds `website`, and no other.
- [ ] A push to `main` that changes only `packages/website` runs the gate.
- [ ] `scripts/ci/plan.test.mjs` covers both; its current assertion that `website_only` turns the lane off is replaced.
