---
title: "rotp: port HOTP and OTP::URI"
status: in-progress
updated: 2026-12-24
rfc: "0419-devise-two-factor-gem-port"
cluster: rotp
packages: ["rotp"]
deps: ["rotp-totp"]
deps-rfc: []
est-loc: 550
priority: null
pr: trails#11801
claim: "2026-12-24T15:24:10Z"
assignee: "rotp-hotp-and-provisioning-uri"
blocked-by: null
---

## Context

Part of the smallest useful slice (RFC § Rollout). RFC § Design 8. The Devise model's
`otp_provisioning_uri` needs `OTP::URI`.

- `vendor/rotp/v6.4.0/lib/rotp/hotp.rb` (31 lines): `verify` `:14-19`
- `vendor/rotp/v6.4.0/lib/rotp/otp/uri.rb` (82 lines)
- `vendor/rotp/v6.4.0/spec/lib/rotp/hotp_spec.rb` (154 lines, 16 examples),
  `spec/lib/rotp/otp/uri_spec.rb` (138 lines, 20 examples) and the 5
  `#provisioning_uri` examples in `totp_spec.rb`

`ERB::Util.url_encode` is `urlEncode` in
`packages/activesupport/lib/core-ext/tse/util.ts:47`.

## Acceptance criteria

- [ ] HOTP matches all ten values of RFC 4226 Appendix D.
- [ ] A test covers a counter above 2^32, with a code computed by the Ruby gem.
- [ ] `verify` returns the matching counter or `null`. A test shows that a match at
      counter 0 returns `0`, and the README says to compare with `!= null`.
- [ ] `verify` checks `retries + 1` counters, starting at the one given.
- [ ] The URI has upstream's parameter order, encodes a space as `%20` and `@` as
      `%40`, replaces `:` with `_` in the label and issuer, and leaves out defaults
      unless `skipDefaultUriParams` is `false`.
- [ ] An HOTP URI without a counter raises, as `fail` does.
- [ ] The 41 examples pass under their upstream names.
