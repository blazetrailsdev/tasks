---
title: "Converge or correct trailties dbs_test.rb:828 receipt, which the port already asserts"
status: in-progress
updated: 2026-12-04
rfc: "0191-rails-8-0-5-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 15
priority: null
pr: trails#11108
claim: "2026-12-04T17:45:11Z"
assignee: "bump-ledger-misses-tests-added-outside-ledgered-files"
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/lib/test-compare/assertion-receipts/trailties.ts:21` receipts `dbs_test.rb:828` (`vendor/rails/v8.0.5.2/railties/test/application/rake/dbs_test.rb:828`), giving the reason "a TypeScript db/schema.ts cannot hold a `#` comment". But `packages/trailties/test/application/rake/dbs.test.ts:822,830` does port the assertion as the TS comment `// Not touched`, which is the shape packages/trailties/CLAUDE.md "A generated file is TypeScript" rules. Found in review of trails#11093.

## Acceptance criteria

- [ ] Find out whether the comparer can credit the TS-comment assertion against the Rails `"# Not touched"` value. If it can, delete the receipt. If it can't, reword the reason to "asserted as the TS `//` comment (trailties CLAUDE.md, A generated file is TypeScript)".
