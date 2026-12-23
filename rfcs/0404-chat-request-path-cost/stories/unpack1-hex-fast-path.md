---
title: 'unpack1 "H*" appends one character at a time'
status: in-progress
updated: 2026-12-23
rfc: "0404-chat-request-path-cost"
cluster: copies
packages: [ruby-compat, activemodel]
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

`packUnpackInternal` (`packages/ruby-compat/lib/array.ts`, the `H` arm at `:950`) builds the hex string a character at a time: 20 KB takes 325 µs, against 32 µs for the platform's hex encoder. It allocates 6.2 MB per chat request, 12.5% of all bytes, and is 0.7% of busy CPU before the garbage it causes.

The caller is Solid Cache writing an entry: `Entry.write_multi` upserts binary values (`vendor/solid_cache/v1.0.10/app/models/solid_cache/entry.rb:24`), and `quoted_binary` writes them as `x'…'` through `Type::Binary::Data#hex` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/sqlite3/quoting.rb:79`).

Measured on the first chat profile (RFC 0381, 2026-12-22; trails `fd602ef16f`, c7i.4xlarge, 25 users; shares are of busy web CPU, and two profiles agree within 0.6 points).

## Acceptance criteria

- [ ] `unpack1(bytes, "H*")` of 20 KB takes under 50 µs and equals today's string for every byte value, a zero-length input and an explicit count
- [ ] Allocated bytes per chat request fall by at least 5 MB on `PASS=alloc`
- [ ] `scripts/bench/chat/run.sh`'s `PASS=cpu` (or a named micro-benchmark) is quoted before and after
- [ ] Behavior and the Rails citation are unchanged, and any fast path carries its `@perf` receipt
