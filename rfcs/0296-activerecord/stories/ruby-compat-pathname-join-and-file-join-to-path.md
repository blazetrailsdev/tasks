---
title: "Port LoadAllFixturesWithPathnameTest now that File.join takes a Pathname"
status: draft
updated: 2026-12-07
rfc: "0296-activerecord"
cluster: null
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`LoadAllFixturesWithPathnameTest#test_all_there`
(`vendor/rails/v8.1.4.1/activerecord/test/cases/fixtures_test.rb:1284-1294`) sets
`fixture_paths = [Pathname.new(FIXTURES_ROOT).join("all")]` and calls
`fixtures :all`. The String and Array variants are live in
`packages/activerecord/test/cases/fixtures.test.ts`.

Everything it needs is ported: `Pathname#join`
(`packages/ruby-compat/lib/pathname.ts`), and `File.join` takes anything that
answers `toPath` (`packages/ruby-compat/lib/file.ts`). The test is still excluded
at `parity/unscoped.ts:27-36`, with a reason that says neither exists. Checked against trails `296bd62ad9` on 2026-12-28.

## Acceptance criteria

- [ ] `LoadAllFixturesWithPathnameTest` "all there" is ported in
      `packages/activerecord/test/cases/fixtures.test.ts`, beside the String and
      Array variants, with Rails' body.
- [ ] Its entry in `parity/unscoped.ts` is deleted.
