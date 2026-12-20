---
title: "libxml-ruby: add 9 missing API members across 4 files"
status: in-progress
updated: 2026-12-20
rfc: "0396-package-parity-true-up"
cluster: libxml-ruby-api
packages:
  - "libxml-ruby"
deps: []
deps-rfc: []
est-loc: 180
priority: null
pr: trails#11623
claim: "2026-12-20T15:08:45Z"
assignee: "libxml-ruby-api-missing-error-and-more"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api --package libxml-ruby --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `error.rb → error.ts`
  - eql? → isEql
  - level_to_s → levelToS
  - domain_to_s → domainToS
  - code_to_s → codeToS
  - to_s → toString
- `parser.rb → parser.ts`
  - document → document
  - file → file
- `sax_parser.rb → sax-parser.ts`
  - file → file
- `Inheritance mismatches`
  - error.ts:Error: ruby<(none)> ts<StandardError>

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package libxml-ruby --missing` no longer lists any of them.
