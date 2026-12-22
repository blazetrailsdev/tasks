---
title: "devise-i18n: port the fake apps and the three spec files"
status: in-progress
updated: 2026-12-22
rfc: "0386-devise-i18n-gem-port"
cluster: devise-i18n-tests
packages: ["devise-i18n", "vitest-matchers"]
deps: ["devise-i18n-railtie-and-locales", "devise-i18n-engine-views-and-helper"]
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11728
claim: "2026-12-22T22:38:48Z"
assignee: "devise-i18n-specs"
blocked-by: null
closed-reason: null
---

## Context

`spec/support/fake_app.rb` (49), `devise_i18n_views_app.rb` (127),
`spec/locale_loading_spec.rb` (3 examples), `spec/views_spec.rb` (per-view,
per-locale examples plus 2 capitalization examples),
`spec/locale_files_spec.rb` (2 examples per locale, `i18n-spec` matchers).
RFC Open questions 3 and 4: the i18n-spec matchers go into
`@blazetrails/vitest-matchers`, and the fake app omits `OmniAuth::Builder`
(`spec/support/fake_app.rb`), whose view arm is
`devise-i18n-views-spec-omniauth-arm`.

## Acceptance criteria

- [ ] All three spec files ported with their example names; generated examples
      generated the same way over the shipped locales.
- [ ] `'a valid locale file'` and `be_a_subset_of` ported into
      `@blazetrails/vitest-matchers`, with their own tests there.
- [ ] Every `views_spec.rb` example that does not render the OmniAuth link
      passes without OmniAuth mounted.
