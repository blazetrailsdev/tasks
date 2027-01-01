---
title: "date: drop the three tzdata readers that nothing calls"
status: draft
updated: 2026-12-22
rfc: "0493-ruby-values-answer-as-mri-does"
cluster: native-js-and-speed
packages: ["date", "scripts"]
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

`tzinfo-timezone-get-over-data-source` made `Timezone.get` read `DataSource.get()`
(`vendor/tzinfo/v2.0.6/lib/tzinfo/timezone.rb:127-129`) and deleted the Intl
stand-in in `packages/tzinfo/lib/timezone.ts`. That stand-in was the only caller,
outside tests, of three readers `@blazetrails/date` exports from
`packages/date/lib/index.ts:14-21`:

- `tzdataBaseOffsets` (`packages/date/lib/tzdata-isdst.ts:835`)
- `tzdataIsdstFlips` (`packages/date/lib/tzdata-isdst.ts:855`)
- `tzdataAbbreviationChanges` (`packages/date/lib/tzdata-abbreviations.ts:666`)

None has a Ruby counterpart. Both files are generated
(`scripts/generate-tzdata-isdst.ts:315,335`,
`scripts/generate-tzdata-abbreviations.ts:141`), so the readers and the base
offset data they need are removed in the generators.

## Acceptance criteria

- [ ] The three readers, and any table only they read, are gone from the
      generators, the generated files and `packages/date/lib/index.ts`.
- [ ] The `tzdataBaseOffsets` tests in
      `packages/date/test/tzdata-isdst.trails.test.ts` are removed; the generator
      tests and `Time#isdst` / `Time#zone` tests stay green.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Read in the code, not run. Where this note and the text above disagree, this note is current.

No file under `packages/` or `scripts/` calls the three readers, apart from one test of `tzdataBaseOffsets`. The two generated files are 505 KB together, and every app that loads date loads them.
