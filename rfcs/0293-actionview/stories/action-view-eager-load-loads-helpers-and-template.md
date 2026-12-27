---
title: "ActionView.eager_load! loads Helpers and Template, in the file that mirrors action_view.rb"
status: draft
updated: 2026-12-27
rfc: "0293-actionview"
cluster: null
packages: ["actionview"]
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`ActionView.eager_load!` is not ported. `vendor/rails/v8.1.4.1/actionview/lib/action_view.rb:110-114`:

```ruby
def self.eager_load!
  super
  ActionView::Helpers.eager_load!
  ActionView::Template.eager_load!
end
```

- `packages/actionview/lib/namespaces.ts:87` extends `ActionView` with `Autoload`, so `ActionView.eagerLoadBang()` answers with the inherited method and loads only `ActionView`'s own eager autoloads (`Base`). It never reaches `Helpers.eagerLoadBang` (`packages/actionview/lib/helpers.ts:57`).
- `ActionView::Template` extends `ActiveSupport::Autoload` with an `eager_autoload` block (`vendor/rails/v8.1.4.1/actionview/lib/action_view/template.rb:8`, `:165`). `packages/actionview/lib/template.ts` declares neither.

`parity:api` does not show the gap, because `vendor/sources.ts` gives actionview no `libEntryFile`, so `action_view.rb` is never read. trails#11914 found and fixed the same shape for `active_model.rb`.

Converged shape: seat `eagerLoadBang` with `Object.defineProperty(ActionView, "eagerLoadBang", …)` in `packages/actionview/lib/action-view.ts`, the file that mirrors `action_view.rb` and already holds `renderTracker`. `packages/activemodel/lib/active-model.ts` is the model.

## Acceptance criteria

- [ ] `ActionView.eagerLoadBang` calls super, then `Helpers.eagerLoadBang`, then `Template.eagerLoadBang`, in `action-view.ts`.
- [ ] `ActionView.Template` answers `eagerLoadBang` and declares the eager autoloads of `template.rb:165`.
- [ ] actionview's `libEntryFile` is `actionview/lib/action_view.rb`, and `pnpm parity:api --package actionview` shows an `action_view.rb` row matched to `action-view.ts` with nothing missing.
- [ ] A test fails if importing the package does not seat the method.
