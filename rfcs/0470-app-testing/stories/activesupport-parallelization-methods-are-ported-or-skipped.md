---
title: "The two Parallelization methods api:compare counts as missing are ported or skipped"
status: in-progress
updated: 2027-01-02
rfc: "0470-app-testing"
cluster: null
packages: ["activesupport"]
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#12221
claim: "2027-01-02T16:34:20Z"
assignee: "activesupport-parallelization-methods-are-ported-or-skipped"
blocked-by: null
closed-reason: null
---

## Context

Found while checking `api:compare` for trailmap#315. Between `v0.1.0-alpha0.19` and `v0.1.0-alpha0.23`, `activesupport` went from 1 missing method (2558/2559) to 3 (2574/2577). The change arrives with trails#12111, and the count is still 3 at trails#12189.

trails#12111 ported part of `ActiveSupport::Testing::Parallelization` and took `testing/parallelization.rb` and `testing/parallelization/worker.rb` out of `packages/activesupport/parity.config.ts`, so their methods are now counted. `parity/conventions.ts` (about line 866) skips only `start` for `parallelization.rb`.

One of the two is `Parallelization#<<` (`activesupport/lib/active_support/testing/parallelization.rb`, `def <<(work)`): `packages/activesupport/lib/testing/parallelization.ts` has no counterpart, and nothing skips it. It pushes onto the DRb queue, which Vitest replaces, so it looks like a skip with a reason and not a port. I did not identify the second; `pnpm parity:api --package activesupport --missing` names it.

## Acceptance criteria

- Each of the two methods trails#12111 added to `activesupport`'s missing count is ported, or is skipped in `parity/conventions.ts` with its own reason.
- `pnpm parity:api --package activesupport` reports at most 1 missing method.
