---
title: "rack-session: cookie.test.ts decodes with unpack, as the spec does"
status: in-progress
updated: 2027-01-02
rfc: "0489-package-rfc-tail"
cluster: null
packages: ["rack-session"]
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#12212
claim: "2027-01-02T11:12:04Z"
assignee: "pagy-console-test-asserts-strict-module-lt"
blocked-by: null
closed-reason: null
---

## Context

`String#unpack` in ruby-compat (`packages/ruby-compat/lib/array.ts:303`, `packUnpackInternal`) has no `m` directive, so `unpack("m")` / `unpack("m0")` raise `ArgumentError: unknown unpack directive`. MRI implements it in `vendor/ruby/v3.3.11/pack.c` (the `case 'm'` arm of `pack_unpack_internal`, `pack.c:936`). The `pack` side already has `m` (`array.ts:217`).

`packages/rack-session/lib/cookie.test.ts` ports `spec_session_cookie.rb`'s `str.unpack('m0').first` (`vendor/rack-session/v2.1.0/test/spec_session_cookie.rb:96-160`) and the non-strict coder's `str.unpack('m').first` (`:540`) as `Base64.strictDecode64` / `Base64.decode64` as a workaround.

## Converged so far

Checked against trails `5cb66df290` on 2026-12-14.

- `unpack` supports `m` and `m0`. `unpack("YWI", "m0")` raises `ArgumentError: invalid base64`.
- `packages/rack-session/test/cookie.test.ts` encodes with `pack(…, "m0")` but never calls `unpack`.

## Acceptance criteria

- [ ] `cookie.test.ts` uses `unpack(str, "m0")[0]` / `unpack(str, "m")[0]` where `spec_session_cookie.rb` does.
