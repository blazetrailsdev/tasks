---
title: "The generated mail parser tables are wrapped, not one line"
status: done
updated: 2026-12-13
rfc: "0380-ci-and-dev-time-round-3"
cluster: build-time
packages: [mail, scripts]
deps: []
deps-rfc: []
est-loc: 550
priority: null
pr: trails#11403
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/mail/lib/parsers/address-lists-parser.ts:25` held a table on one line
of 1,116,746 characters, written by `scripts/mail-parsers/generate.ts`. `tsc`
spent 144s of a 159s cold workspace build emitting `packages/mail` (loaded
machine). Wrapping the lines, or turning source maps off, removes nearly all of
it, so the cost is in emitting source maps for very long lines. It reaches every
CI job that misses the build cache and every new worktree.

Shipped in trails#11403, merged 2026-12-13 while this RFC was in review. There,
compiling the package alone went from 109.7s to 3.5s.

## Acceptance criteria

- [x] The generator breaks a table over several lines, and
      `pnpm mail:parsers --check` is green.
- [x] The tables hold the same values as before.
- [x] `tsc` emits `packages/mail` in under 5s from cold.
