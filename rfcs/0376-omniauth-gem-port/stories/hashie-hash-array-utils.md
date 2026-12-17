---
title: "hashie: port Hash, Array, Utils, StringifyKeys and both PrettyInspect extensions"
status: in-progress
updated: 2026-12-17
rfc: "0376-omniauth-gem-port"
cluster: oa-hashie
packages: ["hashie"]
deps: ["hashie-package-setup"]
deps-rfc: []
est-loc: 600
priority: null
pr: trails#11522
claim: "2026-12-17T03:33:38Z"
assignee: "hashie-package-setup"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 2 and 4: `vendor/hashie/v5.2.0/lib/hashie/hash.rb` (78), `array.rb` (24),
`utils.rb` (55), `extensions/stringify_keys.rb` (126),
`extensions/pretty_inspect.rb` (33), `extensions/array/pretty_inspect.rb` (39).
`Hashie.Hash` extends ruby-compat's `Hash` (RFC § 4).

## Acceptance criteria

- [ ] All six files ported at their Ruby names and kebab-case paths.
- [ ] The 46 examples of `hash_spec.rb`, `array_spec.rb`, `utils_spec.rb` and
      `stringify_keys_spec.rb` ported and passing, less the `hash_spec.rb`
      examples that build a `Mash`, which land with `hashie-mash`.
