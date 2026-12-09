---
title: "Run the Playground smoke when activerecord-cli's virtualizer or the typescript pin changes"
status: in-progress
updated: 2026-12-09
rfc: "0125-typescript-7-ground-floor"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: trails#11293
claim: "2026-12-09T14:38:11Z"
assignee: "bump-ts7-nightly-for-typescript-eslint-tsgo-backend"
blocked-by: null
closed-reason: null
---

## Context

`.github/workflows/playground.yml`'s `on.pull_request.paths` lists only
`packages/website/playground/**`, `examples/browser-sqlite/**`,
`packages/trailties/lib/generators/**`, `packages/trailties/lib/templates/**` and the
workflow file itself. The playground's type-check worker
(`packages/website/playground/src/host/model-types/virtualizer.ts`) runs activerecord-cli's
built `virtualize` and `parseSchemaTs` and the root `typescript` pin. In trails#11236,
moving to `7.1.1-rc` changed `createSourceFile` to return a `RetainedSourceFile` lease, and
the `using` leases needed a `Symbol.dispose` polyfill in a WebKit worker. The smoke ran only
because that PR also edited files under `playground/`. A PR that changed only
`packages/activerecord-cli/lib/type-virtualization/**` or the typescript pin would not have
triggered it.

## Acceptance criteria

- `playground.yml`'s paths also include `packages/activerecord-cli/lib/type-virtualization/**`,
  `packages/activerecord-cli/lib/tsc-wrapper/schema-ts-parser.ts`, `patches/typescript@*.patch`,
  and the root `package.json` / `pnpm-lock.yaml`, or a narrower filter that still catches a
  typescript version change.
- A PR touching only one of those paths runs both Playground smoke legs.
