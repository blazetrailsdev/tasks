---
title: "rotp: port OTP and TOTP"
status: in-progress
updated: 2026-12-24
rfc: "0419-devise-two-factor-gem-port"
cluster: rotp
packages: ["rotp"]
deps: ["rotp-package-setup"]
deps-rfc: []
est-loc: 550
priority: null
pr: trails#11801
claim: "2026-12-24T15:24:07Z"
assignee: "rotp-totp"
blocked-by: null
---

## Context

Part of the smallest useful slice (RFC § Rollout). RFC § Design 8.

- `vendor/rotp/v6.4.0/lib/rotp/otp.rb` (97 lines): `generate_otp` `:41-55`, `verify`
  `:59-64`, `int_to_bytestring` `:74-85`, `time_constant_compare` `:88-95`
- `vendor/rotp/v6.4.0/lib/rotp/totp.rb` (81 lines): `verify` `:39-49`, `get_timecodes` and
  `timecode` `:63-79`
- `vendor/rotp/v6.4.0/spec/lib/rotp/totp_spec.rb` (295 lines, 27 examples). The 5 under
  `#provisioning_uri` belong to `rotp-hotp-and-provisioning-uri`.

trails has a synchronous `OpenSSL.HMAC.digest` that takes and returns bytes
(`packages/ruby-compat/lib/openssl.ts:1143`).

## Acceptance criteria

- [ ] No method returns a promise.
- [ ] `generateOtp` matches all 18 values of RFC 6238 Appendix B: six times, eight
      digits, for each of SHA-1, SHA-256 and SHA-512, each with that table's own
      secret length (20, 32 and 64 bytes).
- [ ] `intToBytestring` uses no 32-bit operator. A test covers inputs of 2^32 - 1,
      2^32, 2^40 + 1 and 2^53 - 1, with codes computed by the Ruby gem.
- [ ] A negative input raises `ArgumentError` with upstream's message.
- [ ] `verify` returns the matching time or `null`, never `undefined` or `false`.
      When several steps match it returns the last, as upstream does.
- [ ] `after: 0` and `at: 0` count as given, not absent.
- [ ] A code that is not a string raises `ArgumentError` with upstream's message,
      `null`, a number and an array included.
- [ ] The compare works on UTF-8 bytes, returns early only for an empty or
      different-length input, and otherwise reads every byte.
- [ ] `at` accepts seconds and a time object; a fractional time rounds down.
- [ ] The 22 examples outside `#provisioning_uri` pass under their upstream names.
