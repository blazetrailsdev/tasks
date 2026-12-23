---
title: "paper-trail: hasPaperTrail and ModelConfig"
status: draft
updated: 2026-12-23
rfc: "0000-paper-trail-gem-port"
cluster: paper-trail-core
packages: []
deps: ["paper-trail-config-and-request-store"]
deps-rfc: []
est-loc: 470
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`has_paper_trail` checks its options, adds the `versions` association and registers
callbacks.

- Callbacks: `packages/activerecord/lib/callbacks.ts`, `transactions.ts:206`
  (`afterRollback`).
- `assert_concrete_activerecord_class` (`lib/paper_trail/model_config.rb:134-138`)
  resolves the version class during the model's class body, through `constantize`
  (`packages/activesupport/lib/inflector.ts:205`). See RFC § Design 2.
- `on_destroy :after` raises unless `belongs_to_required_by_default` is off (`:141-153`).
- An option the app gives as a function (`if`, `unless`) may answer a promise.

Upstream files, in `vendor/paper-trail/v17.0.1/`:

- `lib/paper_trail/has_paper_trail.rb` (92 lines)
- `lib/paper_trail/model_config.rb` (257 lines)

## Acceptance criteria

- [ ] Both files are ported, with every error message and deprecation the gem raises. Calling `hasPaperTrail` twice raises.
- [ ] `Model.paperTrail` and `record.paperTrail` are getters.
- [ ] `onCreate`, `onUpdate`, `onDestroy` and `onTouch` each register the callbacks Rails gets, in the same order, and each callback returns the promise it starts.
- [ ] `base.ts` is typed through module augmentation, as `packages/actiontext/lib/attribute.ts:110` does, and the package exports an interface with `versions`, `version` and `paperTrail` for a model to extend.
- [ ] Tests cover option checking and callback order. `model_config_spec.rb` is ported in `paper-trail-request-config-and-serializer-specs`.
