---
title: "Bump prettier to 3.10 and reformat the tree in one mechanical commit"
status: in-progress
updated: 2026-12-22
rfc: "0284-npm-dependency-upgrades"
cluster: toolchain
packages: ["scripts"]
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#11694
claim: "2026-12-21T23:04:34Z"
assignee: "chat-bench-daily-and-release-workflows"
blocked-by: null
closed-reason: null
---

## Context

`prettier` is pinned exactly at `package.json:182` (`3.8.1`) and
`packages/lexxy/package.json:62`. The 2026-12-08 dependency sweep tried 3.10.2:
`pnpm format:check` then reports 212 files (for example
`packages/actioncable/lib/connection/base.ts`,
`packages/actionpack/lib/action-controller/metal.ts`,
`eslint/thor-command-registration.mjs`), so the bump was held back. Preflight runs
prettier over the whole tree whenever `package.json` changes
(`.github/workflows/ci.yml:217`), so the bump and the reformat must land together.

## Acceptance criteria

- [ ] `prettier` is 3.10.x (or the then-latest 3.x) in both manifests, pinned exactly.
- [ ] One mechanical `pnpm format` commit reformats the tree; the PR contains no
      other change, and `pnpm format:check` is clean.
- [ ] Open PRs are not left with avoidable conflicts: land it when the queue is short,
      and note the reformat in the PR body as a single mechanical change.
