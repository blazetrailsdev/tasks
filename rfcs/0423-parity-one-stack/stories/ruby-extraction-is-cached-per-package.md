---
title: "The Ruby API and test extractions are cached per compared package"
status: in-progress
updated: 2026-12-30
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#12057
claim: "2026-12-30T03:15:28Z"
assignee: "compare-records-a-dependency-package-once-per-run"
blocked-by: null
closed-reason: null
---

## Context

The scoped stack extracts Ruby again on every run. `rubyCommand` (`packages/parity/lib/comparison.ts:229`) sets `API_COMPARE_FORCE=1` for `api-compare/extract-ruby-api.rb` and `test-compare/extract-ruby-tests.rb`, so each changed unit re-reads its gem and its mixin closure for both the API and the tests. In 20 local logs the two took a median of 7.8s and 3.8s a unit, up to 141s, about 6% of all gate time.

The whole manifests have a shared cache, but one key covers every gem: `railsCacheKey` hashes the vendored sources file, every package's `parity.config.ts` and the extractor together (`packages/parity/lib/api-compare/orchestrate.ts:97`, `packages/parity/lib/test-compare/orchestrate.ts:104`). A bump of one gem, or an edit to one package's config, extracts every gem again. 53 commits touched the extractor or `vendor/sources.lock.json` in the 14 days to 2026-12-28.

## Acceptance criteria

- The Ruby API and test extractions are cached per compared package, keyed by its pinned source, its own config, whatever else its extraction reads (the mixin closure included), and the extractor.
- Scoped and whole runs both read those entries, and a bump of one gem extracts only the packages that read it.
- The scoped and whole manifests are identical, `generatedAt` aside, to those of a run with no cache.
