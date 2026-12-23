---
title: "The drift report dry-runs each new Ruby tag"
status: in-progress
updated: 2026-12-23
rfc: "0284-npm-dependency-upgrades"
cluster: automation
packages: [scripts]
deps: [weekly-upstream-drift-report]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11737
claim: "2026-12-23T01:26:25Z"
assignee: "stale-story-references-judges-only-the-prs-citations"
blocked-by: null
closed-reason: null
---

## Context

RFC 0284 § "Automation". `pnpm parity:bump:dry-run --source <name> --ref <tag>` sizes a bump and writes
`vendor/<source>/bump-ledger/reports/<source>-<from>-<to>.<date>.json`
(`packages/parity/lib/bump-dry-run/report.ts`), but only when a person runs it. The operator ruled the
Ruby side report-only on 2026-12-21: no job opens a flip PR.

## Acceptance criteria

- [ ] The weekly drift workflow dry-runs each newer tag that is not held and has no report yet, one matrix job each, at most 5 a week; the rest are listed as waiting
- [ ] Each report is uploaded as an artifact, and the "Upstream drift" issue shows its seed-row and red-gate counts with a link
- [ ] Each is labelled empty, one PR or ledger by the RFC's rules, computed from the report
- [ ] A dry run that fails is shown as failed with its log, and the other jobs still report
- [ ] The dry-run jobs have `contents: read` only
