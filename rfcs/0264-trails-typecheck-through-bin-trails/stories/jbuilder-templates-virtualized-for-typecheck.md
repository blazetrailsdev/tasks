---
title: "jbuilder-templates-virtualized-for-typecheck"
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

`.json.jbuilder` templates are bare TypeScript statements against a `json` builder; `JbuilderHandler.call` (`packages/jbuilder/lib/jbuilder-template.ts:314-321`) wraps them at render time. Unlike `.tse` views, no compile step sees them: `virtualizeTse` (`packages/trails-tsc/lib/plugins/tse.ts`) writes a typed stand-in for each `.tse` template (Rails' `compiled_source`, `vendor/rails/v8.0.5.2/actionview/lib/action_view/template.rb:449-492`), and `trails build` / `build-views` emits them per `packages/actionview/CLAUDE.md` § "Templates are precompiled". jbuilder templates therefore never typecheck, and `openapi-responses-from-jbuilder-templates` (trails#11049) documents their responses as untyped.

## Acceptance criteria

- trails-tsc virtualizes each `.json.jbuilder` template into a typed module mirroring `JbuilderHandler.call`'s wrapper: `json` typed as `JbuilderTemplate`, locals bound as `.tse` binds them.
- `trails build` typechecks jbuilder templates; a type error in a template is reported at the template's line.
- The openapi plugin can resolve a template's virtualized module from the program.
- Tests cover a template with locals and one with a type error.
