---
title: "hashie: port Mash and KeyConflictWarning as a prototype-chain Proxy"
status: in-progress
updated: 2026-12-17
rfc: "0376-omniauth-gem-port"
cluster: oa-hashie
packages: ["hashie"]
deps: ["hashie-hash-array-utils"]
deps-rfc: []
est-loc: 650
priority: null
pr: trails#11532
claim: "2026-12-17T17:19:13Z"
assignee: "hashie-mash"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 4: `vendor/hashie/v5.2.0/lib/hashie/mash.rb` (650; `method_missing` `:500-517`,
`respond_to_missing?` `:473`, `convert_value` `:608-623`) and
`extensions/key_conflict_warning.rb` (90). Worked example for the Proxy:
`packages/thor/lib/core-ext/hash-with-indifferent-access.ts`. RFC Open question 1:
`Mash.load` and `with_accessors!` are left out, and `mash_spec.rb:849-990`
(13 examples) is parked under `PERMANENT-SKIP:`.

## Acceptance criteria

- [ ] `Mash` follows every rule in RFC § 4: stored key wins, `is…` / `…Bang` /
      `name_` reads, protocol probes silent, ivars as `#private` fields,
      construction order, conversion by class, `inherited` as an own-property
      memo guard, the conflict warning against the JS prototype.
- [ ] A **Proxy (proto chain)** row for `Hashie::Mash` in
      `docs/method-missing-definers.md`.
- [ ] `mash_spec.rb:1-138` (24 examples) and the deferred `hash_spec.rb`
      `Mash` examples ported and passing.
- [ ] `Hash#to_mash` (`vendor/hashie/v5.2.0/lib/hashie/hash.rb:20-22`) ported in
      `packages/hashie/lib/hash.ts`; trails#11522 left it out because it builds a `Mash`.
