---
title: "trails-i18n: port the Russian and Ukrainian transliteration and transliteration_spec"
status: in-progress
updated: 2026-12-24
rfc: "0422-rails-i18n-gem-port"
cluster: trails-i18n-specs
packages: ["trails-i18n"]
deps: ["trails-i18n-trailtie", "trails-i18n-pluralization-specs-shared-rules"]
deps-rfc: []
est-loc: 620
priority: null
pr: trails#11797
claim: "2026-12-24T15:42:03Z"
assignee: "trails-i18n-transliteration"
blocked-by: null
---

## Context

Upstream, in `vendor/rails-i18n/v8.1.2/`:

- `lib/rails_i18n/transliteration.rb` (191 lines), `rails/transliteration/{ru,uk}.rb`
- `spec/unit/transliteration_spec.rb` (73 lines), `spec/unit/transliteration/*.rb` (221)
  and `spec/support/transliteration_file.rb` (51); 54 examples. The two support files it
  requires come from `trails-i18n-pluralization-specs-shared-rules`.

The backend calls a function rule with the string
(`packages/i18n/lib/backend/transliterator.ts:35`). The other 16 files are YAML and come
from the generator.

## Acceptance criteria

- [ ] `Russian` and `Ukrainian` are ported with their private helpers and upstream names.
- [ ] `/./` in Ruby matches everything but `\n`; in JS it also skips `\r`, U+2028 and
      U+2029. A test covers a string with `\r` and one with an emoji.
- [ ] Both rules answer `""` for `null`.
- [ ] The 54 examples pass under their upstream names.
- [ ] In a booted app, `parameterize("Привет мир")` in `ru` is `privet-mir`.
