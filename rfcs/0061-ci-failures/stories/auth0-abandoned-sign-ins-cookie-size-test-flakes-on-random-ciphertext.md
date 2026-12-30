---
title: "omniauth-auth0: the abandoned sign-ins test bounds a cookie length that varies with random data"
status: in-progress
updated: 2026-12-29
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 15
priority: null
pr: trails#12044
claim: "2026-12-29T23:15:45Z"
assignee: "ar-shard-queue-goes-static-when-rate-limit-reset-is-far"
blocked-by: null
closed-reason: null
---

## Context

Unit Tests (1) failed on trails#11993 (run 52397590329, attempt 1), a PR that touches only `packages/activerecord/test/`:

```text
packages/omniauth-auth0/test/omniauth/strategies/auth0.trails.test.ts:354
AssertionError: expected 64 to be less than 64
```

"keeps the last three abandoned sign-ins, in a session cookie that stays under 4 KB" starts eight sign-ins and asserts that no `Set-Cookie` after the third is 64 or more characters longer than the third (`sizes.slice(3)` against `sizes[2]`). `mount` (`auth0.trails.test.ts:33-50`) uses a random 64-byte cookie secret, and each sign-in stores random values, so the length changes from run to run. The likely source is percent-escaping: the number of characters the cookie has to escape depends on the random ciphertext. That is not confirmed. Three local runs of the test passed.

The bound guards that only three sign-ins are kept (`packages/omniauth-auth0/lib/omniauth/strategies/auth0.ts:150-185`): a fourth would grow the cookie by a whole stored sign-in, far more than 64 characters.

## Acceptance criteria

- [ ] The source of the length variation is identified by sampling the sizes over many runs.
- [ ] The assertion no longer depends on random ciphertext, or its bound sits clear of the measured variation and below the size of one stored sign-in.
- [ ] The test still fails when the strategy keeps a fourth sign-in.
- [ ] The test name is unchanged.
