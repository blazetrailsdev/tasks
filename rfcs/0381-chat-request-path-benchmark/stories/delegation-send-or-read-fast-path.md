---
title: "delegation-send-or-read-fast-path"
status: draft
updated: 2026-12-19
rfc: "0381-chat-request-path-benchmark"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

packages/activesupport/lib/delegation.ts sendOrRead walks property descriptors even when the member is not a function; the formWith/tokenTag delegations are hot on the chat room page.

Measured on the chat bench (RFC 0381): AWS c7i.4xlarge, 15 users. With all the request-path changes together, web CPU per request fell from 174 ms to about 135 ms; Rails is at 57 ms.

## Acceptance criteria

- Non-function members return straight away, with no descriptor walk.
- The change carries its @perf or @noRailsEquivalent receipt, and the touched package's tests pass.
