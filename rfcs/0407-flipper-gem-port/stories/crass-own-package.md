---
title: "crass-own-package"
status: in-progress
updated: 2026-12-25
rfc: "0407-flipper-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11841
claim: "2026-12-25T04:04:39Z"
assignee: "crass-own-package"
blocked-by: null
closed-reason: null
---

## Context

The operator asked for crass to be its own package so that more than one
package can share it.

The port of crass 1.0.10 lives inside html-sanitizer:
`packages/html-sanitizer/lib/crass.ts` and
`packages/html-sanitizer/lib/crass/{parser,scanner,token-scanner,tokenizer}.ts`,
with its tests in `packages/html-sanitizer/test/crass/`. It imports only
`@blazetrails/ruby-compat`, and `packages/html-sanitizer/parity.config.ts`
already scores it as a unit of its own.

Two gems require crass: loofah
(`packages/html-sanitizer/lib/loofah/html5/scrub.ts`) and sanitize
(`vendor/sanitize/v7.0.4/sanitize.gemspec:29`, `crass ~> 1.0.9`), whose
`lib/sanitize/css.rb` calls `Crass.parse`, `Crass.parse_properties`,
`Crass::Parser.parse_rules` and `Crass::Parser.stringify`. Without the split,
`@blazetrails/sanitize` would depend on loofah and rails-html-sanitizer, which
the gem does not.

## Acceptance criteria

- [ ] `packages/crass` exists as `@blazetrails/crass`, published and
      parity-enrolled, with crass's MIT notice. Its only runtime dependency is
      `@blazetrails/ruby-compat`.
- [ ] The crass source and tests are moved, not rewritten. No crass code or
      crass parity unit is left in `packages/html-sanitizer`.
- [ ] html-sanitizer's loofah port imports `Crass` from `@blazetrails/crass`.
- [ ] `parity:api` and `parity:test` numbers for crass, loofah and
      rails-html-sanitizer do not fall.
- [ ] `sanitize-css` depends on this story and uses `@blazetrails/crass`; it
      writes no second CSS parser.
