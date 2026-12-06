---
title: "String#unicode_normalize normalizes with MRI's Unicode 15.0 tables"
status: in-progress
updated: 2026-12-06
rfc: "0274-ruby-compat-differential-fuzzing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11175
claim: "2026-12-06T00:24:18Z"
assignee: "unicode-normalize-unicode-15-tables"
blocked-by: null
closed-reason: null
---

## Context

`unicodeNormalize` (`packages/ruby-compat/lib/string/method-table.ts:692`) is
`String.prototype.normalize`, i.e. V8's ICU tables, which are newer than the
Unicode 15.0 data MRI 3.3.11 ships (`vendor/ruby/v3.3.11/lib/unicode_normalize/tables.rb`).
A code point assigned after 15.0 with a nonzero combining class reorders or
composes in trails and not in MRI: compat-fuzz `string-unicode-normalize` at
seed 5 with the `any` charset gives `"ᾴ᫗".unicode_normalize(:nfd)`
differently. ruby-compat already pins `CR_Print` to Unicode 15.0 the same way.
Surfaced on trails#11149, whose spec draws only from the fixed `unicode` charset.

## Acceptance criteria

- [ ] `unicodeNormalize` answers MRI's result for every code point, ported from
      `unicode_normalize/normalize.rb` over the 15.0 tables (or the operator rules
      the ICU tables PERMANENT).
- [ ] `fuzz/specs/string-unicode-normalize.ts` adds `gen.string({ charset: "any" })`
      and matches 2,000 cases at seed 5.
