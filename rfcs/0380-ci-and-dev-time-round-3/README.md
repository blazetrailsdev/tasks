---
rfc: "0380-ci-and-dev-time-round-3"
title: "CI and development time, round 3"
status: closed
created: 2026-12-13
updated: 2026-12-14
owner: "@deanmarano"
packages:
  - "mail"
  - "parity"
  - "scripts"
  - "trailties"
clusters:
  - build-time
  - duplicate-runs
  - failure-rate
  - lane-size
related-rfcs:
  - "0028-ci-cost-optimization"
  - "0157-ci-cost-round-2"
  - "0061-ci-failures"
  - "0423-parity-one-stack"
priority: 3
---

# RFC 0380 — CI and development time, round 3

## Summary

The weekly median time from PR open to merge rose from 0.72h (week of Oct 12)
to 1.36–1.72h (weeks of Nov 30 and Dec 7). It follows CI failures, not the LOC
ceiling. Separately, a `main` CI run does about three times the work it did in
late September. This RFC removes the avoidable CI work and finds out why more
PRs fail. It succeeds the closed RFCs 0028 and 0157.

## Motivation

From the `ci-dev-time` audit in trailmap (2026-12-13), which lists its sources
and sampling limits.

| Week of | Open to merge, median | PRs with a CI failure |
| ------- | --------------------- | --------------------- |
| Oct 12  | 0.72h                 | 31%                   |
| Oct 26  | 1.34h                 | 50%                   |
| Nov 9   | 1.63h                 | 54%                   |
| Nov 30  | 1.36h                 | 32%                   |
| Dec 7   | 1.72h                 | 45%                   |

- **Failures set the time.** A PR with no failed CI run merges in about 0.6h.
  One with any failure typically takes 1.5–2.4h.
- **CI does more work.** A successful `main` run went from 83 job-minutes
  (week of Sep 21) to 257 (week of Dec 7). Six full runs after trails#11387
  used 180–213.
- **Same-commit duplicates** were 28% of PR job-minutes from Dec 11 18:00Z to
  Dec 13 (9,291 of 33,608).
- **Builds are slower than they need to be.** One generated file took most of a
  cold workspace build, and template steps add a median 31–37s to every build.

Two things the audit did not show. It did not show that slower builds cause the
higher failure rate, although both stepped up around Oct 30. It also found no
sign that the 800 to 1000 LOC ceiling (Nov 14) slowed merges: the median was
1.53h in the two weeks before and 1.23h in the two weeks after, at similar
sizes.

## Design

Four clusters. The first two and the last cut minutes per run. Only
`failure-rate` aims at the cause of the longer PR times.

- **build-time:** wrap the generated mail tables; stop running the template
  builds one after another.
- **duplicate-runs:** a label that changes nothing in CI starts no CI run.
- **failure-rate:** find why `pnpm parity:changed` got slower, and trace the
  runs where several lanes fail at once.
- **lane-size:** shorten the two Trailties files that three jobs exist to
  split.

## Non-goals

- **Changing the LOC ceiling:** the data does not support it as a cause.
- **`restore-keys` on `cache-build`:** RFC 0157 records why a stale restore is
  unsafe.
- **Larger or self-hosted runners, and dropping adapter coverage:** rejected in
  RFC 0028, not reopened.
- **Rewriting the parity runner:** out of scope here. RFC 0285 planned one and was
  superseded by RFC 0423, which improves the existing runner in place.
- **The comparison job's critical path:**
  `rails-comparison-critical-path-is-ts-api-and-eslint-excludes` owns it.

## Alternatives considered

- **File each story in an existing bucket** (RFC 0061, 0127 and 0142): the work
  shares one baseline and one target, and would be split across three RFCs.
- **Reopen RFC 0157:** it is closed on its own baseline.

## Rollout

1. `mail-parser-tables-are-wrapped-not-one-line` (done, trails#11403),
   `non-opt-in-label-starts-no-ci-run` and
   `root-build-runs-template-steps-concurrently`. Independent of each other.
2. `trace-ci-runs-where-several-lanes-fail` and
   `parity-changed-slowdown-is-explained`. Both may file follow-up stories.
3. `trailties-test-runner-files-take-fewer-boots`.

## Verification

Compared with the audit's figures, over a full week after phase 1 lands:

- A cold `tsc --build` spends under 5s emitting `packages/mail` (was 144s on a
  loaded machine).
- Same-commit duplicates are under 5% of PR job-minutes (was 28%).
- The template steps add under 15s to a CI build (was a 31–37s median).

After phase 2, the share of PRs with a failed CI run is at or below 31%, the
mid-October level.

## Open questions

1. **How should an opt-in label start its lanes once `labeled` is gone from
   `ci.yml`?** Recommended: a small workflow that re-runs the PR's latest CI
   run, with the plan reading labels from the API. The options are in
   `non-opt-in-label-starts-no-ci-run`.

## Changelog

- 2026-12-13: initial RFC
