---
title: "Scaffold @blazetrails/solid-errors with its version and enroll it in parity"
status: draft
updated: 2026-12-09
rfc: "0000-solid-errors-gem-port"
cluster: solid-errors-foundation
packages: ["solid-errors"]
deps: ["solid-errors-vendor-gem"]
deps-rfc: []
est-loc: 350
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC §1 and open question 3. Creates `packages/solid-errors` on the shape of
`packages/solid-cable` (`package.json`, `NOTICE`, `parity.config.ts`,
`tsconfig.json`, `tsconfig.test.json`, `lib/`, `test/`). A scaffold with no
ported code is an empty stub, so this story ports the one file nothing else
depends on, and the namespace object the rest hangs from:

- `vendor/solid_errors/v0.9.1/lib/solid_errors/version.rb:3-5` —
  `SolidErrors::VERSION = "0.9.1"`.
- `vendor/solid_errors/v0.9.1/test/solid_errors_test.rb:6-8` —
  `test_that_it_has_a_version_number`. The file's second test,
  `test_default_base_controller`, arrives with
  `solid-errors-application-controller-and-page`.

Registration points are found by following every place `solid-cable` is named
outside `packages/solid-cable`. On 2026-12-09 that was: root `tsconfig.json`,
`vitest.config.ts`, `eslint.config.mjs`,
`eslint/no-bare-ruby-compat-import.json`, `.github/workflows/ci.yml`, the
enrollment lists in the root `parity.config.ts` (`protocolDefinition`,
`protocolCall`, `rubyCompatCalls`, `namingShape`, `callArgsNaming`),
`packages/parity/lib/api-compare/{constant-table,class-paths,naming-taxonomy}.ts`,
`packages/parity/lib/test-compare/compare.ts`, `LICENSES.md`, `README.md`,
`.gitignore`, and the two `dx-tests` tsconfigs under `packages/activerecord`.
Re-run the grep when claiming; do not trust this list.

## Acceptance criteria

- [ ] `packages/solid-errors` builds. Regular `dependencies` follow the
      gemspec (`solid_errors.gemspec:23-29`): actionpack, actionview,
      activerecord, activesupport, trailties, plus ruby-compat.
      `@blazetrails/actionmailer` and `@blazetrails/activejob` are optional
      peers and dev dependencies (RFC §1).
- [ ] `package.json` has solid-cable's three-entry `exports`, a `mirrors`
      entry for `solid_errors` at `v0.9.1` with the SHA, and a `build` script
      that will build `app/views` and the generator templates once they exist
      (`packages/actionmailbox/package.json`'s `build:templates` is the
      model). Until a template exists the script does not reference a missing
      directory.
- [ ] `lib/version.ts` and `lib/solid-errors.ts` are ported: the `SolidErrors`
      plain-object namespace holding `VERSION`, seated on `TopLevel`. The
      package entry imports nothing under `app/` (RFC §4).
- [ ] The layout for the gem's `app/` files is the one RFC open question 3
      settles on, and `vendor/sources.ts`' `extraLibPaths` matches it. The PR
      body states which.
- [ ] Every registration point found by the grep in Context is made, and
      `pnpm vitest run scripts/ci-suite-coverage.test.ts` passes.
- [ ] `vendor/sources.ts` drops `compareApi: false` / `compareTests: false`
      for `solid_errors`; `pnpm parity:api` and `pnpm parity:test` both list
      the package, and every guard that enumerates packages is green.
- [ ] `NOTICE` names solid_errors v0.9.1, its MIT licence and its copyright
      line, and the three upstream projects the gem says it adapted code from:
      honeybadger-ruby (`sanitizer.rb:2`, `backtrace.rb:2`,
      `backtrace_line.rb:2`), pagy (`application_controller.rb:8`) and
      email_error_reporter (`error_mailer.rb:2`).
- [ ] `LICENSES.md` gains the `@blazetrails/solid-errors` row beside the
      other Solid packages (solid_errors, v0.9.1, MIT).
- [ ] `test/solid-errors.test.ts` holds `test_that_it_has_a_version_number`
      under its Rails name. The PR body records the test path each of the
      gem's 14 test files maps to under `rubyToConventionTs`
      (`packages/parity/lib/test-compare/compare.ts`), including
      `test/test_backtrace.rb`, which does not end in `_test.rb`.

## Definition of done

A package that builds but is absent from `parity:api` or `parity:test` does
not close this story.

## Verification

```sh
pnpm vitest run scripts/ vendor/ packages/solid-errors
pnpm parity:changed
```
