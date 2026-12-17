---
title: "parity-test-cli-applies-the-bump-test-ledger"
status: done
updated: 2026-12-17
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11436
claim: "2026-12-17T17:58:36Z"
assignee: "activestorage-image-magick-svg-analyzer-test-times-out-at-5s"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:test` ignores the bump test ledger, so it is red on a clean `main`.

`packages/parity/lib/test-compare/compare.ts`'s `main(args, outputDir, testLedger = [])` takes the ledger as its third argument. Only the `import.meta.main` block loads it, with `loadTestLedger()`. The CLI (`packages/parity/bin/parity.js`, `run`) calls `mod.main(argv)`, so every run through a `parity:test*` script sees an empty ledger. It prints `skipped 0 mismatch row(s) on a bump-ledgered test`, counts ledgered mismatches as real ones, and reports two receipts in `packages/trailties/parity/assertion-receipts.ts` (`benchmark_generator_test.rb`) as STALE, exiting 1. `pnpm parity:test:assertions` then refuses to run, because it regenerates through the same command.

CI is green because it runs `pnpm exec tsx packages/parity/lib/test-compare/compare.ts --gates --check` directly, which skips 286 rows. Found while working trails#11422.

## Acceptance criteria

- `pnpm parity:test` and the direct `tsx` run report the same skipped-row count and the same exit code on one tree.
- `pnpm parity:test:assertions` regenerates its artifact with the ledger applied.
- A test drives the CLI's entry path with a ledger row present and fails on today's code.
