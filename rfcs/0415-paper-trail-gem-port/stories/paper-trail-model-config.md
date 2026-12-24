---
title: "paper-trail: hasPaperTrail and ModelConfig"
status: in-progress
updated: 2026-12-24
rfc: "0415-paper-trail-gem-port"
cluster: paper-trail-core
packages: ["paper-trail"]
deps: ["paper-trail-version-model", "paper-trail-attribute-serializers"]
deps-rfc: []
est-loc: 560
priority: null
pr: trails#11779
claim: "2026-12-24T01:09:15Z"
assignee: "paper-trail-model-config"
blocked-by: null
---

## Context

`has_paper_trail` checks its options, adds the `versions` association and registers
callbacks.

The callbacks call `RecordTrail`, so the `on_*` methods, `setup_callbacks_from_options`
and the record's own `paper_trail` come with `paper-trail-record-trail`. This story is
the options, the association, `Model.paperTrail`, and what can only work once that exists:
`ObjectAttribute`, `ObjectChangesAttribute` and `changeset`.

`lib/paper_trail/frameworks/active_record.rb` puts `hasPaperTrail` on every model with
`ActiveRecord::Base.include PaperTrail::Model`. This story adds that file with that line,
so every later story can call `hasPaperTrail`. `paper-trail-reifier` adds its `require`,
and `paper-trail-trailtie-and-request-cleanup` finishes the file with the
`Compatibility` check.

- `assert_concrete_activerecord_class` (`lib/paper_trail/model_config.rb:134-138`)
  resolves the version class during the model's class body, through `constantize`
  (`packages/activesupport/lib/inflector.ts:205`). See RFC § Design 2.
- `enabled_for_model?` (`lib/paper_trail/request.rb:73-76`) tests for
  `InstanceMethods`, which this story adds.

Upstream files, in `vendor/paper-trail/v17.0.1/`:

- `lib/paper_trail/has_paper_trail.rb` (92 lines)
- `lib/paper_trail/model_config.rb` (257 lines, except `:39-106` and `:141-153`)
- `lib/paper_trail/attribute_serializers/object_attribute.rb` (48 lines), `object_changes_attribute.rb` (51 lines)
- `lib/paper_trail/version_concern.rb:278-281`, `:315-363` (`changeset` and its helpers)
- `lib/paper_trail/frameworks/active_record.rb`, less the `Compatibility` and `reifier` lines

## Acceptance criteria

- [ ] `ActiveRecord::Base.include PaperTrail::Model` runs when `@blazetrails/paper-trail` is imported with no trailtie, and a plain model can then call `hasPaperTrail`.
- [ ] The files are ported, less the parts named above, with every error message and deprecation the gem raises. Calling `hasPaperTrail` twice raises.
- [ ] `Model.paperTrail` is a getter, and `isEnabledForModel` is ported on `Request`.
- [ ] `base.ts` is typed through module augmentation, as `packages/actiontext/lib/attribute.ts:110` does, and the package exports an interface with `versions`, `version` and `paperTrail` for a model to extend.
- [ ] `changeset` answers a hash that can be read by string or symbol key, `null` when there is no `object_changes` column, and the enum label rather than its number.
- [ ] `object_attribute_spec.rb` needs `PostgresUser` and is ported in `paper-trail-json-column-specs`.
- [ ] Tests cover option checking, a renamed association, a custom version class and an abstract one. `model_config_spec.rb` is ported in `paper-trail-request-and-entry-specs`.
