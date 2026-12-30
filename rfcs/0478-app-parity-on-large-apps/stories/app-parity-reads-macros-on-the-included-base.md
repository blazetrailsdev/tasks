---
title: "Macros called on the base of an included block are counted"
status: in-progress
updated: 2026-12-30
rfc: "0478-app-parity-on-large-apps"
cluster: extraction
packages: [app-parity]
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#12080
claim: "2026-12-30T18:29:38Z"
assignee: "app-parity-counts-duplicate-example-titles"
blocked-by: null
closed-reason: null
---

## Context

In a concern, `included do |base| base.has_many :tags end` declares an association, and
the `models` level does not list it. `visit_call_node`
(`packages/app-parity/lib/extract-ruby-app.rb:266`) knows a macro only on `self` or on no
receiver.

## Acceptance criteria

- [ ] A macro called on the parameter of an `included do |base|` block, or of
      `def self.included(base)`, is an item of the concern.
- [ ] A call on another receiver is still not one.
- [ ] `scaffold` writes it as a macro of the concern.
- [ ] A test covers both forms.
