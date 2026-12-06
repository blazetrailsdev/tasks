---
title: "Stats sync reports a post-#9743 artifact with no package summary, instead of only logging it"
status: in-progress
updated: 2026-12-06
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trailmap#257
claim: "2026-12-06T13:24:08Z"
assignee: "example-app-typecheck-without-skiplibcheck"
blocked-by: null
closed-reason: null
---

## Context

trailmap#255 fixed `syncPackageSummaries` (`trailmap/lib/stats-sync/sync.ts`, the
`PACKAGE_SUMMARY_PATHS` loop). trails#11028 moved `package-summary.json` inside the
`parity-outputs-<sha>` artifact. Every commit after that was written to `sync_log` as
`missing_artifact` and never retried. The hourly job still ended `[cron-wrapper] ok`,
so nobody noticed for 104 commits; the packages page stayed frozen at PR 11029.

trailmap#255 added a `console.warn` for an artifact from trails#9743 on (`FIRST_SUMMARY_PR`)
with no summary at either path. That warning only goes to `stats-sync-job.log`, which nobody
reads unless something already looks wrong. `app/mailers/stats-sync-mailer.ts` already exists
for sync failures.

## Acceptance criteria

- When a run records a commit from `FIRST_SUMMARY_PR` on as missing because neither
  `PACKAGE_SUMMARY_PATHS` entry exists, and the artifact itself did download, the run
  reports it through `StatsSyncMailer`. The report names the sha, the PR and the
  artifact's top-level entries. One report per run, not one per commit.
- An expired or absent artifact ("no valid artifacts found") does not trigger it.
- A test in `test/lib/stats-sync-package-summary.test.ts` (fake `gh` serving an artifact
  with no summary for a PR >= 9743) asserts the mail is sent, and asserts nothing is sent
  for an older PR.
