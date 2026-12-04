---
title: "parity:ruby-compat:native: report native-receiver sites per helper, with report-only candidate rows"
status: in-progress
updated: 2026-12-04
rfc: "0267-ruby-compat-dispatch-cost-and-structure-guards"
cluster: null
packages: ["parity", "ruby-compat"]
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11080
claim: "2026-12-04T01:46:35Z"
assignee: "core-classes-seat-themselves-on-top-level"
blocked-by: null
closed-reason: null
---

## Context

Audit `ruby-compat-native-forms` (trailmap, 2026-12-03) produced its site counts by hand: it temporarily added candidate helpers to `eslint/ruby-compat-native-required.json`, ran the typed rule over the 4,639 files outside ruby-compat that import ruby-compat (one run per package, about an hour), and tallied the JSON output. That list is only-grow and holds only enforced helpers (RFC 0194), so nothing measures a helper before someone thinks to list it, and nothing shows when a candidate's count reaches zero.

## Acceptance criteria

- Add `candidates` to the rule's data. These rows have the same shape as the enforced rows (`native`, `kinds`, `elements`, `maxArgs`, `void`) but are report-only. Seed it with the pass-1 audit rows (`rtest`, `symbolToS`, `toS`, `rbObjAsString`, `isEmpty`, `hashAset`, `rbFArray`, `eachWithIndex`, `rbPlus`, `toF`, `toA`, `rbEqual`, `flatten`, `groupBy`, `eachWithObject`, `fetch`, `hashAref`, `slice`, `except`), minus any a sweep story has already promoted.
- Add `pnpm parity:ruby-compat:native`. It runs the rule, or a checker-only port of `receiverIsNative`, over the population once, in one TS program rather than one ESLint process per package, and prints sites per helper per package for candidate and enforced rows. `--json` writes the artifact for the stats DB.
- The report says which candidates have zero sites, so they can be promoted to enforced with no sweep.
- It runs inside the time `pnpm parity:changed` allows for a scoped package.
