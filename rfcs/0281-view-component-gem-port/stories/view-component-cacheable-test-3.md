---
title: "Port cacheable_test.rb lines 1073-1606"
status: draft
updated: 2026-12-08
rfc: "0281-view-component-gem-port"
cluster: vc-testing
packages: ["view-component"]
deps: ["view-component-cache-digest", "view-component-test-helpers"]
deps-rfc: []
est-loc: 650
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/view_component/v4.25.0/test/sandbox/test/cacheable_test.rb` (1,606 lines, 135 tests) is split at test boundaries
into three stories. This one owns `:1073-1606`. Port in file order against the sandbox fixture components in
`vendor/view_component/v4.25.0/test/sandbox/app/components/` (as `.ts` + kebab-case `.html.tse`
sidecars). A test that builds a component with `Class.new` or depends on run-time
eval is parked `it.skip` under `PERMANENT-SKIP:` per RFC §5.

## Acceptance criteria

- Every test starting in `cacheable_test.rb:1073-1606` is ported or parked with a citation.
