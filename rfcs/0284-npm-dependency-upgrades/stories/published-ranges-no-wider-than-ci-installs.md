---
title: "A published range is never wider than what CI installs, by test"
status: in-progress
updated: 2026-12-22
rfc: "0284-npm-dependency-upgrades"
cluster: automation
packages: [scripts]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11719
claim: "2026-12-22T18:04:40Z"
assignee: "coupled-npm-pins-follow-their-vendored-ref"
blocked-by: null
closed-reason: null
---

## Context

RFC 0284 § "Automation", rule 1. Three published ranges admitted a version that broke the port before
the 2026-12-08 sweep narrowed them. Nothing stops the next one: `packages/actioncable/package.json:52`
declares the peer `pg >=8.19.0`, with no upper bound, and Dependabot edits ranges.

## Acceptance criteria

- [ ] A test reads every published manifest's `dependencies`, `peerDependencies` and `optionalDependencies` and fails on a range that admits a major (or, below 1.0, a minor) CI does not install
- [ ] The rule states how it treats a caret range within the installed major, and why
- [ ] Every range it reports is narrowed in this PR; no exception list is seeded
