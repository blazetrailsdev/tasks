---
title: "Move three autosave trails tests onto the canonical models"
status: ready
updated: 2026-07-27
rfc: "0296-activerecord"
packages: ["activerecord"]
cluster: null
deps: []
deps-rfc: []
est-loc: 80
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Three tests in `packages/activerecord/test/cases/autosave-association.trails.test.ts` still declare their own model classes, where the canonical models in `packages/activerecord/test/models/` would do:

- `:117-154`, custom validation context on unchanged children: `Widget` and `WidgetOwner`
- `:155-189`, a default `belongs_to` saves a new record and sets the foreign key: `Author` and `Post`
- `:191-228`, a default `belongs_to` validates the new target: `Author` and `Post`

The test at `:229` pairs a primary key that is longer than its foreign key. No canonical model is misconfigured like that, so its own classes stay. The zip-semantics test and the standalone-associations allowlist this story once named are gone.

## Acceptance criteria

- The three tests use canonical models and fixtures.
- Test names do not change.
- `pnpm vitest run packages/activerecord/test/cases/autosave-association.trails.test.ts` passes.
