---
title: "channel-base-internal-methods-has-no-body"
status: draft
updated: 2027-01-02
rfc: "0288-actioncable"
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

- `packages/actioncable/lib/channel/base.ts:77` `declare protected static internalMethods`

Rails: `vendor/rails/v8.1.4.1/actioncable/lib/action_cable/channel/base.rb:159` defines `internal_methods` as `super`, over `channel/callbacks.rb:77`. trails has the `callbacks.ts` body only.

## Acceptance criteria

- [ ] `Channel.Base` defines `internalMethods` and calls `super`, as Rails does.
- [ ] The names leave the `DeclOnly` column of `pnpm parity:api --package actioncable`, with no baseline row added.
