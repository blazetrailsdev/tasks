---
title: "git commit hooks: measure each part, then cut the largest"
status: in-progress
updated: 2026-12-16
rfc: "0384-agent-dev-loop"
cluster: local-tool-overhead
packages: [scripts]
deps: []
deps-rfc: []
est-loc: 100
priority: null
pr: trails#11511
claim: "2026-12-16T20:37:59Z"
assignee: "claude-md-drop-tombstones"
blocked-by: null
---

## Context

`git commit` cost 11.1h over 1,811 commits in the sample (median 10.5s, p90 55s). The pre-commit hook runs `pnpm lint-staged` (`.lintstagedrc.mjs`: `scripts/lint-staged-eslint.mjs`, `prettier --write`, `check-control-bytes.sh`) and then `parity staged` (`packages/parity/lib/staged.ts`). `parity staged` already runs only the generators whose inputs are staged, but some of those arms run `parity:api:conventions`, `api:ruby-extract`, `scripts/typecheck.mjs` or `papers --write`. Nobody knows which part dominates. RFC 0380 `generated-tables-are-regenerated-at-commit` (done, trails#11418) added the regeneration arms.

## Acceptance criteria

- [ ] Each hook part reports its own wall time, at least behind an env flag, and the PR body has a breakdown over at least 20 ordinary commits from agent sessions.
- [ ] The largest part is cut, for example by running eslint with a cache or without type-aware rules on staged files, or by narrowing an arm's trigger. The PR body shows the new median.
- [ ] No generated file can go stale: every arm still runs when its inputs are staged.
