---
title: "trails-i18n: port the pluralization specs of the languages with their own examples"
status: in-progress
updated: 2026-12-24
rfc: "0422-rails-i18n-gem-port"
cluster: trails-i18n-specs
packages: ["trails-i18n"]
deps: ["trails-i18n-pluralization-specs-shared-rules"]
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11797
claim: "2026-12-24T15:42:03Z"
assignee: "trails-i18n-pluralization-specs-own-rules"
blocked-by: null
---

## Context

The rest of `vendor/rails-i18n/v8.1.2/spec/unit/pluralization_spec.rb`: Arabic, Icelandic,
Latvian, Lithuanian, Macedonian, Polish, Scottish Gaelic, Serbian, Slovenian and Welsh.
Serbian also uses the shared "one-few-other forms language" group.

## Acceptance criteria

- [ ] The ten languages pass under their upstream names, counts included.
- [ ] `pluralization.test.ts` runs 1,265 examples, as RSpec does, and `parity:test` matches
      all 1,265.
