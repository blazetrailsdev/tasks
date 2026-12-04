---
title: "Credit assert_operator :start_with? against its truthy TS port; drop four activesupport receipts"
status: in-progress
updated: 2026-12-04
rfc: "0191-rails-8-0-5-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11108
claim: "2026-12-04T17:45:11Z"
assignee: "bump-ledger-misses-tests-added-outside-ledgered-files"
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/lib/test-compare/assertion-receipts/activesupport.ts:7-71` holds four receipts for `assert_operator serialized, :start_with?, signature` (`vendor/rails/v8.0.5.2/activesupport/test/cache/behaviors/cache_store_format_version_behavior.rb:47,57`). The assertion IS ported: `packages/activesupport/test/cache/behaviors/cache-store-format-version-behavior.ts:63,75` has `expect(rbStrStartWith(serialized, sig)).toBeTruthy()`. The receipt only re-scores `operator` as `truthy`. "A String has no encoding tag either" explains `rbStrStartWith`, but it does not explain why the comparer can't credit `operator`. Found in review of trails#11093.

## Acceptance criteria

- [ ] test-compare credits an `assert_operator a, :pred?, b` against the TS port of that predicate call asserted truthy (`assertion-kinds.ts` / the extractor), OR the port is spelled in a form the comparer already credits as `operator`.
- [ ] The four activesupport `start_with?` receipts are deleted.
