---
title: "gem-packages-lint-drift-redundant-casts"
status: draft
updated: 2026-12-13
rfc: "0154-ruby-compat-surfaced-deviations"
cluster: null
packages:
  - "redis"
  - "nokogiri"
  - "connection-pool"
  - "dalli"
  - "devise"
  - "pagy"
  - "listen"
  - "parity"
  - "solid-queue"
  - "activesupport"
  - "activerecord"
  - "actionpack"
  - "actionview"
  - "activejob"
  - "actionmailer"
  - "actioncable"
  - "browser-runtime"
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Follow-up to `main-lint-drift-redundant-casts-and-unused-disables`, which cleared its 20 named
files. A per-package `pnpm exec eslint` run at `dacef3922d` still
reports `@typescript-eslint/no-unnecessary-type-assertion` in these files. They were left out for
PR size: `redis/lib/distributed.ts` alone is about 200 changed lines.

- `packages/redis/lib/distributed.ts` (100), `lib/client.ts`, `lib/commands/{hashes,lists,sorted-sets}.ts`, `test/redis/fake-server.trails.test.ts`
- `packages/nokogiri/lib/html5/document.ts`, `lib/xml/node/parse5.ts` (5), `lib/xml/xpath-context.ts`
- `packages/connection-pool/lib/connection-pool.ts`, `test/connection-pool.test.ts`
- `packages/dalli/lib/client.ts` (2), `packages/devise/test/integration/rememberable.test.ts`, `packages/pagy/test/method.trails.test.ts`
- `packages/listen/lib/event/{processor,queue}.ts`, `lib/monotonic-time.ts`
- `packages/parity/lib/api-compare/baseline-json.ts`, `lib/config.ts`, `test/api-compare/{baseline-json,scoped-dep-packages}.test.ts`, `test/package-summary.test.ts`
- `packages/solid-queue/lib/processes/supervised.ts`

- `packages/activesupport/lib/core-ext/range/compare-range.ts` (2), `lib/cache/{redis-cache-store,serializer-with-fallback}.ts`, `lib/messages/serializer-with-fallback.ts`
- `packages/activerecord/lib/connection-adapters/abstract-mysql-adapter.ts`, `lib/relation/predicate-builder/association-query-value.ts`, `test/cases/associations/deprecation.test.ts`, `test/models/bulb.ts`
- `packages/actionpack/lib/action-controller/{api,base}.ts`, `packages/actionview/lib/base.ts`, `packages/activejob/lib/base.ts`, `packages/actionmailer/lib/rescuable.ts`
- `packages/actionpack/test/action-controller/controller/parameters/parameters-permit.test.ts`, `test/action-dispatch/dispatch/routing/custom-url-helpers.test.ts` (unused `eslint-disable`)
- `packages/actioncable/lib/subscription-adapter/redis.ts`, `test/subscription-adapter/redis.test.ts`, `packages/browser-runtime/lib/expo-sqlite-sqljs.ts`

`eslint --fix` on all of them was tried and typechecks, with one exception:
`connection-pool.test.ts:31` needs its destructuring annotated
(`const { increment = 1 }: { increment?: number } = ...`) once the cast is gone.

Trap: run eslint against a settled `pnpm build`. While `dist` is being rewritten, the rule reports
false positives. The rule's "type arguments for this generic call" message on
`extractOptionsBang(x) as StoreOptions` is wrong advice: the suggested form does not typecheck.

## Acceptance criteria

- `pnpm exec eslint` over the files above reports no redundant assertion the autofix covers.
- `pnpm typecheck` passes, with no behavior change.
