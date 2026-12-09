---
title: "`parity-next explain` resolves a finding, method or test to its Rails and TS locations"
status: draft
updated: 2026-12-08
rfc: "0285-parity-rearchitecture"
cluster: runner
packages: [parity, scripts]
deps:
  - parity-check-cli-beside-the-old-bin
deps-rfc: []
est-loc: 350
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pnpm rails:find <query>` (`scripts/rails-find/bin.ts`, `core.ts`) maps a test name or method to
its vendored Rails `file:line` by reading the test-compare and api-compare manifests (`findTests`
at `core.ts:106`, `findMethods` at `:141`) and falling back to a scoped grep (`grepVendor`, `:203`).
A gate failure today prints its own ad hoc fix text.

Side-by-side rule (RFC § "Side-by-side build, then cutover"): this story adds code under
`packages/parity/lib/engine/` and tests only. It does not edit an existing `parity:*` script, an
existing gate module's behaviour, a CI step command, or any printed summary line.

## Acceptance criteria

- [ ] `parity-next explain <finding-id>` prints the finding's Ruby and TS `file:line`, the facts behind it, its ratchet state (in a mark, in a baseline row with its reason, or new) and the fix its gate definition declares.
- [ ] `parity-next explain <method or test name>` answers what `rails:find` answers, from the index, tagging each result with its mode as `core.ts` does, including the vendor-grep fallback.
- [ ] For every query in `scripts/rails-find/core.test.ts`, `explain --json` returns the same locations.
- [ ] `pnpm rails:find` is unchanged; it is retired at cutover.
