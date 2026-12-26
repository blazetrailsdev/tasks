---
title: "LookupContext#template_exists? is templateExists, the name its delegators use"
status: draft
updated: 2026-12-26
rfc: "0293-actionview"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Rails has one name here: `LookupContext::ViewPaths` has `alias :template_exists? :exists?` (`vendor/rails/v8.1.4.1/actionview/lib/action_view/lookup_context.rb:146`), and `ActionView::ViewPaths` (`view_paths.rb:11`) and `AbstractRenderer` (`renderer/abstract_renderer.rb:22`) delegate `template_exists?` to it.

trails spells it two ways. `LookupContext#isTemplateExists` (`packages/actionview/lib/lookup-context.ts:362`, `:420`) is behind `templateExists` in `view-paths.ts:129` and `renderer/abstract-renderer.ts:219`. `actionview-template-exists-still-is-prefixed` converged the delegators and left the target. `pnpm parity:api:dead --package actionview --report` lists the pair as advisory.

## Acceptance criteria

- `LookupContext` has `templateExists`, and `isTemplateExists` is gone from every package.
- Both delegators forward to it under the same name.
- `pnpm parity:api:dead --package actionview --report` no longer lists `template_exists?`.
- The `parity:api` match count for actionview does not fall.
