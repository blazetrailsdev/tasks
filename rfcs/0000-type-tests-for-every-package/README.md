---
rfc: "0000-type-tests-for-every-package"
title: "Every package's types meet a quality bar, held by a type test"
status: draft
created: 2026-12-28
updated: 2026-12-28
owner: "@deanmarano"
packages:
  - scripts
  - parity
  - pundit
  - kaminari
  - jwt
  - activerecord
  - actionpack
  - actionview
  - rack
  - trailties
clusters:
  - gates
  - package-type-tests
related-rfcs:
  - "0100-package-size-and-publish-shape"
  - "0242-activerecord-actionpack-type-polish"
  - "0472-without-casts-app-type-checking"
priority: 5
---

<!-- Unnumbered until merge: `scripts/finalize-rfc.mjs` swaps 0000 for the assigned number at merge. -->

# RFC — Every package's types meet a quality bar, held by a type test

## Summary

CI proves that every package compiles. It does not prove that a package's types help the person who installs it. This RFC defines a quality bar for a package's types, adds the gates that hold it, and brings every published package up to it. The main instrument is a small type test per package, written from the gem's own documented calls.

## Motivation

Measured on trails `main` at `9226071041` (2026-12-28), from the `.d.ts` files a build ships.

**Five packages have type tests.** They are `activerecord`, `actionpack`, `actionview`, `rack` and `trailties`. Leaving out six packages of tooling, about 121 published packages have none. No example app imports about 88 of the 132 public packages by name, so for those nothing in the repo uses the types as an app would.

**The existing gates miss the common fault.** `no-explicit-any` is an error in most of the newer packages, and it works. The looseness is `unknown`, which it does not see. About 5,400 of 69,600 declared members (8%) return or hold bare `unknown`. Among packages with at least 30 members, the highest shares are:

| Package                   | Members that are bare `unknown` | Share |
| ------------------------- | ------------------------------- | ----- |
| `rack-proxy`              | 33                              | 33%   |
| `omniauth-openid-connect` | 51                              | 31%   |
| `turbo`                   | 108                             | 30%   |
| `responders`              | 51                              | 30%   |
| `activejob`               | 169                             | 27%   |
| `actioncable`             | 182                             | 26%   |
| `lexxy`                   | 16                              | 25%   |
| `orm-adapter`             | 9                               | 25%   |
| `jbuilder`                | 31                              | 23%   |
| `devise`                  | 203                             | 20%   |

These counts include protected and internal members. They show where to look; they are not a score.

**A count cannot say which ones are wrong.** `JWT.encode(payload: unknown, …)` is right, because a payload can be anything. `Pundit.policyScope(user, scope)` returns `unknown`, while the controller method of the same name returns `ResolvedScope<T>`. Only someone who writes the call sees the difference.

**Double casts are not counted in most packages.** `blazetrails/no-double-cast` runs in five packages. `lib/` holds 1,388 `as unknown as` across all of them.

**README examples are not compiled.** 46 package READMEs have TypeScript blocks. `pnpm guides:typecheck` reads only `packages/website/docs/guides`.

## Design

### The bar

A package meets the bar when all five hold:

1. **Its declarations compile in an app.** Every `.d.ts` its `exports` reach compiles with `skipLibCheck: false`, and imports only modules its `package.json` declares. `scripts/package-size/consumer-types.ts` checks this. It ships in the trails PR that accompanies this RFC, so it is a precondition here and not a story.
2. **It has a type test** for the calls its gem's README leads with (see below).
3. **Its README examples compile.**
4. **Its double casts do not rise.**
5. **Its count of members typed bare `unknown` does not rise.**

The second is the only one that measures quality. The others stop a package from getting worse.

### What a type test covers

Three to five calls in `packages/<pkg>/dx-tests/*.test-d.ts`, taken from the first examples in the gem's README. One or two are enough for a package that apps do not call directly. For each call:

