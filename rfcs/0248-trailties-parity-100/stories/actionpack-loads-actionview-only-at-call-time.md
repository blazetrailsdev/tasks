---
title: "actionpack-loads-actionview-only-at-call-time"
status: draft
updated: 2026-12-08
rfc: "0248-trailties-parity-100"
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

Split from `trailties-boot-loads-actionview-after-activerecord`. Its first half landed: `packages/trailties/lib/trailties/i18n.ts` no longer imports `TranslationHelper`; it reads `ActionView.Helpers.TranslationHelper` at call time inside `onLoad("action_view")`, as `activesupport/lib/active_support/i18n_railtie.rb:83-86` does.

The second half is still open. `packages/trailties/lib/trails.ts:2` imports `./trailties/action-dispatch.js`, which imports the `@blazetrails/actionpack` root. That root loads actionview while the module is evaluated, so actionview loads before `trailties/active-record.ts` loads activerecord. Rails' `action_dispatch/railtie.rb` requires only `action_dispatch`, and in Rails every `ActionView::` name under `action_dispatch/` is read at call time (`middleware/exception_wrapper.rb:31,66,257`, `middleware/host_authorization.rb:123`, `action_dispatch.rb:149-153` inside `on_load(:action_view)`). `debug_view.rb:7-8` and `debug_exceptions.rb:8` are the only files that require `action_view`, and both are autoloaded.

These actionpack files import actionview while the module is evaluated:

- `lib/index.ts:6` (`export * as ActionView`)
- `lib/namespaces.ts:15` (used only inside `onLoad("action_view")`)
- `action-dispatch/middleware/{exception-wrapper,debug-exceptions,host-authorization,debug-view}.ts`
- `action-dispatch/journey/gtg/transition-table.ts`
- `action-controller/{base,metal/helpers,metal/live,metal/etag-with-template-digest}.ts`
- `abstract-controller/rendering.ts`

Converge each one onto a call-time read of the `TopLevel.ActionView` seat. trailties' `action-dispatch.ts` also needs an entry point that does not reach `ActionController::Base`.

## Acceptance criteria

- [ ] Importing `packages/trailties/dist/trails.js` with plain node does not load `@blazetrails/actionview`.
- [ ] `engine_test.rb:567` "i18n files have lower priority than application ones" is ported into `engine.test.ts` and passes.
