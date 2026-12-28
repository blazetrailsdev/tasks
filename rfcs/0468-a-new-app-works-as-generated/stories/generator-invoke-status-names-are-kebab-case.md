---
title: "Generator invoke status names and hook values are kebab-case (active-record, test-unit, resource-route)"
status: in-progress
updated: 2026-12-28
rfc: "0468-a-new-app-works-as-generated"
cluster: null
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11991
claim: "2026-12-28T19:17:42Z"
assignee: "generator-invoke-status-names-are-kebab-case"
blocked-by: null
closed-reason: null
---

## Context

`trails generate scaffold Post title:string body:text` in a fresh `trails new` app prints a mix of snake_case and kebab-case generator names on its `invoke` status lines (captured 2026-11-30 for trails#10941):

```text
      invoke  active_record
      invoke    test_unit
      invoke  resource_route
      invoke  scaffold-controller
      invoke    tse
```

Thor prints these from `Thor::Group.invoke_from_option` / `invoke` (`vendor/thor/v1.4.0/lib/thor/group.rb:69`, `:132`: `say_status :invoke, name`), and Rails reaches them through `hook_for` (`vendor/rails/v8.0.5.2/railties/lib/rails/generators/base.rb:174`) with the values from `Rails::Generators.options` (`vendor/rails/v8.0.5.2/railties/lib/rails/generators.rb:58`). Under the operator's casing ruling of 2026-11-18 (root CLAUDE.md § "Fidelity is the job", "Casing is translated, never mirrored"), a generator name the user sees is kebab-case: CLAUDE.md's own example is `test-unit:model`. trails still seeds the snake values:

- `packages/trailties/lib/test-unit/trailtie.ts:18-21`: `c.testFramework("test_unit", …)`, `c.integrationTool("test_unit")` and `c.systemTests("test_unit")`.
- The ORM default is `"active_record"`.
- `ResourceGenerator.hookFor("resourceRoute", …)` (`packages/trailties/lib/generators/trails/resource/resource-generator.ts:58`) prints as `resource_route`.

Only `scaffold-controller` comes out kebab-case.

This is a casing translation gap, not a Rails deviation. `generator-namespace-is-snake-case-like-rails` was closed FALSIFIED by the same ruling, and this story converges the remaining values onto it.

## Acceptance criteria

- The generator option values and hook names a user sees are kebab-case: `active-record`, `test-unit`, `resource-route`. The scaffold run above prints only kebab-case names.
- Generator lookup resolves the kebab namespaces (`test-unit:model`, `active-record:model`), and any snake spelling still accepted is limited to what the casing ruling allows.
- The trailties generator tests that assert on these status lines or namespaces are updated by the casing rule, with no test renamed.
