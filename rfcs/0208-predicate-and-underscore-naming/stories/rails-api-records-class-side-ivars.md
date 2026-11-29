---
title: "The Ruby API manifest records each class's class-side ivars"
status: ready
updated: 2026-11-29
rfc: "0208-predicate-and-underscore-naming"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails#10893 added `ivars` to `rails-api.json` (`scripts/api-compare/extract-ruby-api.rb` `collect_assigned_ivars`, `record_attr_ivars`), instance side only. Class-side ivars — assigned in `def self.x`, `class << self`, or via `cattr`-less `@foo ||=` in class methods (e.g. `activerecord/lib/active_record/model_schema.rb` `@table_name`, `@columns_hash`) — are not recorded, so a static `_tableName`-style mirror will be labelled `invented` by the naming-shape labeller instead of `ivar`.

## Acceptance criteria

- [ ] `rails-api.json` lists class-side ivars per entity under a separate key (`classIvars`), from `def self.` / `class << self` / `define_singleton_method` bodies and singleton `attr_*` writers.
- [ ] `ActiveRecord::ModelSchema::ClassMethods` lists `table_name`, `columns_hash`.
- [ ] Extractor test covers each source shape.
