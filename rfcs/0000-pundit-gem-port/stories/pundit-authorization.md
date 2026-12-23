---
title: "Port Pundit::Authorization and Pundit::Helper"
status: draft
updated: 2026-12-23
rfc: "0000-pundit-gem-port"
cluster: pundit-app
packages: ["pundit"]
deps: ["pundit-context-and-entry", "action-methods-skip-protected-module-methods"]
deps-rfc: []
est-loc: 550
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 2 to 5. Upstream files, in `vendor/pundit/v2.5.2/`:

- `lib/pundit/authorization.rb` (82 code lines)
- `lib/pundit/helper.rb` (7 code lines)
- `spec/authorization_spec.rb` (265 code lines, 45 examples)
- `spec/pundit/helper_spec.rb` (13 code lines, 1 example)
- `spec/support/lib/controller.rb`

## Acceptance criteria

- [ ] Every method is ported, in `defineModule`'s protected and private sections as
      in Ruby. All 46 examples pass under their upstream names.
- [ ] None of them is in `actionMethods()` of a controller that includes the module.
- [ ] `authorize` marks the request as authorized before it awaits, in Ruby's order.
- [ ] The default query is `is` plus the action name: `nextStep` asks `isNextStep`.
- [ ] `permittedAttributes` awaits the policy's list and prefers
      `permittedAttributesFor<Action>`.
- [ ] `policyScope` in a controller returns a relation that can still be chained.
- [ ] `policy(record)` is typed so that `if (policy(post).isEdit())` fails to
      compile (TS2801), in a controller and in a `.tse` view. A type test pins it.
- [ ] In a view, `policyScope` does not mark the request as scoped.
