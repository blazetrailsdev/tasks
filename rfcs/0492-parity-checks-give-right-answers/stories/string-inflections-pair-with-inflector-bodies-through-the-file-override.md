---
title: "api-compare: String#foo in core_ext/string/inflections.rb is compared against the Inflector.foo body"
status: in-progress
updated: 2027-01-02
rfc: "0492-parity-checks-give-right-answers"
cluster: extraction-and-pairing
packages: ["parity", "activesupport"]
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#12231
claim: "2027-01-02T17:51:49Z"
assignee: "alias-ports-the-extractor-cannot-read-match-on-declare-alone"
blocked-by: null
closed-reason: null
---

## Context

Found in trails#8729. `rubyFileTsOverrideGroups` (`packages/activesupport/parity.config.ts:165`) maps
`activesupport:core_ext/string/inflections.rb` to `inflector.ts`, so every `String#foo` in that file is paired
with the `Inflector.foo` body ported from `inflector/methods.rb`. Rails' `String#foo` bodies are one-line
delegations (`ActiveSupport::Inflector.titleize(self, keep_id_suffix: keep_id_suffix)`,
`vendor/rails/v8.1.4.1/activesupport/lib/active_support/core_ext/string/inflections.rb`), so the call and arm
comparisons for those pairs measure the wrong body. trails#8729 made the skeleton writer read the file the
`.rb` path mirrors when it holds the name's one body, and `core-ext` now holds `camelize`, `pluralize` and `classify`
(`packages/activesupport/lib/core-ext/string/inflections.ts`). The other fourteen (`singularize`, `constantize`,
`safe_constantize`, `titleize`, `underscore`, `dasherize`, `demodulize`, `deconstantize`, `parameterize`,
`tableize`, `humanize`, `upcase_first`, `downcase_first`, `foreign_key`) still pair with
`inflector.ts`, and the mirror-file read applies to the skeleton rows only, not to the call-set or call-argument
gates.

## Acceptance criteria

- [ ] Each `String#foo` in `core_ext/string/inflections.rb` is compared against a port of that method, or is
      recorded as having no separate TS member, and is not compared against the `Inflector.foo` body.
- [ ] The call-set and call-argument gates use the same pairing the skeleton writer does.
- [ ] `pnpm parity:api` deltas are non-negative.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Read in the code, not run. Where this note and the text above disagree, this note is current.

The override is still there, now at `packages/activesupport/parity.config.ts:146`.
