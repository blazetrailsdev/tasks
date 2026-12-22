---
title: "form_with and tag helpers: per-tag cost"
status: in-progress
updated: 2026-12-22
rfc: "0404-chat-request-path-cost"
cluster: forms
packages: [actionview]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11725
claim: "2026-12-22T19:20:18Z"
assignee: "button-default-label-translation-cost"
blocked-by: null
closed-reason: null
---

## Context

`formWith` is 6.8% of busy CPU inclusive (`vendor/rails/v8.1.4.1/actionview/lib/action_view/helpers/form_helper.rb:755`), of which the CSRF token and the button label have their own stories. `tagOptions` is 3.0% (`vendor/rails/v8.1.4.1/actionview/lib/action_view/helpers/tag_helper.rb:235`): an `eachPair` closure per tag, and `tagOption`, which allocates 605 KB per request. `_actions.html.tse` renders one form per quick reaction for each message, and is 9.2%.

Measured on the first chat profile (RFC 0381, 2026-12-22; trails `fd602ef16f`, c7i.4xlarge, 25 users; shares are of busy web CPU, and two profiles agree within 0.6 points).

## Acceptance criteria

- [ ] `tagOptions` is under 2% of busy CPU, or its remaining cost is named with its Rails counterpart
- [ ] Allocation in `tagOption` falls by half on `PASS=alloc`, or the reason it cannot is recorded
- [ ] `scripts/bench/chat/run.sh`'s `PASS=cpu` (or a named micro-benchmark) is quoted before and after
- [ ] Behavior and the Rails citation are unchanged, and any fast path carries its `@perf` receipt
