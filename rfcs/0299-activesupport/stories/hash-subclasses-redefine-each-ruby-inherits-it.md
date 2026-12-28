---
title: "rack, activesupport: Rack::Headers, HashWithIndifferentAccess and OrderedHash redefine each where Ruby inherits Hash#each"
status: draft
updated: 2026-12-07
rfc: "0299-activesupport"
cluster: null
packages: ["activesupport", "ruby-compat"]
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails PR 8416 gave ruby-compat's `Hash` an `each` (`packages/ruby-compat/lib/hash.ts`,
`rb_hash_each_pair`, `vendor/ruby/v3.3.11/hash.c:3149,7219`) and included `Enumerable` into it
(`hash.c:7184`). Two `Hash` subclasses still carry their own `each`, which their Ruby
counterparts inherit:

- `ActiveSupport::HashWithIndifferentAccess`
  (`packages/activesupport/lib/hash-with-indifferent-access.ts:470`):
  `vendor/rails/v8.1.4.1/activesupport/lib/active_support/hash_with_indifferent_access.rb` defines
  no `each`.
- `ActiveSupport::OrderedHash` (`packages/activesupport/lib/ordered-hash.ts:125-175`): `each`,
  `eachPair`, `eachKey` and `eachValue`, each with a blockless arm returning a `MapIterator`;
  `vendor/rails/v8.1.4.1/activesupport/lib/active_support/ordered_hash.rb` defines none of them.

The two overrides disagree on what the block receives (one pair, or `(key, value)`),
and `OrderedHash` answers an iterator Ruby's `each` answers an Enumerator for.

## Converged so far

Checked against trails `296bd62ad9` on 2026-12-28.

- `Rack::Headers` no longer defines `each` / `eachKey` / `eachValue`.

## Acceptance criteria

- [ ] The overrides are deleted and each class inherits `Hash#each`; `eachPair` / `eachKey` /
      `eachValue` come from ruby-compat's Hash (members added there with their `hash.c` citation
      if a caller needs them as methods).
- [ ] Callers that relied on a blockless `each()` iterator are converted.
- [ ] `pnpm parity:api:extra:gate` stays green; activesupport and rack tests pass.
