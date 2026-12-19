---
title: "journey-formatter-no-delete"
status: in-progress
updated: 2026-12-19
rfc: "0381-chat-request-path-benchmark"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11596
claim: "2026-12-19T22:09:57Z"
assignee: "journey-formatter-no-delete"
blocked-by: null
closed-reason: null
---

## Context

packages/actionpack/lib/action-dispatch/journey/formatter.ts generate and extractParameterizedParts port delete_if, compact! and options.delete as delete loops on copies (vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/journey/formatter.rb:61). That is about 6% of form_with.

This is on the chat bench's room page (RFC 0381), where every message renders reaction-button forms through form_with.

## Acceptance criteria

- The copies are built without the dropped keys and no delete runs; routing tests pass.
- The change carries its @perf receipt, and the touched package's tests pass.
