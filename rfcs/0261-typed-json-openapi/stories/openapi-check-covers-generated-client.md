---
title: "trails-tsc openapi: --check also compares the generated fetch client"
status: done
updated: 2026-12-01
rfc: "0261-typed-json-openapi"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#10953
claim: "2026-12-01T00:24:56Z"
assignee: "openapi-check-covers-generated-client"
blocked-by: null
closed-reason: null
---

## Context

trails#10949 added `--client`, which writes `app/javascript/api.generated.ts` (`buildOpenapi` in `packages/trails-tsc/lib/plugins/openapi.ts`). `--check` compares only the JSON document, so a stale committed client passes CI.

The user command for this is `bin/trails openapi --check` (RFC 0264
`trails-openapi-command`); `trails build --openapi=check` runs it after the
type check.

## Acceptance criteria

- [ ] `openapi --check --client` fails, naming the file, when the committed `api.generated.ts` differs from the generated one, and writes nothing.
- [ ] Tested in `openapi-check.test.ts`.
