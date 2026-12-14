---
title: "Two benchmark generator receipts are stale on a local parity:test but not in CI"
status: draft
updated: 2026-12-14
rfc: "0142-trailties-surfaced-deviations"
cluster: null
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

On a local checkout of `main`, `pnpm parity:test --assertions` exits 1 with two lines, also under `TEST_COMPARE_FORCE=1` and with ruby 3.3.11:

- `STALE assertion receipt: trailties:generators/benchmark_generator_test.rb › BenchmarkGeneratorTest › generate benchmark#2`
- `STALE assertion receipt: trailties:generators/benchmark_generator_test.rb › BenchmarkGeneratorTest › generate benchmark with reports#0`

The two receipts (`packages/trailties/parity/assertion-receipts.ts:321-360`) hold the heredoc from `vendor/rails/v8.1.4.1/railties/test/generators/benchmark_generator_test.rb:23` and `:54` with three blank lines before `Benchmark.ips`. The locally extracted `rails-tests.json` has one blank line there, which is what the vendored file has. CI on `main` is green, so CI either extracts a different value or does not fail on this. The cause of that difference has not been established.

## Acceptance criteria

- The reason CI and a local run disagree is found: the extractor (`packages/parity/lib/test-compare/extract-ruby-tests.rb`), the Ruby version, or a cached manifest.
- Both produce the same token for these heredocs, and the receipts match it.
- `pnpm parity:test --assertions` exits 0 on a clean checkout of `main`.
