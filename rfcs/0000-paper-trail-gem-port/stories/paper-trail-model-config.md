---
title: "paper-trail: hasPaperTrail and ModelConfig"
status: draft
updated: 2026-12-23
rfc: "0000-paper-trail-gem-port"
cluster: paper-trail-core
packages: ["paper-trail"]
deps: ["paper-trail-version-model"]
deps-rfc: []
est-loc: 420
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`has_paper_trail` checks its options, adds the `versions` association and registers
callbacks.

The callbacks call `RecordTrail`, so the `on_*` methods, `setup_callbacks_from_options`
and the record's own `paper_trail` come with `paper-trail-record-trail`. This story is
the options, the association and `Model.paperTrail`.

- `assert_concrete_activerecord_class` (`lib/paper_trail/model_config.rb:134-138`)
  resolves the version class during the model's class body, through `constantize`
  (`packages/activesupport/lib/inflector.ts:205`). See RFC § Design 2.
- `enabled_for_model?` (`lib/paper_trail/request.rb:73-76`) tests for
  `InstanceMethods`, which this story adds.

Upstream files, in `vendor/paper-trail/v17.0.1/`:

- `lib/paper_trail/has_paper_trail.rb` (92 lines)
- `lib/paper_trail/model_config.rb` (257 lines, except `:39-106` and `:141-153`)

## Acceptance criteria

- [ ] Both files are ported, less the methods named above, with every error message and deprecation the gem raises. Calling `hasPaperTrail` twice raises.
- [ ] `Model.paperTrail` is a getter, and `isEnabledForModel` is ported on `Request`.
- [ ] `base.ts` is typed through module augmentation, as `packages/actiontext/lib/attribute.ts:110` does, and the package exports an interface with `versions`, `version` and `paperTrail` for a model to extend.
- [ ] Tests cover option checking, a renamed association, a custom version class and an abstract one. `model_config_spec.rb` is ported in `paper-trail-request-and-entry-specs`.
