---
title: "dalli-get-multi-hash-raises-for-lost-server"
status: done
updated: 2026-12-22
rfc: "0398-dalli-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11714
claim: "2026-12-22T17:27:54Z"
assignee: "dalli-get-multi-hash-raises-for-lost-server"
blocked-by: null
closed-reason: null
---

## Context

`Client#getMultiHash` (packages/dalli/lib/client.ts, multi-server arm) groups keys with `Ring#keysGroupedByServer` and skips the `null` group. Upstream `get_multi_hash` (vendor/dalli/v5.5.0/lib/dalli/client.rb:881-893) runs through `PipelinedGetter#process`, whose `groups_for_keys(wire_keys, 'get')` (vendor/dalli/v5.5.0/lib/dalli/key_grouping.rb:33-69) raises `Dalli::NetworkError` when, with `failover: false`, a server that failed during the call is unreachable on the retry. The port returns those keys as misses.

`getMultiYielding` in the same file already uses the ported `KeyGrouping#groupsForKeys`, with one grouping object kept across the loop's retries. Found in the review of trails#11701, where the fix did not fit the LOC ceiling.

## Acceptance criteria

- [ ] `getMultiHash`'s multi-server arm groups keys through `KeyGrouping#groupsForKeys`, keeping `_unroutedOnFirstAttempt` across its retries.
- [ ] A test with two servers and `failover: false` covers a server that fails during the call and is unreachable on the retry, and fails on the old code.
