---
title: "url-for-path-options-no-delete"
status: in-progress
updated: 2026-12-19
rfc: "0381-chat-request-path-benchmark"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11593
claim: "2026-12-19T22:09:35Z"
assignee: "url-for-path-options-no-delete"
blocked-by: null
closed-reason: null
---

## Context

packages/actionpack/lib/action-dispatch/routing/route-set.ts urlFor builds pathOptions with a spread and then delete. delete switches V8 to dictionary mode, which costs 1.5% of a chat page.

Measured on the chat bench (RFC 0381): AWS c7i.4xlarge, 15 users. With all the request-path changes together, web CPU per request fell from 174 ms to about 135 ms; Rails is at 57 ms.

## Acceptance criteria

- pathOptions is built by skipping the reserved keys, with no delete.
- The change carries its @perf or @noRailsEquivalent receipt, and the touched package's tests pass.
