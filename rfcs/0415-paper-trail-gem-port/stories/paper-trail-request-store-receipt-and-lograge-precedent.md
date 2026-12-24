---
title: "paper-trail: reconcile the request_store receipt and RFC text with what lograge shipped"
status: in-progress
updated: 2026-12-24
rfc: "0415-paper-trail-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11779
claim: "2026-12-24T01:09:39Z"
assignee: "paper-trail-request-store-receipt-and-lograge-precedent"
blocked-by: null
closed-reason: null
---

## Context

lograge shipped the `request_store` mapping this RFC describes in § Design 3
(trails#11767), and two things in the RFC no longer match.

- **The receipt.** The RFC, and the third acceptance criterion of
  `paper-trail-config-and-request-store`, require
  `@missingRailsCall store — PERMANENT` on `Request.store`, because
  `parity:api:calls` "reports as missing" the `RequestStore.store` call. In
  lograge it did not: with the tag on each of the four methods that call
  `RequestStore.store`
  (`vendor/lograge/v0.16.0/lib/lograge/log_subscribers/action_controller.rb:11`,
  `:15`, `:59`, `:67`), the gate failed with "4 STALE @missingRailsCall tag(s)
  whose call is no longer flagged", and passed once they were removed. Why it
  does not flag the call was not investigated.
  `vendor/paper-trail/v17.0.1/lib/paper_trail/request.rb:129-133` makes the same call.
- **The text.** § Design 3 and § Non-goals say lograge "is not ported and is out
  of scope". It is ported, on the same mapping
  (`packages/lograge/CLAUDE.md`, "`request_store` is mapped, not ported").

## Acceptance criteria

- [ ] It is established why `parity:api:calls` does not flag a dropped `RequestStore.store` call. If that is a hole in the comparer, it is fixed or filed in `0332-parity`, and lograge's four methods get the receipt.
- [ ] § Design 3's receipt table and `paper-trail-config-and-request-store` require the tag only if the gate accepts it. Otherwise `packages/paper-trail/CLAUDE.md` is the receipt, as in lograge.
- [ ] The RFC says lograge is ported and names it as the precedent for the mapping and the `executor.toComplete` cleanup.
