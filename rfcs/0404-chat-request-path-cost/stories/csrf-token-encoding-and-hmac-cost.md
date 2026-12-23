---
title: "Masked CSRF tokens: Base64 and HMAC cost per form"
status: in-progress
updated: 2026-12-23
rfc: "0404-chat-request-path-cost"
cluster: forms
packages: [actionpack, ruby-compat]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11735
claim: "2026-12-23T01:03:49Z"
assignee: "csrf-token-encoding-and-hmac-cost"
blocked-by: null
closed-reason: null
---

## Context

`maskedAuthenticityToken` is 2.6% of busy CPU: `encodeCsrfToken` 0.7% and `decodeCsrfToken` 0.4%, both in `packages/ruby-compat/lib/base64.ts`, which works a character at a time with `indexOf` on the alphabet; `Hmac` construction 1.0%; and `normalizeActionPath`'s URI parse 0.4%. Rails runs the same steps per form (`vendor/rails/v8.1.4.1/actionpack/lib/action_controller/metal/request_forgery_protection.rb:494`, `:594`, `:645`, `:669`), over C for the first three.

Measured on the first chat profile (RFC 0381, 2026-12-22; trails `fd602ef16f`, c7i.4xlarge, 25 users; shares are of busy web CPU, and two profiles agree within 0.6 points).

## Acceptance criteria

- [ ] `Base64`'s encode and decode use the platform's codec or a lookup table, with the same `ArgumentError` on each malformed input its tests name
- [ ] `maskedAuthenticityToken` is under 1.5% of busy CPU, or what is left is named with its Rails counterpart
- [ ] `scripts/bench/chat/run.sh`'s `PASS=cpu` (or a named micro-benchmark) is quoted before and after
- [ ] Behavior and the Rails citation are unchanged, and any fast path carries its `@perf` receipt
