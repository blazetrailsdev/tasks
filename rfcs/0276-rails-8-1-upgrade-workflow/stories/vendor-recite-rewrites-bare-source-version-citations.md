---
title: "vendor:recite rewrites bare <source>/<version>/ citations"
status: done
updated: 2026-12-09
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11302
claim: "2026-12-09T19:01:35Z"
assignee: "body-pins-pins-one-method"
blocked-by: null
closed-reason: null
---

## Context

`pnpm vendor:recite` rewrites `vendor/<source>/<version>/…` citations to the active version, but misses the bare `<source>/<version>/…` form that `@inlinedFrom` values and parity tables use (no `vendor/` prefix). After the v8.1.4.1 flip (trails#11259) these were found by hand, one CI round trip each:

- `packages/parity/lib/api-compare/class-paths.ts` `HOSTED_CLASSES`: nine `rails/v8.0.5.2/.../railtie.rb:N` rows, which red `class-paths --check` ("HOSTED_CLASSES row's vendored site does not define the class"). `I18n::Railtie` moved from `i18n_railtie.rb:9` to `:10`.
- `packages/ruby-compat/lib/include.ts`: `rails/v8.0.5.2/activesupport/lib/active_support/testing/method_call_assertions.rb:63-65`, which is `:64-66` at v8.1.4.1.
- Prose such as `packages/lexxy/parity.config.ts`'s "vendored Rails 8.0.5.2" is a separate case: report it, do not rewrite it.

`packages/parity/test/vendor-citations.test.ts` does not flag the bare form either, so CI is silent until a gate that resolves the path reds.

## Acceptance criteria

- `vendor:recite` and `vendor-citations.test.ts` treat `<source>/<version>/<path>[:lines]` as a citation when `<source>` is a `vendor/sources.ts` name and `<version>` is one of its locked versions, with or without the `vendor/` prefix.
- `@inlinedFrom` values keep their `vendor/`-less shape (`parity:api:inlined:fix` stays their line-span authority).
- A test pins a bare stale citation being flagged and rewritten.
