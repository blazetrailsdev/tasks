---
title: "pagy-sync-javascript-is-declaration-only"
status: draft
updated: 2027-01-02
rfc: "0372-pagy"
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

Once `parity:api` reads a `declare` class property as a declaration without a body (`declare-class-property-is-not-extracted-as-bodyless`, RFC 0492), these names have only a `declare` in the file their Rails file maps to, so they count as declaration-only:

- `packages/pagy/lib/pagy.ts:98` `declare static syncJavascript`

Rails: `vendor/pagy/43.8.9/gem/lib/pagy/deprecated.rb:79` reopens `Configurable`, ported in `packages/pagy/lib/deprecated.ts:113`.

## Acceptance criteria

- [ ] `Pagy.syncJavascript` is credited to the body in `deprecated.ts`.
- [ ] The names leave the `DeclOnly` column of `pnpm parity:api --package pagy`, with no baseline row added.
