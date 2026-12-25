---
title: "The yaml import guard exempts parity by name"
status: in-progress
updated: 2026-12-25
rfc: "0408-redis-client-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: trails#11846
claim: "2026-12-25T02:45:37Z"
assignee: "redis-client-vendor-and-package-skeleton"
blocked-by: null
closed-reason: null
---

## Context

`scripts/test-deps/yaml-optional-dependency.test.ts:253-254` ("is imported for its values only by psych-yaml.ts") skips every package that lists `yaml` in `dependencies`. trails#11812 added the skip because publishing `@blazetrails/parity` put it in `LIBS`, and `packages/parity/lib/engine/bench/stack.ts:12` imports `yaml` for its value.

Only parity needs the exemption: `browser-runtime` also depends on `yaml`, but it is private and so not in `LIBS`. As written, adding `yaml` to the `dependencies` of a package such as activerecord would silently turn the guard off for that package.

This is trails tooling with no Rails counterpart. Found in review of trails#11812.

## Acceptance criteria

- The guard exempts `parity` by name, and no other package.
- A package that adds `yaml` to its `dependencies` and imports it for its value still fails the guard.
- `pnpm vitest run scripts/test-deps/yaml-optional-dependency.test.ts` passes.
