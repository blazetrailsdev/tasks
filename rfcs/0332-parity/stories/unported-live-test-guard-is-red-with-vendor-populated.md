---
title: "unported-live-test guard never reads an RSpec or rack spec suite"
status: draft
updated: 2026-10-01
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/test/unported-live-test.test.ts` fails when a `tests:` entry in the unported register
names a live TS test. Its `walk` (`:28-41`) reads only `*_test.rb`, so it never checks a package whose
suite is `spec_*.rb` (rack, rack-session) or `*_spec.rb` (rack-test, thor).

## Converged so far

Checked against trails `296bd62ad9` on 2026-12-28.

- The guard runs in a CI job that has the vendored sources (`.github/workflows/ci.yml:3202`, trails#11415), and it now fails instead of returning early when `vendor/` is empty.

## Acceptance criteria

- [ ] The guard's walk covers `spec_*.rb` and `*_spec.rb` suites as well as `*_test.rb`.
- [ ] Each contradiction the wider walk finds is retired from the register, or carries a `liveTsCounterpart` receipt.
- [ ] `pnpm parity:test` matched counts do not drop.
