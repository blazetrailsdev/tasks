---
title: "has_one's restrict-with-error locale test sets and reloads its own I18n backend, as Rails does"
status: draft
updated: 2026-12-24
rfc: "0296-activerecord"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Follow-up from trails#11789, which fixed the same leak in the has-many test.

Rails' `test_restrict_with_error_with_locale`
(`vendor/rails/v8.1.4.1/activerecord/test/cases/associations/has_one_associations_test.rb:292-308`)
sets `I18n.backend = I18n::Backend::Simple.new` first, stores the translation
in it, and ends with `I18n.backend.reload!`.

The port (`packages/activerecord/test/cases/associations/has-one-associations.test.ts:511-531`)
stores the translation in the shared backend, and its `finally` calls
`resetI18n()` (`packages/activerecord/test/support/i18n.ts:4`), which replaces
the backend instead of reloading it. Later files in the same fork then run with
the replaced backend.

`packages/activerecord/test/cases/associations/has-many-associations.test.ts:2496-2523`
has the converged shape: save the old backend, `I18n.setBackend(new I18n.Simple())`,
the body, then `await I18n.backend().reloadBang()` and restore the old backend.

`resetI18n()` is also used in `autosave-association.test.ts:2152`, `:2205` and
`:2997`. At the first two, Rails also assigns a new backend in `ensure`
(`autosave_association_test.rb:735`, `:784`), so those lines match Rails.

## Acceptance criteria

- `restrict with error with locale` in `has-one-associations.test.ts` sets a new
  `I18n.Simple` backend before `storeTranslations`, and ends with
  `reloadBang()`, as Rails does.
- `I18n.backend()` is the same object after the test as before it.
