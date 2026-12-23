---
title: "parity: call-args reads a frozen String literal as its literal"
status: in-progress
updated: 2026-12-23
rfc: "0396-package-parity-true-up"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11776
claim: "2026-12-23T22:40:02Z"
assignee: "call-args-reads-a-frozen-string-literal-as-its-literal"
blocked-by: null
closed-reason: null
---

## Context

`describe_arg` (`packages/parity/lib/api-compare/extract-ruby-api.rb:5651-5688`)
describes `"\n".freeze` as `call:freeze`, so an argument Ruby passes as a frozen
String literal is compared as a call where the port passes the literal itself.
`unwrap_freeze` (`:4953-4960`) already strips `.freeze` for constants.

crass passes frozen literals at every `append_separator` call
(`vendor/crass/v1.0.10/lib/crass/parser.rb`, `stringify` and `stringify_token`).
The port passes the same two arguments, and carries two
`@missingRailsArgs append_separator` receipts only for this gap
(`packages/html-sanitizer/lib/crass/parser.ts`).

## Acceptance criteria

- [ ] An argument that is a String literal with `.freeze` is described as the
      literal, with a test.
- [ ] The two `append_separator` receipts in `crass/parser.ts` are deleted, and
      any other receipt or row the change makes stale.
