---
title: "activerecord: design the camelizeDbColumns preference and one naming rule for generated attribute methods"
status: blocked
updated: 2026-12-01
rfc: "0296-activerecord"
cluster: null
packages: ["activerecord", "activemodel"]
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: "2026-12-01T13:33:35Z"
assignee: "activerecord-port-fixtures-test-remaining-excluded-cases"
blocked-by: "operator decision: camelizeDbColumns design and the generated attribute-method naming rule (incl. predicates) are the operator's to rule on"
closed-reason: null
---

## Context

Owner ruling, 2026-10-08 (blocked-story triage, decision 10): trails uses
camelCase for JS conformance, Rails tables are typically snake_case, and the
user chooses. There is to be a `camelizeDbColumns` preference, set on the
application's base model and overridable on models beneath it, camelCase by
default.

Today a snake_case column keeps its name verbatim as the JS property
(`author_name`), and the generated attribute methods follow no single rule:
`title?` as a quoted literal, `titleChanged` bare camel, `isSavedChangeToTitle`
with the is-prefix, `author_nameChanged` and `isSavedChangeToAuthor_name` for a
snake_case attribute. Rails' patterns are
`vendor/rails/v8.1.4.1/activemodel/lib/active_model/attribute_methods.rb:476-493`.
`attribute-method-pattern-drops-camel-joined-recasing` measured about 400 call
sites behind any uniform rule (146 `*Changed`, 115 `*BeforeTypeCast`,
75 `*ForDatabase`, 27 `*PreviouslyChanged`, 16 `isSavedChangeTo*` /
`isWillSaveChangeTo*`).

Predicates are ruled on: a generated attribute predicate is `has*` (`title?` is
`hasTitle`), a getter (`docs/porting/naming-shape.md` rule 1, 2026-10-26). No code
on trails main names `camelizeDbColumns` yet. Checked against trails `296bd62ad9` on 2026-12-28.

## Acceptance criteria

- A design for `camelizeDbColumns`: where it is declared, how a subclass
  overrides it, and what it changes: the attribute reader and writer names, the
  generated attribute-method names, `attributes` / `serializable_hash` keys,
  and the generated model typings.
- The design states one Ruby-name to TS-name rule for generated attribute
  methods, keeping `has*` for predicates, and how `method_missing` / `respond_to?` map a
  TS name back to the Rails pattern.
- The rename is split into per-suffix stories, and
  `attribute-method-pattern-drops-camel-joined-recasing` is re-cut against it.
