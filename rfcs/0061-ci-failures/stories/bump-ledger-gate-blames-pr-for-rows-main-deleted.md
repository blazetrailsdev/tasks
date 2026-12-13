---
title: "bump-ledger-gate-blames-pr-for-rows-main-deleted"
status: in-progress
updated: 2026-12-13
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11392
claim: "2026-12-13T02:19:58Z"
assignee: "adapter-lock-fallback-thread-arm-and-overlap"
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/lib/api-compare/lint-bump-ledger.ts` `main` computes the rows a PR adds as `addedRows(base, head)`. On a GitHub merge checkout, `resolveRevisions` (`packages/parity/lib/api-compare/bump-ledger.ts`) sets `base` to `HEAD^1` (main's tip) and `head` to `HEAD^2` (the PR's tip). A row that main deleted after the PR forked is still in the PR's tip, so it reads as `added` even when the PR does not touch `vendor/<source>/bump-ledger/`.

Seen on trails#11373 (three tse files, no ledger edit): trails#11372 deleted rows from `vendor/rails/bump-ledger/rails.json`, and the next run reported 19 `added` rows, "this PR does not change rails's ref in vendor/sources.lock.json" (<https://github.com/blazetrailsdev/trails/actions/runs/48967845809/job/150611755827>). Every open PR forked before a ledger burndown goes red until it takes main.

## Acceptance criteria

- The `unbumped` arm reports only a row absent from both the fork point and main's tip, so a row main deleted since the fork is not attributed to the PR.
- A row the PR really adds without moving the source's `ref` is still red.
- A test covers a merge checkout where main deleted a row after the fork. It fails before the fix.
