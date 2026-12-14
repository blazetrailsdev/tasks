---
title: "use-fixtures cache pre-fill hides FixtureClassNotFound for a class-less fixture set"
status: draft
updated: 2026-12-02
rfc: "0189-activerecord-surfaced-deviations"
cluster: null
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Rails' fixture accessor always calls `fixture.find`
(`vendor/rails/v8.0.5.2/activerecord/lib/active_record/test_fixtures.rb`'s
`access_fixture`), and `Fixture#find` raises `FixtureClassNotFound` for a set with no
model class (`vendor/rails/v8.0.5.2/activerecord/lib/active_record/fixtures.rb`,
`raise FixtureClassNotFound, "No class attached to find."`). So
`InvalidTableNameFixturesTest` is just `funny_jokes(:a_joke)` inside `assert_raise`
(`vendor/rails/v8.0.5.2/activerecord/test/cases/fixtures_test.rb:1174-1185`).

trails' test support pre-fills the fixture cache in `rootTestCase`'s `beforeSetup`
(`packages/activerecord/test/support/use-fixtures.ts:109-114`):
`cache[label] = fixtureSet.modelClass ? await fixture.find() : fixture.toHash()`. For a
class-less set the accessor then answers the cached hash and never reaches `find`, so
the raise is hidden. The port in trails#10990 has to pass `forceReload: true`
(`funnyJokes("a_joke", true)`) to reach Rails' raise, and `JoinTableAccessor` gained a
`(name, forceReload: true)` overload for it. The `funnyJokes` registry entry is also
spelled `joinTable: "funny_jokes"` (`test/support/fixtures-registry.ts`) although it is
not a join table, because that is the only class-less entry kind.

## Converged shape

A class-less set's accessor reaches `Fixture#find` as Rails' does and raises
`FixtureClassNotFound`; join-table rows are read some other way than through the cache
pre-fill (a `fixture.toHash()` reader, or `self().fixture(...)`), and the registry has a
class-less entry kind that is not named `joinTable`.

## Acceptance criteria

- [ ] `InvalidTableNameFixturesTest` "raises error" is `funnyJokes("a_joke")` with no
      reload argument, and the `forceReload` overload on `JoinTableAccessor` is removed.
- [ ] Tests that read join-table fixture rows stay green.
