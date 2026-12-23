---
title: "flipper: port named instances"
status: draft
updated: 2026-12-22
rfc: "0407-flipper-gem-port"
cluster: flipper-core
packages: ["flipper"]
deps: ["flipper-entry-and-dsl-specs", "flipper-sync-adapter"]
deps-rfc: []
est-loc: 400
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 5. `Flipper.<name>` is `method_missing` on the module and
`NamedProxy` forwards to the thread's DSL. The `cloud` option raises until
`flipper-cloud-entry` lands.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/flipper/named_configuration.rb` (194 lines)
- `lib/flipper/named_proxy.rb` (46 lines)

## Acceptance criteria

- [ ] Every file above ported.
- [ ] `docs/method-missing-definers.md` gains `flipper.rb` (**Proxy (module
      chain)**) and `flipper/named_proxy.rb` (**Proxy (proto chain)**).
- [ ] An instance named `cross_app` is `Flipper.crossApp` and
      `Flipper.named("cross_app")`; its environment variables and Rack key
      keep `cross_app`.
- [ ] A name is rejected when its camelCase spelling is already a member of
      `Flipper`, JS built-ins (`name`, `then`, `constructor`) included.
