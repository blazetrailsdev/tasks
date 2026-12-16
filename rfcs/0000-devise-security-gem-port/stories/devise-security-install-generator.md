---
title: "devise-security: port the install generator"
status: draft
updated: 2026-12-16
rfc: "0000-devise-security-gem-port"
cluster: security-generators
packages: ["devise-security"]
deps: ["devise-security-package-setup"]
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`lib/generators/devise_security/install_generator.rb` (26) and
`lib/generators/templates/devise_security.rb` (52). Namespace
`devise-security:install`.

## Acceptance criteria

- [ ] Generator ported; it writes a TypeScript initializer and copies the
      locale.
- [ ] `test/test_install_generator.rb` (1) ported and passing.
