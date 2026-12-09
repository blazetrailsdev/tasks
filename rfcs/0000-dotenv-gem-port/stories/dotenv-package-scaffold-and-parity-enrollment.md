---
title: "Scaffold @blazetrails/dotenv with version and MissingKeys, and enroll it in parity"
status: draft
updated: 2026-12-09
rfc: "0000-dotenv-gem-port"
cluster: dotenv-foundation
packages: ["dotenv", "scripts"]
deps: ["dotenv-vendor-gem"]
deps-rfc: []
est-loc: 320
priority: null
pr: null
claim: null
assignee: null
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

Registration points a new package has needed (verify each against `main`, the
parity registries have moved to per-package config under RFCs 0272 and 0280):
`pnpm-workspace.yaml`, root `tsconfig.json` (two references,
`tsconfig.json:148-151` for rqrcode), both alias tables in `vitest.config.ts`
(`:505-506`, `:662-667`), the `ci.yml` lane lists (`.github/workflows/ci.yml:1210`,
`:1530`), and the fixtures `scripts/ci-suite-coverage.test.ts` holds as
verbatim strings.

## Acceptance criteria

- [ ] `packages/dotenv` builds, with `@blazetrails/ruby-compat` as a
      dependency and `@blazetrails/trailties`, `@blazetrails/activesupport` and
      `@blazetrails/rake` as optional peer dependencies
      (`packages/rack-attack/package.json` is the shape).
- [ ] `package.json` `exports` serve `.`, `./load`, `./autorestore`, `./tasks`
      and `./cli` subpaths (the files arrive in later stories; the wildcard
      export rqrcode uses covers them).
- [ ] `NOTICE` names dotenv v3.2.0, its MIT licence and its copyright line from
      the gem's `LICENSE`.
- [ ] `lib/version.ts` and `lib/missing-keys.ts` are ported; `keys.inspect`
      goes through `rbInspect`, so one key reads `["A"]` and two read
      `["A", "B"]`.
- [ ] `vendor/sources.ts` drops `compareApi: false` / `compareTests: false`
      for `dotenv`; `pnpm parity:api` and `pnpm parity:test` both list the
      package, and every guard that enumerates packages is green.
- [ ] `spec/dotenv_spec.rb` maps to `test/dotenv.test.ts` and
      `spec/dotenv/<name>_spec.rb` to `test/<name>.test.ts` (or whatever
      mapping `test-compare` applies to `rack-attack`'s `spec/` tree; state the
      mapping in the PR body so later stories name files the same way).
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
