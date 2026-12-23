---
title: "rbObjDup copies an Array through property descriptors"
status: in-progress
updated: 2026-12-23
rfc: "0404-chat-request-path-cost"
cluster: copies
packages: [ruby-compat, html-sanitizer]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11752
claim: "2026-12-23T12:34:02Z"
assignee: "masked-csrf-token-unattributed-cost"
blocked-by: null
closed-reason: null
---

## Context

`rbObjDup` of a 60-element Array takes 57 µs, against 1.2 µs for a Set of the same size (Node 26.13, local). `_plainDataClone` (`packages/ruby-compat/lib/include.ts`) compares `Object.keys` with `Object.getOwnPropertyNames`; an Array's own `length` is not enumerable, so every Array fails that check and falls to `copiedDescriptors`.

On chat it shows as `PermitScrubber#tags=` and `#attributes=` (`packages/html-sanitizer/lib/scrubbers.ts:35`), 1.7% of busy CPU: `tags.dup` and `attributes.dup` of an allow-list on each sanitize, as `rails-html-sanitizer` does (`vendor/rails-html-sanitizer/v1.7.2/lib/rails/html/scrubbers.rb:58-64`). In MRI that dup shares the array's storage.

Measured on the first chat profile (RFC 0381, 2026-12-22; trails `fd602ef16f`, c7i.4xlarge, 25 users; shares are of busy web CPU, and two profiles agree within 0.6 points).

## Acceptance criteria

- [ ] An Array with no other own property is copied without reading its descriptors; one with own properties, holes, a subclass or a frozen receiver keeps today's result
- [ ] `rbObjDup` and `rbObjClone` of a 60-element Array take under 2 µs
- [ ] `scripts/bench/chat/run.sh`'s `PASS=cpu` (or a named micro-benchmark) is quoted before and after
- [ ] Behavior and the Rails citation are unchanged, and any fast path carries its `@perf` receipt
