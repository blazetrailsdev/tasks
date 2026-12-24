---
title: "paper-trail: update-item-subtype generator"
status: in-progress
updated: 2026-12-24
rfc: "0415-paper-trail-gem-port"
cluster: paper-trail-generators
packages: ["paper-trail"]
deps: ["paper-trail-install-generator", "paper-trail-dummy-models-core"]
deps-rfc: []
est-loc: 240
priority: null
pr: trails#11779
claim: "2026-12-24T01:09:53Z"
assignee: "paper-trail-update-item-subtype-generator"
blocked-by: null
---

## Context

Writes a migration that fills `item_subtype` on old rows for STI models. It has no
upstream spec. It drops the argument it inherits
(`removeArgument`, `packages/thor/lib/base.ts:154`) and takes hints as an array.

Upstream files, in `vendor/paper-trail/v17.0.1/`:

- `lib/generators/paper_trail/update_item_subtype/update_item_subtype_generator.rb` (40 lines)
- `lib/generators/paper_trail/update_item_subtype/templates/update_versions_for_item_subtype.rb.erb` (86 lines)
- `USAGE`

## Acceptance criteria

- [ ] `trails generate paper-trail:update-item-subtype` writes the migration, with hints and `--version-class-name`.
- [ ] A trails-only test makes rows with no `item_subtype` for two STI classes, runs the generated migration, and checks each row and that it reifies to the right class.
- [ ] A hint for a class with a custom inheritance column is tested.
