---
title: "plan shows which links tie a large step together"
status: in-progress
updated: 2026-12-30
rfc: "0478-app-parity-on-large-apps"
cluster: scaffold
packages: [app-parity]
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: trails#12080
claim: "2026-12-30T19:55:11Z"
assignee: "app-parity-counts-duplicate-example-titles"
blocked-by: null
closed-reason: null
---

## Context

`plan` (`packages/app-parity/lib/plan.ts`) puts models that need each other into one step,
marked `port together`. In a large app the central models all reach each other, so one
step can hold a large part of them. That is correct, and it is no help with the part of
the app where an order matters most.

## Acceptance criteria

- [ ] A step with more than ten models lists the links to leave out first: a short set of
      `through:` associations, concerns or `belongs_to` whose removal splits the step,
      each with its `file:line`.
- [ ] Below them are the models of the step in the order that results.
- [ ] The set does not have to be the smallest. The same app always gives the same one.
- [ ] The steps themselves and `--json` keep their shape, with the links added.
- [ ] A test covers a step that one link ties together, and one that needs two.
