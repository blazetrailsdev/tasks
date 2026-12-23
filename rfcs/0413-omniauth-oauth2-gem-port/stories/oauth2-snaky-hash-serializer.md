---
title: "Port SnakyHash::Serializer and SnakyHash::Extensions"
status: in-progress
updated: 2026-12-23
rfc: "0413-omniauth-oauth2-gem-port"
cluster: oa2-client
packages: ["oauth2"]
deps: ["oauth2-response"]
deps-rfc: []
est-loc: 850
priority: null
pr: trails#11761
claim: "2026-12-23T12:39:16Z"
assignee: "oauth2-and-omniauth-oauth2-rfc-is-writte-bae8"
blocked-by: null
closed-reason: null
---

## Context

`packages/oauth2/lib/snaky-hash/snake.ts` ports `SnakyHash::Snake`
(`vendor/snaky_hash/v2.0.9/lib/snaky_hash/snake.rb:46-60`), but `new Snake({ serializer: true })` raises
`NotImplementedError` where Ruby does `base.extend(SnakyHash::Serializer)`.
`vendor/snaky_hash/v2.0.9/lib/snaky_hash/serializer.rb` and `extensions.rb` are not ported. Their specs
are `vendor/snaky_hash/v2.0.9/spec/snaky_hash/{serializer,extensions,snake}_spec.rb` and
`vendor/snaky_hash/v2.0.9/spec/support/shared_examples/a_serialized_hash.rb`. The extension examples in
`vendor/oauth2/v2.1.0/spec/oauth2/response_spec.rb:343-724` use them too.

## Acceptance criteria

- [ ] `Serializer` and `Extensions` are ported, and `Snake` extends the base with `Serializer`.
- [ ] The two receipts on `Snake[included]` and the `oauth2-snaky-hash-serializer` rows in `packages/oauth2/parity.config.ts` are gone.
- [ ] `BackportedInstanceMethods` is not ported: it only runs on Ruby below 2.4.2.
- [ ] The specs above pass, `response_spec.rb:343-724` included once `oauth2-response` has landed.
