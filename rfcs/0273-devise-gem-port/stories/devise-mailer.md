---
title: "devise: port Devise::Mailer, Mailers::Helpers and the mailer tests"
status: in-progress
updated: 2026-12-11
rfc: "0273-devise-gem-port"
cluster: devise-views-mailers
packages: ["devise", "actionmailer"]
deps: [devise-views-and-helper]
deps-rfc: []
est-loc: 650
priority: null
pr: trails#11361
claim: "2026-12-11T16:13:58Z"
assignee: "devise-generators"
blocked-by: null
closed-reason: null
---

## Context

`vendor/devise/v5.0.4/app/mailers/devise/mailer.rb` (30), `lib/devise/mailers/helpers.rb`
(87). Tests under `test/mailers/`: `mailer_test.rb` (46),
`confirmation_instructions_test.rb` (117),
`reset_password_instructions_test.rb` (98),
`unlock_instructions_test.rb` (93), `email_changed_test.rb` (132).

## Acceptance criteria

- Mailer ported onto actionmailer; five tests pass.
