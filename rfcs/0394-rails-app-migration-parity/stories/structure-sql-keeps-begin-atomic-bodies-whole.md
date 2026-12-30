---
title: "structure.sql keeps a BEGIN ATOMIC function body whole"
status: done
updated: 2026-12-30
rfc: "0394-rails-app-migration-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 25
priority: null
pr: trails#12087
claim: "2026-12-30T21:19:40Z"
assignee: "app-parity-schema-level-applies-app-inflections"
blocked-by: null
closed-reason: null
---

## Context

`sqlStatements` (`packages/app-parity/lib/sql-tokens.ts`) splits a dump at each `;`, except
inside a SQLite `CREATE TRIGGER`, which it keeps whole until `; END`. A PostgreSQL 14+
SQL-standard function body is not quoted either:

```sql
CREATE FUNCTION public.f() RETURNS void
    LANGUAGE sql
    BEGIN ATOMIC
 DELETE FROM public.a;
 DELETE FROM public.b;
END;
```

It is cut at each inner `;`, so one function gives several `unread:` items (`CREATE FUNCTION …`,
`DELETE FROM public.b`, `END`), each counted as not ported. Found in the review of trails#12075.

Rails dumps no functions to `schema.rb`, so one `unread: CREATE FUNCTION …` item is the right
result: the statement is reported once, as a function with a `$$` body is.

## Acceptance criteria

- [ ] A `CREATE FUNCTION` or `CREATE PROCEDURE` with a `BEGIN ATOMIC … END` body, a `CASE … END`
      inside it included, is one `unread:` item, and the statement after it is read as usual.
- [ ] `test/fixtures/structure/postgresql.sql` has such a function with two statements in its body.
