---
title: "bin/trails openapi, and trails build --openapi"
status: in-progress
updated: 2026-12-02
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: follow-ups
packages: [trailties, trails-tsc]
deps: [trails-build-typechecks-and-builds-views-once, views-build-binds-against-virtualized-models]
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11004
claim: "2026-12-02T04:56:39Z"
assignee: "generated-app-build-intermittent-view-ivar-types"
blocked-by: null
---

## Context

OpenAPI is reachable only as `trails-tsc-views openapi [--check] [--client]`
(`packages/trails-tsc/lib/cli.ts`, `plugins/openapi.ts`). RFC § Design,
"CLI" and "OpenAPI". This story coordinates with RFC 0261
`openapi-check-mode` and `openapi-check-covers-generated-client`.

## Acceptance criteria

- [ ] `bin/trails openapi [--output] [--check] [--client]` is a trailties
      command calling `buildOpenapi`.
- [ ] `trails build --openapi[=check]` runs it after a successful check, in
      the same process.
- [ ] `--check` differences exit non-zero.
- [ ] RFC 0261's stories and guide name `bin/trails openapi`.
