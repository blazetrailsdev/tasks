---
title: "Type tests cover the port's public API as an app sees it"
status: in-progress
updated: 2027-01-01
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-closeout
packages: ["sidekiq"]
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: sidekiq#24
claim: "2027-01-01T11:51:14Z"
assignee: "sidekiq-type-tests-cover-the-public-api"
blocked-by: null
closed-reason: null
---

## Context

The port has one type test. `test/consumer/active-job.ts` (sidekiq repository) compiles against the built package, as an app would, but covers only the Sidekiq options on an Active Job class. No file uses `expectTypeOf` or `@ts-expect-error`, so a return type that turns into `any`, or a mistake that stops being rejected, fails nothing.

The unit tests are type-checked, but against `lib/` and not the built declarations.

trails has `packages/*/dx-tests/**/*.test-d.ts`, which `pnpm test:types` runs through Vitest's typecheck mode (`vitest.dx-tests.config.ts` in trails). They resolve each package through its `exports` to the declarations `pnpm build` wrote. `packages/globalid/dx-tests/readme.test-d.ts` is a small example.

## Acceptance criteria

- [ ] `dx-tests/**/*.test-d.ts` in the sidekiq repository import only `@blazetrails/sidekiq` and other published packages, and compile against the built declarations.
- [ ] They cover each TypeScript example in `README.md`.
- [ ] They assert, with `expectTypeOf`, the argument and return types of: `Job.Base` with `performAsync`, `performIn`, `performAt`, `performBulk`, `performInline` and `set`; `IterableJob.Base`; `Client.push` and `pushBulk`; `Sidekiq.configureServer` and `configureClient`; and a client and a server middleware.
- [ ] `@ts-expect-error` cases cover mistakes the types reject today, such as an unknown class in place of a job, or an option of the wrong type. None asserts that a wrong `perform` argument is accepted: `sidekiq-perform-async-takes-the-types-of-perform` changes that.
- [ ] A command runs them, and CI runs it on every PR. The PR links a run where a deliberately widened return type fails it.
- [ ] `test/consumer` is folded into `dx-tests`, or the PR says why both are needed.
