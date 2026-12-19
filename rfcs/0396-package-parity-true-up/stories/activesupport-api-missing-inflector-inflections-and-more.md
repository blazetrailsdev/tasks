---
title: "activesupport: add 4 missing API members across 4 files"
status: in-progress
updated: 2026-12-19
rfc: "0396-package-parity-true-up"
cluster: activesupport-api
packages:
  - "activesupport"
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11580
claim: "2026-12-19T19:25:58Z"
assignee: "activesupport-api-missing-inflector-inflections-and-more"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api --package activesupport --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `inflector/inflections.rb → inflector/inflections.ts`
  - to_s → toString
- `messages/rotator.rb → messages/rotator.ts`
  - initialize_dup → initializeDup
- `testing/error_reporter_assertions.rb → testing/error-reporter-assertions.ts`
  - capture_error_reports → captureErrorReports
- `Inheritance mismatches`
  - core-ext/regexp.ts:Regexp: ruby<(none)> ts<class missing>

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package activesupport --missing` no longer lists any of them.
