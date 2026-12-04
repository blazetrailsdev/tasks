---
title: "Range#each is not ported, so respond_to?(:each) and send(:each) miss a Range"
status: in-progress
updated: 2026-12-04
rfc: "0154-ruby-compat-surfaced-deviations"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: trails#11110
claim: "2026-12-04T18:57:54Z"
assignee: "range-each-is-not-ported-so-respond-to-and-send-miss-it"
blocked-by: null
closed-reason: null
---

## Context

trails#8567 bound `each` in ruby-compat for a JS Array, `Set`, `Map` and plain hash:
`basicObjRespondTo` answers it and `rbFSend` dispatches it
(`packages/ruby-compat/src/object.ts`; `vendor/ruby/v3.3.11/array.c:8642`, `lib/set.rb:499`,
`hash.c:7219`). `Range` also defines `each` (`vendor/ruby/v3.3.11/range.c:2647` `range_each`), but
ruby-compat's `Range` (`packages/ruby-compat/src/range.ts`) has no `each` member, only `toA`, so
`rbObjRespondTo(new Range(1, 3), "each")` answers `false` and `rbFSend(range, "each", block)` raises
`NoMethodError`. `Thor.map` (`vendor/thor/v1.3.2/lib/thor.rb:110-116`) takes its non-`each` arm for a Range
key.

## Converged so far

Checked against trails `b93373ccb0` on 2026-12-01.

- `Range#each` is ported (`packages/ruby-compat/lib/range.ts:288`), with the `TypeError` "can't iterate from …" arm (`:68`).

## Acceptance criteria

- `rbObjRespondTo(range, "each")` is true and `rbFSend(range, "each", block)` yields each element.
- A trails test covers both, and a Range `Thor.map` key.
