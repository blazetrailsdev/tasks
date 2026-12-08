---
title: "Vendor Pagy 43.8.9 and scaffold @blazetrails/pagy"
status: draft
updated: 2026-12-08
rfc: "0000-pagy-kaminari-port"
cluster: pg-core
packages: ["pagy"]
deps: []
deps-rfc: []
est-loc: 650
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC §1, §3. `vendor/sources.ts` entry (tag `43.8.9`), `packages/pagy`, parity enrollment. Port `pagy.rb` (autoloads as lazy imports), `classes/exceptions.rb`, `abilities/configurable.rb`, `helpers/loaders.rb`, `deprecated.rb`, `next.rb`.

## Acceptance criteria

- `pagy_test` (10), `version_test` (11), `exceptions_test` (6), `configurable_test` (12), `loaders_test` (4), `api/{current,next}_test` (20) pass.
