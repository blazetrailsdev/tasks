---
title: "base64-decode-answers-uint8array"
status: in-progress
updated: 2026-12-04
rfc: "0274-ruby-compat-differential-fuzzing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11112
claim: "2026-12-04T19:46:26Z"
assignee: "base64-decode-answers-uint8array"
blocked-by: null
closed-reason: null
---

## Context

`Base64.decode64`, `strict_decode64` and `urlsafe_decode64`
(`vendor/ruby/v3.3.11/lib/base64.rb:241,297,349`) answer `unpack1("m")`, an
ASCII-8BIT String. CLAUDE.md § "A String has no encoding tag either" makes
an ASCII-8BIT String a `Uint8Array` end to end, but
`packages/ruby-compat/lib/base64.ts:52,85,153` answers a one-code-unit-per-byte
JS string. compat-fuzz's `base64` spec records every non-ASCII decode under a
`CONVERGEABLE base64-decode-answers-uint8array` receipt. About 13 files under
`packages/*/lib` call the decoders and read the result as a string.

## Acceptance criteria

- [ ] The three decoders answer a `Uint8Array`.
- [ ] Each caller converges at its site, as its Ruby source handles a binary String.
- [ ] The receipt is removed and `base64` matches on 2,000 cases at seed 5.
