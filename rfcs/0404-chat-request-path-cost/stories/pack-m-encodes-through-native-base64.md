---
title: 'pack("m") encodes through the native Base64 encoder'
status: in-progress
updated: 2026-12-24
rfc: "0404-chat-request-path-cost"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11781
claim: "2026-12-24T01:44:30Z"
assignee: "pack-m-encodes-through-native-base64"
blocked-by: null
closed-reason: null
---

## Context

`encodes` (`packages/ruby-compat/lib/array.ts:116`, MRI's `encodes`, `vendor/ruby/v3.3.11/pack.c:791`) builds Base64 one character at a time. Measured on Node 26 in trails#11752:

|          | `Base64.strictEncode64` | `Uint8Array#toBase64` |
| -------- | ----------------------- | --------------------- |
| 20 KB    | 964 µs                  | 16 µs                 |
| 32 bytes | 5.0 µs                  | 1.0 µs                |

`pack` allocates 0.8 MB per request of `examples/chat` (`PASS=alloc`), and each CSRF token encodes through it. trails#11752 added `ESNext.TypedArrays` to the root `tsconfig.json`, so `toBase64` is typed. Output was identical for 300 byte arrays of 0 to 299 bytes.

`Base64` itself stays `@nativeForm none`: it takes Strings, `encode64` wraps lines, and strict `fromBase64` accepts whitespace that `strict_decode64` rejects. Only the byte loop under `m` changes. Follow the `H` arm of `packUnpackInternal`: use the native call when it is present and keep the loop otherwise. The `u` directive keeps the loop.

## Acceptance criteria

- [ ] `pack([bytes], "m0")` of 20 KB takes under 50 µs, with output unchanged for `m`, `m0`, an explicit line length, and every length modulo 3
- [ ] `u` output is unchanged
- [ ] `scripts/bench/chat-request-copies.mts` gains the case and is quoted before and after
- [ ] The fast arm carries its `@perf` receipt
