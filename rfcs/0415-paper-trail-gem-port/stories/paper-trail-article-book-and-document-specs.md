---
title: "paper-trail: Article, Book, Document and NoObject specs"
status: in-progress
updated: 2026-12-24
rfc: "0415-paper-trail-gem-port"
cluster: paper-trail-specs
packages: ["paper-trail"]
deps: ["paper-trail-dummy-models-rest", "paper-trail-where-object-queries"]
deps-rfc: []
est-loc: 520
priority: null
pr: trails#11779
claim: "2026-12-24T01:08:47Z"
assignee: "paper-trail-article-book-and-document-specs"
blocked-by: null
---

## Context

`Article` covers `ignore`, `skip`, `only`, and `meta` with functions, method names and
literals. `Document` renames the association. `NoObject` has no `object` column.

Upstream files, in `vendor/paper-trail/v17.0.1/`:

- `spec/models/article_spec.rb` (263 lines, 30 examples)
- `spec/models/book_spec.rb` (69 lines, 5 examples)
- `spec/models/document_spec.rb` (51 lines, 5 examples)
- `spec/models/no_object_spec.rb` (69 lines, 3 examples)

## Acceptance criteria

- [ ] Every spec file above is ported under its upstream test names and passes on SQLite, PostgreSQL and MariaDB.
- [ ] `Article`'s `meta` uses `":name"` for a method and a plain string for a literal, and both are asserted.
