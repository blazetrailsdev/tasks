---
title: "flipper: port named instances"
status: in-progress
updated: 2026-12-30
rfc: "0407-flipper-gem-port"
cluster: flipper-core
packages: ["flipper"]
deps: ["flipper-entry-and-dsl-specs", "flipper-sync-adapter"]
deps-rfc: []
est-loc: 400
priority: null
pr: trails#12092
claim: "2026-12-30T21:07:27Z"
assignee: "flipper-chain"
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

trails PR 12051 ported `flipper.rb` and `configuration.rb` without their
named-instance members, which belong here:

- `lib/flipper.rb`: `NAMED_INSTANCE_NAME`, `named`, `named_configuration(s)`,
  `named_instance`, `reset_named_instances`, `normalize_named_instance_name`,
  `validate_named_instance_name!`, `named_accessor`,
  `find_named_configuration`, `respond_to_missing?` and `method_missing`.
- `lib/flipper/configuration.rb`: `named`, `named_configuration`,
  `named_instance_names` and `named_configurations`.

## Acceptance criteria

- [ ] The members listed above ported.
- [ ] Every file above ported.
- [ ] `docs/method-missing-definers.md` gains `flipper.rb` (**Proxy (module
      chain)**) and `flipper/named_proxy.rb` (**Proxy (proto chain)**).
- [ ] An instance named `cross_app` is `Flipper.crossApp` and
      `Flipper.named("cross_app")`; its environment variables and Rack key
      keep `cross_app`.
- [ ] A name is rejected when its camelCase spelling is already a member of
      `Flipper`, JS built-ins (`name`, `then`, `constructor`) included.
