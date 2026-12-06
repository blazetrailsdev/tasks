---
title: "unicode-normalize freshness test fails instead of skipping, and runs on generator-only PRs"
status: done
updated: 2026-12-06
rfc: "0274-ruby-compat-differential-fuzzing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 15
priority: null
pr: trails#11197
claim: "2026-12-06T20:24:20Z"
assignee: "unicode-normalize-freshness-test-fails-instead-of-skipping"
blocked-by: null
closed-reason: null
---

## Context

`scripts/generate-unicode-normalize-tables.test.ts:19` still guards with
`it.skipIf(!HAS_RUBY || !existsSync(path.join(REPO_ROOT, TABLES_RB)))`. It runs only in the
Rails API/Test Comparison job (`.github/workflows/ci.yml`, step "unicode-normalize tables
generator freshness check") after `pnpm vendor:fetch`, so a wrong vendor path or a cache
restore without the Ruby tree skips silently instead of failing. Also, `COMPARISON_RE`
(`ci.yml:170`) does not match `scripts/generate-unicode-normalize-tables`, so a PR touching
only that generator or its test never runs the step. trails#11192 closed both gaps for the
onigmo sibling (dropped the skipIf, added `scripts/generate-onigmo-ctype` to COMPARISON_RE),
and unskipping it surfaced real drift in the committed module.

## Acceptance criteria

- [ ] The vendor-tree arm of the skipIf is removed (keep a `HAS_RUBY` guard only if the job
      genuinely lacks Ruby; otherwise remove it too and confirm in the CI log it ran).
- [ ] `COMPARISON_RE` matches `scripts/generate-unicode-normalize-tables`.
- [ ] Any drift the unskipped test exposes is fixed in the generator, not the output.
