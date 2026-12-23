---
title: "examples:typecheck output reds the CLI twitter-clone test"
status: draft
updated: 2026-12-23
rfc: "0297-activerecord-cli"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pnpm examples:typecheck` (`scripts/examples-typecheck.sh`) leaves a gitignored
`examples/twitter-clone/.trails` directory in the worktree. With it present, the test "CLI binary
checks examples/twitter-clone against its schema"
(`packages/activerecord-cli/test/tsc-wrapper/cli.test.ts:77`) failed locally during trails#11738,
and passed after `rm -rf examples/twitter-clone/.trails`. CLAUDE.md, "Before you open the PR",
tells every agent to run `examples:typecheck`, so a later local run of the activerecord-cli tests
goes red for no fault of the diff. This is local tooling with no Rails counterpart.

## Acceptance criteria

- The cli test passes in a worktree where `pnpm examples:typecheck` has just run.
- The fix is in the script or in the test's own setup, and keeps the test checking the real example.