- **The result type is useful.** Assert it with `expectTypeOf(…).toEqualTypeOf<…>()`. An assertion that the result is `unknown` needs a value Ruby itself does not know, such as a decoded payload.
- **A wrong call is rejected**, with `// @ts-expect-error` and the reason.
- **An async call is typed as a promise**, where the port is async and the gem is not.

A test that only shows valid code compiling does not meet the bar: `unknown` parameters accept everything.

### Rules for every story

- The test reads the built `.d.ts` through the package's `exports`, never `lib/`. An app never sees the source, and the two can differ: `tsc` drops line comments, so a `// @ts-expect-error` that silences the source leaves the declaration broken.
- Fix the declaration in the same PR as the test that found it. If the fix is over the LOC ceiling, file a story and keep the package on the pending list.
- Change types only. No new method, no renamed method, no run-time change. A type accepts what the Ruby method accepts, read from the vendored source.
- Never narrow a parameter below what Ruby takes to make a rejection test pass. Choose a call that Ruby rejects as well.

### The pending list

`parity/type-tests-pending.json` names every published package without a type test. A guard fails when a package is in neither place, or in both. The list only shrinks, so a new package cannot merge without a test.

## Non-goals

- **Zero `unknown`:** much of it is correct. The count is a ratchet, not a target.
- **Faults seen from inside an app:** RFC 0472 has those. A type test here that finds one of its stories links to it.
- **Tooling packages:** `parity`, `app-parity`, `trails`, `tsc-core`, `trails-tsc` and `libxml2-wasm` have no gem API that an app calls.
- **Full API coverage:** three to five calls per package. The ported gem tests cover behavior.

## Alternatives considered

- **A type-coverage percentage per package:** rewards replacing `unknown` with a wrong type, and cannot tell a correct `unknown` from a lazy one.
- **Ban `unknown` in return position by lint:** too many correct uses, so it would fill with exceptions.
- **Rely on the example apps:** they reach about a third of the packages, and they work around bad types with casts.
- **`attw` or `publint`:** they check how a package resolves, not what its types say. The consumer check covers the part that matters to an ESM-only repo.

## Rollout

1. **Gates.** `package-type-tests-read-the-built-declarations`, then `guard-every-package-has-a-type-test`. After the first of those, `existing-type-tests-read-the-built-declarations`. In any order: `package-readme-examples-type-check`, `double-cast-count-covers-every-package`, `bare-unknown-count-per-package`.
2. **Pilot.** `type-tests-for-pundit-kaminari-and-jwt`. It settles the shape of a test and what one package costs, faults included.
3. **Waves.** Written after the pilot, from its measured cost. Suggested order, by how directly an app calls the package:
   - `turbo`, `actioncable`, `activejob`, `actionmailer`, `activestorage`, `stimulus`, `jbuilder`, `activemodel`, `activesupport`
   - `devise` and its extensions, `warden`, `omniauth` and its strategies
   - gems an app adds for one feature: `flipper`, `pagy`, `paper-trail`, `discard`, `strong-migrations`, `state-machines` and its extensions
   - the rest: drivers, parsers and Rack middleware

## Verification

| Measure                                                     | Now       | Target   |
| ----------------------------------------------------------- | --------- | -------- |
| Published packages without a type test, leaving out tooling | about 121 | 0        |
| READMEs with TypeScript blocks that CI compiles             | 0 of 46   | 46 of 46 |
| Packages whose double casts are held by a gate              | 5         | all      |
| Packages whose bare `unknown` count is held by a gate       | 0         | all      |

## Open questions

None. The operator settled both on 2026-12-28:

1. **Every published package outside the tooling list gets a type test**, including one that apps never call directly, such as `raabro`. One or two calls are enough for those.
2. **The five existing `dx-tests` projects move to the built declarations too.** `existing-type-tests-read-the-built-declarations` does it, and reports the time it adds.

## Changelog

- 2026-12-28: initial RFC
