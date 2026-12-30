---
title: "The dead-port gate skips a package's temporary build directories"
status: in-progress
updated: 2026-12-30
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12047
claim: "2026-12-30T00:15:39Z"
assignee: "dead-port-gate-caches-its-parse-per-file"
blocked-by: null
closed-reason: null
---

## Context

The dead-port gate lists every `.ts` file under the package trees and then reads each one (`packages/parity/lib/api-compare/lint-dead-ports.ts:491`, the `walkTsFiles` / `readFile(file, "utf8")` pair). A file deleted between the two steps ends the process with an unhandled `ENOENT`.

`packages/trailties/test/generators/trails/scaffold/scaffold-generator.trails.test.ts:118` builds an app in `packages/trailties/tmp-scaffold-build-XXXXXX` and removes it. When that test ran beside `pnpm parity:changed --full` on trails#11960, the gate failed for seven unrelated packages with:

`ENOENT: no such file or directory, open '.../packages/trailties/tmp-scaffold-build-nwn3XL/blog/.trails/.views-HthuH4/layouts/application.html.tse.ts'`

The walk also counts such a leftover directory as package source: its files are read as users of a port, which can hide a dead one.

There is no Rails counterpart: this is repo tooling.

## Acceptance criteria

- [ ] The gate reads no file under a package's `tmp-*` build directory, for `.ts` sources and for `.tt` / `.tse` templates.
- [ ] A test puts a `tmp-*` directory holding an import of a port in a package tree and shows the port is still reported dead.
- [ ] An unreadable file elsewhere in the tree still fails the gate.
