---
title: "hook-definitions-scored-in-the-rails-units"
status: draft
updated: 2026-12-24
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails#11799's follow-up scores `method_missing`, `respond_to_missing?`, `respond_to?`, `included`, `extended`, `inherited`, `append_features` and `prepend_features` per definition (gate `hookDefinition`, `HOOK_DEFINITION_NAMES` in `packages/parity/lib/ruby-conventions.ts`). A module hook is expected as the symbol-keyed `[included]`, `[extended]` or `[inherited]` member from `@blazetrails/ruby-compat/include`, and `respond_to?` as `isRespondTo`. A unit whose definitions do not all match is exempt until its misses are converged. These Rails units are:

- activerecord: `inherited` in `attribute_methods.rb`, `attribute_methods/primary_key.rb`, `base.rb`, `core.rb`, `enum.rb`, `inheritance.rb`, `locking/optimistic.rb`, `migration.rb`, `model_schema.rb`, `persistence.rb`, `reflection.rb`, `relation/delegation.rb`; `method_missing` in `connection_adapters/abstract/connection_pool.rb` and `migration/command_recorder.rb`; `included` in `connection_adapters/abstract/query_cache.rb`.
- activemodel: `inherited` in `api.rb`, `attribute_methods.rb`, `naming.rb`, `serializers/json.rb`, `translation.rb`, `validations.rb`; `included` in `type/serialize_cast_value.rb`.
- activesupport: `included` in `actionable_error.rb`, `callbacks.rb`, `configurable.rb`, `rescuable.rb`, `testing/constant_lookup.rb`, `testing/isolation.rb`; `inherited` in `configurable.rb`; `extended` in `deprecation/proxy_wrappers.rb` and `lazy_load_hooks.rb`; `method_missing` in `ordered_options.rb`; `method_missing` and `respond_to_missing?` in `array_inquirer.rb` and `string_inquirer.rb`.
- actioncontroller: `inherited` in `metal.rb`, `metal/parameter_encoding.rb`, `metal/params_wrapper.rb`, `metal/rendering.rb`, `railties/helpers.rb`.
- abstractcontroller: `inherited` in `base.rb` and `helpers.rb`.
- actionview: `inherited` in `layouts.rb` and `test_case.rb`.

`Trailtie[inherited]`, `Engine[inherited]` and `Application[inherited]` (`packages/trailties/lib/trailtie.ts`, `engine.ts`, `application.ts`) are the converged shape for a class; `DescendantsTracker.registerSubclass` fires the hook when trails first learns of the subclass. Several of the names above are listed because an included module's `inherited` is flattened onto its includers, so one port may clear more than one.

## Acceptance criteria

- [ ] Each definition above is scored against its trails port. One with no JS form, under a section already ratified in `docs/porting/` or a package `CLAUDE.md` ("`inherited` is deferred to own-property memo guards"), is a scoped skip with a `PERMANENT:` reason citing that section.
- [ ] `hookDefinition` is removed from the `exempt` of `packages/{activerecord,activemodel,activesupport,actionpack,actionview}/parity.config.ts` and from the pinned set in `packages/parity/test/config.test.ts`.
- [ ] No `parity:api` figure of these units drops.
