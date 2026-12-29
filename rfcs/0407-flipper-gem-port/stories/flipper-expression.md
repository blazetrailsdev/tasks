---
title: "flipper: port Expression, Constant and the builder"
status: in-progress
updated: 2026-12-29
rfc: "0407-flipper-gem-port"
cluster: flipper-core
packages: ["flipper"]
deps:
  - flipper-expression-functions
  - flipper-expression-time-random-and-percentage
deps-rfc: []
est-loc: 200
priority: null
pr: trails#12001
claim: "2026-12-29T00:45:28Z"
assignee: "flipper-expression"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 3. `Expression#evaluate` is async because `FeatureEnabled` reads
the adapter. Its specs build expressions through `Flipper`, so they are in
`flipper-expression-specs`.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/flipper/expression.rb` (175 lines)
- `lib/flipper/expression/builder.rb` (73 lines)
- `lib/flipper/expression/constant.rb` (31 lines)

## Acceptance criteria

- [ ] Every file above ported.
- [ ] `Expression.build` finds functions in the `Expressions` namespace only,
      never on a JS global or prototype (`{ constructor: [] }` raises
      `UnknownFunction`).
- [ ] `evaluate` awaits every argument before it calls the function
      (`expression.rb:59-65`). `FeatureEnabled.call` answers a promise, which
      `All` / `Any` would read as truthy and `Comparable` as false, so
      `Flipper.feature_disabled` (`flipper.rb:224`, `.eq(false)`) depends on it.
      A trails test covers `FeatureEnabled` nested in `All`, `Any` and `Equal`.
- [ ] `==` and `hash` work through ruby-compat's `rbEqual` / `rbHash`, which
      `remove_expression` relies on.
- [ ] A trails smoke test builds, evaluates and prunes one nested expression.
