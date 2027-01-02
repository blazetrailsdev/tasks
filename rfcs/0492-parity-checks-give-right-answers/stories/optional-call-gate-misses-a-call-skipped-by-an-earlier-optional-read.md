---
title: "optional-call-gate-misses-a-call-skipped-by-an-earlier-optional-read"
status: in-progress
updated: 2027-01-02
rfc: "0492-parity-checks-give-right-answers"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12231
claim: "2027-01-02T17:51:49Z"
assignee: "alias-ports-the-extractor-cannot-read-match-on-declare-alone"
blocked-by: null
closed-reason: null
---

## Context

The optional-call gate (trails#12203, `packages/parity/lib/api-compare/lint-call-args.ts`) counts a call spelled `x?.()` or `x?.m()`: `isOptionalCall` in `packages/parity/lib/api-compare/extract-ts-api.ts` reads the `?.` of the call itself. In `a?.b.c()` the `?.` sits on the read of `b`, yet an absent `a` skips `c` too, where Ruby's `a.b.c` raises. Nothing counts that call. `extract-ts-api.test.ts` ("flags an optional call") pins `a.b?.c.render(1)` as not optional.

Counting it needs the Ruby guard of the link that is skipped, not of the call's direct receiver: `guard_tests` in `extract-ruby-api.rb` compares the receiver of the call alone.

## Acceptance criteria

- [ ] A call later in an optional chain whose `?.` is on a property read is flagged once, and a chain whose `?.` is on a call keeps its one flag.
- [ ] It is not reported where the Ruby body tests the link the chain skips on, or writes `&.` there.
- [ ] Both extractors have a test. The new rows are converged, or receipted with `@missingRailsArgs`; any mark that rises carries a `Raises-mark:` trailer.
- [ ] The limit in `docs/parity-gates.md` is deleted.
