---
title: "paper-trail: cleanVersions and the version limit"
status: in-progress
updated: 2026-12-24
rfc: "0415-paper-trail-gem-port"
cluster: paper-trail-core
packages: ["paper-trail"]
deps: ["paper-trail-dummy-models-core"]
deps-rfc: []
est-loc: 330
priority: null
pr: trails#11779
claim: "2026-12-24T01:08:51Z"
assignee: "paper-trail-cleaner-and-version-limit"
blocked-by: null
---

## Context

`clean_versions!` keeps the last few versions of each day. `version_limit` keeps the last
few per record, plus the create event.

`gather_versions` groups a relation (`lib/paper_trail/cleaner.rb:39-52`), which is async
in trails (`packages/activerecord/lib/relation.ts:737`). `group_versions_by_date`
(`:56-58`) groups an array by `Date`, so two equal dates must fall under one key, which a
plain JS `Map` would not do. A model's `limit` overrides the global one
(`lib/paper_trail/version_concern.rb:366-404`).

Upstream files, in `vendor/paper-trail/v17.0.1/`:

- `lib/paper_trail/cleaner.rb` (60 lines)
- `spec/paper_trail/cleaner_spec.rb` (12 examples)
- `spec/paper_trail/version_limit_spec.rb` (4 examples)

## Acceptance criteria

- [ ] The cleaner is ported.
- [ ] Every spec file above is ported under its upstream test names and passes on SQLite, PostgreSQL and MariaDB.
- [ ] Two versions on one day fall in one group, and the day is worked out in the application's time zone as Ruby does.
