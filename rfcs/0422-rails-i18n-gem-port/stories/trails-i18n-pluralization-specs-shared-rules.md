---
title: "trails-i18n: port the shared pluralization examples and the languages that use only them"
status: in-progress
updated: 2026-12-24
rfc: "0422-rails-i18n-gem-port"
cluster: trails-i18n-specs
packages: ["trails-i18n"]
deps: ["trails-i18n-locale-generator", "test-compare-reads-the-rails-i18n-specs"]
deps-rfc: []
est-loc: 420
priority: null
pr: trails#11797
claim: "2026-12-24T15:42:03Z"
assignee: "trails-i18n-pluralization-specs-shared-rules"
blocked-by: null
---

## Context

RFC § Design 10. Upstream, in `vendor/rails-i18n/v8.1.2/spec/`:
`unit/pluralization/*.rb` (10 shared example groups, 202 lines),
`support/{pluralization_file,ruby_content,traverse_path}.rb`, and the languages in
`unit/pluralization_spec.rb` (489 lines) that use only shared examples, such as French,
Czech, Romanian, Russian and Japanese. Hebrew uses only "an ordinary pluralization rule".

## Acceptance criteria

- [ ] The ten groups are functions that register examples under their upstream names.
      `one_two_other.rb` is ported although no language uses it.
- [ ] Each of these languages passes against its generated module, with the counts in the
      test names spelled as RSpec prints them (`0.5`, `nil`, `"abc"`).
- [ ] Languages with their own examples are recorded against
      `trails-i18n-pluralization-specs-own-rules`.
