---
title: "openapi: import jbuilder's KeyFormatter instead of a local copy (break the trails-tsc/jbuilder build cycle)"
status: blocked
updated: 2026-12-04
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: []
deps:
  - break-trails-tsc-activerecord-cli-reference-cycle
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: "2026-12-04T21:54:47Z"
assignee: "openapi-imports-jbuilder-key-formatter"
blocked-by: "tsc reference cycle trails-tsc→jbuilder→trailties→activerecord-cli→trails-tsc; waits on break-trails-tsc-activerecord-cli-reference-cycle"
closed-reason: null
---

## Context

trails#11102 taught trails-tsc's openapi plugin (`packages/trails-tsc/lib/plugins/openapi.ts`, `jbuilderShape` / `literalKeyFormatter`) to apply a literal jbuilder `key_format!`. It ships a module-private copy of `KeyFormatter` because it can't import `@blazetrails/jbuilder`'s (`packages/jbuilder/lib/key-formatter.ts`). The reason is a build cycle: jbuilder's `build:templates` runs `trails-tsc-views build-templates` (`packages/jbuilder/package.json:33-34`), and jbuilder devDepends on trails-tsc (`:47`). Rails has one `Jbuilder::KeyFormatter` (`vendor/jbuilder/v2.14.1/lib/jbuilder/key_formatter.rb:6-31`).

## Acceptance criteria

- The build cycle is broken: jbuilder's generator templates are built without a dependency edge that requires trails-tsc to build before jbuilder, or trails-tsc can otherwise import `@blazetrails/jbuilder/key-formatter` without needing jbuilder built first.
- `openapi.ts` imports `KeyFormatter` from `@blazetrails/jbuilder`, and the local copy is deleted.
- `packages/trails-tsc/test/plugins/openapi-formats.test.ts` still passes.
