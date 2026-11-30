---
title: "Make AR ivar mirrors `protected` where no `Host` interface reads them"
status: in-progress
updated: 2026-11-30
rfc: "0208-predicate-and-underscore-naming"
cluster: ar-underscore-burndown
packages: ["activerecord"]
deps: ["rails-private-jsdoc-autofixes-public-ivar-mirrors"]
deps-rfc: []
est-loc: 150
priority: null
pr: trails#10928
claim: "2026-11-30T00:28:34Z"
assignee: "ar-invented-underscore-relation-sync-twins"
blocked-by: null
closed-reason: null
---

## Context

This is the second step of the 2026-10-26 ruling: after the `@internal` autofix, an ivar mirror that no cross-file `Host` interface reads becomes TS `protected`/`private`, which is closer to Ruby. Cut from `pnpm parity:api:naming-shape --list activerecord ivarPublic`.

## Acceptance criteria

- [ ] Every AR ivar mirror not named by a `Host` interface is TS `protected`/`private`.
- [ ] The remainder carry `@internal`, and the AR `ivarPublic` count is 0.
