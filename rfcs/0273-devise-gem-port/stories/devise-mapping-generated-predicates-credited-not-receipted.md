---
title: "devise: credit Mapping's generated predicates instead of receipting them"
status: ready
updated: 2026-12-09
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails#11304 added an interface merge on `Mapping` (`packages/devise/lib/mapping.ts`) declaring the
ten predicates `Devise::Mapping.add_module` generates (`vendor/devise/v5.0.4/lib/devise/mapping.rb:113-119`,
`def #{m}?; self.modules.include?(:#{m}); end`), one per `Devise.add_module` call in
`vendor/devise/v5.0.4/lib/devise/modules.rb`. Each member carries `@noRailsEquivalent PERMANENT`
because `parity:api:extra` scores them as novel, though Rails does define them, by generation.
A tag on the interface was reported REDUNDANT. The receipts therefore assert the opposite of the facts.

## Acceptance criteria

- `parity:api` credits the generated `isX` predicates to `mapping.rb#add_module`'s
  `#{m}?` methods (or another faithful mechanism), and the ten `@noRailsEquivalent` tags are deleted.
- `pnpm parity:api:extra --package devise` stays at novel 0.
