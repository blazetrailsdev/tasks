---
title: "The generated mail parser tables are wrapped, not one line"
status: draft
updated: 2026-12-13
rfc: "0000-ci-and-dev-time-round-3"
cluster: build-time
packages: [mail, scripts]
deps: []
deps-rfc: []
est-loc: 550
priority: null
pr: null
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

Implemented by trails#11403, open as a draft when this story was filed. There,
compiling the package alone went from 109.7s to 3.5s.

## Acceptance criteria

- [ ] The generator breaks a table over several lines, and
      `pnpm mail:parsers --check` is green.
- [ ] The tables hold the same values as before.
- [ ] `tsc` emits `packages/mail` in under 5s from cold.
