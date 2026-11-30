---
title: "trails-tsc openapi: --check also compares the generated fetch client"
status: draft
updated: 2026-11-30
rfc: "0261-typed-json-openapi"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails#10949 added `--client`, which writes `app/javascript/api.generated.ts` (`buildOpenapi` in `packages/trails-tsc/lib/plugins/openapi.ts`). `--check` compares only the JSON document, so a stale committed client passes CI.

## Acceptance criteria

- [ ] `openapi --check --client` fails, naming the file, when the committed `api.generated.ts` differs from the generated one, and writes nothing.
- [ ] Tested in `openapi-check.test.ts`.
