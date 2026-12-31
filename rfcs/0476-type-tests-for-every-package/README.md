---
rfc: "0476-type-tests-for-every-package"
title: "Every package's types meet a quality bar, held by a type test"
status: active
created: 2026-12-28
updated: 2026-12-30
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
  - activerecord-cli
  - trails-tsc
  - paper-trail
  - actiontext
  - activemodel
  - thor
  - activestorage
  - actionmailbox
  - lexxy
  - devise-i18n
  - devise-invitable
  - devise-passwordless
  - devise-security
  - devise-two-factor
  - discard
  - state-machines-activemodel
  - state-machines-activerecord
  - state-machines-audit-trail
  - state-machines-diagram
  - ember-cli-trails
  - omniauth-rails-csrf-protection
  - app-parity
  - strong-migrations
  - activejob
  - activesupport
  - ruby-compat
  - warden
  - omniauth
  - oauth2
  - lograge
  - jbuilder
  - msgpack
  - zeitwerk
  - inertia
  - i18n
  - actioncable
  - "aasm"
  - "state-machines"
  - "html-sanitizer"
clusters:
  - gates
  - package-type-tests
  - type-checker-integration
  - never-types
related-rfcs:
  - "0100-package-size-and-publish-shape"
  - "0242-activerecord-actionpack-type-polish"
  - "0424-devise-gallery-example"
  - "0461-aasm-gem-port"
  - "0472-without-casts-app-type-checking"
priority: 5
---

# RFC 0476 — Every package's types meet a quality bar, held by a type test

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

**Two type checkers exist, and packages use little of them.** `activerecord-cli` ships `trails-tsc`, which reads the calls in a model's static block and types the members they create. `trails-tsc` (the package) builds `.tse` views. Three gaps, checked on trails `main` at `5ea87e5c0d`:

- **Model macros it does not know (ran).** `walker.ts` reads a closed list: attributes, associations, attachments, rich text, scopes, enums, aliases and state machines. A model that calls `hasSecurePassword`, `hasSecureToken`, `storeAccessor`, `delegatedType`, `acceptsNestedAttributesFor` or paper-trail's `hasPaperTrail` gets none of the members those calls create: `account.authenticate(…)` and `post.versions` are errors (TS2339).
- **Views that packages ship are not checked (ran).** 14 packages compile their views with `trails-tsc-views build --in-place`. A view containing `<%= (1 as number).nope() %>` builds and exits 0, because `emitViews` in `build-views.ts` reads diagnostics only when nothing was emitted.
- **The type-test and guide checks run plain `tsc` (read).** Neither sees what `trails-tsc` adds, so neither can test a gem whose API is a model macro. 12 of the 46 READMEs show a class with a static block or a model.

## Design

### The bar

A package meets the bar when all of these hold. The last two apply only to a package with model macros or views:

1. **Its declarations compile in an app.** Every `.d.ts` its `exports` reach compiles with `skipLibCheck: false`, and imports only modules its `package.json` declares. `scripts/package-size/consumer-types.ts` checks this. It ships in trails#11994, so it is a precondition here and not a story.
2. **It has a type test** for the calls its gem's README leads with (see below).
3. **Its README examples compile.**
4. **Its double casts do not rise.**
5. **Its count of members typed bare `unknown` does not rise.**
6. **Members its model macros create are typed by `trails-tsc`**, so an app writes no `declare` for them.
7. **The views it ships type-check.**

The second is the main one that measures quality. The third to fifth stop a package from getting worse.

### What a type test covers

Three to five calls in `packages/<pkg>/dx-tests/*.test-d.ts`, taken from the first examples in the gem's README. One or two are enough for a package that apps do not call directly. For each call:

- **The result type is useful.** Assert it with `expectTypeOf(…).toEqualTypeOf<…>()`. An assertion that the result is `unknown` needs a value Ruby itself does not know, such as a decoded payload.
- **A wrong call is rejected**, with `// @ts-expect-error` and the reason.
- **An async call is typed as a promise**, where the port is async and the gem is not.

A test that only shows valid code compiling does not meet the bar: `unknown` parameters accept everything.

### Rules for every story

- The test reads the built `.d.ts` through the package's `exports`, never `lib/`. An app never sees the source, and the two can differ: `tsc` drops line comments, so a `// @ts-expect-error` that silences the source leaves the declaration broken.
- Fix the declaration in the same PR as the test that found it. If the fix is over the LOC ceiling, file a story for it and leave that one assertion out; the story adds it. The package still comes off the pending list, because the list records only whether a test exists. A package needs at least one passing test to come off.
- Change types only. No new method, no renamed method, no run-time change. A type accepts what the Ruby method accepts, read from the vendored source.
- Never narrow a parameter below what Ruby takes to make a rejection test pass. Choose a call that Ruby rejects as well.

### The pending list

`parity/type-tests-pending.json` names every published package without a type test. A guard fails when a package is in neither place, or in both. The list only shrinks, so a new package cannot merge without a test.

### Counting bare `unknown`

