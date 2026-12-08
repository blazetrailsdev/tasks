---
title: "Port view_component's config_test.rb"
status: draft
updated: 2026-12-08
rfc: "0000-view-component-gem-port"
cluster: vc-core
packages: ["view-component"]
deps: ["view-component-config-and-errors"]
deps-rfc: []
est-loc: 350
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/view_component/v4.25.0/test/sandbox/test/config_test.rb` (300 lines, 25 tests) exercises `Config` directly, with
no `render_inline`.

## Acceptance criteria

- Every test in `config_test.rb` is ported or parked with a citation.
