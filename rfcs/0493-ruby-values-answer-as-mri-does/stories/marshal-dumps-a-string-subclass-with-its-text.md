---
title: "Marshal dumps and loads a String subclass with its text"
status: draft
updated: 2027-01-02
rfc: "0493-ruby-values-answer-as-mri-does"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Marshal.dump` writes an instance of a String subclass as a `T_OBJECT` with its ivars and not its text. `wObject` (`packages/ruby-compat/lib/marshal.ts`) has a `T_STRING` arm only for `typeof obj === "string"` and `Uint8Array`, so a boxed subclass falls to the `tObjectP` arm. `Marshal.dump(Arel.sql("abc"))` holds only `@retryable`, and the loaded `Arel::Nodes::SqlLiteral` is empty.

MRI writes the user class and then the bytes (`vendor/ruby/v3.3.11/marshal.c:1040-1043`, `w_uclass(obj, rb_cString, arg)`, `TYPE_STRING`, `w_bytes`), with the encoding and the other ivars in the surrounding `TYPE_IVAR`. `r_object_for` reads `TYPE_UCLASS` over the `TYPE_STRING` back into the subclass.

`buildWhereClause` wraps every bare string in `Arel.sql`, as Rails does (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation/query_methods.rb:1651-1652`), so a loaded relation loses conditions. With `rt` = `Marshal.load(Marshal.dump(r))`, run in review of trails#12200:

- `rt(Post.where("author_id = 1").where({ type: "Post" })).limit(5)` drops the first condition with no error, so it can answer rows it should not
- `rt(Post.where("author_id = 1"))` gives an empty `WHERE` and raises a syntax error; `having("COUNT(*) > 1")` and `where().not("author_id = 1")` are empty the same way
- `rt(Post.order(Arel.sql("LENGTH(title)")))` drops its `ORDER BY` with no error
- A relation whose `toSql()` ran before the dump loads as `SELECT "posts". FROM "posts"`. The memoized arel's `*` is the likely cause; this was not traced

The converged shape: `wObject` writes `wUclass(obj, String, arg)`, `TYPE_STRING` and the bytes for a String subclass, `hasIvars` counts its ivars beside the encoding, and `rObjectFor`'s `TYPE_UCLASS` arm answers an instance of the subclass holding the decoded text. The boxed String a `_dump` answers keeps its present handling.

## Acceptance criteria

- [ ] `Marshal.load(Marshal.dump(Arel.sql("abc", { retryable: true })))` is a `SqlLiteral` that reads `abc` and keeps `retryable`
- [ ] The dump of a String subclass, with and without an ivar and with non-ASCII text, is byte for byte MRI's, by a row in `packages/ruby-compat/test/marshal.fixtures.rb`
- [ ] Each of the four cases above gives the SQL of the relation it was dumped from, unspawned and spawned
- [ ] `packages/activerecord/test/cases/relation/marshal.trails.test.ts` covers a string `where`, `where().not`, `having`, an `Arel.sql` order, and a relation whose `toSql()` ran before the dump
