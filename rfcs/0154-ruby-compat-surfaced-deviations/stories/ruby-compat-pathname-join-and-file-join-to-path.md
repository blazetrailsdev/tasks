---
title: "Port LoadAllFixturesWithPathnameTest now that File.join takes a Pathname"
status: draft
updated: 2026-12-07
rfc: "0154-ruby-compat-surfaced-deviations"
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
(`vendor/rails/v8.0.2/activerecord/test/cases/fixtures_test.rb:1263-1273`) sets
`fixture_paths = [Pathname.new(FIXTURES_ROOT).join("all")]` and calls
`fixtures :all`. It is the one `LoadAllFixtures*` case still excluded in
`scripts/parity/unported-files/unscoped.ts:134`; the String and Array variants
are live in `packages/activerecord/lib/fixtures.test.ts`.

The `Pathname` half has landed: `Pathname#join`, `#+` (`plusOp`) and
`#absolute?` are ported (`packages/ruby-compat/lib/pathname.ts:155-224`,
trails#8937; `vendor/ruby/v3.3.11/ext/pathname/lib/pathname.rb:233,356-427`).

What remains is `File.join`. `TestFixtures::ClassMethods#fixtures` calls
`::File.join(path, "{**,*}/*.{yml}")`
(`vendor/rails/v8.0.2/activerecord/lib/active_record/test_fixtures.rb:57-71`)
with the `Pathname` from `fixture_paths`. MRI's `rb_file_join`
(`vendor/ruby/v3.3.11/file.c:5013`) converts each component with
`rb_get_path`, so anything answering `to_path` joins. ruby-compat's
`File.join` takes `FileJoinArg = string | readonly FileJoinArg[]`
(`packages/ruby-compat/lib/file.ts:67`) and has no `toPath` arm.

## Converged so far

Checked against trails `5cb66df290` on 2026-12-14.

- `File.join` takes anything answering `toPath`: `FileJoinArg` includes `PathLike` and `rbFileJoin` calls `rbGetPath` (`packages/ruby-compat/lib/file.ts:58`, `:86`). `File.join(new Pathname("/a"), "b")` is `"/a/b"`.
- `LoadAllFixturesWithPathnameTest` is still excluded, now at `parity/unscoped.ts:39`. Its `reason` says `Pathname` has no `#join` and `File.join` takes no `Pathname`; both are out of date.

## Acceptance criteria

- [ ] `LoadAllFixturesWithPathnameTest` "all there" is ported in `packages/activerecord/test/cases/fixtures.test.ts`, beside the String and Array variants, with Rails' body.
- [ ] Its entry in `parity/unscoped.ts` is deleted.
