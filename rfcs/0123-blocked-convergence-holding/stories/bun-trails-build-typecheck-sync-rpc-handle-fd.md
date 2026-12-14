---
title: "bun-trails-build-typecheck-sync-rpc-handle-fd"
status: blocked
updated: 2026-12-02
rfc: "0123-blocked-convergence-holding"
cluster: null
packages:
  - "trailties"
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11010
claim: "2026-12-02T13:56:39Z"
assignee: "bun-trails-build-typecheck-sync-rpc-handle-fd"
blocked-by: "waiting on an operator decision: rule the trails build type check Node-only under Bun (trails#11010 ships the one-line refusal; the ruling then goes in CLAUDE.md, Runtime facts Node does not expose), or require it to run under Bun"
closed-reason: null
---

## Context

`bin/trails build` type-checks through TypeScript 7's synchronous API. Under
Bun 1.4.5 the check dies before it reads a file:

```text
TypeError: undefined is not an object (evaluating 'stdout._handle.fd')
  at new SyncRpcChannel (typescript@7.1.0-dev/dist/api/syncChannel.js:131:34)
  at new Client (typescript/dist/api/sync/client.js:32:25)
  at new API (typescript/dist/api/sync/api.js:49:23)
  at tsApi (packages/activerecord-cli/lib/type-virtualization/ts-api.ts)
  at parseSchemaTs (packages/activerecord-cli/lib/tsc-wrapper/schema-ts-parser.ts)
  at loadSchemaColumns / typecheck (packages/activerecord-cli/lib/tsc-wrapper/cli.ts)
  at typecheck (packages/trailties/lib/commands/build.ts)
```

`SyncRpcChannel` spawns `tsgo` and reads the child's stdout through the
private `stdout._handle.fd`, which Bun's `child_process` streams do not have.
The views half of the build runs first and succeeds, so `.trails/views` is
written and the command then exits non-zero.

Found while fixing `red-64b4ef38`: `scripts/bun-generated-app-smoke.sh` now
runs `bun bin/trails build --no-check`, because trails#10993 removed the
generated app's `prepare` hook and `bin/trails build` became the only step
that compiles views. Reproduce: run that script's app setup, then
`bun bin/trails build` in the generated app.

## Acceptance criteria

- `bun bin/trails build` (with the type check) exits 0 in a freshly generated
  app, or the operator rules the type check Node-only and `trails build`
  under Bun says so in one line instead of a stack trace.
- `scripts/bun-generated-app-smoke.sh` drops `--no-check` if the check is
  made to run.
