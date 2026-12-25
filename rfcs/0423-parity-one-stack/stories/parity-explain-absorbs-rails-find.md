---
title: "`parity explain` resolves a finding, method or test to its Rails and TS locations"
status: in-progress
updated: 2026-12-24
rfc: "0423-parity-one-stack"
cluster: runner
packages: [parity, scripts]
deps: []
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11827
claim: "2026-12-24T17:44:44Z"
assignee: "parity-package-publishes-and-matches-the-monorepo"
blocked-by: null
closed-reason: null
---

## Context

`pnpm rails:find <query>` (`scripts/rails-find/bin.ts`, `core.ts`) maps a test name or method to
its vendored Rails `file:line` by reading the test-compare and api-compare manifests (`findTests`
at `core.ts:106`, `findMethods` at `:141`) and falling back to a scoped grep (`grepVendor`, `:203`).
A gate failure today prints its own ad hoc fix text.

The operator dropped the second engine on 2026-12-24, so this is a command of the `parity` bin that
reads the manifests and gate outputs `rails:find` and the gates already use. It changes no gate, no CI
step command and no printed summary line.

## Acceptance criteria

- [ ] `parity explain <gate> <package> <ts file> <name>` prints the finding's Ruby and TS `file:line`, its ratchet state (in a mark, in a baseline row with its reason, or new) and the fix text of its gate.
- [ ] `parity explain <method or test name>` answers what `rails:find` answers, tagging each result with its mode as `core.ts` does, including the vendor-grep fallback.
- [ ] For every query in `scripts/rails-find/core.test.ts`, `explain --json` returns the same locations.
- [ ] `pnpm rails:find` runs the same code, so there is one lookup. Its output does not change.
