---
title: "tse-tracker-wildcard-dependency-keeps-a-snake-case-directory"
status: draft
updated: 2026-12-29
rfc: "0293-actionview"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

With ``<%= render `my_things/${x}` %>``, a change to `my-things/_thing.html.tse` does not change the caller's digest, so a cached fragment goes stale. With `my-things/${x}` it does.

`addStaticDependency` (`packages/actionview/lib/dependency-tracker/tse-tracker.ts:109`) translates the directory to kebab-case only in its literal arm. The interpolated arm pushes `my_things/*`, which `WildcardResolver` compares with the kebab-case prefixes of the files on disk, so nothing matches. In Rails (`vendor/rails/v8.1.4.1/actionview/lib/action_view/dependency_tracker/erb_tracker.rb:118`, `add_static_dependency`) both arms push the name as written and it matches the snake_case directory. trails#11999 fixed the literal arm (`tse-tracker-static-dependency-keeps-a-snake-case-directory`); its review found this one.

## Acceptance criteria

- [ ] The wildcard arm of `addStaticDependency` applies the same directory translation as the literal arm, so ``render `my_things/${x}` `` depends on every partial in `my-things/`, as Rails' `"my_things/#{x}"` does for `my_things/`.
- [ ] An interpolated segment stays `*`, and the partial name after the last `/` is treated as in the literal arm.
- [ ] A test changes a partial in a kebab-case directory rendered through an interpolated snake_case path and sees the caller's digest change. It fails without the fix.
