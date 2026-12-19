---
title: "i18n-translate-hot-path"
status: in-progress
updated: 2026-12-19
rfc: "0381-chat-request-path-benchmark"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11589
claim: "2026-12-19T22:09:17Z"
assignee: "i18n-translate-hot-path"
blocked-by: null
closed-reason: null
---

## Context

On the I18n.t / ActiveModel::Name#human path, the cost is in: MissingTranslation capturing a stack trace (30% of human, in packages/i18n/lib/exceptions.ts); kernelCatch's AsyncLocalStorage frame on synchronous blocks (packages/i18n/lib/i18n.ts, backend/base.ts, chain.ts, fallbacks.ts); camelizing RESERVED_KEYS on every call (backend/base.ts); and normalizeKey caching arrays by identity, which grows without bound.

Measured on the chat bench (RFC 0381): AWS c7i.4xlarge, 15 users. With all the request-path changes together, web CPU per request fell from 174 ms to about 135 ms; Rails is at 57 ms.

## Acceptance criteria

- The I18n micro-bench improves: human from 37 to 24 µs; t submit and t simple drop by about 25%.
- The change carries its @perf or @noRailsEquivalent receipt, and the touched package's tests pass.
