---
title: "VapidKey 'returns an encoded private key' fails when the random scalar has a leading zero byte"
status: in-progress
updated: 2026-12-28
rfc: "0367-web-push"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: trails#11971
claim: "2026-12-28T00:56:58Z"
assignee: "vapid-key-private-key-length-flake"
blocked-by: null
closed-reason: null
---

## Context

`packages/web-push/test/web-push/vapid-key-spec.test.ts:20` "returns an encoded private key" builds a random `new VapidKey()` and expects `Base64.urlsafeDecode64(key.privateKey).length` to be 32. Rails-side `vendor/web-push/v3.1.0/lib/web_push/vapid_key.rb:48` `private_key` encodes `curve.private_key.to_s(2)`, the minimal big-endian bytes, so a scalar whose top byte is zero gives 31 bytes. About 1 in 256 runs fail. Seen in Unit Tests (2), run 50393622580 on trails#11562, where a re-run passed.

## Acceptance criteria

- [ ] The test no longer depends on a random key's leading byte. Seed the key, or assert the length the upstream spec actually guarantees, keeping the test name verbatim.
- [ ] The port's `privateKey` still mirrors `to_s(2)` (no padding the Ruby code does not do).
