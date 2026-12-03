---
title: "openapi-jbuilder-inherited-view-prefixes"
status: in-progress
updated: 2026-12-03
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11068
claim: "2026-12-03T22:26:37Z"
assignee: "jbuilder-templates-virtualized-for-typecheck"
blocked-by: null
closed-reason: null
---

## Context

Found in review of trails#11049. `buildOpenapi` (`packages/trails-tsc/lib/plugins/openapi.ts`) collects jbuilder templates only from `app/views/<controller>/`. Rails resolves a template over `_prefixes`, which includes each parent controller's prefix (`vendor/rails/v8.0.5.2/actionview/lib/action_view/view_paths.rb`, `_prefixes` / `local_prefixes`), so `application/show.json.jbuilder` inherited by a subclass controller is missed.

## Acceptance criteria

- Template lookup in the openapi plugin walks the controller's ancestor prefixes in Rails' order.
- A fixture covers a template that only an inherited prefix supplies.
