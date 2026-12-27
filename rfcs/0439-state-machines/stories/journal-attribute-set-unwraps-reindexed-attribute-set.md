---
title: "Journal.attributeSet unwraps a ReindexedAttributeSet"
status: done
updated: 2026-12-27
rfc: "0439-state-machines"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11941
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Journal.attribute_set`
(`vendor/state-machines-audit-trail/v4.1.0/lib/state_machines/audit_trail/journal.rb:81-88`) reads
`@shared` for as long as `reindexed?(attributes)` holds, so that a `becomes` copy shares the
journal of the record it was made from. `reindexed?` is
`defined?(::ActiveModel::ReindexedAttributeSet) && attributes.is_a?(...)`.

`Journal.attributeSet` (`packages/state-machines-audit-trail/lib/audit-trail/journal.ts:101`)
returns its argument, and `reindexed?` is not ported. `ActiveModel::ReindexedAttributeSet` is only
on Rails main: `vendor/rails/v8.1.4.1` does not define it, so the two answer alike today. After a
Rails bump that brings the class, a `becomes` copy would silently get a journal of its own.

## Acceptance criteria

- [ ] `Journal.isReindexed` is ported, and `Journal.attributeSet` has the gem's loop over it.
- [ ] `isReindexed` answers false while `activemodel` has no `ReindexedAttributeSet`, as
      `defined?` does, and tests the class once it is ported.
- [ ] The section "A journal belongs to its own attribute set" in
      `packages/state-machines-audit-trail/CLAUDE.md` is removed.