- **What is counted:** the emitted `.d.ts`, as in the figures above, so an inferred `unknown` counts the same as a written one. The gate builds the base ref in a temporary worktree and compares each declaration file on both sides.
- **The receipt:** `@returnsUnknown PERMANENT` in the member's JSDoc, for a value Ruby itself does not know, or `@returnsUnknown CONVERGEABLE <story-id>` for one to fix later. These are the two shapes `docs/parity-gates.md` allows, with no prose. `tsc` keeps JSDoc in the declaration, so the gate reads the receipt there. A receipted member is not counted, so a new port can merge with a correct `unknown`.

### Parameters and casts typed `never`

An audit of every `never` on 2026-12-30 (trails `b4a4ce85df`) found 2,891. Most are correct: functions that throw, conditional types and constraints. Two uses are not, and the `never-types` cluster has them:

- **A callback parameter typed `never`.** `(value: never) => unknown` accepts any callback, but one written without an annotation cannot use its argument. `normalizes("email", { with: (email) => email.trim() })` does not compile. A scan found 75 public methods in 18 packages. Each gets the type its Ruby passes, and a count per declaration file keeps new ones out.
- **`as never` as a double cast.** It discards what `as unknown as` does and no gate counted it. The count covers `lib/` only: 1,259 of the casts that may hide a mismatch (1,517 at most) are in tests, mostly partial mocks and deliberately invalid input. Removing those is not a goal.

The callback stories come first, since an app meets those faults. No story in the cluster waits for another.

### Checking README examples

- **No `any` preamble.** The guide checker declares `user`, `post`, `User` and others as `any`, and a call on `any` checks nothing. READMEs do not get it.
- **Missing names** are declared in a hidden `<!-- typecheck:setup … -->` comment before the block, with real types. The page on npm does not change.
- **A block that does not parse alone**, such as a class-body fragment, takes `<!-- typecheck:skip -->`, as does one that is wrong on purpose. The check prints the number skipped.
- **A list of failing READMEs** lets the checker land before the fixes. It only shrinks.

### Where the type checker comes in

- A type test that declares a model runs under `trails-tsc`; every other test runs under `tsc`. A README block with a model does the same.
- Active Record's own macros are read by the walker. A gem's macro is registered by the gem, through the `trails.modelMacros` entry that `model-type-plugin-registers-gem-class-macros` (RFC 0424) adds, so the walker does not grow a case per gem. `aasm` has its own story in RFC 0461.
- Not every macro needs this. Turbo's `broadcastsTo` and Kaminari's `paginatesPer` create no members named by the call, and a plain declaration already types them.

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

0. **Before activation.** trails#11994 must merge: item 1 of the bar depends on it.
1. **Gates.** `package-type-tests-read-the-built-declarations`, then `guard-every-package-has-a-type-test`. After the first of those, `existing-type-tests-read-the-built-declarations` and `type-tests-with-a-model-run-under-trails-tsc`. After the second of those two, `package-readme-examples-type-check`. In any order: `double-cast-count-covers-every-package`, `bare-unknown-count-per-package`, `packages-declare-types-node`.
   Independent of the gates: `active-record-macros-typed-by-trails-tsc` and `packaged-views-type-check`. `gem-model-macros-registered-with-trails-tsc` waits for the registration story in RFC 0424.
2. **Pilot.** `type-tests-for-pundit-kaminari-and-jwt`. It settles the shape of a test and what one package costs, faults included.
3. **Waves.** trails#12030 covers 100 packages. Its cost was about 25 lines a package, faults included. The other 18 are each in one story, in this order:
   - `type-tests-for-storage-text-mailbox-and-lexxy`
   - `type-tests-for-the-devise-extensions` and `type-tests-for-discard-and-the-state-machine-integrations`, which wait for `gem-model-macros-registered-with-trails-tsc`
   - `thor-class-macros-type-check-in-a-subclass`
   - `type-tests-for-the-command-line-packages`
4. **Lists.** The gates start with a list of packages that fail them. `the-listed-package-readmes-type-check` and `the-listed-packages-views-type-check` empty two. `activejob-perform-later-checks-its-arguments` is a loose type the waves found and did not fix.

## Verification

| Measure                                                     | Now       | Target   |
| ----------------------------------------------------------- | --------- | -------- |
| Published packages without a type test, leaving out tooling | about 121 | 0        |
| READMEs with TypeScript blocks that CI compiles             | 0 of 46   | 46 of 46 |
| Packages whose double casts are held by a gate              | 5         | all      |
| Active Record macros above that `trails-tsc` types          | 0 of 5    | 5 of 5   |
| Packages whose shipped views are type-checked               | 0 of 14   | 14 of 14 |
| Packages whose bare `unknown` count is held by a gate       | 0         | all      |

## Open questions

None. The operator settled both on 2026-12-28:

1. **Every published package outside the tooling list gets a type test**, including one that apps never call directly, such as `raabro`. One or two calls are enough for those.
2. **The five existing `dx-tests` projects move to the built declarations too.** `existing-type-tests-read-the-built-declarations` does it, and reports the time it adds.

## Changelog

- 2026-12-28: initial RFC
- 2026-12-28: settle the `unknown` receipt, the README rules and the pending-list rule; add the wave story and the `trails-tsc` stories
- 2026-12-30: add the `never-types` cluster, from an audit of every `never` type
