---
title: "uri-port-bignum"
status: ready
updated: 2026-12-04
rfc: "0274-ruby-compat-differential-fuzzing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`URI::Generic#set_port` (`vendor/ruby/v3.3.11/lib/uri/generic.rb:716-719`) is
`v.to_i`, so `URI.parse("http://h:99999999999999999999/").port` is the Integer
`99999999999999999999`. `packages/ruby-compat/lib/uri/generic.ts:457-462`
reads it with `Number(...)` and answers `100000000000000000000`. Typing
`_port` as `number | bigint` (through `rbStrToI`) reaches
`packages/ruby-compat/lib/net/http.ts:415` and `generic.ts:441,829`, which
read the port as a `number`. compat-fuzz's `uri-parse` spec records the case
under a `CONVERGEABLE uri-port-bignum` receipt.

## Acceptance criteria

- [ ] `setPort` reads the port with `rbStrToI`, and every reader of `port` accepts a bigint.
- [ ] The receipt is removed and `uri-parse` matches on 2,000 cases at seed 5.
