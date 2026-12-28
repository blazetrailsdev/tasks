---
title: "FixtureSet::File#raw_rows: keep YAML Hash rows instead of converting them to plain objects"
status: in-progress
updated: 2026-12-28
rfc: "0469-active-record-silent-wrong-answers"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11988
claim: "2026-12-28T14:18:44Z"
assignee: "0469-active-record-silent-wrong-answers-691b"
blocked-by: null
closed-reason: null
---

## Context

Rails' `FixtureSet::File#raw_rows`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/fixture_set/file.rb:49-57`)
is `data = ConfigurationFile.parse(...)` then
`data ? validate(data).to_a : []`. Nothing touches the rows in between.

trails' `rawRows` (`packages/activerecord/lib/fixture-set/file.ts`) has an extra
loop on the YAML path, added in trails#11417 when `ConfigurationFile.parse`
began answering a ruby-compat `Hash`:

```ts
if (data instanceof Hash) {
  for (const [key, row] of data) {
    if (row instanceof Hash) data.set(key, Object.fromEntries(row));
  }
}
```

It exists because three checks or readers accept a plain object only:

- `validate`'s row test is `!isPlainObject(row)`, where Rails' is
  `Hash === row` (`file.rb:81`).
- `validateConfigRow` tests `isPlainObject(data)`, where Rails' is
  `Hash === data` (`file.rb:60`).
- `Fixture` (`packages/activerecord/lib/fixtures.ts`, `each` / `get` /
  `toHash` / `find`) and `TableRow` (`fixture-set/table-row.ts:83`,
  `table_row.rb:69`) read the row by property.

The method's `@inventedArm if — PERMANENT` receipt was written for the
`registerModule` branch (activerecord CLAUDE.md, "Fixtures load from `.ts`
modules as well as YAML"). It names only the token `if`, so it also covers
these two invented arms, which nothing has ratified.

## Acceptance criteria

- [ ] The row-conversion loop is gone from `rawRows`; its YAML path is
      `ConfigurationFile.parse` followed by `validate(data)` and `to_a`.
- [ ] `validate` and `validateConfigRow` accept a ruby-compat `Hash` row as
      well as a plain object, as `Hash === row` / `Hash === data` do.
- [ ] `Fixture` and `TableRow` read either shape. If they need a plain object,
      the conversion sits where the row enters `Fixture`, not in `File`.
- [ ] The `@inventedArm if` receipt on `rawRows` covers the `registerModule`
      branch only.

## Verification

`pnpm vitest run packages/activerecord/test/cases/fixtures.test.ts packages/activerecord/test/cases/fixture-set/ packages/activerecord/test/cases/encryption/encrypted-fixtures.test.ts`
and `pnpm parity:changed`.
