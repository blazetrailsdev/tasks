---
title: "paper-trail: read and reify a versions table written by the Ruby gem"
status: draft
updated: 2026-12-23
rfc: "0000-paper-trail-gem-port"
cluster: paper-trail-close
packages: []
deps: ["paper-trail-dummy-models", "paper-trail-where-object-queries"]
deps-rfc: []
est-loc: 280
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

An app moving from Rails brings its `versions` table (RFC § Design 5). The gem lists the
classes such rows need (`doc/pt_13_yaml_safe_load.md`).

The fixture is a SQLite file written once by paper_trail 17.0.1 on Rails 8.1.4.1, kept
with the script that made it.

Upstream files, in `vendor/paper-trail/v17.0.1/`:

- `doc/pt_13_yaml_safe_load.md`

## Acceptance criteria

- [ ] The fixture has create, update and destroy versions of a record with string, text, integer, whole and fractional float, decimal, date, time, datetime, boolean and null values, plus an STI record and a `whodunnit`.
- [ ] trails reads `changeset` and reifies every version to the values Ruby reports, which are stored beside the fixture.
- [ ] With no permitted classes, reading raises `Psych::DisallowedClass`, as Ruby does.
- [ ] `whereObject` finds the same rows Ruby finds, including by a whole float.
- [ ] The README lists the classes to permit.
