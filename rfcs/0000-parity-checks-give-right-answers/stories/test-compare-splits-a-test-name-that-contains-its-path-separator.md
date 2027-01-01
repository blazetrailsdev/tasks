---
title: "test-compare splits a test name that contains its path separator"
status: draft
updated: 2026-12-26
rfc: "0000-parity-checks-give-right-answers"
cluster: test-comparison
packages: ["parity", "kaminari"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/lib/test-compare/compare.ts` joins a test's `describe` path and name with `" > "` (`normPath`, line 718) and later splits the joined string on the same text: `aliasKey` (558), `matchesInterpolatedPath` (676), `normTestPath` (723) and the misplaced-describe pass (1636). A test whose own name contains `>` is cut in two, so its describe path reads wrong.

Seven kaminari tests have such a name. `parity:test` reports four of them as matched but under a different `describe`, though the blocks are the same on both sides. The Ruby names, all in `vendor/kaminari/v1.3.3/kaminari-core/test/`:

- `helpers/tags_test.rb:157` `page > current_page`, `:166` `current_page > page`
- `models/array_test.rb:67` `page > max page`
- `models/active_record/scopes_test.rb:67` `page > max page`, `:135` `page 1 per nil with max_per_page > default_per_page`, `:186` `with max_per_page > default_per_page`, `:360` `with max_pages > total pages count from database`

The names mirror the gem and must not change; the comparer is what is wrong. `assertion-receipts.ts:134` splits a path the same way.

## Acceptance criteria

- The path is carried as segments, or joined with a separator no test name can contain, so a `>` inside a name is never read as a `describe` boundary.
- `parity:test --package kaminari` reports no test under a different `describe`, with no test renamed.
- A comparer test covers a name containing `>`, and fails on the current code.
- No other package's matched or misplaced counts get worse.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

`pnpm parity:test --package kaminari` reports 331/331 with 4 wrong describes, all on names that contain `>`.
