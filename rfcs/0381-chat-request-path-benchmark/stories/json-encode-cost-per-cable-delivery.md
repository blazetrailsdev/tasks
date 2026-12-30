---
title: "JSON.encode: cost per Action Cable delivery"
status: done
updated: 2026-12-30
rfc: "0381-chat-request-path-benchmark"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 100
priority: null
pr: trails#12053
claim: "2026-12-30T01:15:36Z"
assignee: "association-scope-cost-per-chat-post"
blocked-by: null
closed-reason: null
---

## Context

Measured by the chat bench's cable pass (`CPU_PROF=1`, 100 sockets, 100 posts; trails `49f7e94eb6`, c7i.4xlarge, 2026-12-29). Shares are of the web core's busy time while posts were handled, 93 ms per post. The profiler raises CPU, so read them as shares.

`ActiveSupport::JSON.encode` is 6.6% (61 µs per delivery). It runs once per subscriber, since `Connection::Base#transmit` encodes each frame, as Rails does. About a third is `rawGenerateJsonString`, which tests the string and then escapes it, and half is the `gsub!` of `FULL_ESCAPE_REGEX`, one callback per `<`, `>` or `&`.

- `packages/ruby-compat/lib/json.ts:543` (`rawGenerateJsonString`)
- `packages/activesupport/lib/json/encoding.ts:194`, against `vendor/rails/v8.1.4.1/activesupport/lib/active_support/json/encoding.rb` (`JSONGemCoderEncoder#encode`)

In a micro-benchmark on a 6 KB rendered message, `JSON.stringify` took 6 µs, the replace with a callback 31 to 41 µs, and five replaces with a string 23 to 25 µs. The gain left is small, so the first step is to confirm it is worth a `@perf` receipt.

## Acceptance criteria

- [ ] A faster escape with the same output is landed, or the site is closed with the measurements
- [ ] The site's share of a `PASS=cable CPU_PROF=1` profile, or a named micro-benchmark, is quoted before and after
- [ ] Behavior is unchanged, and any code that exists only for speed carries its `@perf` receipt
