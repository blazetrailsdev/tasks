---
title: "Keep the Symbols of an enum's validate: options in scaffolded models"
status: done
updated: 2026-12-26
rfc: "0263-app-parity-for-rails-apps"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#11903
claim: "2026-12-26T22:15:00Z"
assignee: "scaffold-enum-validate-symbols"
blocked-by: null
closed-reason: null
---

## Context

`pairs` in `packages/app-parity/lib/extract-ruby-app.rb` tags a Symbol option
with a colon where Rails resolves it (`RESOLVED`), but only for the validation
macros and `with_options`. `enum` is left out so that its values stay bare, and
that also leaves out its `validate:` hash.

Rails splats that hash into `validates_inclusion_of`
(`activerecord/lib/active_record/enum.rb:282-284`; trails
`packages/activerecord/lib/enum.ts:299`), so `message: :bad` there names an I18n
key (`activemodel/lib/active_model/error.rb:64`). `trails-parity scaffold` writes
`message: "bad"`, a literal message. The report strips colons
(`camelized` in `packages/app-parity/lib/models.ts`), so it does not flag this.

Converged shape: `enum :state, %w[ a b ], validate: { message: :bad }` is written
as `this.enum("state", ["a", "b"], { validate: { message: ":bad" } })`.

trails#11903 also trimmed `packages/app-parity/test/scaffold.test.ts` for size:
the stub assertion only checks the `<ruby file>:<line>` string, and the
`t.check_constraint` line of the schema fixture is gone.

## Acceptance criteria

- `RESOLVED` applies to the nested `validate:` hash of `enum`, inherited from
  `with_options` or not, and never to the enum's values. A test pins both.
- `scaffold.test.ts` asserts a whole stub: its signature and its
  `throw new NotImplementedError("<ruby file>:<line>")` body.
- The schema fixture has a `t.check_constraint` again, and still scores 100%.
