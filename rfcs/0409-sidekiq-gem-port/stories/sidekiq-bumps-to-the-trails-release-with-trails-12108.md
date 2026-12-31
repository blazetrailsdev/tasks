---
title: "Bump sidekiq to the first trails release that contains trails#12108"
status: in-progress
updated: 2026-12-31
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-setup
packages: []
deps: ["extra-surface-allows-the-constructor-paired-with-a-module-includer"]
deps-rfc: []
est-loc: 60
priority: null
pr: sidekiq#22
claim: "2026-12-31T19:29:24Z"
assignee: "sidekiq-bumps-to-the-trails-release-with-trails-12108"
blocked-by: null
closed-reason: null
---

## Context

`sidekiq-iterable-job` has one unmet criterion: `parity api` lists `initialize → constructor` as missing from `job/iterable.rb` (1,050 of 1,051 methods). `package.json` pins `0.1.0-alpha0.21` (2026-12-30), which cannot credit it. Two trails changes are needed:

- trails#12108 (`c57f10d063`), merged on 2026-12-31 after alpha0.21. On alpha0.21 the tag stops `parity api --calls` with `@inlinedFrom was never compared`.
- `extra-surface-allows-the-constructor-paired-with-a-module-includer`. Without it the credited constructor raises an extra-surface mark, and registers here only shrink.

Cutting the release is the operator's step. Once it is on npm, `.github/workflows/trails-release.yml` opens the bump pull request.

Measured on `52730b3` with the parity of trails main at `0a8e7500e3`, the bump also needs:

- the 19 `@missingRailsArgs … CONVERGEABLE call-args-padding-resolves-a-callee-in-an-installed-package` tags in `lib/` removed, since `api:calls:args` reports them as stale (four are in `lib/sidekiq/job/iterable.ts`);
- the `inlinedFrom` mark in `parity/extra-surface-mark.json` tightened from 9 to 0.

The change `sidekiq-iterable-job` then makes, tried on that parity with 1,051 of 1,051 methods and the unit suite, typecheck and lint passing: in `lib/sidekiq/iterable-job.ts`, assign `Base` as a named class expression, `(IterableJob as { Base: unknown }).Base = class Base { … }`, because an unexported `class Base` is not extracted. Turn its seven fields into `declare` fields, assign them in the constructor ahead of the `perform` guard, in the Ruby order, and replace the constructor's `@noRailsEquivalent` with `@inlinedFrom Sidekiq::Job::Iterable#initialize sidekiq/v8.1.8/lib/sidekiq/job/iterable.rb:26-36`.

## Acceptance criteria

- [ ] A `@blazetrails/*` release that contains both trails changes is on npm.
- [ ] Every `@blazetrails/*` version in `package.json` is that release on `main`, with CI green.
- [ ] The stale tags are removed and the `inlinedFrom` mark is tightened.
- [ ] `sidekiq-iterable-job` is unblocked.
