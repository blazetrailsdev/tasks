---
title: "trails-tsc types an inherited belongsTo nullable by the subclass's table"
status: in-progress
updated: 2027-01-02
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#12222
claim: "2027-01-02T15:52:14Z"
assignee: "rfc-0472-finish-in-one-pr"
blocked-by: null
closed-reason: null
---

## Context

A `belongsTo` reader is typed non-null where the model's foreign key is `null: false`. Since trails#12193 a subclass gets a reader of its own where its foreign key is `null: false` and the superclass's reader is nullable. The other direction is not covered: `renderInheritedBelongsTo` in `packages/activerecord-cli/lib/type-virtualization/synthesize.ts` returns nothing for an association whose superclass's key is already `null: false` (`required.has(call.name)`).

With `zines.author_id` `null: false` and `special_zines.author_id` nullable:

    class Zine extends Base { static { this.belongsTo("author"); } }
    class SpecialZine extends Zine { static { this.tableName = "special_zines"; } }

`await specialZine.author` is typed `Author`, and reads `null` for a row with no author. In Rails the subclass reads its own table: an explicit `self.table_name =` wins over the table `reset_table_name` computes (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/model_schema.rb:293-303`), and the reader returns the association's `target`, `nil` when there is none (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/associations/singular_association.rb:7-15`).

A nullable reader on the subclass does not compile against the non-null reader it inherits (TS2416). trails#12193 accepted that error where the subclass redefines the association itself, since the redefinition breaks the superclass's contract. Here the schema does it, and the author wrote no reader, so the shape needs choosing: type the superclass's reader nullable once a known subclass's key is nullable, or render the nullable reader and let the error stand.

## Acceptance criteria

- [ ] `SpecialZine` above reads `author` as nullable, in `trails-tsc` and the editor plugin, with a row in `virtualize.trails.test.ts` that fails without the fix.
- [ ] A subclass on its superclass's table, and one whose own key is `null: false`, still read non-null.
- [ ] `pnpm test:types:virtualized` covers the generated pair of classes.
