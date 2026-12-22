---
title: "flipper: port the Flipper module, DSL, Configuration and AdapterBuilder"
status: draft
updated: 2026-12-22
rfc: "0000-flipper-gem-port"
cluster: flipper-core
packages: ["flipper"]
deps: ["flipper-feature", "ruby-compat-gaps-for-flipper"]
deps-rfc: []
est-loc: 590
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 3, 4 and 5. Named instances land in `flipper-named-instances`.
`Flipper.instance` stays synchronous and is stored on `Thread.current`.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/flipper.rb` (341 lines)
- `lib/flipper/dsl.rb` (332 lines)
- `lib/flipper/configuration.rb` (162 lines)
- `lib/flipper/adapter_builder.rb` (55 lines)
- `spec/flipper/configuration_spec.rb` (50 lines, 6 examples)
- `spec/flipper/adapter_builder_spec.rb` (88 lines, 7 examples)

## Acceptance criteria

- [ ] Every file above ported, and its specs pass under their upstream names.
- [ ] `Flipper.isEnabled(name, actor)` works on the Memory adapter from a
      plain script.
- [ ] `if (Flipper.isEnabled("x"))` without `await` is a type error; a type
      test pins it. TypeScript accepts the negated form, so trails'
      `no-misused-promises` lint covers the package.
- [ ] Two Threads get separate instances; `Flipper.configuration=` resets the
      current one.
