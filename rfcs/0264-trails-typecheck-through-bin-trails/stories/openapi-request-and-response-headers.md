---
title: "trails-tsc openapi: literal header reads and writes become header parameters"
status: in-progress
updated: 2026-12-03
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: openapi
packages: ["trails-tsc"]
deps: []
deps-rfc: []
est-loc: 100
priority: null
pr: trails#11030
claim: "2026-12-02T23:56:47Z"
assignee: "auto-import-writes-a-default-import-for-a-default-exported-model"
blocked-by: null
closed-reason: null
---

## Context

`packages/trails-tsc/lib/plugins/openapi.ts` emits no header parameters. Request headers an action reads
(`this.request.headers.get("Authorization")`, `X-Signature` on webhooks) and
response headers it sets (`this.response.headers.set("Link", …)` for
pagination, `Location`) are undocumented.

## Acceptance criteria

- A literal-named request header read becomes an `in: header` parameter
  (not required unless the action rejects its absence).
- A literal-named response header set alongside a render is listed under that
  response's `headers`.
- A fixture is covered.
