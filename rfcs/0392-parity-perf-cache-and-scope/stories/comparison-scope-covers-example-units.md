---
title: "comparison-scope-covers-example-units"
status: in-progress
updated: 2026-12-19
rfc: "0392-parity-perf-cache-and-scope"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11573
claim: "2026-12-19T13:30:29Z"
assignee: "comparison-scope-covers-example-units"
blocked-by: null
closed-reason: null
---

## Context

`scripts/ci/pr-scope.sh` `changed_packages` reads only `packages/<dir>/`, and `scripts/ci/plan.mjs:75` `COMPARISON_RE` excludes `examples/`. The enrolled example units (`chat`, `platform-agent`, `surfguard`) are units `packages/parity/lib/changed.ts` `plan` returns, but an examples-only PR runs neither comparison job (`comparison_affected=false`), and `packages/jwt` + `examples/chat/app` scopes to `jwt web-push`, which drops `chat`. Found in review of trails#11562.

## Acceptance criteria

- [ ] An `examples/<app>/` change sets `comparison_affected` and adds the enrolled example unit to `comparison_scope`.
- [ ] The scoped job passes the PR's changed files to `plan` instead of the synthetic `packages/<dir>/package.json` paths.
- [ ] `pr-scope.sh --self-test` covers an examples-only diff and a mixed packages + examples diff.
