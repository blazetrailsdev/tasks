---
title: "flipper: port the Flipper module, DSL, Configuration and AdapterBuilder"
status: in-progress
updated: 2026-12-30
rfc: "0407-flipper-gem-port"
cluster: flipper-core
packages: ["flipper"]
deps: ["flipper-feature", "ruby-compat-gaps-for-flipper"]
deps-rfc: []
est-loc: 620
priority: null
pr: trails#12051
claim: "2026-12-30T01:10:29Z"
assignee: "flipper-expression-binary-function-name"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 3, 4 and 5. Upstream's entry file requires the whole gem; here it
gains each later part (named instances, middleware, poller, engine) in the
story that ports it. `Flipper.instance` stays synchronous and is stored on
`Thread.current`. `spec_helpers.rb` starts here; its `build_app` and
`build_api` arrive with the UI and API. The `#statsd` examples of
`configuration_spec.rb` (`:34-49`) move to `flipper-instrumentation`.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/flipper.rb` (341 lines)
- `lib/flipper/dsl.rb` (332 lines)
- `lib/flipper/configuration.rb` (162 lines)
- `lib/flipper/adapter_builder.rb` (55 lines)
- `spec/flipper/configuration_spec.rb` (50 lines, 6 examples)
- `spec/support/spec_helpers.rb` (133 lines)

## Acceptance criteria

- [ ] Every file above ported, and its specs pass under their upstream names.
- [ ] `spec_helper.rb` resets groups and configuration before each example
      (`Flipper.unregister_groups`, `Flipper.configuration = nil`).
- [ ] `Flipper.isEnabled(name, actor)` works on the Memory adapter from a
      plain script.
- [ ] `if (Flipper.isEnabled("x"))` without `await` is a type error; a type
      test pins it. TypeScript accepts the negated form, so trails'
      `no-misused-promises` lint covers the package.
- [ ] Two Threads get separate instances; `Flipper.configuration=` resets the
      current one.
