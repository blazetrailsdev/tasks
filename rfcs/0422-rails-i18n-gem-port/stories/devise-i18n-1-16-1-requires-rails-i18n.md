---
title: "devise-i18n: bump to 1.16.1, which requires rails-i18n"
status: in-progress
updated: 2026-12-24
rfc: "0422-rails-i18n-gem-port"
cluster: trails-i18n-consumers
packages: ["devise-i18n"]
deps: ["trails-i18n-trailtie"]
deps-rfc: []
est-loc: 500
priority: null
pr: trails#11819
claim: "2026-12-24T19:45:01Z"
assignee: "devise-i18n-1-16-1-requires-rails-i18n"
blocked-by: null
---

## Context

RFC § Design 9. trails vendors devise-i18n 1.12.1
(`vendor/sources.ts:1689`), whose only runtime dependency is devise. The project moved to
`https://github.com/devise-i18n/devise-i18n`, where the latest release is 1.16.1, commit
`5f0b37f6170088443b49bac1e7e07af1aed9784a`. From 1.12.1 to 1.16.1:

- the gemspec requires `rails-i18n` and `devise >= 5.0.0` (trails ports 5.0.4)
- `lib/devise-i18n/railtie.rb` gains `require 'rails_i18n'`, its only change in `lib`
- 9 views change, for devise 5
- 71 locale files change and `eu` is new, which makes 73
- 6 spec files change; `locale_files_spec.rb` no longer uses i18n-spec

## Acceptance criteria

- [ ] `vendor/sources.ts` has the new URL and `v1.16.1`, following `vendor/README.md`
      § "Upgrading a source".
- [ ] The locale modules are regenerated, and the script's test passes.
- [ ] The trailtie imports `@blazetrails/trails-i18n`, which is a dependency in
      `package.json`. Its files are on the load path before devise-i18n's.
- [ ] The 9 views and the changed specs are converged. The view specs compare with devise
      5 markup, so the copy of devise 4.9's views under `test/support` is replaced or removed.
- [ ] `parity:api` and `parity:test` stay at 100% for the package.
- [ ] In a booted app, a devise error message with a count is right in Japanese and
      Russian.
