---
title: "Generated tables are regenerated at commit"
status: done
updated: 2026-12-14
rfc: "0380-ci-and-dev-time-round-3"
cluster: null
packages: ["scripts"]
deps: []
deps-rfc: []
est-loc: 100
priority: null
pr: trails#11418
claim: "2026-12-14T01:13:21Z"
assignee: "changed-code-runs-the-tests-of-its-dependents"
blocked-by: null
closed-reason: null
---

## Context

The trace on trails#11411 gave each of 120 randomly sampled failed CI runs (of the 476 failed PR runs from Nov 29 to Dec 12) one root cause from its logs. In 7 of them the only root cause was a generated file nobody regenerated: the constant tables (`pnpm parity:class-paths`), `docs/ruby-ts-conventions.md`, or `papers.lock.json` / `LICENSES.md` (`pnpm papers --write`). Over all 476 runs, the Class-path table gate step failed in 36 and Papers in 13, often beside another cause. Each gate prints the command that fixes it. Run locally, `pnpm parity:class-paths --check` took 3s and `pnpm papers` 1s.

Runs: 46271032206 46345689800 46683880464 46695819535 47685126292 47913808973 48174530591

## Acceptance criteria

- [ ] A commit that changes an input of one of these files regenerates and stages it, or fails naming the command. Say what each adds to the commit time.
- [ ] The CI gates stay as they are.
