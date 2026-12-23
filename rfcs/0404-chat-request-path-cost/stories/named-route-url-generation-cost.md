---
title: "Named route helpers: URL generation cost"
status: in-progress
updated: 2026-12-23
rfc: "0404-chat-request-path-cost"
cluster: forms
packages: [actionpack]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11735
claim: "2026-12-23T01:03:49Z"
assignee: "csrf-token-encoding-and-hmac-cost"
blocked-by: null
closed-reason: null
---

## Context

A named route helper call (`packages/actionpack/lib/action-dispatch/routing/route-set.ts`, `method`) is 5.5% of busy CPU inclusive. The self time is spread: `Formatter#generate` 0.5%, `urlFor` 0.4%, `extractParameterizedParts` 0.3%, `update` 0.3%, `UrlHelper#call` 0.3%. Rails: `vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/routing/route_set.rb:833` and `:855`, `journey/formatter.rb:61`.

Neither side takes the short path here. `OptimizedUrlHelper` (`route_set.rb:203`) needs an empty `default_url_options` (`url_for.rb:227`), and chat sets one per request in `SetCurrentRequest`, a port of Campfire's concern. The profile agrees: `optimizedHelper` has no samples, and `UrlHelper#call` holds 4.1 of the 5.5%. That getter runs `compactBlank` on each call, as Rails' does. So the general path has to get cheaper.

Measured on the first chat profile (RFC 0381, 2026-12-22; trails `fd602ef16f`, c7i.4xlarge, 25 users; shares are of busy web CPU, and two profiles agree within 0.6 points).

## Acceptance criteria

- [ ] A micro-benchmark of one helper call with a non-empty `defaultUrlOptions` is recorded for trails and for Rails, and trails' is at most 1.5× Rails'
- [ ] The remaining self time over 0.3% is fixed or named with its Rails counterpart
- [ ] `scripts/bench/chat/run.sh`'s `PASS=cpu` (or a named micro-benchmark) is quoted before and after
- [ ] Behavior and the Rails citation are unchanged, and any fast path carries its `@perf` receipt
