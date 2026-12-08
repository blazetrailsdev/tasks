---
title: "Port the scroll-prop, RawJson and big-integer spec files"
status: draft
updated: 2026-12-08
rfc: "0000-inertia-rails-port"
cluster: in-testing
packages: ["inertia"]
deps: ["inertia-prop-types", "inertia-test-helpers"]
deps-rfc: []
est-loc: 400
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC Design §7 spec table: `scroll_prop_spec.rb`, `scroll_metadata_spec.rb`, `raw_json_spec.rb`, `big_integers_spec.rb`, `preserve_big_integers_spec.rb` (61 examples).

## Acceptance criteria

- All listed files pass or carry `PERMANENT-SKIP:` per §8.
