---
title: "mapper-applicable-actions-for-reads-default-actions"
status: in-progress
updated: 2026-12-16
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11494
claim: "2026-12-16T13:29:03Z"
assignee: "mapper-applicable-actions-for-reads-default-actions"
blocked-by: null
closed-reason: null
---

## Context

`Mapper#applicableActionsFor` (`packages/actionpack/lib/action-dispatch/routing/mapper.ts`)
returns hard-coded action lists. Rails' `applicable_actions_for`
(`vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/routing/mapper.rb:1982-1989`)
answers `SingletonResource.default_actions(api_only?)` for `:resource` and
`Resource.default_actions(api_only?)` for `:resources`, so trails ignores
`api_only` when a scope's `only:` / `except:` is filtered for a resource.
Found in review of trails#11489.

## Acceptance criteria

- [ ] `applicableActionsFor` calls `SingletonResource.defaultActions(this.isApiOnly())` / `Resource.defaultActions(this.isApiOnly())` in Rails' `case` order.
- [ ] A test with an api-only route set shows a scope's `except:` filtered against the api-only actions.
