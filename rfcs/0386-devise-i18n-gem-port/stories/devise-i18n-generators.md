---
title: "devise-i18n: port the locale and views generators"
status: in-progress
updated: 2026-12-22
rfc: "0386-devise-i18n-gem-port"
cluster: devise-i18n-generators
packages: ["devise-i18n"]
deps: ["devise-i18n-railtie-and-locales", "devise-i18n-engine-views-and-helper"]
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11728
claim: "2026-12-22T22:38:46Z"
assignee: "devise-i18n-generators"
blocked-by: null
closed-reason: null
---

## Context

`lib/generators/devise/i18n/locale_generator.rb` (10) and
`views_generator.rb` (105: `SharedViewsGenerator` `:48`, `FormForGenerator`
`:60`, `SimpleFormForGenerator` `:67`, `MailerViewsGenerator` `:79`,
`ViewsGenerator` `:92`). Namespaces `devise:i18n:locale`, `devise:i18n:views`.
`SimpleFormForGenerator` is a permanent row (RFC Open question 2).

## Acceptance criteria

- [ ] Both generators ported; `-v` view selection and the scope argument behave
      as upstream; they copy `.tse` views and `.ts` locales.
