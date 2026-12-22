---
title: "devise-security: port the install generator"
status: in-progress
updated: 2026-12-22
rfc: "0389-devise-security-gem-port"
cluster: security-generators
packages: ["devise-security"]
deps: ["devise-security-package-setup"]
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11715
claim: "2026-12-22T17:39:32Z"
assignee: "devise-security-install-generator"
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
