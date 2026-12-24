---
title: "paper-trail: YAML and JSON serializers"
status: in-progress
updated: 2026-12-24
rfc: "0415-paper-trail-gem-port"
cluster: paper-trail-core
packages: ["paper-trail"]
deps:
  [
    "paper-trail-package-setup",
    "psych-dumps-a-whole-valued-float-as-a-number-object",
    "respond-to-on-a-delegate-class-instance-raises-from-temporal-tag",
  ]
deps-rfc: []
est-loc: 340
priority: null
pr: trails#11779
claim: "2026-12-24T01:09:41Z"
assignee: "paper-trail-serializers"
blocked-by: null
---

## Context

RFC § Design 5. The YAML serializer is the default and loads safely. `Config` names it as
its default (`lib/paper_trail/config.rb:4,27`), so this story comes before
`paper-trail-config-and-request-store`. Neither serializer reads `Config`.

- Psych: `packages/ruby-compat/lib/psych.ts` (`safeLoad` `:363`, `unsafeLoad` `:283`).
- Settings: `useYamlUnsafeLoad` and `yamlColumnPermittedClasses`
  (`packages/activerecord/lib/active-record.ts:463,479`).
- The two ruby-compat stories in `deps` are real blockers: without them a whole float is
  lost and any `time` column raises.
- `YAML.where_object_condition` puts the value into a `LIKE` pattern with Ruby's
  `to_s` (`lib/paper_trail/serializers/yaml.rb`), so a Float `1.0` must render as `1.0`.

Upstream files, in `vendor/paper-trail/v17.0.1/`:

- `lib/paper_trail/serializers/yaml.rb` (68 lines)
- `lib/paper_trail/serializers/json.rb` (36 lines)
- `spec/paper_trail/serializers/custom_json_serializer_spec.rb`, `custom_yaml_serializer_spec.rb` (67 lines, 4 examples)
- `spec/support/custom_json_serializer.rb`

## Acceptance criteria

- [ ] Both serializers are ported, and the two spec files pass. `yaml_spec.rb` and `json_spec.rb` read `PaperTrail::Version`, so they are ported in `paper-trail-config-and-serializer-specs`.
- [ ] Loading a class that is not permitted raises `Psych::DisallowedClass`.
- [ ] A trails-only test dumps and loads one value of each: whole float, decimal, date, `time`, `TimeWithZone`, null, and strings that look like booleans.
- [ ] A decimal is compared by value. Its text may differ from MRI in the precision prefix (`27:` for `18:`).
