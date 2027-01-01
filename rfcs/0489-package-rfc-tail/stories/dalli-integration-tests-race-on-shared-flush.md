---
title: "dalli-integration-tests-race-on-shared-flush"
status: in-progress
updated: 2027-01-01
rfc: "0489-package-rfc-tail"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12189
claim: "2027-01-01T21:21:51Z"
assignee: "actionmailbox-controller-tests-run-integration-test-callbacks"
blocked-by: null
closed-reason: null
---

## Context

The dalli integration test files (`packages/dalli/test/integration/*.test.ts`) all run against the one `MEMCACHE_SERVERS` server, and vitest's `runtime` project (vitest.config.ts:1203) runs them in parallel files. Rails' suite (vendor/dalli/v5.5.0/test/helpers/memcached.rb) runs serially, so its per-test `dc.flush` never races. In trails a flush in one file clears keys another file just set: `test-routing-tokens.test.ts` › "returns a scalar value (not a tuple) when routing tokens are passed" fails about 1 run in 4 locally with `expected null to be 'val'`, on origin/main without any other change.

## Acceptance criteria

- [ ] The dalli integration files no longer run concurrently against a shared memcached (or each file gets its own server), so a flush in one cannot clear another's keys.
- [ ] Ten consecutive local runs of `packages/dalli/test/integration/` pass.
