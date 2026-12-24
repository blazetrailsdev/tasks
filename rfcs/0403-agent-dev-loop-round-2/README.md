---
rfc: "0403-agent-dev-loop-round-2"
title: "Agent dev loop, round 2: test startup, gates that answer first time, and CI reds a PR did not cause"
status: active
created: 2026-12-21
updated: 2026-12-22
owner: "@deanmarano"
packages: [parity, scripts, actionview, activesupport, trailties]
clusters:
  - test-startup
  - gate-feedback
  - ci-blast-radius
---

# RFC 0403 — Agent dev loop, round 2

## Summary

RFC 0384 cut the fixed cost of `pnpm build`, the `tasks` CLI and the commit hook, and slimmed `CLAUDE.md`. This RFC re-runs its audit on the sessions that started after it landed, and fixes what now dominates:

- **Test startup.** Every vitest run in the `other` project compiles two actionview fixture trees with a full TypeScript program before any test starts. Local trailties runs do not use the fast isolation path that CI uses.
- **Gate feedback.** Bare `pnpm parity:promises`, a step in `CLAUDE.md`, cannot finish inside a 10-minute tool call. 164 of 538 pushes were refused. Parity commands stop on a stale build, and `parity:changed` does not name the gate that failed.
- **CI blast radius.** Closing one story reds every open PR while trails still cites that story.

## Motivation

### Did 0384 work?

Two cohorts of merged trails PRs, matched to their session transcripts as in the `dev-tooling-time` audit:

