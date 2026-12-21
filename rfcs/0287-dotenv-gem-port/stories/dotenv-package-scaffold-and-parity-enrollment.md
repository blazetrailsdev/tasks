---
title: "Scaffold @blazetrails/dotenv with version and MissingKeys, and enroll it in parity"
status: in-progress
updated: 2026-12-21
rfc: "0287-dotenv-gem-port"
cluster: dotenv-foundation
packages: ["dotenv", "scripts"]
deps: ["dotenv-vendor-gem"]
deps-rfc: []
est-loc: 320
priority: null
pr: trails#11646
claim: "2026-12-21T00:04:37Z"
assignee: "dotenv-vendor-gem"
blocked-by: null
closed-reason: null
---

## Context

RFC §1. Creates `packages/dotenv` on the shape of the most recent small gem
port, `packages/rqrcode` (`package.json`, `NOTICE`, `parity.config.ts`,
`tsconfig.json`, `tsconfig.test.json`, `typedoc.json`, `lib/`, `test/`). A
scaffold with no ported code is an empty stub, so this story ports the two
files nothing else depends on:

- `vendor/dotenv/v3.2.0/lib/dotenv/version.rb:1-3` — `Dotenv::VERSION`.
- `vendor/dotenv/v3.2.0/lib/dotenv/missing_keys.rb:1-10` — `Dotenv::Error <
StandardError` and `Dotenv::MissingKeys < Error`, whose message is
  `"Missing required configuration #{key_word}: #{keys.inspect}"` with
  `key_word` pluralised when `keys.size > 1`.

Registration points, read from `main` on 2026-12-09 by following every place
`packages/rqrcode` is named outside its own directory:

- root `tsconfig.json`: two `references` entries, the package and its
  `tsconfig.test.json`;
- `vitest.config.ts`: one entry in the subpath alias table
  (`"@blazetrails/rqrcode/"`) and one in the root-specifier alias list
  (`/^@blazetrails\/rqrcode$/`);
- `packages/website/aliases.ts`: one entry;
- `.github/workflows/ci.yml`: the two `packages/…` lists that name
  `packages/rqrcode`, one in the `unit-tests` job and one in the `coverage`
  job's non-AR step;
- `packages/dotenv/parity.config.ts`: one unit, as
  `packages/rqrcode/parity.config.ts` declares its own.

`pnpm-workspace.yaml` needs no entry (`packages/*` is a glob).
`scripts/ci-suite-coverage.test.ts` fails for a package with tests that no
`ci.yml` lane runs, which is what the two `ci.yml` entries satisfy.

Test files follow `rubyToConventionTs`' default branch
(`packages/parity/lib/test-compare/compare.ts:396-430`), the one
`rack-attack` takes (`spec/allow2ban_spec.rb` is
`packages/rack-attack/test/allow2ban-spec.test.ts`,
`spec/acceptance/…_spec.rb` is `test/acceptance/…-spec.test.ts`): the
directory is kept, `_` becomes `-`, and `rails` becomes `trails`. dotenv does
not join the list of packages at `compare.ts:281-290` that strip `_spec`.

## Acceptance criteria

- [ ] `packages/dotenv` builds, with `@blazetrails/ruby-compat`,
      `@blazetrails/trailties` and `@blazetrails/activesupport` as regular
      `dependencies` (RFC §1: dotenv-rails depends on railties). There are no
      optional peers, and `@blazetrails/rake` is not a dependency.
- [ ] `package.json` `exports` is rqrcode's three-entry form: `.` pointing at
      `./dist/dotenv.js` (the entry is `lib/dotenv.ts`, as `lib/dotenv.rb` is
      the gem's; there is no `lib/index.ts`), plus the `./*.js` and `./*`
      wildcards. No subpath is named individually; `./load` and `./autorestore`
      resolve through the wildcard once their files land. There is no `bin`
      entry.
- [ ] Each of the five registration points in Context is made, and
      `pnpm vitest run scripts/ci-suite-coverage.test.ts` passes.
- [ ] `NOTICE` names dotenv v3.2.0, its MIT licence and its copyright line from
      the gem's `LICENSE`.
- [ ] `lib/version.ts` and `lib/missing-keys.ts` are ported, and `lib/dotenv.ts`
      exports the `Dotenv` namespace holding `VERSION`, `Error` and
      `MissingKeys`; `keys.inspect`
      goes through `rbInspect`, so one key reads `["A"]` and two read
      `["A", "B"]`.
- [ ] `vendor/sources.ts` drops `compareApi: false` / `compareTests: false`
      for `dotenv`; `pnpm parity:api` and `pnpm parity:test` both list the
      package, and every guard that enumerates packages is green.
- [ ] The test files are `test/dotenv-spec.test.ts` for `spec/dotenv_spec.rb`
      and `test/dotenv/<name>-spec.test.ts` for `spec/dotenv/<name>_spec.rb`,
      with `rails_spec.rb` at `test/dotenv/trails-spec.test.ts`.
      `packages/parity/lib/test-compare/compare.ts` is not changed.
- [ ] The package's first test is `test/missing-keys.trails.test.ts`, covering
      the singular and plural messages. The spec files arrive with the code
      they cover.
- [ ] `lib/dotenv/cli.rb`, `lib/dotenv/template.rb` and `lib/dotenv/tasks.rb`
      get permanent unported-files rows, each citing the operator ruling of
      2026-12-09 recorded in the RFC's Non-goals, and `spec/dotenv/cli_spec.rb`
      is excluded from `parity:test` the same way. `lib/dotenv-rails.rb`
      (`require "dotenv"`) is the package entry itself and needs no row if
      `parity:api` does not list it; if it does, it gets the same permanent
      row.
- [ ] `spec/fixtures/` is copied to `packages/dotenv/test/fixtures/` byte for
      byte, including `bom.env`'s UTF-8 BOM and the files with no trailing
      newline (`bom.env`, `important.env`).

## Definition of done

A package that builds but is absent from `parity:api` or `parity:test` does not
close this story.

## Verification

```sh
pnpm vitest run scripts/ vendor/ packages/dotenv
pnpm parity:changed
```
