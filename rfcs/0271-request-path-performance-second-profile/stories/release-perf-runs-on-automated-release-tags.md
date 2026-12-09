---
title: "Release perf runs on tags pushed by release-tag.yml"
status: in-progress
updated: 2026-12-09
rfc: "0271-request-path-performance-second-profile"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: trails#11307
claim: "2026-12-09T20:50:32Z"
assignee: "query-cache-store-clear-spells-map-clear"
blocked-by: null
closed-reason: null
---

## Context

`.github/workflows/release-perf.yml` triggers on `push: tags: ["v*"]`, but release tags are pushed by `release-tag.yml` with the `GITHUB_TOKEN`, and a `GITHUB_TOKEN` push fires no workflow event. `release-tag.yml` dispatches only `release.yml` (`gh workflow run release.yml --ref "$tag"`), so release perf never runs for an automated release and the `record` job (gated on `github.ref_type == 'tag'`) never appends to `perf/release-*.jsonl`.

## Acceptance criteria

- `release-tag.yml` also dispatches `release-perf.yml` on the new tag (its job already holds `actions: write`), or `release-perf.yml` triggers on `workflow_run` of Release.
- A release tag produces a `release-perf` run whose `record` job appends that release.