- **Before:** the 250 latest PRs merged before trails#11509, less 2 whose sessions spanned more than 3.6 days.
- **After:** the 72 merged PRs whose session began after 2026-12-18 03:00 UTC, when the last 0384 PR (trails#11543) had merged.

| Tool                  | median s, before → after | min/session, before → after |
| --------------------- | ------------------------ | --------------------------- |
| all Bash              |                          | 62.1 → 45.8                 |
| `vitest`              | 21.9 → 16.9              | 11.6 → 10.1                 |
| `pnpm build` / `tsc`  | 40.0 → 22.0              | 5.6 → 2.7                   |
| `tasks`               | 4.9 → 3.4                | 3.6 → 0.9                   |
| `git commit` / rebase | 8.6 → 11.9               | 3.1 → 2.5                   |
| `parity:changed`      | 52.0 → 30.9              | 4.5 → 5.0                   |
| `parity:test`         | 42.3 → 52.1              | 1.6 → 2.9                   |
| `git push`            | 6.0 → 10.6               | 1.4 → 2.3                   |

- The vitest, build, `tasks` and commit total fell 32% per session (23.9 to 16.2 minutes), just short of 0384's one-third target.
- `no-freeform-comments` fired in 11% of sessions, down from 30% (target: under 10%).
- On this host a warm `pnpm build` takes 3.3s, the template steps 0.9s and `tasks where` 0.18s, so those targets are met.

**Limits.** The cohorts are not a controlled comparison. The after PRs are smaller (median 480 changed lines, against 680) and come from 3.6 days of work. A Bash call that names several tools has its time split evenly between them. Host load varied from 7 to 33 during the local measurements.

### What dominates now

The after cohort spent 55h in foreground Bash.

1. **The `other` project's globalSetup.** `packages/actionview/test/support/build-precompiled-fixtures.ts` calls `buildViews` twice on every run. A CPU profile of a one-file chunky-png run has 11.2s inside `compileViews`. With that setup skipped, two alternating pairs fell from 24.0s and 25.4s to 15.7s and 16.4s, and CPU from about 28.6s to 16.2s. At least 408 of the after cohort's vitest runs (5.7 per session) named a package in this project. Most have no views.
2. **trailties isolation tests.** CI sets `ISOLATION_DIST=1`, which runs each isolated test on the built `dist` (trails#10729 measured 3 to 4 times faster). Locally only 6 of 163 trailties runs set it. Those 163 runs took 5.3h across 10 sessions. On `test/engine/lazy-route-set.test.ts` (30 tests), `ISOLATION_DIST=1` took 79.5s. The default source mode was stopped, still unfinished, after 268s. Host load was about 10 for the first run and up to 24 for the second.
3. **`pnpm parity:promises`.** Without arguments it lints all 94 packages in turn, each in a new process. One package takes 23s (thor 22.8s, redis 23.4s), so a full run takes about 35 minutes. In 12 sessions, 20 Bash calls name it and took 2.4h; 14 of them ran for 590s or more, and only one showed an `OK`. CI uses `--changed`, which already exists, but it widens to every package when a tsconfig, a lint rule, the lockfile or any mark changes.
4. **Refused pushes.** 164 of 538 push calls were refused, in 56 of 72 sessions. At least 74 were for a missing `parity:changed` pass, and for 58 more the next calls showed the same cause. The median time from a refusal to a good push was 99s, and the total 7.8h.
5. **Stale builds.** Parity commands stop with "would measure N package(s) against a stale build". 36 of 72 sessions show that stop. 29 calls hit it directly (14 `parity:changed`, 15 `parity:api`), and 43 more read it from a saved log. A warm `tsc --build` takes about 1s.
6. **Failures without a reason.** `parity:changed` ends with `FAILED for <unit>`. In 76 of 110 such results the agent's next step was to search a log for the reason, and in 43 it was to run the command again (45 minutes).
7. **CI reds from outside the PR.** Of the last 200 CI runs, 33 PR runs failed. 14 of those failed `stale-story-references`, and for 11 it was the only failing job. All 14 name one story, `port-dalli-protocol-layer-and-drop-memjs`, closed on 2026-12-21 while `packages/dalli` still cited it. Unrelated PRs (tzinfo, playground, generators) stayed red until trails#11680 repointed the receipts at 18:42 UTC. The same test needed fix-up PRs on 2026-11-25 and 2026-12-01.

## Design

### Test startup

1. **Skip an unchanged fixture build** (`vitest-other-project-caches-precompiled-fixtures`). Stamp the globalSetup with a content hash, as `scripts/build-templates.mjs` does, and import `trails-tsc` only on a miss.
2. **Move the packages that need no heavy setup** (`vitest-runtime-project-takes-chunky-png-and-dotenv`). All 208 chunky-png and 104 dotenv tests already pass in `runtime`. libxml-ruby fails 63 there, so it stays unless its missing state is named.
3. **Keep transforms on disk** (`vitest-persists-transforms-with-fs-module-cache`). With the globalSetup gone, about 10s of transform and 14s of setup, which overlap, remain in a 15.5s run, and a second run repeats them. Vitest's `fsModuleCache` keeps transforms between runs. It needs a newer major, so this waits for `toolchain-moves-to-vitest-5-and-vite-8`.
4. **Use `dist` for local isolation children** (`trailties-isolation-children-use-dist-locally`). Make CI's mode the local default, after a `tsc --build` so that `dist` is never stale.

### Gate feedback

1. **`parity:promises` defaults to the changed packages** (`parity-promises-defaults-to-changed-packages`), linted in a bounded pool. A local run never widens by itself; `--all` is the whole-tree run, and CI keeps its widening.
2. **Local parity commands build a stale `dist`** (`parity-commands-build-a-stale-dist-first`).
3. **`parity:changed` ends with the reason** (`parity-changed-ends-with-the-failing-gate`): each failed gate, its first failing rows, and the command that reruns it.
4. **The pre-push hook runs a missing unit** (`pre-push-runs-the-missing-units`) instead of refusing, when at most two are missing and `--full` is not needed. Longer runs would risk the 10-minute tool limit, so there the hook still refuses and prints the command. Each pass is recorded as its unit ends, so a killed run keeps its progress.

### CI blast radius

1. **A PR answers for its own citations** (`stale-story-references-judges-only-the-prs-citations`). On a PR the test compares with the base commit and fails only for a stale citation the PR adds. The whole-tree check still runs on pushes to `main`.
2. **`tasks close` shows the live citations** (`tasks-close-reports-live-trails-citations`), so whoever closes the story learns of them before `main` does. These two stories replace the RFC 0025 draft `stale-story-guard-gates-on-out-of-tree-tasks-checkout`.

## Non-goals

- **Parity on CI, `class-paths` and the shared caches:** RFC 0392 owns them, and trails#11675 is open.
- **Restructuring the parity runner:** RFC 0423, which superseded RFC 0285.
- **More `CLAUDE.md` slimming:** the root file is at 3,968 words, inside 0384's limit.
- **Host concurrency limits:** agents are spawned outside trails and tasks. Item 1 alone removes about 12 CPU-seconds and 450 MB of peak memory per run.
- **Waiting on background jobs:** sleeps and polling take 6.7 minutes per session, mostly for the slow commands above. Measure again once those are faster.

## Alternatives considered

- **Tell agents to pass `--changed`, `ISOLATION_DIST=1` or `pnpm build`:** 0384 showed that a default changes behaviour more reliably than a documented flag, and each flag here has a correct default.
- **Give only actionview and actionpack the fixture setup:** worth doing if the consumers are easy to list, but a stamp also helps those two packages.
- **Drop the pre-push check:** it exists because unrun comparison gates failed on CI (trails#11418).
- **Drop `stale-story-references`:** it finds real stale receipts. Only where it fails is wrong.

## Rollout

1. Independent, largest savings first: `vitest-other-project-caches-precompiled-fixtures`, `parity-promises-defaults-to-changed-packages`, `stale-story-references-judges-only-the-prs-citations`, `trailties-isolation-children-use-dist-locally`.
2. `parity-commands-build-a-stale-dist-first` and `parity-changed-ends-with-the-failing-gate`, then `pre-push-runs-the-missing-units`, which also waits for `recount-runs-lost-to-unrun-comparison-gates` (countable from 2026-12-28).
3. `vitest-runtime-project-takes-chunky-png-and-dotenv`, `tasks-close-reports-live-trails-citations`.
4. `vitest-persists-transforms-with-fs-module-cache`, after the Vitest upgrade.
5. `agent-dev-loop-round-2-is-remeasured`, last.

## Verification

"Now" is the 72-session after cohort, or the last 200 CI runs, unless a row says otherwise. The re-run counts each row the same way.

| Measure                                                                                       | Now                  | Target                                     |
| --------------------------------------------------------------------------------------------- | -------------------- | ------------------------------------------ |
| one-file chunky-png run, load average under 15                                                | 24.7s                | under 10s                                  |
| bare `parity:promises`, one changed package the size of thor or redis                         | about 35 min         | under 30s                                  |
| `parity:promises --all`                                                                       | about 35 min         | under 9 min                                |
| refused pushes that name one or two unpassed packages, neither of them shared                 | 58 of 538 pushes     | only those with uncommitted compared files |
| sessions that show a stop for a stale or missing build                                        | 36 of 72             | 0                                          |
| PR runs whose only failing job is `stale-story-references`, for a citation the PR did not add | 11 of 33 failed runs | 0                                          |
| foreground Bash per session, PRs of similar size                                              | 45.8 min             | under 35 min                               |

Uncommitted files could not be told apart in the refusal text, so the fourth row's "Now" includes them.

## Open questions

1. **Should the pre-push hook run the gates or keep refusing?** Recommendation: run them. The agent has to do so anyway, and a refusal costs an extra round trip. The cost is that a push after an edit blocks for the length of the run: a median of 50s for one unit and 75s for two. Larger runs are still refused.

## Changelog

- 2026-12-21: initial RFC
- 2026-12-21: review round 1. Stale-build story widened from `parity:changed` to every local parity command, and its count corrected. Pre-push limited to two units, with passes recorded as they finish. Promise gate no longer widens locally. Base commit and run modes specified for the citation check. CI keeps its isolation mode. Verification rows redefined to match what the stories remove.
