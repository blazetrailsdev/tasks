---
title: "test-compare: Ruby extractor collects shared_examples_for like shared_examples"
status: in-progress
updated: 2026-12-07
rfc: "0279-useragent-extraction"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#11226
claim: "2026-12-07T13:34:35Z"
assignee: "test-compare-ruby-collects-shared-examples-for"
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/lib/test-compare/extract-ruby-tests.rb:369` collects only
`shared_examples` definitions; `shared_examples_for` (RSpec's alias of the same
method) falls through, so its `it`s are emitted once at file scope and the
`it_behaves_like` call sites re-parent nothing (`materialize_shared_example`,
`:680`). `vendor/useragent/v0.16.11/spec/browsers/webkit_user_agent_spec.rb:3`
(`shared_examples_for "Safari browser"`) and the other useragent specs using it
are therefore recorded with no describe ancestors, unlike libavformat's
`shared_examples`. trails#11217 added the `shared` tag and comparer pass 1.75
that credit re-parented copies against the single TS replay.

## Acceptance criteria

- [ ] `shared_examples_for` (and `shared_context` if used) collected like `shared_examples`
- [ ] full `pnpm parity:test` totals do not drop; webkit/gecko/etc. credit under their describes
