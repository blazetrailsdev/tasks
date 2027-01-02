---
title: "optional-call-guard-ignores-reassignment-and-excluded-arms"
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

`tested_before?` in `packages/parity/lib/api-compare/extract-ruby-api.rb` flags a call `guarded` when a condition that encloses or precedes it tests its receiver. It does not ask whether the test protects the call. Two shapes are flagged although Ruby calls unconditionally (found in review of trails#12203):

- `a = build if a.nil?; a.visit(1)`: the receiver is reassigned before the call.
- `if a then 1 else a.visit(1) end`: the call is in the arm where `a` is absent.

A port that writes `a?.visit(1)` there is not counted by the optional-call gate. The gate can only undercount this way, never fail a faithful port.

## Acceptance criteria

- [ ] An assignment to the receiver between the test and the call clears the guard.
- [ ] A call in the arm the condition excludes is not guarded: the `else` of `if a`, the body of `unless a` and of `if a.nil?`. An early `return if a.nil?` still guards what follows.
- [ ] `extract-ruby-api.test.ts` covers each shape. New rows are converged or receipted; a mark that rises carries a `Raises-mark:` trailer.
- [ ] The limit in `docs/parity-gates.md` is deleted.
