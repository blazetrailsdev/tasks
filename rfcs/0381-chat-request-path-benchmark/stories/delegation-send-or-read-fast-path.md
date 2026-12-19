---
title: "delegation-send-or-read-fast-path"
status: done
updated: 2026-12-19
rfc: "0381-chat-request-path-benchmark"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11592
claim: "2026-12-19T22:09:31Z"
assignee: "delegation-send-or-read-fast-path"
blocked-by: null
closed-reason: null
---

## Context

packages/activesupport/lib/delegation.ts sendOrRead walks property descriptors even when the member is not a function; the formWith/tokenTag delegations are hot on the chat room page.

Measured on the chat bench (RFC 0381): AWS c7i.4xlarge, 15 users. With all the request-path changes together, web CPU per request fell from 174 ms to about 135 ms; Rails is at 57 ms.

## Acceptance criteria

- Non-function members return straight away, with no descriptor walk.
- The change carries its @perf or @noRailsEquivalent receipt, and the touched package's tests pass.
