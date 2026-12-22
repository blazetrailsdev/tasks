---
title: "Vendor and port rails_email_validator 0.1.4 as @blazetrails/rails-email-validator"
status: in-progress
updated: 2026-12-22
rfc: "0389-devise-security-gem-port"
cluster: security-setup
packages: ["rails-email-validator"]
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11715
claim: "2026-12-22T17:38:58Z"
assignee: "rails-email-validator-gem-port"
blocked-by: null
closed-reason: null
---

## Context

devise-security's `:secure_validatable` validates email with `EmailValidator`
when `Devise.email_validation` is on, its default
(`vendor/devise-security/v0.18.0/lib/devise-security/models/secure_validatable.rb:60-65`,
`lib/devise-security.rb:36-37`). The gem ships no validator; its test app
requires `rails_email_validator`
(`test/dummy/config/initializers/devise.rb:3`). RFC Open question 1: port it.

Upstream: `https://github.com/phatworx/rails_email_validator`, tag `v0.1.4`
(SHA `83d713f746810bc25c6a4aeccba82b539f6f9e04`), runtime dependency
`activemodel >= 3.0.0`. `lib/rails_email_validator.rb` (73):
`class EmailValidator < ActiveModel::EachValidator` (`:6`), `validate_mx?`
(`:8`), `allow_idn?` (`:13`), `has_mx?` over `Resolv::DNS` (`:18-25`),
`convert_idn` over the `idn` gem (`:28`), `validate_each` (`:43`).
`spec/rails_email_validator_spec.rb`: 6 examples (RSpec).

## Acceptance criteria

- [ ] `vendor/sources.ts` gains `rails_email_validator` at `ref: "v0.1.4"`;
      `pnpm vendor:fetch` populates it and the lock records the SHA.
- [ ] `packages/rails-email-validator` exists, published, depending on
      `@blazetrails/activemodel`; `EmailValidator` is ported at its Ruby name.
- [ ] `has_mx?` resolves through `node:dns/promises` `resolveMx`, so
      `validate_each` is async, as trails validations are; `convert_idn` uses
      `node:url` `domainToASCII` in place of the `idn` gem.
- [ ] The 6 specs ported and passing, DNS stubbed as upstream stubs it.
