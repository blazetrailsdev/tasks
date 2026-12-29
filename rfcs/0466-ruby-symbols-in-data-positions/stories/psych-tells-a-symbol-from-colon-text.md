---
title: "Psych: dump quotes text that starts with a colon; load answers a JS symbol"
status: in-progress
updated: 2026-12-28
rfc: "0466-ruby-symbols-in-data-positions"
cluster: serializers
packages:
  [
    "ruby-compat",
    "activerecord",
    "activesupport",
    "i18n",
    "solid-queue",
    "paper-trail",
    "mail",
    "pagy",
    "inertia",
    "trailties",
    "vitest-matchers",
  ]
deps: ["ruby-compat-core-answers-a-js-symbol"]
deps-rfc: []
est-loc: 650
priority: null
pr: trails#12000
claim: "2026-12-28T16:05:09Z"
assignee: "psych-tells-a-symbol-from-colon-text"
blocked-by: null
closed-reason: null
---

## Context

`YAMLTree#accept` (`packages/ruby-compat/lib/psych/visitors/yaml-tree.ts:175`) sends every string that
matches `/^:./s` to `visitSymbol`. MRI dumps the String `":)"` as `":)"` with quotes; trails writes `:)`.
Ruby reads that back as a Symbol, and `YAML.safe_load` raises. In trails,
`Psych.safeLoad(Psych.dump({ a: ":)" }))` raises `DisallowedClass: Tried to load unspecified class: Symbol`.
Active Record's YAML columns permit Symbol by default
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record.rb:470`), so they do not raise, but a Rails app
that shares the database reads a Symbol.

Loading has to change with dumping. The scanner symbolizes at
`packages/ruby-compat/lib/psych/scalar-scanner.ts:122,126` (`scalar_scanner.rb:78,80`). A plain `:name` scalar then loads as `Symbol.for("name")`, and
callers that strip a colon must read a symbol, such as
`packages/solid-queue/lib/configuration.ts:62`. The callers of `Psych` / `YAML` load are in
`activerecord` (`coders/yaml-column.ts`, `connection-adapters/schema-cache.ts`), `activesupport`
(`configuration-file.ts`, `encrypted-configuration.ts`, `xml-mini.ts`), `i18n` (`backend/base.ts`),
`mail`, `pagy`, `paper-trail`, `inertia`, `trailties` and `vitest-matchers`.

## Acceptance criteria

- [ ] `YAML.dump` output for `":)"`, `"::Alpha"`, `Symbol.for("a")` and a Hash holding each is byte-equal to MRI's.
- [ ] `safeLoad(dump(x))` returns `x` for a string that starts with a colon, and raises for a Symbol that is not permitted.
- [ ] A plain `:name` scalar loads as `Symbol.for("name")`; a quoted one loads as a String.
- [ ] `permittedSymbols` takes JS symbols.
- [ ] Every load caller listed above is read, and changed where it tests or strips a colon.
- [ ] `symbolizeNames: true` output keeps its current key spelling (RFC 0149), so locale files load unchanged.
- [ ] Every `lib` caller that dumps a colon-spelled Symbol is found and passes a JS symbol. The PR body lists them, and says what an app that does the same must change.
