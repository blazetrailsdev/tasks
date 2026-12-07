---
title: "Scaffold invokes resource-route once"
status: draft
updated: 2026-12-07
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Reported in the 2026-12-06 hands-on review of <https://blazetrails.dev/playground/> (new app "Trailhead" from the empty starter, scaffold + model generators, edits, console, Database tab, reload). `generate scaffold` prints `invoke resource_route` twice; the second does nothing. Rails' scaffold invokes `resource_route` once (`vendor/rails/v8.0.5.2/railties/lib/rails/generators/rails/scaffold/scaffold_generator.rb`, `resource/resource_generator.rb`) — find why trails invokes it twice. Also the printed namespace is snake_case `resource_route`; per CLAUDE.md "Casing is translated" it should read `resource-route`.

## Acceptance criteria

- [ ] Scaffold output lists `invoke resource-route` exactly once, matching Rails' invocation order
- [ ] A generator test asserts the invoke log
