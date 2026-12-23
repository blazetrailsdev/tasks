---
title: "Solid Cache writes: serializing and upserting an entry"
status: in-progress
updated: 2026-12-23
rfc: "0404-chat-request-path-cost"
cluster: database
packages: [solid-cache, activesupport, activerecord]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11752
claim: "2026-12-23T12:34:02Z"
assignee: "masked-csrf-token-unattributed-cost"
blocked-by: null
closed-reason: null
---

## Context

Writing a fragment is `serializeEntry` 4.1% and `InsertAll#execute` 2.6% of busy CPU. In the first, `Coder#dumpCompressed` (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/cache/coder.rb:20`) spends 2.4% in zlib, as Rails does, and copies the payload twice more through `String#b` (724 KB per request). In the second, `isWriteQuery`'s regular expression runs over the whole INSERT text, 0.4%, and the values are quoted as hex (`unpack1-hex-fast-path`).

Both depend on how many fragments a request writes, which should equal Rails'.

Measured on the first chat profile (RFC 0381, 2026-12-22; trails `fd602ef16f`, c7i.4xlarge, 25 users; shares are of busy web CPU, and two profiles agree within 0.6 points).

## Acceptance criteria

- [ ] Cache reads, hits and writes per request are counted on both sides and match
- [ ] `dumpCompressed` encodes a String payload to bytes once
- [ ] `isWriteQuery` does not scan past the start of the statement, with Rails' `READ_QUERY` semantics kept
- [ ] `scripts/bench/chat/run.sh`'s `PASS=cpu` (or a named micro-benchmark) is quoted before and after
- [ ] Behavior and the Rails citation are unchanged, and any fast path carries its `@perf` receipt
