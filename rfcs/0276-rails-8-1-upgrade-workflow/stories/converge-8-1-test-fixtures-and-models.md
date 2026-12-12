---
title: "converge-8-1-test-fixtures-and-models"
status: in-progress
updated: 2026-12-12
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11372
claim: "2026-12-12T00:29:11Z"
assignee: "converge-8-1-test-fixtures-and-models"
blocked-by: null
closed-reason: null
---

## Context

`scripts/fixtures-compare/compare.ts` keeps `BUMP_PENDING_FIXTURES` and
`BUMP_PENDING_MODELS`: Rails test fixtures and models that changed at the
v8.1.4.1 bump and that trails' mirrors (`packages/activerecord/test/fixtures/`,
`packages/activerecord/test/models/`, `test/support/test-schema.ts`) have not
caught up with.

- Fixtures: `cpk_books.yml` (adds `order: cpk_book_order_1`), `cpk_orders.yml`
  (adds `cpk_book_order_1`), `encrypted_book_with_json.yml` (new), `pirates.yml`
  (fixed timestamps replace `2.weeks.ago`), all under
  `vendor/rails/v8.1.4.1/activerecord/test/fixtures/`.
- Models: `author.rb:100-102` (`posts_with_where_default_scope`, needs
  `PostWithWhereDefaultScope`, `post.rb:285`), `club.rb:18-23`,
  `cpk/author.rb:8-11`, `membership.rb:7-9` (needs `SimpleMember`,
  `member.rb:47`), and the new `enrollment.rb`, `program.rb`,
  `program_offering.rb` (tables at `schema/schema.rb:611,1047,1053`).
- `models/dats/*.rb` use `deprecated: true` on associations, so they need
  `associations/deprecation.rb` ported first.

## Acceptance criteria

- Every fixture and model above is mirrored, with its schema tables.
- `BUMP_PENDING_FIXTURES` and `BUMP_PENDING_MODELS` are empty and removed.
- `pnpm fixtures:compare` (CI baseline) counts the converged files.
