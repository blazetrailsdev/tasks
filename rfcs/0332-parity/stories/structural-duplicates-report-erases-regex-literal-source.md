---
title: "parity: the structural-duplicates report erases a regex literal's source"
status: ready
updated: 2026-11-16
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:structural-duplicates:report` listed
`packages/actionview/lib/template/resolver.ts:257 escapeEntry` against ruby-compat's `regexpEscape`
(`packages/ruby-compat/lib/regexp.ts:16`). It is a false positive: `escapeEntry` is a faithful port of
`entry.gsub(/[*?{}\[\]]/, '\\\\\\&')`
(`vendor/rails/v8.1.4.1/actionview/lib/action_view/template/resolver.rb`, `escape_entry`), which escapes
glob metacharacters, where `regexpEscape` escapes `/[.*+?^${}()|[\]\\]/`. Both bodies are one
`replace(<regex>, "\\$&")`, and `extractCallArgs` records a regex literal argument as `?`, which
`shapeOf` (`packages/parity/lib/api-compare/report-structural-duplicates.ts`) drops. So the pattern, the only
thing that differs, is erased.

## Converged so far

Checked against trails `296bd62ad9` on 2026-12-28.

- `escapeEntry` no longer appears in the report, because `regexpEscape` (`packages/ruby-compat/lib/regexp.ts:16`) now replaces through a callback. The extractor still records a regex literal as `?`, so two bodies that differ only in their pattern still match.

## Acceptance criteria

- [ ] `extractShapeTokens` (`packages/parity/lib/api-compare/extract-ts-api.ts`) records a regex literal's source, with a test in `extract-ts-api.test.ts` and one in `report-structural-duplicates.test.ts` that fails on the current shape.
- [ ] Two `replace(<regex>, "\\$&")` bodies with different patterns no longer match; two with the same pattern still do.
- [ ] `pnpm parity:api:calls:args` is unchanged.
