---
title: "Masked CSRF tokens: confirm the CPU share and find the unattributed cost"
status: in-progress
updated: 2026-12-23
rfc: "0404-chat-request-path-cost"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11752
claim: "2026-12-23T12:34:02Z"
assignee: "masked-csrf-token-unattributed-cost"
blocked-by: null
closed-reason: null
---

## Context

trails#11735 made `maskedAuthenticityToken` 1.29x faster (`encodeCsrfToken` 3.1x, `decodeCsrfToken` 2.65x) but did not run `scripts/bench/chat/run.sh` with `PASS=cpu`. Scaling the 2.6% of busy CPU in the first chat profile by 1.29x gives about 2.0%, an estimate, over that story's 1.5% target.

More than a third of the call has no known cause. Measured on a busy machine with one core pinned (p10):

- the full awaited call: 32.4µs
- decode, HMAC, normalize and mask, each timed alone: 14.1µs in total
- the same steps run back to back, synchronously: 26.6µs, so 12.5µs extra
- the real async chain over that: 5.8µs, and 3.9µs in a repeat run. With its steps stubbed the chain costs 0.5µs.

`HMAC.digest` followed by `maskToken` costs 5µs to 8µs more than the two timed alone, even with a reused key. A freshly allocated key explains only about 0.8µs. Garbage collection of the native `Hmac` handles is one possibility, not tested.

- trails: `maskedAuthenticityToken`, `csrfTokenHmac` and `maskToken` in `packages/actionpack/lib/action-controller/metal/request-forgery-protection.ts`; `HMAC.digest` in `packages/ruby-compat/lib/openssl.ts:1127`
- Rails: `masked_authenticity_token`, `csrf_token_hmac` and `mask_token` in `vendor/rails/v8.1.4.1/actionpack/lib/action_controller/metal/request_forgery_protection.rb`. The whole chain is synchronous there, and took 38.7µs on Ruby 3.4.13 with YJIT.

The micro-benchmark is `scripts/bench/actionpack-form-url.mts`, with the same cases for Rails in `actionpack-form-url.rb`.

## Acceptance criteria

- [ ] `scripts/bench/chat/run.sh` with `PASS=cpu` is run on a build with trails#11735, and the shares of `maskedAuthenticityToken` and of a named route helper call are recorded
- [ ] The back-to-back extra is attributed by measurement (for example a GC trace or a native profile), or shown to be absent from the chat profile
- [ ] `maskedAuthenticityToken` is under 1.5% of busy CPU, or the measured remainder is named with its Rails counterpart
- [ ] The method decomposition stays Rails', and any fast path carries its own `@perf` number
