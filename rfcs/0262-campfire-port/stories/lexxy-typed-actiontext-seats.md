---
title: "lexxy-typed-actiontext-seats"
status: closed
updated: 2026-12-06
rfc: "0262-campfire-port"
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
closed-reason: "Converged in trails#11185: lexxy reads the typed actiontext seats directly."
---

## Context

`packages/lexxy/lib/lexxy.ts` and `packages/lexxy/lib/lexxy/engine.ts` (trails#11185) reach
`Tags.ActionText` (`@blazetrails/actionview/namespaces.js`), `ActionText.TagHelper` and
`ActionText.ContentHelper` (`@blazetrails/actiontext`) through `as unknown as` casts, because
those seats are typed loosely: the namespace's `ActionText` slot has no constructor or
`prototype` type, and `ContentHelper.allowedTags` / `allowedAttributes` (Rails' `mattr_accessor`s,
`vendor/rails/v8.0.5.2/actiontext/app/helpers/action_text/content_helper.rb:8-10`) are not
declared on the exported module.

## Acceptance criteria

- actionview's `Tags.ActionText` seat and actiontext's `TagHelper` / `ContentHelper` exports are
  typed with their real classes and `mattr_accessor`s.
- lexxy's `as unknown as` casts on those three are deleted.
