---
title: "parity-test-wrapper-drops-the-bump-ledger"
status: in-progress
updated: 2026-12-14
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11436
claim: "2026-12-14T15:43:39Z"
assignee: "converge-mail-2-9-0-fields-and-parsers"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:test` exits 1 on a clean trails main (`f6916e98b8`) because its
wrapper never passes the bump ledger to the comparer.

- `packages/parity/lib/test-compare/orchestrate.ts:191` calls
  `runCompare(forwardArgs)`.
- `main()` in `packages/parity/lib/test-compare/compare.ts` takes the ledger as
  its third parameter, `testLedger`, which defaults to `[]`.
- Only `compare.ts`'s own entry guard (`compare.ts:2125`) calls
  `loadTestLedger()` and passes the result. CI runs `compare.ts` directly
  (`.github/workflows/ci.yml:2337`), so CI is green and the gap is local only.

Measured at `f6916e98b8` with `--missing`, on the same extracted manifests:

| Entry                 | Ledgered mismatches skipped | Exit |
| --------------------- | --------------------------- | ---- |
| `pnpm parity:test`    | 0                           | 1    |
| `compare.ts` directly | 284                         | 0    |

The exit 1 comes from two false reports:

```text
STALE assertion receipt: trailties:generators/benchmark_generator_test.rb › BenchmarkGeneratorTest › generate benchmark#2
STALE assertion receipt: trailties:generators/benchmark_generator_test.rb › BenchmarkGeneratorTest › generate benchmark with reports#0
```

Both tests have rows in `vendor/rails/bump-ledger/rails.tests.json`, and the
direct run does not report their receipts
(`packages/trailties/parity/assertion-receipts.ts:321`, `:346`) as stale.
Someone following the wrapper's output would delete live receipts. The wrapper
also inflates the assertion and gate mismatch totals. The missing-test counts
are the same either way.

RFC 0377 uses `pnpm parity:test -- --missing` to count its unported upstream
tests, so it meets this until the ledger is empty.

## Acceptance criteria

- [ ] `orchestrate.ts` loads the test ledger and passes it to the comparer, so
      `pnpm parity:test` and `compare.ts` run directly report the same skipped
      count, mismatch totals and exit code on the same tree.
- [ ] `pnpm parity:test` reports no stale receipt for
      `benchmark_generator_test.rb` while its ledger rows exist, and neither
      receipt is deleted by this story.
- [ ] A caller of `compare.ts`'s `main()` cannot omit the ledger silently: the
      parameter is required, or `main()` loads it itself.
- [ ] A test in `packages/parity/test/test-compare/` fails if the orchestrator
      stops passing the ledger.
