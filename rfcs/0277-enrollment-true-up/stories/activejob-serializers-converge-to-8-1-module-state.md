---
title: "activejob-serializers-converge-to-8-1-module-state"
status: in-progress
updated: 2026-12-11
rfc: "0277-enrollment-true-up"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11349
claim: "2026-12-11T13:08:44Z"
assignee: "activejob-serializers-converge-to-8-1-module-state"
blocked-by: null
closed-reason: null
---

## Context

`packages/activejob/lib/serializers.ts:29` declares `mattrAccessor(Serializers, "_additionalSerializers")`, which mirrors an older Rails. In Rails v8.1.4.1, `vendor/rails/v8.1.4.1/activejob/lib/active_job/serializers.rb` has no `_additional_serializers`. It keeps `@serializers` and `@serializers_index` on the module, with `serializers`, `serializers=`, `add_serializers`, `add_new_serializers` and `index_serializers`. `pnpm parity:api:naming-shape --list activejob` labels the row `invented`. trails#11344 found this; there it was the one naming-shape row that the gate pairing could not clear.

## Acceptance criteria

- `Serializers` is ported to the v8.1.4.1 module state (`@serializers` / `@serializers_index` ivar mirrors) and methods, and `_additionalSerializers` is gone.
- The `serializers.ts` row is gone from `pnpm parity:api:naming-shape --list activejob`.
