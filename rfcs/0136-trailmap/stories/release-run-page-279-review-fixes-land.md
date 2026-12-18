---
title: "release-run-page-279-review-fixes-land"
status: draft
updated: 2026-12-18
rfc: "0136-trailmap"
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

trailmap#279 merged before its review round landed. The fixes are on the pushed branch `release-run-page-279-review-fixes` (commit 77633b6a), with tests passing locally (816 in the release, helper and asset files; `pnpm build` clean). They answer the review of #279 @ e10191bf:

- `app/models/release.ts` `cleanLine`: spinners are stripped before the last segment is chosen (`"abc\r⠙"` gave `""`).
- `runSteps` keeps each step's own `::release-error` (`RunStep.error`), and `failureCause(steps)` reads the failed step's error. Before, the last error in the whole log won, so a later failure was blamed on an earlier non-fatal bump error. Without an error marker it uses the message the last stack trace traces (alpha0.14 Commit: "staged: this commit changes the input of a generated file…"), else the last non-stack line.
- `runnerState` reads the log-only steps: null on success, "timed out … may still be running" on timeout, `(exit N)` only on `failed`.
- `followOnGithub` returns the PR head for a merged PR too. "Being worked" needs an agent started for the current head (`runFacts().agentHeads`, the last `-rc.g<sha7>` before each `::release-agent`). A superseded cause leaves the header and moves to the Superseded card.
- Retry is shown only when the run is not published and Merge is not ok. "Other runs of v<version>" links the version's earlier runs. "PR open" is no longer claimed for a merged PR.
- Controller tests cover the header cause, Superseded, the rest-is-yours line, retry shown and hidden, and the Recent runs duration and error.

## Acceptance criteria

- The branch is rebased on main and opened as a PR. The PR body carries screenshots, taken against `pnpm ringo:stub` with the alpha0.14 fixture logs, of `/releases/0.1.0-alpha0.14` (failed and superseded) and `/releases`.
- The findings of the #279 review listed above are fixed on main, with the tests the branch adds.
