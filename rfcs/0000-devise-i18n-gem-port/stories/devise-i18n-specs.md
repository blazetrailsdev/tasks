---
title: "devise-i18n: port the fake apps and the three spec files"
status: draft
updated: 2026-12-16
rfc: "0000-devise-i18n-gem-port"
cluster: devise-i18n-tests
packages: ["devise-i18n"]
deps: ["devise-i18n-railtie-and-locales", "devise-i18n-engine-views-and-helper"]
deps-rfc: []
est-loc: 350
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`spec/support/fake_app.rb` (49), `devise_i18n_views_app.rb` (127),
`spec/locale_loading_spec.rb` (3 examples), `spec/views_spec.rb` (per-view,
per-locale examples plus 2 capitalization examples),
`spec/locale_files_spec.rb` (2 examples per locale, `i18n-spec` matchers).
RFC Open questions 3 and 4.

## Acceptance criteria

- [ ] All three spec files ported with their example names; generated examples
      generated the same way over the shipped locales.
- [ ] `'a valid locale file'` and `be_a_subset_of` ported per Open question 3.
