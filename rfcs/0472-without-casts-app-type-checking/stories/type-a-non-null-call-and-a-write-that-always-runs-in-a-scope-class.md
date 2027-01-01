---
title: "Type a non-null call of an optional member of a scope class"
status: in-progress
updated: 2027-01-01
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12176
claim: "2027-01-01T16:51:44Z"
assignee: "a-broadcast-partial-gets-its-record-as-a-typed-local"
blocked-by: null
closed-reason: null
---

## Context

A non-null call of an optional member of a class declared in a scope is typed wider than `tsc` types it, so a valid app gets an error. `class L { g?: () => Page; } return new L().g!();` is `Page | undefined`; `tsc` gives `Page`. Found in review of trails#12155, in the call arm of `readType` in `packages/activerecord-cli/lib/type-virtualization/walker.ts`.

Rails returns whatever the block returned, whatever its class: `vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation.rb:566-572`.

## Acceptance criteria

- [ ] `new L().g!()` is `Page`, and `new L()!.g?.()` stays `Page | undefined`, each with a row in "types a scope by the value each return form gives" in `transitive-extends-walker.trails.test.ts`.
