---
title: "omniauth: drop ported strategy_spec.rb:1545 from RFC § 7 and recheck the rest"
status: in-progress
updated: 2026-12-20
rfc: "0376-omniauth-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#11626
claim: "2026-12-20T16:20:49Z"
assignee: "omniauth-rfc-section-7-recheck-parked-examples"
blocked-by: null
closed-reason: null
---

## Context

RFC 0376 § 7 (`rfcs/0376-omniauth-gem-port/README.md`, the "Examples that cannot be ported" table) lists `strategy_spec.rb:1545` ("scrubs a referer with invalid bytes instead of raising", `vendor/omniauth/v2.4.2/spec/omniauth/strategy_spec.rb:1545`) as permanently unportable. trails#11612 ported it: a `Uint8Array` `HTTP_REFERER` decodes `\xff` to U+FFFD through `refererOrigin` (`packages/omniauth/lib/strategy.ts`), the value Rails expects. The stories `omniauth-strategy-spec-paths-and-hooks` and `omniauth-strategy-spec-phases-and-mocks` also still say the line is parked.

## Acceptance criteria

- [ ] RFC 0376 § 7 drops `:1545` and its count reads 12 examples.
- [ ] The other § 7 lines (`:671`, `:688`, `:694`, `:700`, `:706`, `:758`, `:764`, `:772`, `:779`, `:786`, `:842`, `:862`) are each rechecked the same way (a bytes value through the port's decode arm) and dropped if they port.
