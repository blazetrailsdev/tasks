---
title: "Pre-commit eslint --fix strips casts the TS 7 compiler needs (no-unnecessary-type-assertion at warn)"
status: in-progress
updated: 2026-12-09
rfc: "0125-typescript-7-ground-floor"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#11293
claim: "2026-12-09T14:38:11Z"
assignee: "bump-ts7-nightly-for-typescript-eslint-tsgo-backend"
blocked-by: null
closed-reason: null
---

## Context

`@typescript-eslint/no-unnecessary-type-assertion` is held at `warn` (`eslint.config.mjs:1343`) because the lint chain runs on TypeScript 6 and disagrees with the TS 7.1 compiler about which casts are needed (`no-unnecessary-type-assertion-returns-to-error-on-ts7-lint`, blocked on `bump-ts7-nightly-for-typescript-eslint-tsgo-backend`).

The pre-commit hook still runs `eslint --fix` on every staged file (the lint-staged config, `eslint --fix ${lintable.join(" ")}`), and `--fix` applies a `warn`-level rule's autofix. So staging any file that holds one of those casts strips the cast, and the committed file no longer typechecks. Nothing in the hook reports it; the commit succeeds.

Two import-only PRs had to reshape unrelated code to get a file through the hook:

- trails#11009: `packages/vite-assets/lib/cli.ts`, `klass = klass as typeof Command` became a cast at each of `klass`'s three reads (the autofix left `klass = klass`, which `no-self-assign` then failed).
- trails#11018: `packages/solid-queue/lib/solid-queue.ts` `instrument`, the `as never` on `Notifications.instrument(...)`'s return was stripped, leaving TS2719 at `:114`; the return type was respelled `ReturnType<typeof Notifications.instrument<T>>` on the implementation and on the published signature so no cast is needed.

`@typescript-eslint/no-unnecessary-type-assertion` also has no `--fix-type` class of its own to exclude, so the hook has to name the rule.

## Acceptance criteria

- [ ] The pre-commit hook no longer applies `@typescript-eslint/no-unnecessary-type-assertion`'s autofix while the rule is held at `warn` (for example `eslint --fix --rule '@typescript-eslint/no-unnecessary-type-assertion: off'` in the lint-staged command, or the rule's fixer disabled in `eslint.config.mjs`). The rule still reports in `pnpm lint`.
- [ ] Staging and committing a whitespace-only change to a file that holds a TS 7-required cast (for example `packages/activerecord/lib/relation/predicate-builder.ts`) leaves the cast in place and `pnpm typecheck` green.
- [ ] The exclusion is removed by `no-unnecessary-type-assertion-returns-to-error-on-ts7-lint` when the rule returns to `error`; that story's acceptance criteria name it.
