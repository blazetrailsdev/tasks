---
title: "trails-i18n: port the French and Scottish Gaelic ordinals and ordinals_spec"
status: in-progress
updated: 2026-12-24
rfc: "0422-rails-i18n-gem-port"
cluster: trails-i18n-specs
packages: ["trails-i18n"]
deps: ["trails-i18n-trailtie"]
deps-rfc: []
est-loc: 220
priority: null
pr: trails#11797
claim: "2026-12-24T15:42:03Z"
assignee: "trails-i18n-ordinals"
blocked-by: null
---

## Context

Upstream, in `vendor/rails-i18n/v8.1.2/`:

- `rails/ordinals/{fr,fr-CA,fr-CH,fr-FR,gd}.rb` (100 lines)
- `spec/unit/ordinals_spec.rb` (68 lines, 4 examples), which runs the Railtie's
  initializer against a mock app

The other 33 ordinal files are YAML and come from the generator.

`ordinals` and `ordinalized` are lambdas that take the key and `number:`. trails'
English ones, at `packages/activesupport/lib/locale/en.ts:137-175`, show the shape.
`Inflector.ordinal` and `ordinalize` read them
(`packages/activesupport/lib/inflector.ts:242-248`).

## Acceptance criteria

- [ ] The five files are ported. `number.to_i.abs` is kept, so -1 in French is `-1er`.
- [ ] The 4 examples pass under their upstream names, with the 33 static-suffix locales. They
      run the real `Trailtie` initializer, as upstream.
