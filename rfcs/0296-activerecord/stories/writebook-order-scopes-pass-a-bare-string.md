---
title: "writebook-order-scopes-pass-a-bare-string"
status: draft
updated: 2026-12-23
rfc: "0296-activerecord"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Rails' `order(:title)` qualifies and quotes the column; `order("title")` is raw SQL, so the
statement is not kept prepared (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation/query_methods.rb:2134`).
In trails the Symbol is `":title"`. trails#11729 converged `examples/chat` and the Solid gems; three
scopes in `examples/electron-writebook` still pass the bare string:

- `app/models/book.ts:52` `order("title")`; `vendor/writebook/v1.2.9/app/models/book.rb:7` is `order(:title)`
- `app/models/user.ts:66` `order("name")`; `vendor/writebook/v1.2.9/app/models/user.rb:14` is `order(:name)`
- `app/models/concerns/positionable.ts:81` `order("position_score", "id")`; `vendor/writebook/v1.2.9/app/models/concerns/positionable.rb:8` is `order(:position_score, :id)`

## Acceptance criteria

- [ ] The three scopes pass the Symbol spelling (`":title"`, `":name"`, `":position_score", ":id"`)
- [ ] A test asserts the qualified, quoted `ORDER BY` for each and fails on the old code
