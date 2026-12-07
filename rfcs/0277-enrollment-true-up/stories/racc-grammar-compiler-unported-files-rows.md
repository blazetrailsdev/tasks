---
title: "racc's grammar-compiler files are permanent unported-files rows"
status: in-progress
updated: 2026-12-07
rfc: "0277-enrollment-true-up"
cluster: protocol
packages:
  - "parity"
  - "ruby-compat"
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11230
claim: "2026-12-07T15:01:13Z"
assignee: "call-args-ivar-equality-requires-ivar-ref"
blocked-by: null
closed-reason: null
---

## Context

CLAUDE.md § "racc's grammar compiler is not ported" makes `grammar.rb`, `grammarfileparser.rb`, `iset.rb`, `state.rb`, `statetransitiontable.rb`, `parserfilegenerator.rb`, `logfilegenerator.rb`, `sourcetext.rb`, `debugflags.rb`, `info.rb`, `static.rb` (`vendor/racc/v1.8.1/lib/racc/`) permanently out of scope, yet `pnpm parity:api` scores racc at 11/434, so they are still in its denominator. In the `enrollment-all` audit (trailmap `/audits/enrollment-all-20261206T035221Z.md`, measured at trails `9265476771`), enrolling racc in `protocolDefinition` added six missing members, all in those files: `Racc::Rule#inspect`, `SymbolTable#to_a` (`grammar.rb`), `ISet#dup` / `#inspect` / `#to_a` (`iset.rb`), `Racc::Error#inspect` (`state.rb`).

## Acceptance criteria

- Each grammar-compiler file has a permanent row in `packages/ruby-compat/parity/unported-files` (or wherever racc's unported-files register lives after RFC 0272), and racc's `parity:api` denominator drops by their methods.
- racc is added to `enrollment.protocolDefinition` and `enrollment.protocolCall`, with `pnpm parity:api` and `pnpm parity:api:calls` green.
