---
title: "devise-passwordless: port the install generator"
status: in-progress
updated: 2026-12-22
rfc: "0388-devise-passwordless-gem-port"
cluster: passwordless-generators
packages: ["devise-passwordless"]
deps: ["devise-passwordless-controllers-and-mailer"]
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11721
claim: "2026-12-22T16:35:18Z"
assignee: "devise-passwordless-f72a"
blocked-by: null
closed-reason: null
---

## Context

`lib/generators/devise/passwordless/install_generator.rb` (127): it rewrites
the app's devise initializer and writes the mailer view. Spec:
`spec/generators/install_generator_spec.rb` (3) against
`spec/generators/templates/{default,expected}/devise.rb`. Namespace is
`devise:passwordless:install` (kebab-case per CLAUDE.md casing rule).

## Acceptance criteria

- [ ] Generator ported; it edits a trails-generated `config/initializers/devise.ts`
      and writes the mailer view as `.tse`.
- [ ] The three generator specs ported, the expected-template fixtures
      converted to the trails initializer.
