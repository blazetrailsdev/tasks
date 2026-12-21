---
title: "dalli: port 30 missing tests from protocol/test_request_formatter.rb (part 1/5)"
status: closed
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 420
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Superseded by the RFC 0398 rewrite (2026-12-21): dalli stays a memjs wrapper, the wire layer is excluded from parity, and the gap is re-cut into feature stories measured on trails db4d4aa45b."
---

## Context

`pnpm parity:test --package dalli --missing --cached` on trails `3d2c9df2a7` reports these 30 Ruby tests with no TS counterpart.

- `protocol/test_request_formatter.rb → protocol/test-request-formatter.test.ts (part 1/5)`
  - matches meta_get with default flags
  - returns the default get (get value and bitflags, no cas) when passed only a key
  - sets the TTL flag when passed a ttl
  - skips the value and bitflags when passed a pure touch argument
  - sets the CAS retrieval flags when passed that value
  - sets the flags for returning the key and body size when passed quiet
  - includes bitflags by default
  - omits bitflags when skip_flags is true
  - omits bitflags in quiet mode when skip_flags is true
  - sets the N (vivify) flag when vivify_ttl is provided
  - sets the R (recache) flag when recache_ttl is provided
  - sets both N and R flags together
  - sets the h flag when return_hit_status is true
  - sets the l flag when return_last_access is true
  - sets the u flag when skip_lru_bump is true
  - sets the t flag when return_ttl_remaining is true
  - combines all metadata flags
  - includes flags by default
  - does not include flags if specified
  - leaves off the terminating noop when terminate is false
  - requests the cas token on every line when return_cas is set
  - combines return_cas with skip_flags
  - applies routing tokens once, before the quiet flags
  - matches meta_set for a plain set
  - rejects a non-integer ttl like meta_set does
  - rejects a ttl memcached cannot hold
  - accepts the largest ttl memcached can hold
  - matches meta_delete with no options
  - returns the default (treat as a set, no CAS check) when just passed key, datalen, and bitflags
  - supports the add mode

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
