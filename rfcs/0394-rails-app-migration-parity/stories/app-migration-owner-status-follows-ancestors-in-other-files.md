---
title: "Per-owner status follows ancestors declared in other files"
status: in-progress
updated: 2026-12-28
rfc: "0394-rails-app-migration-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11987
claim: "2026-12-28T14:54:21Z"
assignee: "app-migration-owner-status-follows-ancestors-in-other-files"
blocked-by: null
closed-reason: null
---

## Context

Follow-up to `app-migration-readiness-status-per-owner` (trails#11924). `ownerLacksPort` in `packages/parity/lib/api-compare/compare.ts:4475-4500` decides whether one owner of a shared Ruby name lacks it, and `unportedOwners` (`:7212-7230`) feeds the readiness manifest.

It is given only the entities of the expected TS file (`tsEntities.filter((e) => e.file === expectedTs)`). Its walk over `superclass` and `includes` therefore ends at the first ancestor declared in another file: `own` is empty, `own.every(...)` is true, and the owner is taken as ported. Any class whose superclass or mixin lives in another file is never reported, so `trails-parity --readiness` tells an app author that a method exists where the TS class and all its ancestors lack it.

The comparer already resolves an ancestor to its declaring file elsewhere, with `resolveEntityByDeclaringFile` and the pool from `buildEntitiesByName`, which spans dependency packages. `ancestor-chain-cannot-cross-a-package-boundary` (RFC 0332) is about the inheritance metric's own walk, not this one.

## Acceptance criteria

- [ ] `ownerLacksPort` follows a superclass or mixin declared in another file, and in a dependency package, using the existing resolver rather than a new one.
- [ ] An owner whose whole resolved chain lacks the name on that seat is in `unportedOwners`; one that inherits it is not.
- [ ] An ancestor that cannot be resolved still reads as ported.
- [ ] `parity:api` totals are unchanged for every package.
- [ ] Each newly reported owner is checked against the Rails source, and each real gap has a story.
