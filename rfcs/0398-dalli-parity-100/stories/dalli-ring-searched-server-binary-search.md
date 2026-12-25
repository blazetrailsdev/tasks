---
title: "Converge the ring test's searchedServer on a binary search"
status: in-progress
updated: 2026-12-25
rfc: "0398-dalli-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#11862
claim: "2026-12-25T19:44:36Z"
assignee: "dalli-deadline-slot-on-thread-current"
blocked-by: null
closed-reason: null
---

## Context

Upstream's `searched_server` test helper finds the entry with a binary search, `ring.continuum.bsearch_index { |entry| entry.value > hash }` (`vendor/dalli/v5.5.0/test/test_ring.rb:109`). The port's `searchedServer` uses a linear `continuum.findIndex(...)` (`packages/dalli/test/test-ring.test.ts:25`).

"maps hashes to the same server as a binary search of the continuum" (`test_ring.rb:114`, `test-ring.test.ts:123`) calls it once per hash: three hashes per continuum entry plus 2000 random ones, for rings of 2, 16 and 50 servers. So the test is quadratic in the continuum size where upstream is not.

Run alone at a load average of about 11 it takes 1.5s. While working on trails#11754, at a load average of about 120, it hit vitest's 5s timeout in 4 of 5 local runs. No CI failure has been seen. The split between the linear scan and the per-hash `expect` has not been profiled.

## Acceptance criteria

- [ ] `searchedServer` does a binary search, as `searched_server` does, through ruby-compat's `bsearch_index` port if there is one.
- [ ] The test keeps upstream's name, hashes and per-hash identity assertion, and its timeout is not raised.
- [ ] The PR body gives the test's run time before and after.
