---
title: "autolink: enroll in the parity gates and reach 100% api/test"
status: in-progress
updated: 2026-12-04
rfc: "0262-campfire-port"
cluster: campfire-deps
packages: ["autolink", "parity"]
deps: ["autolink-extract-to-own-pr"]
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11122
claim: "2026-12-04T22:41:28Z"
assignee: "autolink-parity-enrollment"
blocked-by: null
closed-reason: null
---

## Context

`vendor/sources.ts` registers rails_autolink (`libPath: "lib/rails_autolink"`, `portedBy: "autolink"`), but the package has not been run through the gate stack in "Before you open the PR" (CLAUDE.md): `parity:api`, `parity:api:calls` / `:calls:args`, `:params`, `:extra`, `parity:test`, and the `@internal` / naming-shape rules. The private helpers (`autoLinkUrls`, `autoLinkEmailAddresses`, `isAutoLinked`, `conditionalSanitize`, `conditionalHtmlSafe`) are `private` in `helpers.rb` and carry `@internal`; `isAutoLinked` is `auto_linked?`. Check `packages/parity/lib/test-compare/compare.ts` and `extract-ts-tests.ts`, which already mention autolink, and `docs/parity-gates.md` for enrollment.

## Acceptance criteria

- `pnpm parity:changed` scoped to autolink is green with no new baseline rows.
- `pnpm parity:api` reports autolink's methods matched, and `pnpm parity:test` matches the 27 tests of `test/test_rails_autolink.rb`.
- `pnpm parity:api:extra --package autolink` is empty or every row carries a receipt.
- Any package enrollment set the gates need (naming-shape `ENROLLED`, extra-gate marks) includes autolink.
