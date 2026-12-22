---
title: "devise_invitable: port the install, views and active_record generators"
status: in-progress
updated: 2026-12-22
rfc: "0387-devise-invitable-gem-port"
cluster: invitable-generators
packages: ["devise-invitable"]
deps: ["devise-invitable-views-and-locales"]
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11727
claim: "2026-12-22T21:08:54Z"
assignee: "devise-invitable-generators"
blocked-by: null
closed-reason: null
---

## Context

`lib/generators/devise_invitable/{devise_invitable,install,views}_generator.rb`
and `lib/generators/active_record/devise_invitable_install_generator.rb` with
`templates/create_devise_invitations.rb`. Generator namespaces are kebab-case
(`devise-invitable:install`). Precedent: `devise-generators`,
`devise-views-generator`. The upgrade generators are permanent rows (RFC Open question 2).

## Acceptance criteria

- [ ] The four generators ported; templates emit TypeScript migrations and
      `.tse` views.
- [ ] `test/generators_test.rb` (4) and `test/generators/views_generator_test.rb`
      (2) ported and passing.
