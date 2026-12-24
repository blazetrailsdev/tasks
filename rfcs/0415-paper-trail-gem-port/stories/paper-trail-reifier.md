---
title: "paper-trail: reify a version back into a record"
status: in-progress
updated: 2026-12-24
rfc: "0415-paper-trail-gem-port"
cluster: paper-trail-core
packages: ["paper-trail"]
deps: ["paper-trail-model-config"]
deps-rfc: []
est-loc: 260
priority: null
pr: trails#11779
claim: "2026-12-24T01:09:34Z"
assignee: "paper-trail-reifier"
blocked-by: null
---

## Context

`Reifier.reify` finds the live record or builds one, then sets the stored attributes. It
queries when it looks the live item up (`lib/paper_trail/reifier.rb:74-79`), so it is
async.

- STI: `version_reification_class` (`:133-147`) uses `stiClassFor`
  (`packages/activerecord/lib/base.ts:639`).
- Attributes since removed from the table are logged and skipped (`:93-107`).

Upstream files, in `vendor/paper-trail/v17.0.1/`:

- `lib/paper_trail/reifier.rb` (149 lines)
- `lib/paper_trail/version_concern.rb:267-272` (`reify`)

## Acceptance criteria

- [ ] `frameworks/active_record.rb` loads the reifier.
- [ ] Both are ported. `dup` and `unversionedAttributes` (`"nil"` or `"preserve"`) work as in the gem; the association options are accepted and, as in the gem, do nothing.
- [ ] Tests reify a live record, a deleted record and an STI record with and without `item_subtype`.
- [ ] A stored attribute with no column is skipped and logged with the gem's message.
- [ ] Reifying a create version answers `null`, and a table with no `object` column raises.
