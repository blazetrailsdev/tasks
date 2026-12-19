---
title: "form-with-model-kwarg"
status: in-progress
updated: 2026-12-19
rfc: "0381-chat-request-path-benchmark"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11595
claim: "2026-12-19T22:09:49Z"
assignee: "form-with-model-kwarg"
blocked-by: null
closed-reason: null
---

## Context

packages/actionview/lib/helpers/form-helper.ts:190 formWith reads model out of the rest object and then deletes it. The delete puts options into V8 dictionary mode before the Object.assign. Rails' signature is form_with(model: false, scope: nil, url: nil, format: nil, \*\*options) (vendor/rails/v8.1.4.1/actionview/lib/action_view/helpers/form_helper.rb).

This is on the chat bench's room page (RFC 0381), where every message renders reaction-button forms through form_with.

## Acceptance criteria

- model is destructured with its Rails default false, and nothing is deleted; formWith's own time halves in a profile.
- The change carries its @perf receipt, and the touched package's tests pass.
