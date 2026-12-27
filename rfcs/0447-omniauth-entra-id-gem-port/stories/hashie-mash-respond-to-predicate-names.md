---
title: "Hashie::Mash answers respond_to? for a predicate name"
status: in-progress
updated: 2026-12-27
rfc: "0447-omniauth-entra-id-gem-port"
cluster: entra-groundwork
packages: ["hashie"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11938
claim: "2026-12-27T04:22:57Z"
assignee: "hashie-mash-respond-to-predicate-names"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 3. In Ruby, a Mash responds to any name with a `?`, `!`, `=` or `_` suffix
(`vendor/hashie/v5.2.0/lib/hashie/mash.rb:473-482`), and trails spells `x?` as `isX`. The
Mash proxy's `get` maps `isX` to `x?` (`packages/hashie/lib/mash.ts:80-101`), but
`respondToMissing` (`:334-343`) looks only at the suffix.

Checked on main with `{ adfs: true }`: `options.isAdfs` is `true`,
`rbObjRespondTo(options, "adfs?")` is `true`, and `rbObjRespondTo(options, "isAdfs")` is
`false`. Ruby answers `true` to `respond_to?(:adfs?)`, with the key set or not.

## Acceptance criteria

- [ ] `rbObjRespondTo(mash, "isAdfs")` is `true` with the key set and without it, as
      Ruby's `respond_to?(:adfs?)` is.
- [ ] A plain name that is not a key still gives `false`, and so does one that only starts
      with `is`, such as `issuer`.
- [ ] The `x!` form, which trails spells `xBang`, answers the same way as `x?`.
- [ ] The test fails on the current code.
