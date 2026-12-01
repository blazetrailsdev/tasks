---
title: "trails-tsc build --openapi runs the OpenAPI step after the type check"
status: draft
updated: 2026-11-30
rfc: "0000-trails-tsc-one-cli"
cluster: follow-ups
packages: [activerecord-cli, trails-tsc]
deps: [trails-tsc-build-and-dev-subcommands, views-build-binds-against-virtualized-models]
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

OpenAPI is a separate command today (`trails-tsc-views openapi [--check]
[--client]`, `packages/trails-tsc/lib/cli.ts`). A CI pipeline that wants the
committed document checked needs its own script for it. RFC § Design,
"OpenAPI". This story coordinates with RFC 0261 `openapi-check-mode` and
`openapi-check-covers-generated-client`.

## Acceptance criteria

- [ ] `trails-tsc build --openapi[=check]` runs `buildOpenapi` after a
      successful check, in the same process.
- [ ] `--client` is passed through.
- [ ] It exits non-zero on a `--check` difference.
- [ ] With the views package missing, it prints one hint line and exits
      non-zero.
