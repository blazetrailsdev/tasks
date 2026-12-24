---
title: "paper-trail: Config and serializer specs"
status: in-progress
updated: 2026-12-24
rfc: "0415-paper-trail-gem-port"
cluster: paper-trail-specs
packages: ["paper-trail"]
deps: ["paper-trail-dummy-models-rest"]
deps-rfc: []
est-loc: 520
priority: null
pr: trails#11779
claim: "2026-12-24T01:08:56Z"
assignee: "paper-trail-config-and-serializer-specs"
blocked-by: null
---

## Context

These test code from the core stories but need the dummy models or `PaperTrail::Version`.
`yaml_spec.rb` has arms for old Psych and old Rails versions; only the arm for current
versions can run in trails.

Upstream files, in `vendor/paper-trail/v17.0.1/`:

- `spec/paper_trail/config_spec.rb` (278 lines, 22 examples)
- `spec/paper_trail/serializer_spec.rb` (94 lines, 5 examples)
- `spec/paper_trail/serializers/yaml_spec.rb` (75 lines, 4 examples)
- `spec/paper_trail/serializers/json_spec.rb` (64 lines, 5 examples)

## Acceptance criteria

- [ ] Every spec file above is ported under its upstream test names and passes on SQLite, PostgreSQL and MariaDB.
- [ ] The deprecation and error text of every `Config` option is asserted as upstream does.
