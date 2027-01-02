---
title: "ruby-compat unpack on a JS string reads its UTF-8 bytes, not char codes & 0xff"
status: in-progress
updated: 2027-01-02
rfc: "0489-package-rfc-tail"
cluster: null
packages: ["mail"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12212
claim: "2027-01-02T11:12:04Z"
assignee: "pagy-console-test-asserts-strict-module-lt"
blocked-by: null
closed-reason: null
---

## Context

MRI's `String#unpack` reads the receiver's bytes (`pack_unpack_internal`, `vendor/ruby/v3.3.11/pack.c:936`). A UTF-8 String unpacks to its UTF-8 bytes, so `"€".unpack("C*")` is `[226, 130, 172]`. ruby-compat's `packUnpackInternal` (`packages/ruby-compat/src/array.ts`) builds `ptr` from a JS string with `Uint8Array.from(str, (c) => c.charCodeAt(0) & 0xff)`. That is one byte per UTF-16 unit, truncated, so `unpack("€", "C*")` is `[172]`. Every caller passing a text string gets wrong bytes. trails#9781 worked around it in `Mail::Multibyte::Unicode.tidy_bytes` (`packages/mail/src/multibyte/unicode.ts`) with `unpack(Uint8Array.from(rbBytes(string)), "C*")`, and did the same in `tidyByte` over `pack(..., "U")`'s string result.

## Converged so far

Checked against trails `5cb66df290` on 2026-12-14.

- `unpack("€", "C*")` is `[226, 130, 172]`.
- Mail's `Uint8Array.from(rbBytes(...))` wrapping remains (`packages/mail/lib/multibyte/unicode.ts:394`, `:406`).

## Acceptance criteria

- [ ] `tidyBytes` / `tidyByte` (`packages/mail/lib/multibyte/unicode.ts:394,406,507`) pass the string to `unpack` with no `Uint8Array.from(rbBytes(...))` wrapping.
- [ ] Mail's `tidy_bytes` tests stay green.
