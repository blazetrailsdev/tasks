---
title: "Lines::Parser symbolizeNames answers Symbol keys"
status: in-progress
updated: 2027-01-01
rfc: "0489-package-rfc-tail"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12189
claim: "2027-01-01T21:21:51Z"
assignee: "actionmailbox-controller-tests-run-integration-test-callbacks"
blocked-by: null
closed-reason: null
---

## Context

Found in review of trails#12000 (RFC 0466). A parsed log line is data, so a key
made a Symbol is a JS symbol there, as `symbolizeNames` now answers for YAML and
JSON. `Lines::Parser#key` (`packages/lograge/lib/lines/parser.ts:117`) still
answers `toSym(ret)`, the `":name"` spelling, so `:foo=1 foo=2` parses to one key,
`{":foo": 2}`.

Ruby keeps two keys, `{":foo": 1, foo: 2}` (Symbols `:":foo"` and `:foo`):
`@opts[:symbolize_names] ? ret.to_sym : ret`
(`lines-ruby/lib/lines/parser.rb:95`).

Converged shape: `this.opts.symbolizeNames ? Symbol.for(ret) : ret`, with the
parsed object a ruby-compat `Hash` when `symbolizeNames` is set, since a Symbol
key is a JS symbol key of a `Hash`.

## Acceptance criteria

- `Lines.load(":foo=1 foo=2", { symbolizeNames: true })` answers a `Hash` with the
  keys `Symbol.for(":foo")` and `Symbol.for("foo")`.
- Without `symbolizeNames`, the result does not change.
- The "symbolize" case of `packages/lograge/test/lines/lines-parser.test.ts:54`
  keeps its Rails name and expects the `Hash`.
